import type { TeachingSection } from "../types";

/** A task and a concrete verification result, not a new graded exercise. */
export type TeachingPractice = readonly [task: string, selfCheck: string];
export type PracticedSection = TeachingSection & { practice: TeachingPractice; stdin?: string };
export type FineLessons = Readonly<Record<string, {
  practice: readonly TeachingPractice[];
  more: readonly PracticedSection[];
}>>;

export function micro(
  title: string,
  concept: string,
  syntax: string,
  code: string,
  output: string,
  walkthrough: string,
  task: string,
  selfCheck: string,
): PracticedSection {
  return { title, concept, syntax, code, output, walkthrough, pitfall: "", application: "", practice: [task, selfCheck] };
}
