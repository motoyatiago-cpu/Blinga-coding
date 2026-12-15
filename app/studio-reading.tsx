"use client";

import Image from "next/image";
import { lazy, useState, type ReactNode } from "react";
import { courseDefinitions, languageOrder, sourceById, type CourseLesson, type Lang } from "../data/course-content";
import { combineSections } from "../data/course-content/deepening/combine";
import type { FineLessons, PracticedSection } from "../data/course-content/deepening/fine/types";
import type { LessonTeaching } from "../data/course-content/deepening/types";
import { StudioLanguageMark } from "./studio-language-mark";
import { getProjectPracticeLink } from "../data/project-languages";
import { requestExistingAiAssistant } from "./ai-assistant-events";
import { buildCourseUrl } from "./course-links";
import { seedGraph } from "./lesson-graph-seed";
import { studioCourseGroups } from "./studio-course-groups";
import StudioExampleRun from "./studio-example-run";
import { followStudioViewLink, StudioGlyph } from "./studio-navigation";
import "./studio-reading.css";

type ReaderIconName = "book" | "goal" | "check" | "play" | "code" | "chip" | "layers" | "link" | "bulb" | "copy" | "cap" | "feather" | "chevron" | "circle" | "chevron-left" | "spark";

const readerIcons: Record<ReaderIconName, ReactNode> = {
  book: <><path d="M12 7v14M3.5 4.5h5a3.5 3.5 0 0 1 3.5 3.5 3.5 3.5 0 0 1 3.5-3.5h5v13h-5a3.5 3.5 0 0 0-3.5 3.5 3.5 3.5 0 0 0-3.5-3.5h-5z" /></>,
  goal: <><circle cx="11" cy="13" r="8" /><circle cx="11" cy="13" r="4" /><path d="m11 13 8-8m0-3v3h3" /></>,
  check: <path d="m4 13 5 5L20 6" />,
  play: <path d="M8 5v14l12-7z" />,
  code: <><path d="m8 7-5 5 5 5m8-10 5 5-5 5m-3-15-2 20" /></>,
  chip: <><rect x="6" y="6" width="12" height="12" rx="3" /><path d="M9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4" /></>,
  layers: <><path d="m12 3 9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5" /></>,
  link: <><path d="M10 13.5 14 10m-2.7-1.3 3.1-3.1a3.5 3.5 0 0 1 5 5l-3.2 3.2m-3.5 1.5-3.1 3.1a3.5 3.5 0 0 1-5-5l3.2-3.2" /></>,
  bulb: <><path d="M9 18h6m-5 3h4M8 15a6 6 0 1 1 8 0l-1 1v2H9v-2l-1-1Z" /></>,
  copy: <><rect x="8" y="8" width="12" height="12" rx="2" /><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" /></>,
  cap: <><path d="m2 9 10-5 10 5-10 5zM6 11v6c3 2 9 2 12 0v-6m4-2v8" /></>,
  feather: <><path d="M3 21 15 9M6 18c-1-7 4-14 14-14 0 8-3 13-10 14Z" /></>,
  chevron: <path d="m9 6 6 6-6 6" />,
  "chevron-left": <path d="m15 6-6 6 6 6" />,
  circle: <circle cx="12" cy="12" r="7" />,
  spark: <><path d="m12 2 2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z" /></>,
};

function ReaderIcon({ name }: { name: ReaderIconName }) {
  return <svg className="studio-reader-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">{readerIcons[name]}</svg>;
}

