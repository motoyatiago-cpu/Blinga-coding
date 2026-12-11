"use client";

import Image from "next/image";
import { useId, type ReactNode } from "react";
import { courseDefinitions, languageOrder, type Lang } from "../data/course-content";
import { buildCourseUrl } from "./course-links";
import "./studio-home.css";

export type StudioCompletionState = "loading" | "ready" | "guest" | "error";
export type StudioCompletion = { language: string; topicIndex: number; completedAt: string };
type Props = {
  lang: Lang;
  topicByLang: Record<Lang, number>;
  completedTopics: Record<string, number[]>;
  progressReady: boolean;
  completionState: StudioCompletionState;
  completionFeed: readonly StudioCompletion[];
};

type IconName = "arrow" | "play" | "branch" | "target" | "books" | "star" | "activity" | "chart" | "code" | "check";
const icons: Record<IconName, ReactNode> = {
  arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,
  play: <path fill="currentColor" strokeWidth="1.5" d="m7 4 13 8-13 8z" />,
  branch: <><circle cx="6" cy="6" r="2.5" /><circle cx="18" cy="6" r="2.5" /><circle cx="6" cy="18" r="2.5" /><path d="M6 9v6m.5-1.5c7 0 11.5-1.5 11.5-5" /></>,
  target: <><circle cx="11" cy="13" r="8.5" /><circle cx="11" cy="13" r="4.5" /><path d="m11 13 8-8m-2-2v4h4" /></>,
  books: <><path d="M4 4h4v15H4zm6 0h4v15h-4zm6 2 3-1 4 13-3 1zM2 21h20" /></>,
  star: <path fill="currentColor" strokeLinejoin="round" d="m12 2.5 2.8 5.9 6.5 1-4.7 4.6 1.1 6.5-5.7-3.1-5.7 3.1 1.1-6.5-4.7-4.6 6.5-1z" />,
  activity: <><path d="M12 3a9 9 0 1 1-8.3 5.5M3 3v5h5m4-1v5l3.5 2" /></>,
  chart: <><path d="M3 4v16h18M7 15v-4m5 4V7m5 8v-6" /></>,
  code: <path d="m7.5 6-6 6 6 6m9-12 6 6-6 6m-3-15-3 18" />,
  check: <path d="m5 12 4.5 4.5L19 7" />,
};
function Glyph({ name }: { name: IconName }) {
  return <svg className="sh-glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icons[name]}</svg>;
}

const langMarks: Record<Lang, string> = { Python: "Py", "C/C++": "C++", JavaScript: "JS", Java: "J", TypeScript: "TS", Go: "GO", Rust: "Rs", Kotlin: "Kt" };
function LangMark({ lang }: { lang: Lang }) {
  return <span className={`sh-mark sh-mark--${courseDefinitions[lang].slug}`} aria-hidden="true">{lang === "Java" ?
    <svg viewBox="0 0 30 30" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M7 15h14v3a7 7 0 0 1-14 0zm14 1h2a2.5 2.5 0 0 1-2 5M6 25h17m-10-13c-4-4 7-4 3-10m1 11c0-3 5-3 4-6" /></svg>
    : langMarks[lang]}</span>;
}

// Three independent vector spot illustrations. No screenshot is used for controls or text.
function Spot({ kind }: {kind: "entry" | "map" | "lab"}) {
  const id = useId().replace(/:/g, "");
  const fill = `url(#${id})`;
  const colors = kind === "entry" ? ["#aaa8fc", "#526ae5"] : kind === "map" ? ["#ffcf6c", "#f2a43e"] : ["#c1a0ff", "#8869e4"];
  return <svg className="sh-spot" viewBox="0 0 84 76" fill="none" aria-hidden="true">
    <defs><linearGradient id={id} x1="0" x2=".75" y1="0" y2="1" gradientUnits="objectBoundingBox"><stop stopColor={colors[0]} /><stop offset="1" stopColor={colors[1]} /></linearGradient></defs>
    <ellipse cx="42" cy="66" rx="32" ry="4" fill={colors[1]} opacity=".15" />
    {kind === "entry" ? <g strokeLinejoin="round">
      <path d="M14 19c0-3 2-5 5-5h46c3 0 5 2 5 5v36H14z" fill={fill} stroke="#6a6fbd" strokeWidth="1.7" />
      <rect x="19" y="20" width="46" height="29" rx="2.5" fill="#303c80" />
      <path d="M23 25h10m-10 4h5" stroke="#91aefa" strokeWidth="1.6" strokeLinecap="round"/><path d="m35 32-5 4 5 4m14-8 5 4-5 4m-5-12-4 15" stroke="#ffda8c" strokeWidth="2.6" strokeLinecap="round" />
      <path d="m14 54-8 6.5c-.8 1 0 3 2 3h67c2 0 3-2 2-3L70 54z" fill="#c6c7ff" stroke="#8186cc" strokeWidth="1.5" /><path d="M34 57h16l2 2H32z" fill="#8e91ce" />
    </g> : kind === "map" ? <>
      <path d="M42 27v10M19 52V43l23-9 22 9v9" stroke="#bf9957" strokeWidth="3" strokeLinecap="round"/>
      {[[42,20,"#ffe186","#f4b535","#e49a2d"],[19,51,"#ffaaa0","#ee786b","#d85a66"],[65,51,"#ffdf83","#edb344","#da9c29"]].map(([x,y,a,b,c]) => <g key={x} transform={`translate(${x} ${y})`}><path d="m0-10 11 5.5L0 1l-11-5.5z" fill={String(a)} /><path d="m-11-4.5L0 1v12l-11-5.5z" fill={String(b)} /><path d="M0 1l11-5.5v12L0 13z" fill={String(c)} /></g>)}
    </> : <g strokeLinejoin="round"><rect x="19" y="13" width="46" height="50" rx="7" fill={fill} stroke="#7962cf" strokeWidth="2"/><rect x="24" y="19" width="36" height="39" rx="4" fill="#fff9ff"/><rect x="32" y="9" width="20" height="12" rx="5" fill="#ddcaff" stroke="#8c71ce" strokeWidth="2"/><path d="m28 32 2 2 4-5m-6 16 2 2 4-5m4-10h14m-14 13h11" stroke="#9978df" strokeWidth="2.7" strokeLinecap="round" /></g>}
  </svg>;
}

