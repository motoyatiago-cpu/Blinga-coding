"use client";

import type { MouseEvent, Ref } from "react";
import AccountMenu from "./account-menu";
import ThemeToggle from "./theme-toggle";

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

export function followStudioViewLink(event: MouseEvent<HTMLAnchorElement>, navigate: () => void) {
  if (event.defaultPrevented || event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  navigate();
}

export default function StudioNavigation({ isHome, onSearch, searchRef, inert }: {
  isHome?: boolean;
  onSearch?: () => void;
  searchRef?: Ref<HTMLButtonElement>;
  inert?: boolean;
}) {
  return <header className="studio-topbar" inert={inert || undefined} aria-hidden={inert || undefined}>
    <div className="studio-topbar-inner">
      <a className="studio-brand" href="/home" aria-current={isHome ? "page" : undefined}><span><StudioGlyph name="code" /></span><b className="studio-brand-name">BlingaCoding</b></a>
      <div className="studio-topbar-actions">
        {onSearch && <button type="button" ref={searchRef} className="studio-search search-trigger" onClick={onSearch} aria-label="搜索课程、知识点或练习"><StudioGlyph name="search" /><span>搜索课程、知识点或练习…</span></button>}
        <ThemeToggle />
        <AccountMenu showNotifications />
      </div>
    </div>
  </header>;
}
