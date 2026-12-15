"use client";

import dynamic from "next/dynamic";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import AiAssistantIcon from "./ai-assistant-icons";
import { useProgressSync } from "./use-progress-sync";
import type { LearningProgress } from "./progress-sync";
import type { SandboxContext } from "./studio-sandbox";
import { MAX_SOURCE_FILE_CHARS } from "./source-limits";
import StudioHome, { type StudioCompletionState } from "./studio-home";
import StudioNavigation, { followStudioViewLink } from "./studio-navigation";
import { DeepLesson, StudioChapterRail, StudioLearningAside, StudioLessonHeader } from "./studio-reading";
import { OPEN_AI_ASSISTANT_EVENT } from "./ai-assistant-events";
import { buildCourseUrl, courseTopicIndex, courseTopicNumber } from "./course-links";
import type { KnowledgeGraphProps } from "./knowledge-graph";
import { useDraggableAiPanel } from "./use-draggable-ai-panel";
import { lockBodyScroll } from "./body-scroll-lock";
import "./studio-search.css";
import {
  curriculum,
  lessons,
  normalizeCourseTopics,
  type Lang,
} from "../data/course-content";
import { isCourseLanguage, languageOrder } from "../data/languages";

type WorkspaceView = "learn" | "lab" | "map" | "notes";
const MarkdownAnswer = dynamic(() => import("./ai-markdown"));

// The initial static greeting has no markdown; defer the parser until the first real answer.
function AiMarkdown({ text }: { text: string }) {
  return text === INITIAL_CHAT_MESSAGE.text
    ? <div className="ai-markdown"><p>{text}</p></div>
    : <MarkdownAnswer text={text} />;
}
type LessonCompletion = {
  language: string;
  topicIndex: number;
  passedTests: number;
  totalTests: number;
  completedAt: string;
};
type AiResponse = {
  answer: string;
};
type SpeechRecognitionResultEventLike = {
  results: ArrayLike<ArrayLike<{ transcript: string }>>;
};
type SpeechRecognitionLike = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: SpeechRecognitionResultEventLike) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
};
type SpeechRecognitionConstructor = new () => SpeechRecognitionLike;

const INITIAL_CHAT_MESSAGE = {
  role: "ai",
  text: "你好，我已读取当前课程。可以让我解释知识点、分析报错或优化代码。",
};

const workspaceViews: Array<{ id: WorkspaceView; label: string; description: string }> = [
  { id: "learn", label: "学习", description: "概念与示例" },
  { id: "lab", label: "练习", description: "编写与运行" },
  { id: "map", label: "图谱", description: "梳理知识" },
  { id: "notes", label: "笔记", description: "记录复习" },
];

