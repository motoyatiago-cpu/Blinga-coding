import type { Lang } from "../data/languages";

const languageVisuals: Record<Lang, { short: string; tone: string }> = {
  Python: { short: "Py", tone: "sky" },
  "C/C++": { short: "C++", tone: "lilac" },
  JavaScript: { short: "JS", tone: "cream" },
  Java: { short: "Jv", tone: "peach" },
  TypeScript: { short: "TS", tone: "sky" },
  Go: { short: "Go", tone: "mint" },
  Rust: { short: "Rs", tone: "peach" },
  Kotlin: { short: "Kt", tone: "lilac" },
};

export function StudioLanguageMark({ lang }: { lang: Lang }) {
  const { short, tone } = languageVisuals[lang];
  return <span className="studio-reader-mark" data-tone={tone} aria-hidden="true">{short}</span>;
}
