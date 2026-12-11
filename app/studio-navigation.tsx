"use client";

import { useEffect, useRef, type MouseEvent, type Ref } from "react";
import AccountMenu from "./account-menu";
import ThemeToggle from "./theme-toggle";
import { buildCourseUrl } from "./course-links";
import type { Lang } from "../data/languages";

export type StudioView = "learn" | "lab" | "map" | "notes";

const glyphs = {
  code: <path d="m7 6-6 6 6 6m10-12 6 6-6 6m-3-15-4 18"/>,
  book: <path d="M12 5c-3-2-6-2-10-1v15c4-1 7-1 10 1 3-2 6-2 10-1V4c-4-1-7-1-10 1Zm0 0v15"/>,
  graph: <><circle cx="12" cy="4" r="2.5"/><circle cx="5" cy="18" r="2.5"/><circle cx="19" cy="18" r="2.5"/><path d="m11 6-5 9m7-9 5 9M8 18h8"/></>,
  terminal: <><rect x="2" y="4" width="20" height="16" rx="3"/><path d="m6 8 4 4-4 4m7 0h4"/></>,
  search: <><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4.5 4.5"/></>,
  note: <><rect x="4" y="3" width="16" height="18" rx="3"/><path d="M8 8h8m-8 4h8m-8 4h4"/></>,
  home: <><path d="m2.5 11 9.5-8 9.5 8M5 10v11h14V10m-9 11v-6h4v6"/></>,
};

export function StudioGlyph({ name }: { name: keyof typeof glyphs }) {
  return <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{glyphs[name]}</svg>;
}

const views = [
  { id: "learn", label: "课程", icon: "book" },
  { id: "map", label: "知识图谱", icon: "graph" },
  { id: "lab", label: "在线实训", icon: "terminal" },
  { id: "notes", label: "学习笔记", icon: "note" },
] as const;

export default function StudioNavigation({ lang, topicIndex, current, onView, onSearch, searchRef, inert }: {
  lang: Lang; topicIndex: number; current: StudioView | "home";
  onView: (view: StudioView) => void; onSearch: () => void;
  searchRef: Ref<HTMLButtonElement>; inert: boolean;
}) {
  const navRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const nav = navRef.current;
    const active = nav?.querySelector<HTMLAnchorElement>('a[aria-current="page"]');
    if (!nav || !active) return;

    function revealActive() {
      if (!nav || !active || nav.scrollWidth <= nav.clientWidth) return;
      const rail = nav.getBoundingClientRect();
      const link = active.getBoundingClientRect();
      const inset = 4;
      const before = link.left - rail.left - inset;
      const after = link.right - rail.right + inset;
      // Move only the horizontal navigation, not the page or course heading.
      if (before < 0) nav.scrollLeft += before;
      else if (after > 0) nav.scrollLeft += after;
    }
    revealActive();
    const observer = new ResizeObserver(revealActive);
    observer.observe(nav);
    return () => observer.disconnect();
  }, [current]);

  function select(event: MouseEvent<HTMLAnchorElement>, view: StudioView) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    onView(view);
  }
  return <header className="studio-topbar" inert={inert || undefined} aria-hidden={inert || undefined}>
    <div className="studio-topbar-inner">
      <a className="studio-brand" href="/home"><span><StudioGlyph name="code" /></span><b className="studio-brand-name">BlingaCoding</b></a>
      <nav className="studio-primary-nav" aria-label="站点导航" ref={navRef}>
        <a href="/home" aria-current={current === "home" ? "page" : undefined}><StudioGlyph name="home" />首页</a>
        {views.map(({ id, label, icon }) => <a key={id} id={`workspace-tab-${id}`} href={buildCourseUrl(lang, topicIndex, id)} onClick={(event) => select(event, id)} aria-current={current === id ? "page" : undefined}><StudioGlyph name={icon} />{label}</a>)}
        <a href="/projects">项目</a>
        <a href="/review">复习</a>
        <a href="/forum">论坛</a>
      </nav>
      <div className="studio-topbar-actions">
        <button type="button" ref={searchRef} className="studio-search search-trigger" onClick={onSearch} aria-label="搜索课程、知识点或练习"><StudioGlyph name="search" /><span>搜索课程、知识点或练习…</span></button>
        <ThemeToggle />
        <AccountMenu showNotifications />
      </div>
    </div>
  </header>;
}
