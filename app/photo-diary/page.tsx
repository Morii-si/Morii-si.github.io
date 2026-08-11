import type { Metadata } from "next";
import { PhotoDiary } from "./photo-diary";

export const metadata: Metadata = {
  title: "Photo Diary · The Morii Edition",
  description: "The Morii Edition 3D photo archive.",
};

export default function PhotoDiaryPage() {
  return <PhotoDiary />;
}