type ReaderPosition = { lang: Lang; topicIndex: number };
type ReaderView = "learn" | "map" | "notes";
type ReaderCompletionState = "loading" | "ready" | "guest" | "error";
export function StudioChapterRail({
  lang,
  topicIndex,
  completed,
  onTopic,
  compact = false,
  view = compact ? "map" : "learn",
  progressReady = true,
  completionState = progressReady ? "ready" : "loading",
}: ReaderPosition & { completed: number[]; onTopic: (index: number) => void; compact?: boolean; view?: ReaderView; progressReady?: boolean; completionState?: ReaderCompletionState }) {
  const course = courseDefinitions[lang];
  const completedCount = course.lessons.reduce((count, _, index) => count + Number(completed.includes(index)), 0);
  const total = course.lessons.length;
  const percent = Math.round(completedCount / total * 100);
  const selectedGroup = studioCourseGroups.findIndex((group) => topicIndex >= group.start && topicIndex < group.end);
  function topics(from = 0, to = total) {
    return <ol className="studio-reader-topiclist">
      {course.lessons.slice(from, to).map((lesson, offset) => {
        const index = from + offset;
        const active = index === topicIndex;
        const done = completed.includes(index);
        return <li key={lesson.id}><a
          href={buildCourseUrl(lang, index, view)}
          aria-current={active ? "page" : undefined}
          onClick={(event) => {
            if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            onTopic(index);
          }}
        >
          <span className="studio-reader-topic-index">{String(index + 1).padStart(2, "0")}</span>
          <span>{lesson.topic}</span>
          <span className="studio-reader-topic-status" data-completed={done}>
            <ReaderIcon name={done ? "check" : active ? "play" : "circle"} />
            <span className="studio-reader-sr">{done ? "已完成" : active ? "学习中" : "未完成"}</span>
          </span>
        </a></li>;
      })}
    </ol>;
  }
  return <aside className="studio-reader-rail" data-compact={compact} data-lenis-prevent aria-label={compact ? "图谱章节" : "课程章节"}>
    <header className="studio-reader-rail-head">
      <a className="studio-reader-return" href="/home"><ReaderIcon name="chevron-left" />全部编程语言</a>
      <a className="studio-reader-course-title" href={`/courses/${course.slug}`}>
        <StudioLanguageMark lang={lang} /><strong>{lang} {compact ? "知识图谱" : "编程课程"}</strong>
      </a>
      {!compact && <p>{course.description}</p>}
      <div className="studio-reader-progress">
        {completionState === "ready" ? <progress value={completedCount} max={total} aria-label={`${lang} 学习进度`} /> : <div className="studio-reader-progress-track" aria-hidden="true" />}
        <span>{completionState === "ready" ? `学习进度：${completedCount} / ${total} 节（${percent}%）`
          : completionState === "guest" ? "登录后可查看学习进度"
          : completionState === "error" ? "学习进度暂不可用" : "正在读取学习进度…"}</span>
      </div>
    </header>
    <nav aria-label={`${lang} 知识点`} className="studio-reader-chapters">
      {compact ? topics() : studioCourseGroups.map((group, index) => <details key={`${lang}:${index}:${selectedGroup}`} open={selectedGroup === index}>
        <summary><span>第 {index + 1} 章　{group.title}</span><ReaderIcon name="chevron" /></summary>
        {topics(group.start, group.end)}
      </details>)}
    </nav>
    <div className="studio-reader-switcher">
      <strong>切换编程语言</strong>
      <div>{languageOrder.filter((language) => language !== lang).map((language) => <a
        key={language}
        href={compact ? buildCourseUrl(language, 0, view) : `/courses/${courseDefinitions[language].slug}`}
        aria-label={`进入 ${language} 课程`}
      >{language}</a>)}</div>
    </div>
  </aside>;
}

export function StudioLessonHeader({ lang, topicIndex }: ReaderPosition) {
  const course = courseDefinitions[lang];
  const lesson = course.lessons[topicIndex];
  return <header className="studio-reader-hero">
    <div className="studio-reader-hero-copy">
      <nav className="studio-reader-crumbs" aria-label="当前位置">
        <a href="/home">学习中心</a><ReaderIcon name="chevron" />
        <a href={`/courses/${course.slug}`}>{lang} 课程</a><ReaderIcon name="chevron" />
        <span aria-current="page">第 {String(topicIndex + 1).padStart(2, "0")} 节</span>
      </nav>
      <h1 id="studio-lesson-title"><span className="studio-reader-hero-badge">{lang}</span>{lesson.title}</h1>
      <p>{lesson.desc}</p>
    </div>
    <div className="studio-reader-hero-illustration" aria-hidden="true">
      <Image src="/pastel-coding-hero.webp" width={1152} height={768} alt="" unoptimized />
    </div>
  </header>;
}

function ReaderPanelHeading({ icon, tone, children }: { icon: ReaderIconName; tone?: string; children: ReactNode }) {
  return <h2 className="studio-reader-panel-heading"><span className="studio-reader-panel-icon" data-tone={tone}><ReaderIcon name={icon} /></span>{children}</h2>;
}

