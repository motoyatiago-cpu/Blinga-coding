import Image from "next/image";
import { notFound } from "next/navigation";
import { courseDefinitions, languageOrder } from "../../../data/course-content";
import { getProjectPracticeLink } from "../../../data/project-languages";
import AccountMenu from "../../account-menu";
import { buildCourseUrl } from "../../course-links";
import { studioCourseGroups } from "../../studio-course-groups";
import { StudioGlyph } from "../../studio-navigation";
import { StudioLanguageMark } from "../../studio-reading";
import ThemeToggle from "../../theme-toggle";
import "../../studio-reading.css";

const courseBySlug = new Map<string, (typeof courseDefinitions)[typeof languageOrder[number]]>(
  languageOrder.map((language) => [courseDefinitions[language].slug, courseDefinitions[language]]),
);

export default async function CoursePage({ params }: { params: Promise<{ language: string }> }) {
  const { language } = await params;
  const course = courseBySlug.get(language);
  if (!course) notFound();
  const slug = course.slug;
  const projectPractice = getProjectPracticeLink(slug);

  return <main className="course-page studio-course-page">
    <header className="studio-topbar">
      <div className="studio-topbar-inner">
        <a className="studio-brand" href="/home"><span><StudioGlyph name="code" /></span>BlingaCoding</a>
        <nav className="studio-primary-nav" aria-label="站点导航">
          <a href="/home"><StudioGlyph name="home" />首页</a>
          <a aria-current="page" href={`/courses/${slug}`}><StudioGlyph name="book" />课程目录</a>
          <a href={buildCourseUrl(course.queryName, 0, "map")}><StudioGlyph name="graph" />知识图谱</a>
          <a href={buildCourseUrl(course.queryName, 0, "lab")}><StudioGlyph name="terminal" />在线实训</a>
          <a href={projectPractice.href}>{projectPractice.label}</a>
        </nav>
        <div className="studio-topbar-actions"><ThemeToggle /><AccountMenu showNotifications /></div>
      </div>
    </header>

    <div className="studio-course-catalog">
      <header className="studio-catalog-panel studio-catalog-heading">
        <div>
          <nav className="studio-reader-crumbs" aria-label="当前位置"><a href="/home">学习中心</a><span aria-hidden="true">/</span><span aria-current="page">{course.name}</span></nav>
          <h1>{course.name} 分级课程</h1><p>{course.description}</p>
          <div className="studio-catalog-metrics">
            <span>{studioCourseGroups.length} 个学习阶段</span>
            <span>{course.lessons.length} 节课程</span>
            <span>{course.lessons.reduce((n, lesson) => n + lesson.exercises.length, 0)} 个分级练习</span>
          </div>
          <a className="studio-reader-action studio-reader-action-mint" href={buildCourseUrl(course.queryName, 0)}>开始第一节</a>
        </div>
        <Image src="/pastel-coding-hero.webp" width={1152} height={768} alt="" unoptimized />
      </header>
      <div className="studio-catalog-layout">
        <nav className="studio-catalog-panel studio-catalog-links" aria-label="编程语言">
          <h2>编程语言</h2>
          {languageOrder.map((item) => {
            const target = courseDefinitions[item];
            return <a href={`/courses/${target.slug}`} aria-current={target.slug === slug ? "page" : undefined} aria-label={`进入 ${target.name} 课程`} key={item}><StudioLanguageMark lang={item} />{target.name}</a>;
          })}
        </nav>
        <section className="studio-catalog-levels" aria-label={`${course.name} 知识点`}>
          {studioCourseGroups.map((group, groupIndex) => <section className="studio-catalog-panel studio-catalog-chapter" key={group.title}>
            <h2><span className="studio-reader-level-badge">第 {groupIndex + 1} 章</span>{group.title}</h2>
            <p>{group.note}</p>
            <ol>
              {course.lessons.slice(group.start, group.end).map((lesson, index) => {
                const lessonIndex = group.start + index;
                return <li key={lesson.id}><a href={buildCourseUrl(course.queryName, lessonIndex)}>
                  <small>{String(lessonIndex + 1).padStart(2, "0")}</small><strong>{lesson.title}</strong><span aria-hidden="true">›</span>
                </a></li>;
              })}
            </ol>
          </section>)}
        </section>
      </div>
    </div>
  </main>;
}
