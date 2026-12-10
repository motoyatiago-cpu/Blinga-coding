import type { Metadata } from "next";
import Link from "next/link";
import { PROJECT_LANGUAGE_META, PROJECT_LANGUAGE_SLUGS, getProjectsForLanguage } from "../../data/project-blueprints";
import ThemeToggle from "../theme-toggle";
import { SecondaryIllustration, SecondaryTopbar } from "../studio-secondary";

export const metadata: Metadata = {
  title: "项目实战 · Blinga coding",
  description: "把课程知识点串成可完成、可运行的编程项目。",
};

export default function ProjectsPage() {
  const projects = PROJECT_LANGUAGE_SLUGS.flatMap(getProjectsForLanguage);
  return <main className="projects-page studio-secondary-page">
    <SecondaryTopbar label="项目实战导航" links={[
      { href: "/home", label: "学习中心" },
      { href: "/projects", label: "项目实战", active: true },
      { href: "/forum", label: "用户论坛" },
    ]}><ThemeToggle /></SecondaryTopbar>

    <section className="studio-projects-hero" aria-labelledby="studio-projects-title">
      <div>
        <span className="studio-section-chip">项目实战</span>
        <h1 id="studio-projects-title">把知识点，做成能运行的作品</h1>
        <p>把课程串成可完成的里程碑。先做出一个可以运行的案例，再挑战更完整的项目。</p>
        <div className="projects-hero-stats" aria-label="项目概览">
          <span><b>{PROJECT_LANGUAGE_SLUGS.length}</b> 种语言</span><span><b>{projects.length}</b> 个项目蓝图</span><span><b>{projects.filter((project) => project.runnable).length}</b> 个在线案例</span>
        </div>
      </div>
      <SecondaryIllustration />
    </section>

    <div className="projects-catalog">
      {PROJECT_LANGUAGE_SLUGS.map((language) => {
        const meta = PROJECT_LANGUAGE_META[language];
        const projects = getProjectsForLanguage(language);
        return <section className="projects-language" id={language} key={language} aria-labelledby={`${language}-title`}>
          <header>
            <span className="projects-language-mark" aria-hidden="true">{meta.short}</span>
            <div><p>学习路线</p><h2 id={`${language}-title`}>{meta.name}</h2><span>{meta.description}</span></div>
            <Link href={`/courses/${language}`}>查看课程 →</Link>
          </header>
          <div className="project-card-grid">
            {projects.map((project) => <article className="project-card" key={project.slug}>
              <div className="project-card-meta">
                <span>{project.difficulty}</span><span>{project.duration}</span>
                <b data-runnable={project.runnable}>{project.runnable ? "可在线运行" : "路线预告"}</b>
              </div>
              <h3>{project.title}</h3>
              <p>{project.summary}</p>
              <ul aria-label="涉及知识点">{project.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
              <div className="project-card-foot"><span>{project.milestones.length} 个里程碑</span><Link href={`/projects/${language}/${project.slug}`}>查看项目 <span aria-hidden="true">→</span></Link></div>
            </article>)}
          </div>
        </section>;
      })}
    </div>
  </main>;
}
