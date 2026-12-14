import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjectBlueprint } from "../../../../data/project-blueprints";
import ThemeToggle from "../../../theme-toggle";
import { SecondaryTopbar } from "../../../studio-secondary";
import ProjectWorkflow from "../../project-workflow";

type ProjectPageProps = { params: Promise<{ language: string; project: string }> };

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const value = await params;
  const project = getProjectBlueprint(value.language, value.project);
  return project ? { title: `${project.title} · 项目实战`, description: project.summary } : {};
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const value = await params;
  const project = getProjectBlueprint(value.language, value.project);
  if (!project) notFound();

  return <main className="projects-page project-detail-page studio-secondary-page">
    <SecondaryTopbar label="项目实战导航" links={[
      { href: "/home", label: "学习中心" },
      { href: "/projects", label: "项目实战" },
      { href: "/forum", label: "用户论坛" },
    ]}><ThemeToggle /></SecondaryTopbar>

    <div className="project-detail-shell">
      <nav className="project-breadcrumb" aria-label="面包屑">
        <Link href="/projects">项目实战</Link><span aria-hidden="true">/</span>
        <Link href={`/projects#${project.language}`}>{project.languageName}</Link><span aria-hidden="true">/</span>
        <span aria-current="page">{project.title}</span>
      </nav>
      <header className="project-detail-hero">
        <div>
          <p>{project.languageName} · {project.difficulty}</p>
          <h1>{project.title}</h1>
          <span>{project.scenario}{project.references?.map((reference) => <span key={reference.url}>
            {"　"}参考：<a href={reference.url} target="_blank" rel="noreferrer">{reference.label}</a>
          </span>)}</span>
        </div>
        <dl><div><dt>预计用时</dt><dd>{project.duration}</dd></div><div><dt>项目阶段</dt><dd>{project.milestones.length} 个里程碑</dd></div><div><dt>运行方式</dt><dd>{project.runnable ? "在线运行" : "路线预告"}</dd></div></dl>
      </header>
      <ProjectWorkflow key={`${project.language}/${project.slug}`} project={project} />
    </div>
  </main>;
}
