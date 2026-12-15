import { cppTeaching } from "./cpp";
import { combineSections } from "./combine";
import { cppFine } from "./fine/cpp";
import { goFine } from "./fine/go";
import { javaFine } from "./fine/java";
import { javascriptFine } from "./fine/javascript";
import { kotlinFine } from "./fine/kotlin";
import { pythonFine } from "./fine/python";
import { rustFine } from "./fine/rust";
import type { FineLessons, PracticedSection } from "./fine/types";
import { typescriptFine } from "./fine/typescript";
import { goTeaching } from "./go";
import { javaTeaching } from "./java";
import { javascriptTeaching } from "./javascript";
import { kotlinTeaching } from "./kotlin";
import { pythonTeaching } from "./python";
import { rustTeaching } from "./rust";
import { typescriptTeaching } from "./typescript";
import type { LessonTeaching } from "./types";

// Keep supplemental teaching separate from lesson identity, the lab and its judging contract.
export const baseTeaching: LessonTeaching = {
  ...pythonTeaching,
  ...cppTeaching,
  ...javascriptTeaching,
  ...javaTeaching,
  ...typescriptTeaching,
  ...goTeaching,
  ...rustTeaching,
  ...kotlinTeaching,
};

export const fineTeaching: FineLessons = {
  ...pythonFine,
  ...cppFine,
  ...javascriptFine,
  ...javaFine,
  ...typescriptFine,
  ...goFine,
  ...rustFine,
  ...kotlinFine,
};

export const lessonTeaching: Readonly<Record<string, readonly PracticedSection[]>> =
  Object.fromEntries(Object.keys(baseTeaching).map((id) => [id, combineSections(id, baseTeaching, fineTeaching)]));

const noSections: readonly PracticedSection[] = [];

export function getTeachingSections(lessonId: string): readonly PracticedSection[] {
  return Object.hasOwn(lessonTeaching, lessonId) ? lessonTeaching[lessonId] : noSections;
}
