import type { Metadata } from "next";
import { PhotoDiary } from "./photo-diary";

export const metadata: Metadata = {
  title: "Photo Diary · The Morii Edition",
  description: "The Morii Edition 3D photo archive.",
};

export default async function PhotoDiaryPage({ searchParams }: { searchParams: Promise<{ longExp?: string }> }) {
  const params = await searchParams;
  return <PhotoDiary embedded={params.longExp === "1"} />;
}
