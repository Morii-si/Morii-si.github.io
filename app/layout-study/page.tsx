import { MoriiHome } from "../morii-home";

export default async function LayoutStudyPage({ searchParams }: { searchParams: Promise<{ "long-exp"?: string }> }) {
  const params = await searchParams;
  return <MoriiHome layoutVariant="wide-column-one" embedded={params["long-exp"] === "1"} />;
}
