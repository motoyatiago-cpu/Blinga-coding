import LearningWorkspace from "../learning-workspace";
import { isCourseLanguage } from "../../data/languages";

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string | string[]; topic?: string | string[] }>;
}) {
  const params = await searchParams;
  const lang = Array.isArray(params.lang) ? params.lang[0] : params.lang;
  const topic = Array.isArray(params.topic) ? params.topic[0] : params.topic;
  return <LearningWorkspace initialWelcome={!lang} initialLanguage={isCourseLanguage(lang) ? lang : undefined} initialTopic={topic ?? null} />;
}
