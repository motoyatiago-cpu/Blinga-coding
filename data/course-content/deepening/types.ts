export type TeachingSection = {
  title: string;
  concept: string;
  syntax: string;
  code: string;
  output: string;
  walkthrough: string;
  pitfall: string;
  application: string;
};

export type LessonTeaching = Readonly<Record<string, readonly TeachingSection[]>>;

export function section(
  title: string,
  concept: string,
  syntax: string,
  code: string,
  output: string,
  walkthrough: string,
  pitfall: string,
  application: string,
): TeachingSection {
  return { title, concept, syntax, code, output, walkthrough, pitfall, application };
}