function workspaceViewFromHash(hash: string): WorkspaceView {
  const requestedView = hash.replace(/^#/, "") as WorkspaceView;
  return workspaceViews.some((view) => view.id === requestedView) ? requestedView : "learn";
}

type CourseSearchItem = {
  language: Lang;
  topicIndex: number;
  topicLabel: string;
  title: string;
  kicker: string;
  description: string;
  searchText: string;
};

let cachedSearchIndex: CourseSearchItem[] | undefined;

function getCourseSearchIndex() {
  if (cachedSearchIndex) return cachedSearchIndex;
  const courseSearchIndex: CourseSearchItem[] = (Object.keys(curriculum) as Lang[]).flatMap(
    (language) => curriculum[language].lessons.map((course, topicIndex) => {
      const topicLabel = lessons[language].topics[topicIndex];
      const guide = curriculum[language].guides[topicIndex];
      return {
        language,
        topicIndex,
        topicLabel,
        title: course.title,
        kicker: course.kicker,
        description: course.desc,
        searchText: [
          language,
          topicLabel,
          course.title,
          course.kicker,
          course.desc,
          ...course.objectives,
          ...course.prerequisites,
          course.mentalModel,
          ...course.concepts.flatMap((concept) => [concept.title, concept.text]),
          ...course.commonErrors.flatMap((error) => [error.title, error.symptom, error.fix]),
          ...course.exercises.flatMap((exercise) => [exercise.level, exercise.title, exercise.prompt]),
          ...course.summaryPoints,
          guide.summary,
          ...guide.principles.flatMap((principle) => [principle.title, principle.text]),
          ...guide.pitfalls.flatMap((pitfall) => [pitfall.title, pitfall.wrong, pitfall.right]),
        ].join(" ").toLocaleLowerCase(),
      };
    }),
  );
  cachedSearchIndex = courseSearchIndex;
  return courseSearchIndex;
}

function findCourseMatches(query: string): CourseSearchItem[] {
  const normalizedQuery = query.trim().toLocaleLowerCase();
  if (!normalizedQuery) return [];

  const terms = normalizedQuery.split(/\s+/).filter(Boolean);
  return getCourseSearchIndex()
    .filter((item) => terms.every((term) => item.searchText.includes(term)))
    .map((item) => {
      const title = item.title.toLocaleLowerCase();
      const topic = item.topicLabel.toLocaleLowerCase();
      const language = item.language.toLocaleLowerCase();
      const score =
        (title.includes(normalizedQuery) ? 8 : 0) +
        (topic.includes(normalizedQuery) ? 6 : 0) +
        (language.includes(normalizedQuery) ? 4 : 0) +
        (item.description.toLocaleLowerCase().includes(normalizedQuery) ? 2 : 0);
      return { item, score };
    })
    .sort((left, right) => right.score - left.score || left.item.topicIndex - right.item.topicIndex)
    .slice(0, 6)
    .map(({ item }) => item);
}

const StableSandbox = dynamic(() => import("./studio-sandbox"), { ssr: false });

function KnowledgeGraphLoading() {
  return (
    <section className="feature-section" id="map" aria-labelledby="studio-graph-loading-title" aria-busy="true">
      <div className="section-heading"><div><h2 id="studio-graph-loading-title">动态知识图谱</h2></div></div>
      <div className="graph-shell graph-module-loading glass" role="status">正在加载知识图谱…</div>
    </section>
  );
}

const DynamicKnowledgeGraph = dynamic<KnowledgeGraphProps>(
  () => import("./knowledge-graph"),
  { ssr: false, loading: KnowledgeGraphLoading },
);

function LessonNotes({
  lang,
  topicIndex,
  lessonTitle,
  onBack,
}: {
  lang: Lang;
  topicIndex: number;
  lessonTitle: string;
  onBack: () => void;
}) {
  const [content, setContent] = useState("");
  const [ready, setReady] = useState(false);
  const [status, setStatus] = useState("");
  const savedContentRef = useRef("");

  useEffect(() => {
    const controller = new AbortController();

    const loadNote = async () => {
      try {
        const params = new URLSearchParams({
          language: lang,
          topicIndex: String(topicIndex),
        });
        const response = await fetch(`/api/notes?${params}`, {
          headers: { Accept: "application/json" },
          cache: "no-store",
          signal: controller.signal,
        });
        const data = await response.json() as {
          note?: { content: string; updatedAt: string } | null;
          error?: string;
        };
        if (!response.ok) throw new Error(data.error || "学习笔记读取失败");

        const restoredContent = data.note?.content || "";
        savedContentRef.current = restoredContent;
        setContent(restoredContent);
        setStatus("");
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return;
        setStatus(error instanceof Error ? error.message : "学习笔记暂未同步");
      } finally {
        if (!controller.signal.aborted) setReady(true);
      }
    };

    void loadNote();
    return () => controller.abort();
  }, [lang, topicIndex]);

  useEffect(() => {
    if (!ready || content === savedContentRef.current) return;

    setStatus("");
    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      try {
        const response = await fetch("/api/notes", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ language: lang, topicIndex, content }),
          signal: controller.signal,
        });
        const data = await response.json() as { saved?: boolean; error?: string };
        if (!response.ok) throw new Error(data.error || "学习笔记保存失败");
        savedContentRef.current = content;
        setStatus("");
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return;
        setStatus(error instanceof Error ? error.message : "学习笔记暂未同步");
      }
    }, 500);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [content, lang, ready, topicIndex]);

  return (
    <section className="lesson-notes glass" id="notes" aria-labelledby="lesson-notes-title">
      <div className="lesson-notes-head">
        <div>
          <h2 id="lesson-notes-title">我的学习笔记</h2>
          <a className="studio-reader-return" href={buildCourseUrl(lang, topicIndex)} onClick={(event) => followStudioViewLink(event, onBack)}>返回课程</a>
        </div>
        {/(失败|错误|暂未|不可用)/.test(status) && (
          <div className="lesson-notes-error" role="status">{status}</div>
        )}
      </div>
      <textarea
        value={content}
        maxLength={8000}
        disabled={!ready}
        onChange={(event) => setContent(event.target.value)}
        placeholder={"记录你对本节知识点的理解、易错点和复习结论…\n\n建议结构：\n1. 核心概念\n2. 容易犯的错误\n3. 我自己的代码示例"}
        aria-label={`${lessonTitle}学习笔记`}
      />
    </section>
  );
}

