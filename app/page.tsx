import EntrancePage from "./entrance/entrance-page";

export default async function Page({ searchParams }: { searchParams: Promise<{ view?: string }> }) {
  const { view } = await searchParams;
  return <EntrancePage startWithIntro={view !== "account"} />;
}
