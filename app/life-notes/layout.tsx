import type { Metadata } from "next";

const title = "Life, Off the Clock · The Morii Edition";
const description = "足球、粤语歌、机票和瓷宝——Morii 的互动生活物件收藏。";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, images: [{ url: "/og-life-notes.png", width: 1200, height: 630, alt: "Life, Off the Clock" }] },
  twitter: { card: "summary_large_image", title, description, images: ["/og-life-notes.png"] },
};

export default function LifeNotesLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
