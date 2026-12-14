export const PROJECT_LANGUAGE_SLUGS = ["python", "c-cpp", "javascript", "java", "typescript", "go", "rust", "kotlin"] as const;

export type ProjectLanguageSlug = typeof PROJECT_LANGUAGE_SLUGS[number];

export function isProjectLanguage(value: string): value is ProjectLanguageSlug {
  return PROJECT_LANGUAGE_SLUGS.some((slug) => slug === value);
}

export function getProjectPracticeLink(courseSlug: string) {
  return isProjectLanguage(courseSlug)
    ? { href: `/projects#${courseSlug}`, label: "项目实战" }
    : { href: "/projects", label: "浏览项目实战" };
}
