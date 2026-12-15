import { useEffect, useRef, useState } from "react";
import { normalizeCourseTopics } from "../data/course-content";
import { createProgressWriter, parseProgress, type LearningProgress } from "./progress-sync";

export function useProgressSync(
  lang: LearningProgress["activeLanguage"],
  topics: LearningProgress["topics"],
  restore: (progress: LearningProgress | null) => void,
) {
  const [state, setState] = useState<"loading" | "unavailable" | "ready">("loading");
  const writer = useRef<ReturnType<typeof createProgressWriter> | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    const sync = createProgressWriter(async body => {
      const response = await fetch("/api/progress", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body,
        signal: AbortSignal.any([signal, AbortSignal.timeout(15_000)]),
      });
      if (response.status === 401) sync.stop();
      if (!response.ok || !(await response.json()).saved) throw new Error("学习进度同步失败");
    });
    writer.current = sync;
    let loading = false;
    let loaded = false;
    let guest = false;

    async function reconnect() {
      if (signal.aborted || loading || guest) return;
      if (loaded) return sync.retry();
      loading = true;
      try {
        const response = await fetch("/api/progress", {
          headers: { Accept: "application/json" },
          cache: "no-store",
          signal: AbortSignal.any([signal, AbortSignal.timeout(12_000)]),
        });
        guest = response.status === 401;
        if (!response.ok) throw new Error("学习进度恢复失败");
        const progress = parseProgress(await response.json());
        if (signal.aborted) return;
        sync.enable(progress && { ...progress, topics: normalizeCourseTopics(progress.topics) });
        restore(progress);
        loaded = true;
        setState("ready");
      } catch {
        if (!signal.aborted) setState("unavailable");
      } finally {
        loading = false;
      }
    }
    void reconnect();
    window.addEventListener("online", reconnect);
    window.addEventListener("focus", reconnect);
    return () => {
      controller.abort();
      sync.stop();
      writer.current = null;
      window.removeEventListener("online", reconnect);
      window.removeEventListener("focus", reconnect);
    };
  }, [restore]);

  useEffect(() => {
    if (state !== "ready") return;
    const timer = window.setTimeout(() => {
      void writer.current?.enqueue({ activeLanguage: lang, topics });
    }, 500);
    return () => window.clearTimeout(timer);
  }, [lang, state, topics]);

  return state !== "loading";
}
