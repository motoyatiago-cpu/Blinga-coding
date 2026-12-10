"use client";

import { memo, type RefObject } from "react";
import Image from "next/image";
import type { CourseLesson, Lang } from "../data/course-content";
import { buildCourseUrl } from "./course-links";
import "./studio-lab.css";

const icons = {
  terminal: "M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM7 9l3 3-3 3m6 0h4",
  book: "M12 6c-3-2-6-2-9-1v13c3-1 6-1 9 1m0-13c3-2 6-2 9-1v13c-3-1-6-1-9 1m0-13v13",
  layers: "m12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5",
  check: "m5 12 4 4L19 6",
  trophy: "M8 4h8v6a4 4 0 0 1-8 0V4ZM8 6H4v2a4 4 0 0 0 4 4m8-6h4v2a4 4 0 0 1-4 4m-4 2v5m-4 1h8",
  task: "M9 5H6a2 2 0 0 0-2 2v13h16V7a2 2 0 0 0-2-2h-3m-6 0V3h6v4H9V5Zm0 9 2 2 4-4",
  bulb: "M9 18h6m-5 3h4m-5-6a5 5 0 1 1 6 0v1H9v-1zM12 2v1M3 9h1m16 0h1",
  back: "m12 5-7 7 7 7m-7-7h14",
  expand: "M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5",
  shrink: "M4 9h5V4m6 0v5h5M9 20v-5H4m11 5v-5h5",
  reset: "M4 12a8 8 0 1 1 2.4 5.7M4 6v6h6",
  play: "M7 4v16l14-8-14-8z",
  stop: "M6 6h12v12H6z",
  upload: "M12 16V4m-5 5 5-5 5 5M4 16v4h16v-4",
  download: "M12 4v12m-5-5 5 5 5-5M4 16v4h16v-4",
  forum: "M20 11.5a7.5 7.5 0 0 1-7.5 7.5c-1 0-2-.2-3-.6L4 20l1.7-4.4a7.5 7.5 0 1 1 14.3-4.1Z",
  history: "M4 12a8 8 0 1 1 2.3 5.7M4 5v7h7m1-4v4l3 2",
} as const;

export function LabIcon({ name }: { name: keyof typeof icons }) {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={icons[name]} /></svg>;
}

export type StudioRunResult = {
  status: { id: number; description: string };
  stdout: string;
  stderr: string;
  compileOutput: string;
  message: string;
  time: string | null;
  memory: number | null;
  exitCode: number | null;
  completionSaved?: boolean;
  runRecorded?: boolean;
  judge?: {
    passed: number;
    total: number;
    tests: Array<{ name: string; passed: boolean; expected?: string; actual?: string }>;
  };
};

export type LabExecution =
  | { kind: "result"; result: StudioRunResult; code: string; stdin: string; mode: "run" | "judge" }
  | { kind: "error"; message: string }
  | { kind: "stopped" };

export function LabHero({ lang, lesson, completedCount }: { lang: Lang; lesson: CourseLesson; completedCount?: number }) {
  return (
    <header className="studio-lab-hero">
      <div className="studio-lab-intro">
        <p><LabIcon name="terminal" /> 编程学习 · 动手实践</p>
        <h1 id="studio-lab-title">在线实训</h1>
        <p>动手编程、即时运行、自动判题，<br className="studio-lab-desktop-break" />在实战中巩固所学知识。</p>
      </div>
      <div className="studio-lab-hero-art" aria-hidden="true"><Image src="/pastel-coding-hero.webp" width={1152} height={768} unoptimized alt="" /></div>
      <dl className="studio-lab-stats">
        <div><dt><LabIcon name="task" /> 本节练习</dt><dd>{lesson.exercises.length}<span> 项</span></dd></div>
        <div><dt><LabIcon name="trophy" /> {lang} 已完成</dt><dd>{completedCount ?? "—"}<span> / {lesson.topics.length} 节</span></dd></div>
      </dl>
    </header>
  );
}

