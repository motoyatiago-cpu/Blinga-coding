import type { Lang } from "../data/languages";

export type LearningProgress = { activeLanguage: Lang; topics: Record<Lang, number> };

// Rendering a fallback lesson is safe. Writing it back is only safe after a
// successful, well-formed GET (including an explicitly empty account).
export function parseProgress(data: unknown): LearningProgress | null {
  if (data && typeof data === "object" && "progress" in data) {
    const p = data.progress;
    if (p === null && !("updatedAt" in data)) return null;
    if (p && typeof p === "object" && "activeLanguage" in p && typeof p.activeLanguage === "string"
        && "topics" in p && p.topics && typeof p.topics === "object" && !Array.isArray(p.topics)
        && Object.values(p.topics).every(value => Number.isInteger(value) && value >= 0)) {
      return p as LearningProgress;
    }
  }
  throw new Error("学习进度数据无效");
}

// Serialise writes for one mounted workspace. Only the latest pending
// selection is useful; aborting a previous fetch cannot undo a server write.
export function createProgressWriter(save: (body: string) => Promise<void>) {
  let saved = "";
  let pending = "";
  let writing = false;
  let enabled = false;

  async function flush() {
    if (!enabled || writing || !pending) return;
    const next = pending;
    pending = "";
    if (saved === next) return;
    writing = true;
    try {
      await save(next);
      saved = next;
    } catch {
      // Ambiguous network failure: never assume a previous value is current.
      saved = "";
      if (!pending) {
        if (enabled) pending = next;
        return;
      }
    } finally {
      writing = false;
    }
    await flush();
  }

  return {
    enable(progress: LearningProgress | null) {
      saved = progress ? JSON.stringify(progress) : "";
      enabled = true;
    },
    enqueue(progress: LearningProgress) {
      if (!enabled) return;
      pending = JSON.stringify(progress);
      return flush();
    },
    retry: flush,
    stop() {
      enabled = false;
      pending = "";
    },
  };
}