export function StudioLearningAside({ lang, topicIndex, completed, onPractice, onNotes, progressReady = true, completionState = progressReady ? "ready" : "loading" }: ReaderPosition & {
  completed: boolean;
  onPractice: () => void;
  onNotes: () => void;
  progressReady?: boolean;
  completionState?: ReaderCompletionState;
}) {
  const course = courseDefinitions[lang];
  const lesson = course.lessons[topicIndex];
  const projectPractice = getProjectPracticeLink(course.slug);
  const exerciseIcons: ReaderIconName[] = ["check", "code", "chip"];
  const exerciseTones = ["mint", "lilac", "cream"];
  return <aside className="studio-reader-aside" aria-label="学习辅助">
    <section className="studio-reader-panel studio-reader-info">
      <ReaderPanelHeading icon="cap" tone="sky">课程信息</ReaderPanelHeading>
      <dl>
        <div><dt>课程</dt><dd>{lang} 编程课程</dd></div>
        <div><dt>章节</dt><dd>第 {String(topicIndex + 1).padStart(2, "0")} 节</dd></div>
        <div><dt>知识点</dt><dd>{lesson.topic}</dd></div>
        <div><dt>参考版本</dt><dd>{lesson.reviewedLanguageVersion}</dd></div>
        <div><dt>进度</dt><dd className={completed ? "studio-reader-success" : ""}>{completed ? "已完成"
          : completionState === "guest" ? "登录后记录"
          : completionState === "loading" ? "读取中…"
          : completionState === "error" ? "暂不可用" : "通过判题后记录"}</dd></div>
      </dl>
    </section>
    <section className="studio-reader-panel">
      <ReaderPanelHeading icon="goal" tone="peach">课后练习</ReaderPanelHeading>
      <div className="studio-reader-shortcuts">{lesson.exercises.map((exercise, index) => <a key={exercise.level} href={`#lesson-exercise-${index + 1}`}>
        <span data-tone={exerciseTones[index]}><ReaderIcon name={exerciseIcons[index] ?? "code"} /></span>
        <span><small>{exercise.level}</small>{exercise.title}</span><ReaderIcon name="chevron" />
      </a>)}</div>
      <button type="button" className="studio-reader-action studio-reader-action-mint" onClick={onPractice}><ReaderIcon name="play" />进入在线实训</button>
    </section>
    <section className="studio-reader-panel">
      <ReaderPanelHeading icon="layers" tone="lilac">学习拓展</ReaderPanelHeading>
      <div className="studio-reader-shortcuts">
        <button type="button" onClick={onNotes}><span data-tone="lilac"><ReaderIcon name="feather" /></span><span>学习笔记</span><ReaderIcon name="chevron" /></button>
        <a href="/review"><span data-tone="mint"><ReaderIcon name="book" /></span><span>错题复习</span><ReaderIcon name="chevron" /></a>
        <a href={projectPractice.href}><span data-tone="cream"><ReaderIcon name="code" /></span><span>{projectPractice.label}</span><ReaderIcon name="chevron" /></a>
        {lesson.furtherReading.map((reference) => <a key={reference.url} href={reference.url} target="_blank" rel="noreferrer">
          <span data-tone="sky"><ReaderIcon name="link" /></span><span>{reference.label}<small>在新标签页打开</small></span><ReaderIcon name="chevron" />
        </a>)}
      </div>
    </section>
    <section className="studio-reader-panel studio-reader-help">
      <ReaderPanelHeading icon="spark" tone="lilac">Blinga 小助手</ReaderPanelHeading>
      <p>先预测运行结果，再动手验证。有疑问时，可以请 AI 助教解释当前知识点。</p>
      <button type="button" className="studio-reader-action" onClick={() => requestExistingAiAssistant()}>打开 AI 助教</button>
      <Image src="/web-pet/robot/poses/coding.webp" width={96} height={112} alt="" loading="lazy" unoptimized />
    </section>
  </aside>;
}

const keywordPattern = /^(?:as|async|await|bool|break|case|catch|class|const|continue|def|defer|do|elif|else|enum|export|extends|false|False|final|finally|float|for|from|func|if|import|in|int|interface|let|new|nil|None|null|package|private|public|range|return|static|string|struct|switch|throw|throws|true|True|try|type|typeof|undefined|var|void|while)$/;