export function LabProblem({ lang, lesson, topicIndex, onBack }: { lang: Lang; lesson: CourseLesson; topicIndex: number; onBack?: () => void }) {
  const exercise = lesson.exercises[0];
  return (
    <aside className="studio-lab-card studio-lab-problem" aria-label="实训题目">
      <a className="studio-lab-button studio-lab-back" href={buildCourseUrl(lang, topicIndex, "learn")} onClick={onBack ? (event) => {
        if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
        event.preventDefault();
        onBack();
      } : undefined}><LabIcon name="back" /> 返回课程</a>
      <h2><span className="studio-lab-heading-icon studio-lab-rose"><LabIcon name="task" /></span>{exercise?.title || lesson.topic}</h2>
      <ul className="studio-lab-chips" aria-label="题目标签"><li>{exercise?.level ?? "课程实训"}</li><li>{lang}</li><li>{lesson.topic}</li></ul>
      <div className="studio-lab-problem-section">
        <h3><LabIcon name="book" /> 题目描述</h3>
        <p>{exercise?.prompt || lesson.desc}</p>
      </div>
      <div className="studio-lab-problem-section">
        <h3><LabIcon name="terminal" /> 输入与输出示例</h3>
        <dl className="studio-lab-example">
          <dt>示例输入</dt><dd>{lesson.judge.stdin ? <pre>{lesson.judge.stdin.trimEnd()}</pre> : "无需标准输入"}</dd>
          <dt>示例输出</dt><dd><pre>{lesson.output}</pre></dd>
        </dl>
      </div>
      {exercise?.verification && <div className="studio-lab-problem-section">
        <h3><LabIcon name="check" /> 验证要求</h3><p>{exercise.verification}</p>
      </div>}
      <div className="studio-lab-problem-section">
        <h3><LabIcon name="layers" /> 相关知识点</h3>
        <ul className="studio-lab-chips">{lesson.concepts.map((concept) => <li key={concept.title}>{concept.title}</li>)}</ul>
      </div>
      {lesson.exercises.length > 1 && <details className="studio-lab-details">
        <summary>拓展练习</summary>
        {lesson.exercises.slice(1).map((item) => <div className="studio-lab-extra" key={item.title}>
          <b>{item.level} · {item.title}</b><p>{item.prompt}</p><p>{item.verification}</p>
        </div>)}
      </details>}
    </aside>
  );
}

const keywords = new Set("abstract and as assert async await bool boolean break byte case catch char class const continue def default defer del do double elif else enum except export extends false final finally float for from func function go if implements import in int interface is lambda let long map match new nil None not null or package pass private protected public raise range return select self short static str struct super switch synchronized this throw throws true True False try type typeof unsigned using var virtual void while with yield".split(" "));
const baseTokens = /("""[\s\S]*?(?:"""|$)|'''[\s\S]*?(?:'''|$)|"(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?|`(?:\\.|[^`\\])*`?)|(\b(?:0[xX][\da-fA-F]+|\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)\b)|(\b[A-Za-z_$][\w$]*\b)/.source;

