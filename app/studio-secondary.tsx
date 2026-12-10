import Image from "next/image";
import type { ReactNode } from "react";
import "./studio-secondary.css";

export type SecondaryLink = { href: string; label: string; active?: boolean };

export function SecondaryTopbar({ label, links, children }: {
  label: string;
  links: readonly SecondaryLink[];
  children: ReactNode;
}) {
  return <header className="studio-secondary-bar">
    <div className="studio-secondary-bar-inner">
      <a className="studio-brand" href="/home">
        <span aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="m7 6-6 6 6 6m10-12 6 6-6 6m-3-15-4 18" /></svg></span>
        BlingaCoding
      </a>
      <nav aria-label={label}>{links.map(({ href, label: text, active }) =>
        <a key={href} href={href} aria-current={active ? "page" : undefined}>{text}</a>,
      )}</nav>
      {children}
    </div>
  </header>;
}

export function SecondaryIllustration({ priority = false }: { priority?: boolean }) {
  return <div className="studio-secondary-illustration" aria-hidden="true">
    <Image src="/pastel-coding-hero.webp" alt="" width={1152} height={768} priority={priority} unoptimized />
  </div>;
}

export function StudioAuthFrame({ formTitle, mode, controls, children }: {
  formTitle: string;
  mode: "login" | "register";
  controls: ReactNode;
  children: ReactNode;
}) {
  return <main className="studio-auth-page">
    <SecondaryTopbar label="账户导航" links={[
      { href: "/home", label: "学习中心" },
      { href: "/login", label: "登录", active: mode === "login" },
      { href: "/register", label: "注册", active: mode === "register" },
    ]}>{controls}</SecondaryTopbar>
    <div className="studio-auth-shell">
      <aside className="studio-auth-story" aria-labelledby="studio-auth-message">
        <b className="studio-section-chip">你的编程学习空间</b>
        <h2 id="studio-auth-message">让每一个创意，<br />都能变成代码。</h2>
        <p>从第一行代码开始，保存学习进度，把想法慢慢做成作品。</p>
        <SecondaryIllustration priority />
      </aside>
      <section className="login-panel studio-auth-panel" aria-labelledby={formTitle}>{children}</section>
    </div>
  </main>;
}