function highlightCourseLine(line: string, lang: Lang) {
  // Presentation only: spans never change the original string or execute it.
  const tokenPattern = lang === "Python"
    ? /#[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b\d+(?:\.\d+)?\b|\b[A-Za-z_][A-Za-z_0-9]*\b/g
    : /\/\/[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|\b\d+(?:\.\d+)?\b|\b[A-Za-z_][A-Za-z_0-9]*\b/g;
  const segments: ReactNode[] = [];
  let offset = 0;
  for (const match of line.matchAll(tokenPattern)) {
    const index = match.index;
    const token = match[0];
    if (index > offset) segments.push(line.slice(offset, index));
    const style = token[0] === "#" || token.startsWith("//") ? "comment" : /['"`]/.test(token[0]) ? "string" : /\d/.test(token[0]) ? "number" : keywordPattern.test(token) ? "keyword" : undefined;
    segments.push(style ? <span key={index} data-token={style}>{token}</span> : token);
    offset = index + token.length;
  }
  if (offset < line.length) segments.push(line.slice(offset));
  return segments;
}

function StudioCodeExample({ lang, code, output, stdin, exampleId = "course-example", title = "代码示例" }: {
  lang: Lang; code: string; output: string; stdin: string; exampleId?: string; title?: string;
}) {
  const [copyState, setCopyState] = useState("");
  const exampleTitleId = exampleId === "course-example" ? "studio-reader-example-title" : `${exampleId}-code`;
  const outputTitleId = exampleId === "course-example" ? "studio-reader-output-title" : `${exampleId}-output`;
  async function copyExample() {
    try {
      await navigator.clipboard.writeText(code);
      setCopyState("已复制");
    } catch {
      setCopyState("复制失败，请手动选中代码复制");
    }
  }

  return <div className="studio-reader-example-pair" id={exampleId}>
    <section className="studio-reader-example" aria-labelledby={exampleTitleId}>
      <header><h3 id={exampleTitleId}><span data-tone="lilac"><ReaderIcon name="code" /></span>{title}</h3>
        <button type="button" className="studio-reader-copy" onClick={() => void copyExample()}><ReaderIcon name="copy" />复制代码</button>
      </header>
      <pre data-lenis-prevent><code>{code.split("\n").map((line, index) => <span className="studio-reader-code-line" key={index}>
        <span aria-hidden="true" className="studio-reader-line-number">{index + 1}</span>{highlightCourseLine(line, lang)}{"\n"}
      </span>)}</code></pre>
      <div className="studio-reader-copy-status" role="status">{copyState}</div>
    </section>
    <section className="studio-reader-output" aria-labelledby={outputTitleId}>
      <header><h3 id={outputTitleId}><span data-tone="mint"><ReaderIcon name="play" /></span>预期运行结果</h3></header>
      <pre><code>{output}</code></pre>
      <StudioExampleRun lang={lang} code={code} stdin={stdin} />
    </section>
  </div>;
}

function StudioInlineGraph({ lesson, lang, topicIndex, onMap }: ReaderPosition & { lesson: CourseLesson; onMap: () => void }) {
  const { nodes, edges } = seedGraph(lesson);
  const tones = ["lilac", "peach", "sky", "mint", "cream", "lilac"];

  function renderNode(id: string): ReactNode {
    const index = nodes.findIndex((node) => node.id === id);
    const node = nodes[index];
    if (!node) return null;
    const children = edges.filter((edge) => edge.source === id);
    return <li key={id}>
      <div className="studio-reader-graph-node" data-tone={tones[index % tones.length]}>
        <strong>{node.data.title}</strong>
        <p>{node.data.description}</p>
      </div>
      {children.length > 0 && <ul className="studio-reader-graph-branches">{children.map((edge) => renderNode(edge.target))}</ul>}
    </li>;
  }

  return <section className="studio-reader-inline-graph" aria-labelledby="studio-reader-graph-title">
    <div className="studio-reader-graph-head">
      <h3 id="studio-reader-graph-title"><StudioGlyph name="graph" />本节知识图谱</h3>
      <a className="studio-reader-action" href={buildCourseUrl(lang, topicIndex, "map")} onClick={(event) => followStudioViewLink(event, onMap)}>打开完整图谱</a>
    </div>
    <div className="studio-reader-graph-canvas">
      <ul className="studio-reader-graph-tree" aria-label="本节知识点关系">{renderNode("root")}</ul>
    </div>
  </section>;
}

type SectionProps = { lang: Lang; lesson: CourseLesson };

// Shared markup, separate language bundles. SSR waits for the requested language;
// navigating within it reuses the loaded modules without fetching other courses.
function teachingFor(load: () => Promise<[LessonTeaching, FineLessons]>) {
  return lazy(async () => {
    const [base, fine] = await load();
    return {
      default: function LanguageExamples({ lesson, lang }: SectionProps) {
        return <LessonExamples lesson={lesson} lang={lang} teaching={combineSections(lesson.id, base, fine)} />;
      },
    };
  });
}

const examplesByLanguage = {
  "Python": teachingFor(() => Promise.all([
    import("../data/course-content/deepening/python").then(m => m.pythonTeaching),
    import("../data/course-content/deepening/fine/python").then(m => m.pythonFine),
  ])),
  "C/C++": teachingFor(() => Promise.all([
    import("../data/course-content/deepening/cpp").then(m => m.cppTeaching),
    import("../data/course-content/deepening/fine/cpp").then(m => m.cppFine),
  ])),
  "JavaScript": teachingFor(() => Promise.all([
    import("../data/course-content/deepening/javascript").then(m => m.javascriptTeaching),
    import("../data/course-content/deepening/fine/javascript").then(m => m.javascriptFine),
  ])),
  "Java": teachingFor(() => Promise.all([
    import("../data/course-content/deepening/java").then(m => m.javaTeaching),
    import("../data/course-content/deepening/fine/java").then(m => m.javaFine),
  ])),
  "TypeScript": teachingFor(() => Promise.all([
    import("../data/course-content/deepening/typescript").then(m => m.typescriptTeaching),
    import("../data/course-content/deepening/fine/typescript").then(m => m.typescriptFine),
  ])),
  "Go": teachingFor(() => Promise.all([
    import("../data/course-content/deepening/go").then(m => m.goTeaching),
    import("../data/course-content/deepening/fine/go").then(m => m.goFine),
  ])),
  "Rust": teachingFor(() => Promise.all([
    import("../data/course-content/deepening/rust").then(m => m.rustTeaching),
    import("../data/course-content/deepening/fine/rust").then(m => m.rustFine),
  ])),
  "Kotlin": teachingFor(() => Promise.all([
    import("../data/course-content/deepening/kotlin").then(m => m.kotlinTeaching),
    import("../data/course-content/deepening/fine/kotlin").then(m => m.kotlinFine),
  ])),
} satisfies Record<Lang, unknown>;

function LessonExamples({ lang, lesson, teaching }: SectionProps & { teaching: readonly PracticedSection[] }) {
  return <>
    {teaching.length > 0 && <p>下面有 {teaching.length} 个独立示例。每个小节的代码可单独复制、运行，并配有一道动手练习。</p>}
    {teaching.map((part, index) => {
      const id = `lesson-deepening-${lesson.id}-${index + 1}`;
      const number = String(index + 1).padStart(2, "0");
      return <section key={id} id={id} aria-labelledby={`${id}-title`}>
        <h3 id={`${id}-title`}>{part.title}</h3>
        <p>{part.concept}</p>
        <p><strong>语法：</strong>{part.syntax}</p>
        <StudioCodeExample lang={lang} code={part.code} output={part.output} stdin={part.stdin ?? ""} exampleId={`${id}-example`} title={`代码示例 ${number}`} />
        <p><strong>执行过程：</strong>{part.walkthrough}</p>
        {part.pitfall && <p><strong>易错点：</strong>{part.pitfall}</p>}
        {part.application && <p><strong>实际应用：</strong>{part.application}</p>}
        <p><strong>动手练习：</strong>{part.practice[0]}</p>
        <p><strong>自检：</strong>{part.practice[1]}</p>
      </section>;
    })}
  </>;
}

export function DeepLesson({ lang, topicIndex, onPractice, onMap }: ReaderPosition & { onPractice: () => void; onMap: () => void }) {
  const lesson = courseDefinitions[lang].lessons[topicIndex];
  const Examples = examplesByLanguage[lang];
  return <article className="studio-reader-document" aria-label={`${lesson.topic}正文`}>
    <section className="studio-reader-panel studio-reader-goals" id="lesson-goals">
      <ReaderPanelHeading icon="goal" tone="peach">知识目标</ReaderPanelHeading>
      <ul>{lesson.objectives.map((item) => <li key={item}><ReaderIcon name="check" /><span>{item}</span></li>)}</ul>
    </section>

    <section className="studio-reader-panel studio-reader-lesson" id="lesson-concepts">
      <ReaderPanelHeading icon="book" tone="sky">知识讲解</ReaderPanelHeading>
      <p>{lesson.mentalModel}</p>
      <div className="studio-reader-concepts" aria-label="知识要点">
        {lesson.concepts.map((concept, index) => <section key={concept.title} data-tone={["lilac", "sky", "mint"][index % 3]}>
          <h3><span>{String(index + 1).padStart(2, "0")}</span>{concept.title}</h3>
          <p>{concept.text}</p>
        </section>)}
      </div>
      <StudioInlineGraph lesson={lesson} lang={lang} topicIndex={topicIndex} onMap={onMap} />
      <StudioCodeExample key={lesson.id} lang={lang} code={lesson.code} output={lesson.output} stdin={lesson.judge.stdin} />
      <section aria-label="示例执行过程与边界">
        <h3>示例执行过程与边界</h3>
        {lesson.explanation.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </section>
      <Examples lesson={lesson} lang={lang} />
      <aside className="studio-reader-tip" aria-label="学习提示">
        <span data-tone="cream"><ReaderIcon name="bulb" /></span>
        <div><h3>学习提示</h3><p>先理解概念和执行过程，再阅读代码示例，最后进入在线实训完成修改与验证。</p></div>
      </aside>
      <details className="studio-reader-disclosure">
        <summary>前置知识与代码拆解</summary>
        <div><h3>前置知识</h3><ul>{lesson.prerequisites.map((item) => <li key={item}>{item}</li>)}</ul>
          <h3>{lesson.topic}：可运行示例</h3><p>{lesson.desc}</p><ol>{lesson.steps.map((item) => <li key={item}>{item}</li>)}</ol></div>
      </details>
    </section>

    <nav className="studio-reader-jumps" aria-label="本节目录">
      <a href="#lesson-goals">知识目标</a><a href="#lesson-concepts">知识讲解</a><a href="#course-example">代码示例</a><a href="#lesson-errors">错误与调试</a><a href="#lesson-exercises">分级练习</a><a href="#lesson-sources">来源</a>
    </nav>
    <section className="studio-reader-panel" id="lesson-errors">
      <ReaderPanelHeading icon="chip" tone="peach">常见错误与修复方法</ReaderPanelHeading>
      <div className="studio-reader-errors">{lesson.commonErrors.map((item) => <section key={item.title}>
        <h3>{item.title}</h3><p><strong>错误：</strong>{item.symptom}</p><p><strong>修复：</strong>{item.fix}</p>
      </section>)}</div>
      <aside aria-label="调试方法"><h3>调试方法</h3><ol>{lesson.debugging.map((item) => <li key={item}>{item}</li>)}</ol></aside>
    </section>
    <section className="studio-reader-panel" id="lesson-exercises">
      <ReaderPanelHeading icon="goal" tone="peach">分级练习</ReaderPanelHeading>
      <p>从复现行为开始，再处理边界和接口设计。</p>
      <div className="studio-reader-exercise-list">{lesson.exercises.map((exercise, index) => <section key={exercise.level} id={`lesson-exercise-${index + 1}`}>
        <h3><span data-tone={["mint", "lilac", "cream"][index]}>{exercise.level}</span>{exercise.title}</h3>
        <p>{exercise.prompt}</p><p><strong>验收：</strong>{exercise.verification}</p>
      </section>)}</div>
      <button type="button" className="studio-reader-action studio-reader-action-mint" onClick={onPractice}><ReaderIcon name="play" />进入练习</button>
    </section>
    <section className="studio-reader-panel">
      <ReaderPanelHeading icon="check" tone="mint">本节总结</ReaderPanelHeading>
      <ul>{lesson.summaryPoints.map((item) => <li key={item}>{item}</li>)}</ul>
    </section>
    <details className="studio-reader-panel studio-reader-disclosure studio-reader-sources" id="lesson-sources">
      <summary>来源与许可证</summary>
      <div>
        <p>本节正文、示例和练习为 Blinga Coding 原创内容，采用 {lesson.contentLicense}。第三方页面仅用于事实核对或延伸阅读。</p>
        <ul>{lesson.sourceRefs.map((sourceId) => {
          const source = sourceById(sourceId);
          if (!source) return null;
          return <li key={source.id}><a href={source.sourceUrl} target="_blank" rel="noreferrer">{source.sourceName}</a> <span>{source.license} · {source.usageType}</span></li>;
        })}</ul>
        <p>复核版本：{lesson.reviewedLanguageVersion} · 最后复核：{lesson.lastReviewedAt} · <a href="/content-sources">查看完整来源说明</a></p>
      </div>
    </details>
  </article>;
}