export const LabCodeHighlight = memo(function LabCodeHighlight({ code, lang, viewportRef }: { code: string; lang: Lang; viewportRef: RefObject<HTMLDivElement | null> }) {
  const comments = lang === "Python" ? /(#[^\n]*)/ : /(\/\/[^\n]*|\/\*[\s\S]*?(?:\*\/|$))/;
  const tokens = code.matchAll(new RegExp(`${comments.source}|${baseTokens}`, "g"));
  const pieces = [];
  let cursor = 0;
  for (const match of tokens) {
    const offset = match.index ?? 0;
    const raw = match[0];
    if (offset > cursor) pieces.push(code.slice(cursor, offset));
    const [, comment, string, number, word] = match;
    const color = comment ? "comment" : string ? "string" : number ? "number" : word && keywords.has(word) ? "keyword" : undefined;
    pieces.push(color ? <span className={`studio-lab-token-${color}`} key={offset}>{raw}</span> : raw);
    cursor = offset + raw.length;
  }
  pieces.push(code.slice(cursor), "\n");
  return <div className="studio-lab-highlight" ref={viewportRef} aria-hidden="true"><pre>{pieces}</pre></div>;
});

const failureLabels: Record<number, string> = {
  4: "答案错误", 5: "运行超时", 6: "编译错误",
  7: "运行错误", 8: "运行错误", 9: "运行错误", 10: "运行错误",
  11: "运行错误", 12: "运行错误", 13: "执行服务错误", 14: "无法执行",
};

export function labExecutionLabel(execution: LabExecution | null, mode: "run" | "judge" | null) {
  if (mode) return { label: mode === "judge" ? "判题中…" : "运行中…", tone: "busy" };
  if (execution?.kind === "stopped") return { label: "已停止", tone: "idle" };
  if (execution?.kind === "error") return { label: "运行失败", tone: "error" };
  if (execution?.kind === "result") {
    const { result } = execution;
    return result.status.id === 3
      ? { label: "运行成功", tone: "ok" }
      : { label: failureLabels[result.status.id] || result.status.description || "运行失败", tone: "error" };
  }
  return { label: "等待运行", tone: "idle" };
}

export function labRunOutput(result: StudioRunResult): string {
  const chunks: string[] = [];
  if (result.stdout) chunks.push(result.stdout.trimEnd() || "（仅空白字符）");
  if (result.compileOutput.trim()) chunks.push(`编译器输出：\n${result.compileOutput.trimEnd()}`);
  if (result.stderr.trim()) chunks.push(`错误输出：\n${result.stderr.trimEnd()}`);
  if (result.message.trim()) chunks.push(`运行信息：\n${result.message.trimEnd()}`);
  return chunks.join("\n\n") || (result.status.id === 3 ? "程序正常结束，没有标准输出。" : (failureLabels[result.status.id] || result.status.description || "运行失败"));
}

export function LabEvaluation({ execution, running, example, stale }: { execution: LabExecution | null; running: boolean; example: string; stale: boolean }) {
  const result = execution?.kind === "result" && !running ? execution.result : null;
  const judge = result?.judge;
  const time = result?.time == null ? null : Number(result.time);
  const memory = result?.memory;
  return <>
    <section className="studio-lab-card studio-lab-result-card" aria-labelledby="studio-lab-tests">
      <h2 id="studio-lab-tests"><span className="studio-lab-heading-icon studio-lab-green"><LabIcon name="task" /></span>判题检查 {judge && <small>（共 {judge.total} 项）</small>}</h2>
      {judge ? <ol className="studio-lab-checks">{judge.tests.map((test, index) => <li key={`${index}-${test.name}`}>
        <div><span>{test.name}</span><b data-tone={test.passed ? "ok" : "error"}>{test.passed ? "通过" : "未通过"}</b></div>
        {test.expected !== undefined && <dl className="studio-lab-comparison"><div><dt>预期输出</dt><dd><pre>{test.expected || "（空）"}</pre></dd></div><div><dt>实际输出</dt><dd><pre>{test.actual || "（空）"}</pre></dd></div></dl>}
      </li>)}</ol> : <div className="studio-lab-expected"><p>{running ? "等待执行服务返回。" : "提交判题后显示服务端检查结果。"}</p><details className="studio-lab-details"><summary>查看示例输出</summary><pre>{example}</pre></details></div>}
    </section>
    <section className="studio-lab-card studio-lab-result-card" aria-labelledby="studio-lab-verdict">
      <h2 id="studio-lab-verdict"><span className="studio-lab-heading-icon studio-lab-amber"><LabIcon name="trophy" /></span>判题状态</h2>
      <div className="studio-lab-verdict" data-tone={judge ? judge.passed === judge.total ? "ok" : "error" : "idle"} aria-live="polite">
        <strong>{running ? "执行中" : judge ? judge.passed === judge.total ? "通过" : "未通过" : "尚无判题结果"}</strong>
        {judge && <span>{judge.passed} / {judge.total} 项通过{stale ? " · 上次提交" : judge.passed === judge.total && result?.completionSaved ? " · 已保存学习进度" : judge.passed === judge.total ? " · 完成状态暂未同步" : ""}</span>}
      </div>
      {result && <dl className="studio-lab-metrics">
        <div><dt>运行时间</dt><dd>{time !== null && Number.isFinite(time) ? `${Math.round(time * 1000)} ms` : "未返回"}</dd></div>
        <div><dt>内存占用</dt><dd>{memory != null ? `${(memory / 1024).toFixed(1)} MB` : "未返回"}</dd></div>
      </dl>}
    </section>
  </>;
}

export function LabGuide({ lesson }: { lesson: CourseLesson }) {
  return <section className="studio-lab-card studio-lab-result-card studio-lab-guide" aria-labelledby="studio-lab-guide">
    <h2 id="studio-lab-guide"><span className="studio-lab-heading-icon studio-lab-amber"><LabIcon name="bulb" /></span>学习提示</h2>
    <ul>{lesson.debugging.map((tip) => <li key={tip}>{tip}</li>)}</ul>
    <details className="studio-lab-details"><summary>查看本节参考代码</summary><pre>{lesson.code}</pre></details>
  </section>;
}
