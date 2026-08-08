import type { Metadata } from "next";
import { headers } from "next/headers";

export async function generateMetadata(): Promise<Metadata> {
  const incoming = await headers();
  const host = incoming.get("x-forwarded-host") ?? incoming.get("host") ?? "localhost:3000";
  const protocol = incoming.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  const origin = `${protocol}://${host}`;
  const title = "Life, Off the Clock · The Morii Edition";
  const description = "足球、粤语歌、机票和瓷宝——Morii 的互动生活物件收藏。";
  const image = `${origin}/og-life-notes.png`;

  return {
    title,
    description,
    openGraph: { title, description, images: [{ url: image, width: 1200, height: 630, alt: "Life, Off the Clock" }] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export default function LifeNotesLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