export default function Home({ initialWelcome = false, initialLanguage = "Python", initialTopic = null }: { initialWelcome?: boolean; initialLanguage?: Lang; initialTopic?: string | null }) {
  const [showWelcome, setShowWelcome] = useState(initialWelcome);
  const [lang, setLang] = useState<Lang>(initialLanguage);
  const [topicByLang, setTopicByLang] = useState<Record<Lang, number>>(() =>
    normalizeCourseTopics({ Python: 3, [initialLanguage]: courseTopicIndex(initialTopic, lessons[initialLanguage].topics.length) ?? (initialLanguage === "Python" ? 3 : 0) }));
  const [activeView, setActiveView] = useState<WorkspaceView>("learn");
  const [openedViews, setOpenedViews] = useState<WorkspaceView[]>(["learn"]);
  const localSelections = useRef<Partial<Record<Lang, number>>>({});
  const [completedTopics, setCompletedTopics] = useState<Record<string, number[]>>({});
  const [completionFeed, setCompletionFeed] = useState<LessonCompletion[]>([]);
  const [completionState, setCompletionState] = useState<StudioCompletionState>("loading");
  const [completionRevision, setCompletionRevision] = useState(0);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResult, setSearchResult] = useState<AiResponse | null>(null);
  const [searchStatus, setSearchStatus] = useState("");
  const [searchBusy, setSearchBusy] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([{ ...INITIAL_CHAT_MESSAGE }]);
  const [aiBusy, setAiBusy] = useState(false);
  const [chatActionStatus, setChatActionStatus] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [sandboxContext, setSandboxContext] = useState<SandboxContext>({
    code: lessons.Python.code,
    stdin: "",
    output: "终端已连接 · 等待输入",
  });
  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchTriggerRef = useRef<HTMLButtonElement>(null);
  const searchDialogRef = useRef<HTMLDivElement>(null);
  const searchReturnFocusRef = useRef<HTMLElement | null>(null);
  const searchRequestRef = useRef(0);
  const searchAbortRef = useRef<AbortController | null>(null);
  const chatAbortRef = useRef<AbortController | null>(null);
  const chatRequestRef = useRef(0);
  const chatHistoryRef = useRef<Array<{ role: "user" | "assistant"; content: string }>>([]);
  const chatMessagesRef = useRef<HTMLDivElement>(null);
  const chatFileInputRef = useRef<HTMLInputElement>(null);
  const chatStatusTimerRef = useRef<number | null>(null);
  const speechRecognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const {
    panelRef: chatPanelRef,
    interaction: chatPanelInteraction,
    resetLayout: resetChatPanelLayout,
    dragHandleProps: chatDragHandleProps,
    resizeHandleProps: chatResizeHandleProps,
  } = useDraggableAiPanel(chatOpen);
  const syncSandboxContext = useCallback((context: SandboxContext) => {
    setSandboxContext(context);
  }, []);
  const markLessonCompleted = useCallback((language: Lang, topicIndex: number) => {
    setCompletedTopics((current) => {
      const existing = current[language] || [];
      if (existing.includes(topicIndex)) return current;
      return {
        ...current,
        [language]: [...existing, topicIndex].sort((left, right) => left - right),
      };
    });
    setCompletionRevision((revision) => revision + 1);
  }, []);
  const selectedTopicIndex = topicByLang[lang];
  const baseLesson = lessons[lang];
  const isFirstTopic = selectedTopicIndex === 0;
  const isLastTopic = selectedTopicIndex === baseLesson.topics.length - 1;
  const lesson = useMemo(
    () => curriculum[lang].lessons[selectedTopicIndex],
    [lang, selectedTopicIndex],
  );
  const completedForCurrentLanguage = completedTopics[lang] || [];
  const currentTopicCompleted = completedForCurrentLanguage.includes(selectedTopicIndex);
  const courseMatches = useMemo(() => findCourseMatches(searchQuery), [searchQuery]);

  const openSearch = useCallback(() => {
    if (searchOpen) {
      searchInputRef.current?.focus({ preventScroll: true });
      return;
    }
    searchReturnFocusRef.current = document.activeElement instanceof HTMLElement
      && document.activeElement !== document.body
      ? document.activeElement
      : searchTriggerRef.current;
    setSearchOpen(true);
  }, [searchOpen]);

  const closeSearch = useCallback((destination: "opener" | "lesson" = "opener") => {
    setSearchOpen(false);
    window.requestAnimationFrame(() => {
      const target = destination === "lesson" ? document.getElementById("learn") : searchReturnFocusRef.current;
      if (target?.isConnected && !target.closest("[hidden],[inert]")) target.focus({ preventScroll: true });
      else searchTriggerRef.current?.focus({ preventScroll: true });
    });
  }, []);

  const navigateToWorkspaceView = useCallback((nextView: WorkspaceView) => {
    setActiveView(nextView);
    setOpenedViews((current) => current.includes(nextView) ? current : [...current, nextView]);
    const nextUrl = new URL(window.location.href);
    nextUrl.hash = nextView;
    if (nextUrl.href !== window.location.href) window.history.pushState(window.history.state, "", `${nextUrl.pathname}${nextUrl.search}${nextUrl.hash}`);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  function handleSearchDialogKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.nativeEvent.isComposing) return;
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      closeSearch();
      return;
    }
    if (event.key !== "Tab") return;

    const focusable = Array.from(searchDialogRef.current?.querySelectorAll<HTMLElement>(
      'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
    ) || []).filter((element) => !element.closest("[hidden],[inert]") && element.getClientRects().length > 0);
    const first = focusable[0];
    const last = focusable.at(-1);
    if (!first || !last) return;

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  const navigateToCourse = useCallback((nextLanguage: Lang, nextTopicIndex: number, fromSearch = false, nextView: WorkspaceView = "learn") => {
    const safeTopicIndex = Math.max(
      0,
      Math.min(lessons[nextLanguage].topics.length - 1, nextTopicIndex),
    );
    const isSameCourse = nextLanguage === lang && safeTopicIndex === selectedTopicIndex;

    localSelections.current[nextLanguage] = safeTopicIndex;
    setLang(nextLanguage);
    setShowWelcome(false);
    setTopicByLang((current) => ({ ...current, [nextLanguage]: safeTopicIndex }));
    setActiveView(nextView);
    setOpenedViews((current) => current.includes(nextView) ? current : [...current, nextView]);
    if (fromSearch) {
      closeSearch("lesson");
      setSearchResult(null);
      setSearchStatus("");
    }
    const nextUrl = buildCourseUrl(nextLanguage, safeTopicIndex, nextView);
    if (!isSameCourse || `${window.location.pathname}${window.location.search}${window.location.hash}` !== nextUrl) {
      window.history.pushState(
        { lang: nextLanguage, topic: courseTopicNumber(safeTopicIndex) },
        "",
        nextUrl,
      );
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [closeSearch, lang, selectedTopicIndex]);

  const selectSandboxLanguage = useCallback((language: Lang) => {
    navigateToCourse(language, topicByLang[language], false, "lab");
  }, [navigateToCourse, topicByLang]);

  function navigateToTopic(nextTopicIndex: number) {
    navigateToCourse(lang, nextTopicIndex);
  }

  function updateSearchQuery(value: string) {
    searchAbortRef.current?.abort();
    searchRequestRef.current += 1;
    setSearchQuery(value);
    setSearchResult(null);
    setSearchStatus("");
    setSearchBusy(false);
  }

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.isComposing) return;
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        if (document.querySelector('.code-viewer-dialog[aria-modal="true"]')) return;
        event.preventDefault();
        openSearch();
      }
      if (event.key === "Escape" && searchOpen) {
        event.preventDefault();
        closeSearch();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeSearch, openSearch, searchOpen]);

  useEffect(() => {
    const openAssistant = (event: Event) => {
      event.preventDefault();
      setChatOpen(true);
    };
    window.addEventListener(OPEN_AI_ASSISTANT_EVENT, openAssistant);

    const params = new URLSearchParams(window.location.search);
    if (params.get("assistant") === "open") {
      setChatOpen(true);
      params.delete("assistant");
      const query = params.toString();
      window.history.replaceState(
        window.history.state,
        "",
        `${window.location.pathname}${query ? `?${query}` : ""}${window.location.hash}`,
      );
    }

    return () => window.removeEventListener(OPEN_AI_ASSISTANT_EVENT, openAssistant);
  }, []);

  useEffect(() => {
    if (!searchOpen) return;
    const unlockScroll = lockBodyScroll();
    const frame = window.requestAnimationFrame(() => searchInputRef.current?.focus());
    return () => {
      window.cancelAnimationFrame(frame);
      unlockScroll();
    };
  }, [searchOpen]);

  useEffect(() => {
    const syncViewFromHash = () => {
      const nextView = workspaceViewFromHash(window.location.hash);
      setActiveView(nextView);
      setOpenedViews((current) => current.includes(nextView) ? current : [...current, nextView]);
      const hasView = workspaceViews.some((view) => window.location.hash === `#${view.id}`);
      setShowWelcome(!hasView && !new URLSearchParams(window.location.search).has("lang"));
    };
    syncViewFromHash();
    window.addEventListener("hashchange", syncViewFromHash);
    window.addEventListener("popstate", syncViewFromHash);
    return () => {
      window.removeEventListener("hashchange", syncViewFromHash);
      window.removeEventListener("popstate", syncViewFromHash);
    };
  }, []);

  useEffect(() => {
    if (openedViews.includes("lab")) return;
    setSandboxContext({ code: lesson.code, stdin: "", output: "终端已连接 · 等待输入" });
  }, [lesson, openedViews]);

  useEffect(() => {
    if (!chatOpen) return;
    const frame = window.requestAnimationFrame(() => {
      const container = chatMessagesRef.current;
      if (container) {
        container.scrollTo({ top: container.scrollHeight, behavior: "smooth" });
      }
    });
    return () => window.cancelAnimationFrame(frame);
  }, [aiBusy, chatOpen, messages]);

  useEffect(() => () => {
    searchAbortRef.current?.abort();
    chatAbortRef.current?.abort();
    speechRecognitionRef.current?.stop();
    if (chatStatusTimerRef.current !== null) {
      window.clearTimeout(chatStatusTimerRef.current);
    }
  }, []);

  const readCourseFromUrl = useCallback((progress?: LearningProgress | null) => {
    const params = new URLSearchParams(window.location.search);
    const requestedLanguage = params.get("lang") as Lang | null;
    const requestedTopicNumber = params.get("topic");
    const hasRequestedLanguage = isCourseLanguage(requestedLanguage);
    const nextLanguage = hasRequestedLanguage
      ? requestedLanguage as Lang
      : isCourseLanguage(progress?.activeLanguage) ? progress.activeLanguage : undefined;

    if (progress) {
      setTopicByLang({ ...normalizeCourseTopics(progress.topics), ...localSelections.current });
    }
    if (nextLanguage) {
      setLang(nextLanguage);
      if (hasRequestedLanguage) {
        const safeTopic = courseTopicIndex(
          requestedTopicNumber,
          lessons[nextLanguage].topics.length,
        );
        if (safeTopic === null) return;
        localSelections.current[nextLanguage] = safeTopic;
        setTopicByLang((current) => ({ ...current, [nextLanguage]: safeTopic }));

        const canonicalTopicNumber = String(courseTopicNumber(safeTopic));
        if (requestedTopicNumber !== canonicalTopicNumber) {
          const canonicalUrl = new URL(window.location.href);
          canonicalUrl.searchParams.set("topic", canonicalTopicNumber);
          window.history.replaceState(
            window.history.state,
            "",
            `${canonicalUrl.pathname}${canonicalUrl.search}${canonicalUrl.hash}`,
          );
        }
      }
    }
  }, []);

  useEffect(() => {
    const onPopState = () => readCourseFromUrl();
    onPopState();
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [readCourseFromUrl]);

  const progressReady = useProgressSync(lang, topicByLang, readCourseFromUrl);

  useEffect(() => {
    let active = true;
    const loadCompletions = async () => {
      try {
        const response = await fetch("/api/completions", {
          headers: { Accept: "application/json" },
          cache: "no-store",
        });
        if (response.status === 401) {
          if (active) setCompletionState("guest");
          return;
        }
        const data = await response.json() as {
          completions?: LessonCompletion[];
          error?: string;
        };
        if (!response.ok) throw new Error(data.error || "课程完成状态读取失败");
        if (!active) return;

        const grouped: Record<string, number[]> = {};
        for (const completion of data.completions || []) {
          if (!grouped[completion.language]) grouped[completion.language] = [];
          if (!grouped[completion.language].includes(completion.topicIndex)) {
            grouped[completion.language].push(completion.topicIndex);
          }
        }
        Object.values(grouped).forEach((topics) => topics.sort((left, right) => left - right));
        setCompletedTopics(grouped);
        setCompletionFeed(data.completions || []);
        setCompletionState("ready");
      } catch {
        if (active) {
          setCompletedTopics({});
          setCompletionState("error");
        }
      }
    };

    void loadCompletions();
    return () => {
      active = false;
    };
  }, [completionRevision]);

  async function callAi(
    mode: "chat" | "search",
    prompt: string,
    signal?: AbortSignal,
    history: Array<{ role: "user" | "assistant"; content: string }> = [],
  ) {
    const context = mode === "chat"
      ? [
          `当前课程：${lesson.kicker}`,
          `知识点：${lesson.title}`,
          `课程说明：${lesson.desc}`,
          `当前语言：${lang}`,
          "用户编辑器中的最新代码：",
          sandboxContext.code.slice(-4_000),
          "程序标准输入：",
          sandboxContext.stdin.slice(0, 2_000) || "（空）",
          "最近一次实时检测或运行结果：",
          sandboxContext.output.slice(-1_500),
        ].join("\n")
      : [
          `当前课程：${lesson.kicker}`,
          `当前知识点：${lesson.title}`,
          "Blinga coding 全部课程目录：",
          ...getCourseSearchIndex().map(
            (item) => `${item.language} 第${item.topicIndex + 1}节 ${item.title}：${item.description}`,
          ),
        ].join("\n").slice(0, 5_500);
    const response = await fetch("/api/ai", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mode, prompt, context, ...(mode === "chat" ? { history } : {}) }),
      signal,
    });
    const contentType = response.headers.get("Content-Type") || "";
    const data = contentType.includes("application/json")
      ? await response.json() as AiResponse & { error?: string }
      : null;
    if (!response.ok) throw new Error(data?.error || "AI 服务暂时不可用");
    if (!data?.answer) throw new Error("AI 未返回有效内容");
    return data;
  }

  async function search() {
    if (!searchQuery.trim()) return;
    searchAbortRef.current?.abort();
    const controller = new AbortController();
    searchAbortRef.current = controller;
    const requestId = ++searchRequestRef.current;
    let timedOut = false;
    const timeoutId = window.setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, 50_000);
    setSearchBusy(true);
    setSearchResult(null);
    setSearchStatus("正在生成回答…");
    try {
      const result = await callAi("search", searchQuery, controller.signal);
      if (requestId === searchRequestRef.current) {
        setSearchResult(result);
        setSearchStatus("");
      }
    } catch (error) {
      if (requestId === searchRequestRef.current) {
        if (error instanceof DOMException && error.name === "AbortError") {
          setSearchStatus(timedOut ? "AI 回答超时，请稍后重试" : "已停止本次问答");
        } else {
          setSearchStatus(error instanceof Error ? error.message : "搜索失败");
        }
      }
    } finally {
      window.clearTimeout(timeoutId);
      if (requestId === searchRequestRef.current) {
        searchAbortRef.current = null;
        setSearchBusy(false);
      }
    }
  }

  async function ask(text = question) {
    if (!text.trim() || aiBusy) return;
    const value = text.trim();
    const controller = new AbortController();
    chatAbortRef.current = controller;
    const requestId = ++chatRequestRef.current;
    let timedOut = false;
    const timeoutId = window.setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, 50_000);

    setMessages((current) => [...current, { role: "user", text: value }].slice(-40));
    setQuestion("");
    setAiBusy(true);
    try {
      const result = await callAi("chat", value, controller.signal, chatHistoryRef.current);
      if (requestId === chatRequestRef.current) {
        chatHistoryRef.current = [
          ...chatHistoryRef.current,
          { role: "user" as const, content: value },
          { role: "assistant" as const, content: result.answer },
        ].slice(-6);
        setMessages((current) => [...current, { role: "ai", text: result.answer }].slice(-40));
      }
    } catch (error) {
      if (requestId === chatRequestRef.current) {
        const text = error instanceof DOMException && error.name === "AbortError"
          ? timedOut
            ? "AI 响应超时，本次请求已自动停止，请稍后重试。"
            : "已停止本次回答。你可以调整问题后重新发送。"
          : error instanceof Error
            ? error.message
            : "AI 服务暂时不可用";
        setMessages((current) => [...current, { role: "ai", text }].slice(-40));
      }
    } finally {
      window.clearTimeout(timeoutId);
      if (requestId === chatRequestRef.current) {
        chatAbortRef.current = null;
        setAiBusy(false);
      }
    }
  }

  function stopAiAnswer() {
    chatAbortRef.current?.abort();
  }

  function announceChatAction(message: string) {
    setChatActionStatus(message);
    if (chatStatusTimerRef.current !== null) {
      window.clearTimeout(chatStatusTimerRef.current);
    }
    chatStatusTimerRef.current = window.setTimeout(() => {
      setChatActionStatus("");
      chatStatusTimerRef.current = null;
    }, 2_400);
  }

  async function importAssistantFile(file: File | undefined) {
    if (!file) return;
    if (file.size > 64 * 1024) {
      announceChatAction("文件过大，请选择 64KB 以内的文本或代码文件");
      return;
    }
    try {
      const content = await file.text();
      if (content.includes("\u0000")) throw new Error("binary");
      setQuestion(`请分析文件 ${file.name}：\n\n${content.slice(0, MAX_SOURCE_FILE_CHARS)}`);
      announceChatAction(`已载入 ${file.name}`);
    } catch {
      announceChatAction("无法读取该文件，请选择文本或代码文件");
    } finally {
      if (chatFileInputRef.current) chatFileInputRef.current.value = "";
    }
  }

  function readLatestAnswer() {
    if (!("speechSynthesis" in window)) {
      announceChatAction("当前浏览器不支持语音朗读");
      return;
    }
    const latestAnswer = [...messages].reverse().find((message) => message.role === "ai")?.text;
    if (!latestAnswer) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(latestAnswer);
    utterance.lang = "zh-CN";
    window.speechSynthesis.speak(utterance);
    announceChatAction("正在朗读最近一条回答");
  }

  function toggleSpeechInput() {
    if (speechRecognitionRef.current) {
      speechRecognitionRef.current.stop();
      speechRecognitionRef.current = null;
      setIsListening(false);
      return;
    }

    const voiceWindow = window as typeof window & {
      SpeechRecognition?: SpeechRecognitionConstructor;
      webkitSpeechRecognition?: SpeechRecognitionConstructor;
    };
    const Recognition = voiceWindow.SpeechRecognition || voiceWindow.webkitSpeechRecognition;
    if (!Recognition) {
      announceChatAction("当前浏览器不支持语音输入");
      return;
    }

    const recognition = new Recognition();
    recognition.lang = "zh-CN";
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.onresult = (event) => {
      const transcript = event.results[0]?.[0]?.transcript?.trim();
      if (transcript) {
        setQuestion((current) => `${current}${current ? " " : ""}${transcript}`);
        announceChatAction("语音内容已加入输入框");
      }
    };
    recognition.onerror = () => announceChatAction("未能识别语音，请重试");
    recognition.onend = () => {
      speechRecognitionRef.current = null;
      setIsListening(false);
    };
    speechRecognitionRef.current = recognition;
    setIsListening(true);
    recognition.start();
  }

  function clearConversation() {
    chatRequestRef.current += 1;
    chatAbortRef.current?.abort();
    chatAbortRef.current = null;
    chatHistoryRef.current = [];
    setAiBusy(false);
    setQuestion("");
    setMessages([{ ...INITIAL_CHAT_MESSAGE }]);
    announceChatAction("对话已清空");
  }

  return (
    <main className="learning-workspace studio-workspace">
        <StudioNavigation isHome={showWelcome} onSearch={openSearch} searchRef={searchTriggerRef} inert={searchOpen} />
        {showWelcome && <div inert={searchOpen || undefined} aria-hidden={searchOpen || undefined}>
          <StudioHome lang={lang} topicByLang={topicByLang} completedTopics={completedTopics} progressReady={progressReady}
            completionFeed={completionFeed} completionState={completionState} />
        </div>}

        <div className={`search-overlay ${searchOpen ? "open" : ""}`} hidden={!searchOpen} onMouseDown={(event) => { if (event.currentTarget === event.target) closeSearch(); }}>
          <div ref={searchDialogRef} className="search-dialog glass" role="dialog" aria-modal="true" aria-labelledby="global-search-title" onKeyDown={handleSearchDialogKeyDown}>
            <div className="search-dialog-head"><div><b id="global-search-title">全站课程与 AI 搜索</b></div><button type="button" onClick={() => closeSearch()} aria-label="关闭搜索">×</button></div>
            <div className="search-box"><input ref={searchInputRef} name="query" autoComplete="off" type="search" aria-label="搜索课程和知识点" value={searchQuery} onChange={(event) => updateSearchQuery(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter" && !event.nativeEvent.isComposing) search(); }} placeholder="例如：循环、指针、异步编程…" /><button onClick={search} disabled={!searchQuery.trim() || searchBusy}>{searchBusy ? "分析中" : "AI 智能问答"}</button></div>
            {searchQuery.trim() && <section className="course-search-results" aria-label="即时课程匹配">
              <header><span>即时课程匹配</span><b role="status">{courseMatches.length ? `${courseMatches.length} 个结果` : "暂无匹配"}</b></header>
              {courseMatches.length > 0
                ? <div>{courseMatches.map((item) =>
                    <button
                      key={`${item.language}:${item.topicIndex}`}
                      onClick={() => navigateToCourse(item.language, item.topicIndex, true)}
                    >
                      <i style={{ background: lessons[item.language].color }}>{lessons[item.language].icon}</i>
                      <span>
                        <small>{item.language} · 第 {String(item.topicIndex + 1).padStart(2, "0")} 节</small>
                        <b>{item.title}</b>
                        <em>{item.description}</em>
                      </span>
                      <strong>打开 →</strong>
                    </button>
                  )}</div>
                : <p>没有找到完全匹配的课程，可调整关键词或使用 AI 智能问答。</p>}
            </section>}
            {searchStatus && <div className="search-answer search-answer-status" role="status"><p>{searchStatus}</p></div>}
            {searchResult && <div className="search-answer">
              <AiMarkdown text={searchResult.answer} />
            </div>}
          </div>
        </div>

        <div className={`studio-workspace-grid ${activeView === "learn" ? "studio-reader-grid" : ""}`} data-view={activeView}
          hidden={showWelcome} inert={searchOpen || undefined} aria-hidden={searchOpen || undefined}>
          {!showWelcome && activeView !== "lab" && <StudioChapterRail lang={lang} topicIndex={selectedTopicIndex}
            completed={completedForCurrentLanguage} completionState={completionState} compact={activeView !== "learn"} view={activeView === "map" || activeView === "notes" ? activeView : undefined}
            onTopic={(index) => navigateToCourse(lang, index, false, activeView)} />}
          <section className="studio-mobile-chapters" aria-label="移动端课程导航" hidden={activeView === "lab"}>
            <label>编程语言
              <select id="mobile-language-select" value={lang} onChange={(event) => {
                const language = event.target.value;
                if (isCourseLanguage(language)) navigateToCourse(language, topicByLang[language], false, activeView);
              }}>
                {languageOrder.map((language) => <option key={language}>{language}</option>)}
              </select>
            </label>
            <label>当前章节
              <select id="mobile-chapter-select" value={selectedTopicIndex} onChange={(event) => navigateToCourse(lang, Number(event.target.value), false, activeView)}>
                {baseLesson.topics.map((topic, index) => <option value={index} key={topic}>{String(index + 1).padStart(2, "0")} · {topic}</option>)}
              </select>
            </label>
          </section>
          {!showWelcome && activeView === "learn" && <div className="studio-reader-main" id="learn" tabIndex={-1} aria-labelledby="studio-lesson-title">
            <StudioLessonHeader lang={lang} topicIndex={selectedTopicIndex} />
            <DeepLesson lang={lang} topicIndex={selectedTopicIndex} onPractice={() => navigateToWorkspaceView("lab")} onMap={() => navigateToWorkspaceView("map")} />
            <nav className="studio-chapter-pager" aria-label="章节翻页">
              <button type="button" disabled={isFirstTopic} onClick={() => navigateToTopic(selectedTopicIndex - 1)} aria-label="进入上一节课程">上一节</button>
              <strong>{selectedTopicIndex + 1} / {baseLesson.topics.length}</strong>
              <button type="button" disabled={isLastTopic} onClick={() => navigateToTopic(selectedTopicIndex + 1)} aria-label="进入下一节课程">下一节</button>
            </nav>
          </div>}
          {!showWelcome && activeView === "learn" && <StudioLearningAside lang={lang} topicIndex={selectedTopicIndex} completed={currentTopicCompleted}
            completionState={completionState} onPractice={() => navigateToWorkspaceView("lab")} onNotes={() => navigateToWorkspaceView("notes")} />}
          <div className="studio-view-body" data-workspace-view="notes" hidden={activeView !== "notes"}>
            {openedViews.includes("notes") && <LessonNotes key={`${lang}:${selectedTopicIndex}`} lang={lang}
              topicIndex={selectedTopicIndex} lessonTitle={lesson.title} onBack={() => navigateToWorkspaceView("learn")} />}
          </div>
          <div className="studio-view-body" data-workspace-view="map" hidden={activeView !== "map"}>
            {openedViews.includes("map") && <DynamicKnowledgeGraph lesson={lesson} code={lesson.code} lang={lang}
              topicIndex={selectedTopicIndex} onPractice={() => navigateToWorkspaceView("lab")} onBack={() => navigateToWorkspaceView("learn")} />}
          </div>
          <div className="studio-view-body" data-workspace-view="lab" hidden={activeView !== "lab"}>
            {openedViews.includes("lab") && <StableSandbox lang={lang} setLang={selectSandboxLanguage} lesson={lesson}
              topicIndex={selectedTopicIndex} onContextChange={syncSandboxContext} onLessonCompleted={markLessonCompleted}
              active={activeView === "lab" && !showWelcome}
              completedCount={completionState === "ready" ? completedForCurrentLanguage.length : undefined} onBack={() => navigateToWorkspaceView("learn")} />}
          </div>
        </div>

        <aside
          ref={chatPanelRef}
          id="ai-programming-assistant"
          className={`chat glass ai-floating-panel ${chatOpen ? "open" : ""} ${chatPanelInteraction ? `is-${chatPanelInteraction}` : ""}`}
          aria-labelledby="ai-assistant-title"
          role="dialog"
          inert={searchOpen ? true : undefined}
          aria-hidden={searchOpen || !chatOpen}
          data-lenis-prevent
        >
          <div
            className="chat-head ai-panel-drag-handle"
            tabIndex={chatOpen ? 0 : -1}
            aria-label="拖动 AI 助教窗口，使用方向键可以微调位置"
            title="拖动窗口；双击恢复默认位置"
            onDoubleClick={resetChatPanelLayout}
            {...chatDragHandleProps}
          >
            <div className="ai-panel-title"><b id="ai-assistant-title">AI 助教</b></div>
            <div className="chat-head-actions"><button className="ai-panel-close" type="button" onClick={() => setChatOpen(false)} aria-label="关闭 AI 助教"><AiAssistantIcon name="close" /></button></div>
          </div>
          <div className={`ai-panel-body ${messages.length === 1 && !aiBusy ? "is-welcome" : ""}`}>
            <div className="messages" ref={chatMessagesRef} aria-live="polite">
              {messages.map((message, index) => <div key={index} className={`message-row ${message.role}`}>{message.role === "ai" && <img src="/web-pet/robot/idle.webp" alt="AI 助教" />}<div className={`message ${message.role}`}>{message.role === "ai" ? <AiMarkdown text={message.text} /> : message.text}</div></div>)}
              {aiBusy && <div className="message-row ai"><img src="/web-pet/robot/poses/thinking.webp" alt="" /><div className="message ai ai-working"><i />正在组织答案，可随时停止…</div></div>}
            </div>
            {messages.length === 1 && !aiBusy && <div className="ai-quick-actions" aria-label="快捷提问">
              <button type="button" onClick={() => ask("请结合当前课程，用通俗易懂的方式解释核心概念，并给出一个简单示例。") }><span className="ai-quick-icon explain"><AiAssistantIcon name="book" /></span><b>解释核心概念</b></button>
              <button type="button" onClick={() => ask("请分析当前编辑器中的代码报错，指出原因、位置并给出可执行的修复方案。") }><span className="ai-quick-icon debug"><AiAssistantIcon name="bug" /></span><b>分析代码报错</b></button>
              <button type="button" onClick={() => ask("请审查当前编辑器中的代码，优化可读性、性能与健壮性，并说明修改原因。") }><span className="ai-quick-icon optimize"><AiAssistantIcon name="chart" /></span><b>优化现有代码</b></button>
            </div>}
            {messages.length === 1 && !aiBusy && <div className="ai-welcome-spacer" aria-hidden="true" />}
            {messages.length > 1 && !aiBusy && <button type="button" className="ai-conversation-clear" onClick={clearConversation}>清空对话</button>}
          </div>
          <div className="ai-chat-status" role="status" aria-live="polite">{chatActionStatus}</div>
          <div className="chat-input">
            <input ref={chatFileInputRef} type="file" accept=".txt,.md,.py,.js,.jsx,.ts,.tsx,.java,.c,.cc,.cpp,.h,.hpp,.json,.html,.css" onChange={(event) => void importAssistantFile(event.target.files?.[0])} hidden />
            <button type="button" className="ai-input-tool ai-attach" onClick={() => chatFileInputRef.current?.click()} aria-label="添加代码或文本文件" title="添加代码或文本文件"><AiAssistantIcon name="plus" /></button>
            <textarea aria-label="向 AI 助教提问" value={question} onChange={(event) => setQuestion(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter" && !event.shiftKey) { event.preventDefault(); ask(); } }} placeholder={aiBusy ? "AI 正在回答，可先编辑下一个问题…" : "输入你的问题…"} />
            <button type="button" className="ai-input-tool" onClick={readLatestAnswer} aria-label="朗读最近回答" title="朗读最近回答"><AiAssistantIcon name="wave" /></button>
            <button type="button" className={`ai-input-tool ${isListening ? "is-active" : ""}`} onClick={toggleSpeechInput} aria-pressed={isListening} aria-label={isListening ? "停止语音输入" : "开始语音输入"} title={isListening ? "停止语音输入" : "开始语音输入"}><AiAssistantIcon name="microphone" /></button>
            <button type="button" className={`ai-send ${aiBusy ? "stop" : ""}`} onClick={aiBusy ? stopAiAnswer : () => ask()} disabled={!aiBusy && !question.trim()} aria-label={aiBusy ? "停止 AI 回答" : "发送问题"}>{aiBusy ? <span aria-hidden="true">■</span> : <AiAssistantIcon name="send" />}</button>
          </div>
          <button
            className="chat-resize-handle"
            type="button"
            tabIndex={chatOpen ? 0 : -1}
            aria-label="调整 AI 助教窗口大小，使用方向键可以微调"
            {...chatResizeHandleProps}
          />
        </aside>
    </main>
  );
}
