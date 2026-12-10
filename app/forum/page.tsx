import type { Metadata } from "next";
import ThemeToggle from "../theme-toggle";
import { SecondaryTopbar } from "../studio-secondary";
import ForumClient from "./forum-client";

export const metadata: Metadata = {
  title: "用户论坛 · Blinga coding",
  description: "Blinga coding 用户论坛。",
};

export default function ForumPage() {
  return (
    <main className="forum-page studio-secondary-page">
      <SecondaryTopbar label="论坛导航" links={[
        { href: "/home", label: "学习中心" },
        { href: "/forum", label: "论坛", active: true },
        { href: "/home?assistant=open", label: "AI 问答" },
      ]}><ThemeToggle /></SecondaryTopbar>
      <ForumClient />
    </main>
  );
}
