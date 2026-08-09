import { LifeNotesExperience } from "./life-notes-experience";

export default async function LifeNotesPage({ searchParams }: { searchParams: Promise<{ longExp?: string }> }) {
  const params = await searchParams;
  return <LifeNotesExperience embedded={params.longExp === "1"} />;
}