function Title({ icon, children }: {icon: IconName; children: ReactNode}) {
  return <h2 className={`sh-title sh-title--${icon}`}><Glyph name={icon} />{children}</h2>;
}
function completionDate(value: string) {
  // D1 can return an ISO string or a UTC SQLite timestamp.
  const date = new Date(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/.test(value) ? value.replace(" ", "T") + "Z" : value);
  return Number.isNaN(date.getTime()) ? "" : new Intl.DateTimeFormat("zh-CN", { month: "numeric", day: "numeric" }).format(date);
}

const recommendations: Lang[] = ["Python", "C/C++", "JavaScript", "Go"];
const courses = languageOrder.map(language => courseDefinitions[language]);
const totalLessons = courses.reduce((n, course) => n + course.lessons.length, 0);
const maxLessons = Math.max(...courses.map(course => course.lessons.length));
const totalExercises = courses.reduce((n, course) => n + course.lessons.reduce((sum, lesson) => sum + lesson.exercises.length, 0), 0);

export default function StudioHome({ lang, topicByLang, completedTopics, progressReady, completionFeed, completionState }: Props) {
  const known = completionState === "ready";
  const finished = new Map(languageOrder.map(language => [language, new Set((completedTopics[language] || []).filter(index => Number.isInteger(index) && !!courseDefinitions[language].lessons[index])).size]));
  const done = [...finished.values()].reduce((n, count) => n + count, 0);
  const percent = Math.round(done / totalLessons * 100);
  const progressLanguages = [lang, ...languageOrder.filter(item => item !== lang).sort((a,b) => (finished.get(b) ?? 0) - (finished.get(a) ?? 0))].slice(0, 3);
  const activity = completionFeed.filter(item => languageOrder.includes(item.language as Lang) && !!courseDefinitions[item.language as Lang].lessons[item.topicIndex]).slice().sort((a,b) => b.completedAt.localeCompare(a.completedAt)).slice(0, 3);
  const current = topicByLang[lang];
  const features = [
    { kind: "entry" as const, title: "编程入门", desc: "从一个小问题开始，掌握编程基础。", href: `/courses/${courseDefinitions[lang].slug}` },
    { kind: "map" as const, title: "知识图谱", desc: "沿着知识间的联系，找到下一站。", href: buildCourseUrl(lang, current, "map") },
    { kind: "lab" as const, title: "在线实训", desc: "亲手写代码，用测试验证你的想法。", href: buildCourseUrl(lang, current, "lab") },
  ];
  return <article className="studio-home" aria-labelledby="studio-home-title">
    <header className="sh-hero">
      <div className="sh-hero-copy">
        <h1 id="studio-home-title">让每一个创意，<br/>都能变成<em>代码</em></h1>
        <p>从基础知识到项目实践，循序渐进，<br className="sh-hero-break" />用代码把你的想法变成现实。</p>
        <div className="sh-actions">
          <a className="sh-start" href={buildCourseUrl(lang, current)}><Glyph name="play"/>{known && (done > 0 || current > 0) ? "继续学习" : "开始学习"}</a>
          <a className="sh-path" href={`/courses/${courseDefinitions[lang].slug}`}><Glyph name="branch"/>了解学习路径</a>
        </div>
      </div>
      <div className="sh-art" aria-hidden="true"><span className="sh-window"/><svg className="sh-spark" viewBox="0 0 48 41" stroke="currentColor" strokeWidth="4" strokeLinecap="round" fill="none"><path d="m8 28-5-5m18-1-1-10m12 7 6-8"/></svg><Image src="/pastel-coding-hero.webp" width={1152} height={768} alt="" loading="eager" fetchPriority="high" unoptimized /></div>
    </header>
    <section className="sh-panel sh-progress">
      <div className="sh-head"><Title icon="target">我的学习进度</Title><span className="sh-rosette" aria-hidden="true"><Glyph name="star"/></span></div>
      <div className="sh-progress-meta"><span>整体进度</span><strong>{known ? percent + "%" : "—"}</strong></div>
      {known ? <progress aria-label="整体学习进度" value={done} max={totalLessons}/> : <span className="sh-progress-track" aria-hidden="true"/>}
      <div className="sh-progress-list">{progressLanguages.map(language => {
        const count = finished.get(language) ?? 0;
        return <a key={language} href={buildCourseUrl(language, topicByLang[language])}><LangMark lang={language}/><b>{language}</b><span>{!known ? "查看课程" : count === courseDefinitions[language].lessons.length ? "已完成" : count ? `已完成 ${count} 节` : "未完成章节"}</span></a>;
      })}</div>
      <small className="sh-progress-note" role="status">{known ? `已完成 ${done} / ${totalLessons} 个知识点` : completionState === "guest" ? "登录后可同步学习进度" : completionState === "error" ? "暂时无法读取学习进度" : "正在读取学习进度…"}</small>
    </section>
    <nav className="sh-features" aria-label="学习方式">{features.map(item => <a key={item.kind} className={`sh-feature sh-feature--${item.kind}`} href={item.href}><Spot kind={item.kind}/><span><b>{item.title}</b><small>{item.desc}</small></span><i><Glyph name="arrow"/></i></a>)}</nav>
    <section className="sh-panel sh-languages" id="studio-languages" tabIndex={-1}>
      <Title icon="code">编程语言学习入口</Title>
      <div className="sh-languages-grid">{courses.map(course => <a className={`sh-lang sh-tint--${course.slug}`} key={course.slug} href={buildCourseUrl(course.name, topicByLang[course.name])}><LangMark lang={course.name}/><span><b>{course.name}</b><small>{course.lessons.length} 节课程</small></span></a>)}</div>
    </section>
    <section className="sh-panel sh-recommend">
      <div className="sh-head"><Title icon="star">推荐课程</Title><a href={`/courses/${courseDefinitions[lang].slug}`}>查看课程目录 <Glyph name="arrow"/></a></div>
      <div className="sh-rec-grid">{recommendations.map(language => {
        const course = courseDefinitions[language], index = known && progressReady ? topicByLang[language] : 0, lesson = course.lessons[index];
        return <a className={`sh-rec sh-tint--${course.slug}`} key={course.slug} href={buildCourseUrl(language,index)}>
          <small>{language} <span>／</span> 第 {String(index + 1).padStart(2,"0")} 节</small><b>{lesson.topic}</b><p>{lesson.desc}</p><span className="sh-rec-meta"><Glyph name="books"/> {lesson.exercises.length} 项练习 <Glyph name="arrow"/></span>
        </a>;
      })}</div>
    </section>
    <aside className="sh-side" aria-label="学习概览">
      <section className="sh-panel sh-stats">
        <Title icon="chart">学习数据</Title>
        <div className="sh-chart-header"><span>各语言课程分布</span><small>章节数</small></div>
        <div className="sh-chart" aria-label="各语言章节数" role="list">{courses.map(course => <div key={course.slug} role="listitem" aria-label={`${course.name}：${course.lessons.length} 节`}><small aria-hidden="true">{course.lessons.length}</small><i aria-hidden="true" style={{height: `${course.lessons.length / maxLessons * 31}px`}}/><span aria-hidden="true">{langMarks[course.name]}</span></div>)}</div>
        <dl className="sh-counts">{[[languageOrder.length,"门语言"],[totalLessons,"个章节"],[totalExercises,"项练习"]].map(([value,label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
      </section>
      <section className="sh-panel sh-activity">
        <div className="sh-head"><Title icon="activity">学习动态</Title><a href="/profile?tab=history" aria-label="查看学习历史"><Glyph name="arrow"/></a></div>
        {known && activity.length > 0 ? <ul>{activity.map(item => { const language = item.language as Lang; return <li key={`${language}-${item.topicIndex}`}><a href={buildCourseUrl(language, item.topicIndex)}><span className="sh-check"><Glyph name="check"/></span><span>完成了「{courseDefinitions[language].lessons[item.topicIndex].topic}」</span><time dateTime={item.completedAt}>{completionDate(item.completedAt)}</time></a></li>; })}</ul> : <div className="sh-empty"><span><Glyph name="books"/></span><div><b>{completionState === "loading" ? "正在读取学习动态…" : completionState === "error" ? "暂时无法读取学习动态" : completionState === "guest" ? "还没有登录" : "你的学习记录从这里开始"}</b><p>{completionState === "guest" ? "登录后即可查看最近完成的章节。" : completionState === "error" ? "你仍然可以浏览课程并完成练习。" : "通过章节练习后，完成记录会出现在这里。"}</p>{completionState === "guest" && <a href="/login">登录账户</a>}</div></div>}
      </section>
    </aside>
  </article>;
}
