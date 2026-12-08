import LearningWorkspace from "../learning-workspace";

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}) {
  const { lang } = await searchParams;
  return <LearningWorkspace initialWelcome={!lang} />;
}
