"use client";

import { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { languageOrder, languageSettings, type Lang } from "../data/languages";
import type { CourseLesson } from "../data/course-content";
import { lockBodyScroll } from "./body-scroll-lock";
import { MAX_SOURCE_FILE_CHARS } from "./source-limits";
import CodeViewerDialog, {
  consumeCodeImport,
  type CodeRecordRequest,
} from "./code-viewer-dialog";
import {
  LabCodeHighlight,
  LabEvaluation,
  LabGuide,
  LabHero,
  LabIcon,
  LabProblem,
  labExecutionLabel,
  labRunOutput,
  type LabExecution,
  type StudioRunResult,
} from "./studio-lab";

const sourceFileExtensions: Record<Lang, string[]> = Object.fromEntries(languageOrder.map((language) => [language, languageSettings[language].extensions])) as Record<Lang, string[]>;

function defaultSourceFileName(language: Lang): string {
  return languageSettings[language].fileName;
}

type InspectionResult = {
  lines: number;
  characters: number;
  issues: string[];
  suggestions: string[];
};

type RunHistoryItem = {
  id: number;
  mode: "run" | "judge";
  statusId: number;
  statusDescription: string;
  durationMs: number | null;
  memoryKb: number | null;
  passedTests: number | null;
  totalTests: number | null;
  codeAvailable: boolean;
  createdAt: string;
};

export type SandboxContext = {
  code: string;
  stdin: string;
  output: string;
};

/**
 * 代码检测器只负责分析文本，不直接修改 React 状态。
 * 将纯检测逻辑与界面分开，后续替换为 WebWorker 或后端 API 时不需要改动 UI。
 */
function inspectSourceCode(source: string, lang: Lang): InspectionResult {
  const rows = source.split("\n");
  const issues: string[] = [];
  const suggestions: string[] = [];
  const bracketStack: Array<{ value: string; line: number }> = [];
  const closingToOpening: Record<string, string> = { ")": "(", "]": "[", "}": "{" };
  let quote: "'" | '"' | "`" | null = null;
  let escaped = false;
  let line = 1;

  for (const character of source) {
    if (character === "\n") line += 1;
    if (escaped) {
      escaped = false;
      continue;
    }
    if (character === "\\") {
      escaped = true;
      continue;
    }
    if (quote) {
      if (character === quote) quote = null;
      continue;
    }
    if (character === "'" || character === '"' || character === "`") {
      quote = character;
      continue;
    }
    if ("([{".includes(character)) bracketStack.push({ value: character, line });
    if (")]}".includes(character)) {
      const opening = bracketStack.pop();
      if (!opening || opening.value !== closingToOpening[character]) {
        issues.push(`第 ${line} 行附近存在不匹配的“${character}”`);
      }
    }
  }
  bracketStack.forEach((item) => issues.push(`第 ${item.line} 行的“${item.value}”尚未闭合`));

  if (!source.trim()) issues.push("代码内容为空，请先输入代码");
  if (rows.some((row) => row.includes("\t"))) suggestions.push("建议将 Tab 统一转换为 4 个空格，避免不同环境下缩进不一致");
  if (rows.some((row) => row.length > 100)) suggestions.push("检测到超过 100 个字符的长行，建议拆分以提升可读性");

  if (lang === "Python") {
    rows.forEach((row, index) => {
      const statement = row.trim();
      if (/^(if|elif|else|for|while|def|class|try|except|finally|with)\b/.test(statement)
        && !statement.endsWith(":")
        && !statement.startsWith("#")) {
        issues.push(`第 ${index + 1} 行的 Python 代码块可能缺少冒号`);
      }
    });
    if (source.includes("== None")) suggestions.push("建议使用“is None”替代“== None”");
  }
  if (lang === "JavaScript" && /\bvar\s+/.test(source)) {
    suggestions.push("建议优先使用 const 或 let，减少 var 带来的作用域问题");
  }
  if (lang === "C/C++" && source.includes("using namespace std;")) {
    suggestions.push("较大项目中建议显式使用 std:: 前缀，避免命名冲突");
  }
  if (lang === "Java" && !source.includes("class ")) {
    suggestions.push("Java 可执行示例通常需要声明类和 main 方法");
  }
  if (!suggestions.length && source.trim()) {
    suggestions.push("代码结构清晰，可以点击“运行代码”继续执行测试用例");
  }

  return { lines: rows.length, characters: source.length, issues, suggestions };
}

function formatInspection(result: InspectionResult): string {
  const status = result.issues.length
    ? `⚠ 实时检测发现 ${result.issues.length} 个问题`
    : "● 实时检查通过";
  const issueText = result.issues.length
    ? `\n\n问题定位：\n${result.issues.map((issue) => `  • ${issue}`).join("\n")}`
    : "\n  未发现明显语法结构问题";
  const suggestionText = `\n\n自动修改建议：\n${result.suggestions.map((suggestion) => `  → ${suggestion}`).join("\n")}`;
  return `${status}\n  ${result.lines} 行 · ${result.characters} 个字符${issueText}${suggestionText}`;
}

function formatRunResult(result: StudioRunResult): string {
  const succeeded = result.status.id === 3;
  const timeText = result.time ? ` · ${result.time}s` : "";
  const memoryText = result.memory ? ` · ${Math.round(result.memory / 1024)} MB` : "";
  const heading = succeeded
    ? `✓ 运行成功${timeText}${memoryText}`
    : `✕ ${result.status.description || "运行失败"}${timeText}`;
  const sections: string[] = [heading];

  if (result.compileOutput.trim()) sections.push(`编译器输出：\n${result.compileOutput.trim()}`);
  if (result.stderr.trim()) sections.push(`错误输出：\n${result.stderr.trim()}`);
  if (result.stdout.trim()) {
    sections.push(`程序输出：\n${result.stdout.trimEnd()}`);
  } else if (succeeded) {
    sections.push("程序正常结束，但没有产生标准输出。");
  }
  if (result.message.trim()) sections.push(`运行信息：\n${result.message.trim()}`);
  if (result.exitCode != null) sections.push(`退出码：${result.exitCode}`);
  if (result.judge) {
    const testLines = result.judge.tests.map((test) =>
      `  ${test.passed ? "✓" : "✕"} ${test.name}`,
    );
    const mismatch = result.judge.tests.find((test) => !test.passed && test.expected !== undefined);
    sections.push(`自动判题：${result.judge.passed} / ${result.judge.total} 通过\n${testLines.join("\n")}`);
    if (mismatch) {
      sections.push(`预期输出：\n${mismatch.expected || "（空）"}\n\n实际输出：\n${mismatch.actual || "（空）"}`);
    }
    if (result.judge.passed === result.judge.total) {
      sections.push(result.completionSaved
        ? "课程进度：✓ 当前知识点已标记完成"
        : "课程进度：判题已通过，完成状态暂未同步");
    }
  }

  return sections.join("\n\n");
}

function formatRunHistoryTime(value: string): string {
  const normalized = value.includes("T") ? value : `${value.replace(" ", "T")}Z`;
  const date = new Date(normalized);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleTimeString("zh-CN", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

function Sandbox({
  lang,
  setLang,
  lesson,
  topicIndex,
  onContextChange,
  onLessonCompleted,
  onBack,
  completedCount,
  active = true,
}: {
  lang: Lang;
  setLang: (lang: Lang) => void;
  lesson: CourseLesson;
  topicIndex: number;
  onContextChange: (context: SandboxContext) => void;
  onLessonCompleted: (language: Lang, topicIndex: number) => void;
  onBack?: () => void;
  completedCount?: number;
  active?: boolean;
}) {
  const [code, setCode] = useState(lesson.code);
  const [stdin, setStdin] = useState("");
  const [output, setOutput] = useState("终端已连接 · 等待输入");
  const [runningMode, setRunningMode] = useState<"run" | "judge" | null>(null);
  const [lastExecution, setLastExecution] = useState<LabExecution | null>(null);
  const [draftReadyKey, setDraftReadyKey] = useState("");
  const [draftStatus, setDraftStatus] = useState("正在读取草稿…");
  const [runHistory, setRunHistory] = useState<RunHistoryItem[]>([]);
  const [codeViewerRequest, setCodeViewerRequest] = useState<CodeRecordRequest | null>(null);
  const [historyLoading, setHistoryLoading] = useState(true);
  const [cursorPosition, setCursorPosition] = useState({ line: 1, column: 1 });
  const [requestedFocusMode, setFocusMode] = useState(false);
  const focusMode = active && requestedFocusMode;
  const [sourceFileName, setSourceFileName] = useState(defaultSourceFileName(lang));
  const [resetAction, setResetAction] = useState<"idle" | "confirm" | "undo">("idle");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const draftTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const resetActionTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const resetSnapshotRef = useRef<{ code: string; fileName: string } | null>(null);
  const draftEditRevisionRef = useRef(0);
  const draftSaveRevisionRef = useRef(0);
  const lastSavedCodeRef = useRef(lesson.code);
  const historyRevisionRef = useRef(0);
  const analysisRevisionRef = useRef(0);
  const runAbortRef = useRef<AbortController | null>(null);
  const stdinRef = useRef(stdin);
  const outputRef = useRef(output);
  const editorRef = useRef<HTMLTextAreaElement>(null);
  const lineNumbersRef = useRef<HTMLPreElement>(null);
  const highlightRef = useRef<HTMLDivElement>(null);
  const leaveEditorRef = useRef(false);
  const sourceFileInputRef = useRef<HTMLInputElement>(null);
  const draftKey = `${lang}:${topicIndex}`;
  const lineNumbers = useMemo(
    () => Array.from({ length: Math.max(1, code.split("\n").length) }, (_, index) => index + 1).join("\n"),
    [code],
  );

  const loadRunHistory = useCallback(async () => {
    const revision = ++historyRevisionRef.current;
    setHistoryLoading(true);
    try {
      const params = new URLSearchParams({
        language: lang,
        topicIndex: String(topicIndex),
      });
      const response = await fetch(`/api/run-history?${params}`, {
        headers: { Accept: "application/json" },
        cache: "no-store",
      });
      const data = await response.json() as {
        history?: RunHistoryItem[];
        error?: string;
      };
      if (!response.ok) throw new Error(data.error || "运行历史读取失败");
      if (revision !== historyRevisionRef.current) return;
      setRunHistory(data.history || []);
    } catch {
      if (revision !== historyRevisionRef.current) return;
      setRunHistory([]);
    } finally {
      if (revision === historyRevisionRef.current) setHistoryLoading(false);
    }
  }, [lang, topicIndex]);

  const updateCode = useCallback((nextCode: string) => {
    draftEditRevisionRef.current += 1;
    setCode(nextCode);
    onContextChange({ code: nextCode, stdin: stdinRef.current, output: outputRef.current });
  }, [onContextChange]);

  function cancelResetAction() {
    if (resetActionTimerRef.current) {
      clearTimeout(resetActionTimerRef.current);
      resetActionTimerRef.current = null;
    }
    if (resetAction !== "idle" || resetSnapshotRef.current) {
      setResetAction("idle");
      resetSnapshotRef.current = null;
    }
  }

  const updateOutput = useCallback((nextOutput: string, sourceCode = code) => {
    outputRef.current = nextOutput;
    setOutput(nextOutput);
    onContextChange({ code: sourceCode, stdin: stdinRef.current, output: nextOutput });
  }, [code, onContextChange]);

  const updateStdin = useCallback((nextStdin: string) => {
    stdinRef.current = nextStdin;
    setStdin(nextStdin);
    onContextChange({ code, stdin: nextStdin, output: outputRef.current });
  }, [code, onContextChange]);

  useEffect(() => {
    let active = true;
    const editRevisionAtLoad = 0;
    runAbortRef.current?.abort();
    runAbortRef.current = null;
    setRunningMode(null);
    setLastExecution(null);
    draftSaveRevisionRef.current += 1;
    if (draftTimerRef.current) clearTimeout(draftTimerRef.current);
    draftEditRevisionRef.current = editRevisionAtLoad;
    setDraftReadyKey("");
    setDraftStatus("正在读取草稿…");
    setCode(lesson.code);
    setCursorPosition({ line: 1, column: 1 });
    setSourceFileName(defaultSourceFileName(lang));
    if (resetActionTimerRef.current) clearTimeout(resetActionTimerRef.current);
    resetActionTimerRef.current = null;
    resetSnapshotRef.current = null;
    setResetAction("idle");
    stdinRef.current = "";
    setStdin("");
    const initialOutput = "终端已连接 · 等待输入";
    outputRef.current = initialOutput;
    setOutput(initialOutput);
    onContextChange({ code: lesson.code, stdin: "", output: initialOutput });

    const loadDraft = async () => {
      const importedCode = consumeCodeImport(lang, topicIndex);
      if (importedCode !== null) {
        if (!active) return;
        draftEditRevisionRef.current = 1;
        lastSavedCodeRef.current = lesson.code;
        setCode(importedCode);
        onContextChange({ code: importedCode, stdin: stdinRef.current, output: outputRef.current });
        setDraftStatus("已载入历史代码，正在保存为当前草稿…");
        setDraftReadyKey(draftKey);
        return;
      }
      let restoredCode = lesson.code;
      try {
        const params = new URLSearchParams({
          language: lang,
          topicIndex: String(topicIndex),
        });
        const response = await fetch(`/api/draft?${params}`, {
          headers: { Accept: "application/json" },
          cache: "no-store",
        });
        const data = await response.json() as {
          draft?: { code?: string } | null;
          error?: string;
        };
        if (!response.ok) throw new Error(data.error || "代码草稿读取失败");
        if (typeof data.draft?.code === "string") restoredCode = data.draft.code;
        if (!active) return;

        lastSavedCodeRef.current = restoredCode;
        // 如果读取期间用户已经开始输入，则保留用户的新内容，不让旧草稿覆盖编辑器。
        if (draftEditRevisionRef.current === editRevisionAtLoad) {
          setCode(restoredCode);
          onContextChange({ code: restoredCode, stdin: stdinRef.current, output: outputRef.current });
        }
        setDraftStatus(data.draft ? "代码草稿已恢复" : "代码草稿自动保存");
      } catch (error) {
        if (!active) return;
        lastSavedCodeRef.current = lesson.code;
        setDraftStatus(error instanceof Error ? error.message : "代码草稿暂未同步");
      } finally {
        if (active) setDraftReadyKey(draftKey);
      }
    };

    void loadDraft();
    return () => {
      active = false;
      runAbortRef.current?.abort();
      runAbortRef.current = null;
      historyRevisionRef.current += 1;
      analysisRevisionRef.current += 1;
    };
  }, [draftKey, lang, lesson, onContextChange, topicIndex]);

  useEffect(() => {
    // 草稿数据流：输入监听 → 500ms 防抖 → 服务端按“用户+语言+知识点”保存 → 状态渲染。
    if (draftReadyKey !== draftKey || code === lastSavedCodeRef.current) return;
    if (draftTimerRef.current) clearTimeout(draftTimerRef.current);

    const revision = ++draftSaveRevisionRef.current;
    setDraftStatus("正在保存代码草稿…");
    draftTimerRef.current = setTimeout(async () => {
      try {
        const response = await fetch("/api/draft", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ language: lang, topicIndex, code }),
        });
        const data = await response.json() as { saved?: boolean; error?: string };
        if (!response.ok) throw new Error(data.error || "代码草稿保存失败");
        if (revision !== draftSaveRevisionRef.current) return;
        lastSavedCodeRef.current = code;
        setDraftStatus("代码草稿已保存");
      } catch (error) {
        if (revision !== draftSaveRevisionRef.current) return;
        setDraftStatus(error instanceof Error ? error.message : "代码草稿暂未同步");
      }
    }, 500);

    return () => {
      if (draftTimerRef.current) clearTimeout(draftTimerRef.current);
    };
  }, [code, draftKey, draftReadyKey, lang, topicIndex]);

  useEffect(() => {
    void loadRunHistory();
  }, [loadRunHistory]);

  useEffect(() => () => {
    if (resetActionTimerRef.current) clearTimeout(resetActionTimerRef.current);
  }, []);

  useEffect(() => {
    if (!focusMode) return;

    const unlockScroll = lockBodyScroll();
    const exitOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !event.defaultPrevented && !event.isComposing) setFocusMode(false);
    };
    window.addEventListener("keydown", exitOnEscape);
    const focusFrame = window.requestAnimationFrame(() => editorRef.current?.focus());

    return () => {
      window.cancelAnimationFrame(focusFrame);
      unlockScroll();
      window.removeEventListener("keydown", exitOnEscape);
    };
  }, [focusMode]);

  useEffect(() => {
    // 数据流第 2 步：每次 code 变化都取消上一轮计时，重新开始 500ms 防抖。
    // 用户连续输入期间不会真正执行检测，因此不会浪费 CPU 或后端 API 配额。
    if (timerRef.current) clearTimeout(timerRef.current);
    const revision = ++analysisRevisionRef.current;
    updateOutput("● 已监听到输入\n  等待 500ms，输入暂停后自动检测…");

    timerRef.current = setTimeout(async () => {
      updateOutput("◌ 正在检测代码结构与常见问题…");

      // 数据流第 3 步：执行检测。这里保持异步接口形式，未来可直接替换成 fetch 或 WebWorker。
      const result = await Promise.resolve(inspectSourceCode(code, lang));

      // 如果检测期间用户又输入了内容，则丢弃这次旧结果，避免旧响应覆盖新代码。
      if (revision !== analysisRevisionRef.current) return;

      // 数据流第 4 步：写入 output 状态，React 只更新现有终端文本，不改变页面结构。
      updateOutput(formatInspection(result));
    }, 500);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [code, lang, updateOutput]);

  function handleCodeInput(event: React.ChangeEvent<HTMLTextAreaElement>) {
    cancelResetAction();
    // 数据流第 1 步：React onChange 对应文本框原生 input 事件，每次键入都同步最新代码。
    updateCode(event.target.value);
    updateCursorPosition(event.target);
  }

  function resetCode() {
    if (resetAction === "undo") {
      const snapshot = resetSnapshotRef.current;
      cancelResetAction();
      if (!snapshot) return;
      updateCode(snapshot.code);
      setSourceFileName(snapshot.fileName);
      setDraftStatus("已撤销重置，正在恢复原草稿…");
      window.requestAnimationFrame(() => {
        const editor = editorRef.current;
        if (!editor) return;
        editor.setSelectionRange(0, 0);
        updateCursorPosition(editor);
        editor.focus();
      });
      return;
    }

    if (code === lesson.code && sourceFileName === defaultSourceFileName(lang)) {
      cancelResetAction();
      setDraftStatus("当前已经是课程初始代码");
      return;
    }

    if (resetAction !== "confirm") {
      cancelResetAction();
      setResetAction("confirm");
      setDraftStatus("再次点击“确认重置”将恢复课程初始代码");
      resetActionTimerRef.current = setTimeout(() => {
        setResetAction("idle");
        setDraftStatus("已取消重置，当前代码保持不变");
        resetActionTimerRef.current = null;
      }, 5_000);
      return;
    }

    if (resetActionTimerRef.current) clearTimeout(resetActionTimerRef.current);
    resetSnapshotRef.current = { code, fileName: sourceFileName };
    updateCode(lesson.code);
    setSourceFileName(defaultSourceFileName(lang));
    setResetAction("undo");
    setDraftStatus("已重置，可在 10 秒内撤销");
    resetActionTimerRef.current = setTimeout(() => {
      setResetAction("idle");
      resetSnapshotRef.current = null;
      resetActionTimerRef.current = null;
    }, 10_000);
    window.requestAnimationFrame(() => {
      const editor = editorRef.current;
      if (!editor) return;
      editor.scrollTop = 0;
      editor.setSelectionRange(0, 0);
      if (lineNumbersRef.current) lineNumbersRef.current.scrollTop = 0;
      updateCursorPosition(editor);
      editor.focus();
    });
  }

  async function importSourceFile(event: React.ChangeEvent<HTMLInputElement>) {
    const input = event.currentTarget;
    const file = input.files?.[0];
    if (!file) return;

    try {
      const lowerName = file.name.toLocaleLowerCase();
      const validExtension = sourceFileExtensions[lang].some((extension) => lowerName.endsWith(extension));
      if (!validExtension) {
        throw new Error(`${lang} 支持 ${sourceFileExtensions[lang].join("、")} 文件`);
      }
      if (file.size > 64_000) {
        throw new Error("源码文件过大，请选择 64KB 以内的文本文件");
      }

      const importedCode = (await file.text()).replace(/\r\n/g, "\n");
      if (importedCode.includes("\u0000")) {
        throw new Error("无法导入二进制文件，请选择纯文本源码");
      }
      if (importedCode.length > MAX_SOURCE_FILE_CHARS) {
        throw new Error(`源码最多支持 ${MAX_SOURCE_FILE_CHARS} 个字符`);
      }

      cancelResetAction();
      updateCode(importedCode);
      setSourceFileName(file.name.slice(0, 80));
      setDraftStatus(`已导入 ${file.name}，等待自动保存…`);
      window.requestAnimationFrame(() => {
        const editor = editorRef.current;
        if (!editor) return;
        editor.scrollTop = 0;
        editor.setSelectionRange(0, 0);
        if (lineNumbersRef.current) lineNumbersRef.current.scrollTop = 0;
        updateCursorPosition(editor);
        editor.focus();
      });
    } catch (error) {
      setDraftStatus(error instanceof Error ? error.message : "源码文件导入失败");
    } finally {
      input.value = "";
    }
  }

  function downloadSourceFile() {
    const normalizedName = sourceFileName
      .replace(/[<>:"/\\|?*\u0000-\u001f]/g, "-")
      .replace(/^\.+/, "")
      .slice(0, 80) || defaultSourceFileName(lang);
    const blob = new Blob([code], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = normalizedName;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1_000);
    setDraftStatus(`已下载 ${normalizedName}`);
  }

  function updateCursorPosition(target = editorRef.current) {
    if (!target) return;
    const beforeCursor = target.value.slice(0, target.selectionStart);
    const linesBeforeCursor = beforeCursor.split("\n");
    setCursorPosition({
      line: linesBeforeCursor.length,
      column: (linesBeforeCursor.at(-1)?.length || 0) + 1,
    });
  }

  function syncEditorScroll(event: React.UIEvent<HTMLTextAreaElement>) {
    if (lineNumbersRef.current) {
      lineNumbersRef.current.scrollTop = event.currentTarget.scrollTop;
    }
    if (highlightRef.current) {
      highlightRef.current.scrollTop = event.currentTarget.scrollTop;
      highlightRef.current.scrollLeft = event.currentTarget.scrollLeft;
    }
  }

  function stopRun() {
    const activeController = runAbortRef.current;
    if (!activeController) return;
    activeController.abort();
    runAbortRef.current = null;
    setRunningMode(null);
    setLastExecution({ kind: "stopped" });
    updateOutput("■ 已手动停止本次运行\n\n代码与标准输入均已保留，可以修改后重新运行。");
  }

  function handleRunShortcut(event: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (!(event.ctrlKey || event.metaKey) || event.key !== "Enter") return;
    event.preventDefault();
    if (runningMode) {
      stopRun();
      return;
    }
    void runCode(event.shiftKey ? "judge" : "run");
  }

  function handleEditorKeyDown(event: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Escape") {
      leaveEditorRef.current = true;
      return;
    }
    if (event.key === "Tab" && leaveEditorRef.current) {
      leaveEditorRef.current = false;
      return;
    }
    leaveEditorRef.current = false;
    if (event.key !== "Tab") {
      handleRunShortcut(event);
      return;
    }

    event.preventDefault();
    cancelResetAction();
    const target = event.currentTarget;
    const selectionStart = target.selectionStart;
    const selectionEnd = target.selectionEnd;

    if (!event.shiftKey) {
      const indentation = "  ";
      const nextCode = `${code.slice(0, selectionStart)}${indentation}${code.slice(selectionEnd)}`;
      updateCode(nextCode);
      window.requestAnimationFrame(() => {
        const nextCursor = selectionStart + indentation.length;
        target.setSelectionRange(nextCursor, nextCursor);
        updateCursorPosition(target);
      });
      return;
    }

    const lineStart = code.lastIndexOf("\n", Math.max(0, selectionStart - 1)) + 1;
    const leadingWhitespace = code.slice(lineStart).match(/^(?: {1,2}|\t)/)?.[0] || "";
    if (!leadingWhitespace) return;

    const nextCode = `${code.slice(0, lineStart)}${code.slice(lineStart + leadingWhitespace.length)}`;
    updateCode(nextCode);
    window.requestAnimationFrame(() => {
      const nextCursor = Math.max(lineStart, selectionStart - leadingWhitespace.length);
      target.setSelectionRange(nextCursor, nextCursor);
      updateCursorPosition(target);
    });
  }

  async function runCode(mode: "run" | "judge" = "run") {
    // 主动运行时使尚未完成的自动检测失效，防止检测结果覆盖运行结果。
    analysisRevisionRef.current += 1;
    if (timerRef.current) clearTimeout(timerRef.current);
    runAbortRef.current?.abort();
    const controller = new AbortController();
    runAbortRef.current = controller;
    setRunningMode(mode);
    updateOutput(mode === "judge"
      ? "› 正在提交判题…\n› 正在运行隐藏测试并核对结果…"
      : "› 正在提交最新代码…\n› 正在隔离环境中编译并运行…");

    try {
      const response = await fetch("/api/run", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          language: lang,
          code,
          stdin,
          judge: mode === "judge",
          topicIndex,
        }),
      });
      const result = await response.json() as StudioRunResult & { error?: string };
      if (controller.signal.aborted || runAbortRef.current !== controller) return;
      if (!response.ok) throw new Error(result.error || "代码执行失败");
      setLastExecution({ kind: "result", result, code, stdin, mode });
      updateOutput(formatRunResult(result));
      if (
        result.completionSaved
        && result.judge
        && result.judge.passed === result.judge.total
      ) {
        onLessonCompleted(lang, topicIndex);
      }
      if (result.runRecorded) void loadRunHistory();
    } catch (error) {
      if (controller.signal.aborted || runAbortRef.current !== controller) return;
      if (error instanceof DOMException && error.name === "AbortError") return;
      const message = error instanceof Error ? error.message : "代码执行服务暂时不可用";
      setLastExecution({ kind: "error", message });
      updateOutput(`✕ 运行失败\n\n${message}`);
    } finally {
      if (runAbortRef.current === controller) {
        runAbortRef.current = null;
        setRunningMode(null);
      }
    }
  }

  const runStatus = labExecutionLabel(lastExecution, runningMode);
  const staleResult = lastExecution?.kind === "result" && (lastExecution.code !== code || (lastExecution.mode === "run" && lastExecution.stdin !== stdin));
  const terminalOutput = runningMode ? runningMode === "judge" ? "正在执行自动判题…" : "正在隔离环境中编译并运行…"
    : lastExecution?.kind === "result" ? labRunOutput(lastExecution.result)
    : lastExecution?.kind === "error" ? lastExecution.message
    : lastExecution?.kind === "stopped" ? "已手动停止本次运行。代码与标准输入均已保留。"
    : "运行代码或提交判题后，结果会显示在这里。";

  return (
    <section className={"studio-lab" + (focusMode ? " studio-lab--focus" : "")} id="lab" aria-labelledby={focusMode ? "studio-lab-editor-heading" : "studio-lab-title"}>
      <LabHero lang={lang} lesson={lesson} completedCount={completedCount} />
      <div className="studio-lab-grid">
        <LabProblem lang={lang} lesson={lesson} topicIndex={topicIndex} onBack={onBack} />
        <section className="studio-lab-card studio-lab-editor" aria-labelledby="studio-lab-editor-heading">
          <header className="studio-lab-editor-head">
            <h2 id="studio-lab-editor-heading"><span className="studio-lab-heading-icon"><LabIcon name="terminal" /></span>代码编辑器</h2>
            <div className="studio-lab-editor-tools">
              <select aria-label="选择编程语言" value={lang} onChange={(event) => setLang(event.target.value as Lang)}>
                {languageOrder.map((language) => <option key={language} value={language}>{language}</option>)}
              </select>
              <button type="button" className={"studio-lab-button" + (resetAction === "idle" ? "" : " studio-lab-reset-active")} onClick={resetCode}>
                <LabIcon name="reset" />{resetAction === "confirm" ? "确认重置" : resetAction === "undo" ? "撤销重置" : "重置代码"}
              </button>
              <button type="button" className="studio-lab-button" onClick={() => setFocusMode((current) => !current)} aria-pressed={focusMode}
                aria-label={focusMode ? "退出实训专注模式" : "进入实训专注模式"} title={focusMode ? "退出专注 (Esc)" : "专注模式"}>
                <LabIcon name={focusMode ? "shrink" : "expand"} />
              </button>
            </div>
          </header>
          <div className="studio-lab-editor-meta">
            <b title={sourceFileName}>{sourceFileName}</b>
            <div className="studio-lab-editor-tools">
              <input ref={sourceFileInputRef} type="file" accept={sourceFileExtensions[lang].join(",")} onChange={importSourceFile} hidden />
              <button type="button" className="studio-lab-button" onClick={() => sourceFileInputRef.current?.click()}><LabIcon name="upload" /> 导入</button>
              <button type="button" className="studio-lab-button" onClick={downloadSourceFile}><LabIcon name="download" /> 下载</button>
            </div>
          </div>
          <div className="studio-lab-code">
            <pre ref={lineNumbersRef} className="studio-lab-gutter" aria-hidden="true">{lineNumbers}{"\n"}</pre>
            <div className="studio-lab-code-field">
              <LabCodeHighlight code={code} lang={lang} viewportRef={highlightRef} />
              <textarea
                ref={editorRef}
                spellCheck={false}
                autoCapitalize="off"
                autoCorrect="off"
                wrap="off"
                value={code}
                onChange={handleCodeInput}
                onKeyDown={handleEditorKeyDown}
                onScroll={syncEditorScroll}
                onSelect={(event) => updateCursorPosition(event.currentTarget)}
                onBlur={() => { leaveEditorRef.current = false; }}
                aria-label="代码编辑器"
                aria-keyshortcuts="Tab Shift+Tab Control+Enter Meta+Enter Control+Shift+Enter Meta+Shift+Enter"
                aria-describedby="studio-lab-editor-help"
              />
            </div>
          </div>
          <div id="studio-lab-editor-help" className="studio-lab-editor-meta">
            <span>UTF-8 · 第 {cursorPosition.line} 行，第 {cursorPosition.column} 列</span><span>{code.split("\n").length} 行 · Esc 后按 Tab 离开</span>
          </div>
          <p className="studio-lab-draft" role="status">{draftStatus}</p>
          <footer className="studio-lab-actions">
            <button type="button" className="studio-lab-button studio-lab-run" onClick={() => runCode("run")} disabled={runningMode !== null} title="Ctrl/Cmd + Enter">
              <LabIcon name="play" /> {runningMode === "run" ? "运行中…" : "运行代码"}
            </button>
            <button type="button" className="studio-lab-button studio-lab-judge" onClick={() => runCode("judge")} disabled={runningMode !== null} title="Ctrl/Cmd + Shift + Enter">
              <LabIcon name="upload" /> {runningMode === "judge" ? "判题中…" : "提交答案"}
            </button>
            {runningMode && <button type="button" className="studio-lab-button" onClick={stopRun}><LabIcon name="stop" /> 停止</button>}
            <a className="studio-lab-button" href="/forum"><LabIcon name="forum" /> 讨论交流</a>
          </footer>
        </section>
        <aside className="studio-lab-results" aria-label="运行、判题与学习提示">
          <section className="studio-lab-card studio-lab-result-card" aria-labelledby="studio-lab-output">
            <header className="studio-lab-result-head">
              <h2 id="studio-lab-output"><span className="studio-lab-heading-icon studio-lab-green"><LabIcon name="play" /></span>运行结果</h2>
              <span className="studio-lab-status" data-tone={runStatus.tone} role="status">{runStatus.label}</span>
              <button type="button" className="studio-lab-button" onClick={() => { updateOutput(""); setLastExecution(null); }} disabled={!output && !lastExecution}>清空</button>
            </header>
            {staleResult && !runningMode && <p className="studio-lab-stale">代码或输入已修改，以下是上次执行结果。</p>}
            <pre className="studio-lab-output" aria-label="程序输出" tabIndex={0}>{terminalOutput}</pre>
            <details className="studio-lab-details studio-lab-stdin">
              <summary>程序标准输入{stdin && " · 已填写"}</summary>
              <label htmlFor="studio-lab-input">普通运行时可逐行提供输入；判题使用课程用例。</label>
              <textarea id="studio-lab-input" value={stdin}
                onChange={(event) => updateStdin(event.target.value)}
                onKeyDown={handleRunShortcut}
                placeholder={"每行输入一个值，例如：\nLin\n92"}
                aria-label="程序标准输入" spellCheck={false} maxLength={2000} />
              <button type="button" className="studio-lab-button" onClick={() => updateStdin("")} disabled={!stdin}>清空标准输入</button>
            </details>
            {!lastExecution && !runningMode && output && <details className="studio-lab-details">
              <summary>实时语法检查</summary><pre>{output}</pre>
            </details>}
            {lastExecution?.kind === "result" && !runningMode && <details className="studio-lab-details">
              <summary>查看执行详情</summary><pre>{formatRunResult(lastExecution.result)}</pre>
            </details>}
          </section>
          <LabEvaluation execution={lastExecution} running={runningMode !== null} example={lesson.output} stale={staleResult} />
          <LabGuide lesson={lesson} />
        </aside>
      </div>
      <details className="studio-lab-card studio-lab-history" aria-label="当前知识点运行历史">
        <summary>最近运行记录{runHistory.length > 0 ? " · " + runHistory.length + " 条" : ""}</summary>
        {historyLoading ? <p>正在读取运行记录…</p> : runHistory.length > 0 ? (
          <div className="studio-lab-history-list">
            {runHistory.map((item) => <button type="button" className="studio-lab-button studio-lab-history-row" key={item.id}
              aria-label={`查看第 ${item.id} 条运行代码`}
              onClick={() => setCodeViewerRequest({ kind: "run", id: item.id, language: lang, topicIndex })}>
              <span className="studio-lab-status" data-tone={item.statusId === 3 ? "ok" : "error"}>{item.statusDescription}</span>
              <b>{item.mode === "judge" ? "自动判题" : "普通运行"}</b>
              {item.mode === "judge" && item.totalTests != null && <span>{item.passedTests}/{item.totalTests} 通过</span>}
              {item.durationMs != null && <span>{item.durationMs} ms</span>}
              {item.memoryKb != null && <span>{Math.max(1, Math.round(item.memoryKb / 1024))} MB</span>}
              <span>{item.codeAvailable ? "查看源码" : "旧记录无源码"}</span>
              <time dateTime={item.createdAt}>{formatRunHistoryTime(item.createdAt)}</time>
            </button>)}
          </div>
        ) : <p>还没有运行记录，完成一次运行后会显示在这里。</p>}
      </details>
      <CodeViewerDialog request={codeViewerRequest} onClose={() => setCodeViewerRequest(null)} />
    </section>
  );
}

const StableSandbox = memo(Sandbox);

export default StableSandbox;
