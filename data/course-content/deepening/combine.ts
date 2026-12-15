import type { LessonTeaching } from "./types";
import type { FineLessons, PracticedSection } from "./fine/types";

export function combineSections(id: string, base: LessonTeaching, fine: FineLessons): readonly PracticedSection[] {
  const sections = base[id];
  const entry = fine[id];
  if (!sections || !entry || entry.practice.length !== sections.length || entry.more.length === 0) {
    throw new Error(`Incomplete teaching practices: ${id}`);
  }
  return [
    ...sections.map((section, index) => ({ ...section, practice: entry.practice[index] })),
    ...entry.more,
  ];
}
