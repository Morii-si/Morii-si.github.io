import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const incoming = await headers();
  const host = incoming.get("x-forwarded-host") ?? incoming.get("host") ?? "localhost:3000";
  const protocol = incoming.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  const origin = `${protocol}://${host}`;
  const description = "A dreamer's AI-native log — AI 产品、商业判断与生活档案。";

  return {
    title: "The Morii Edition — Morii Tang",
    description,
    icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
    openGraph: {
      title: "The Morii Edition — Morii Tang",
      description,
      images: [{ url: `${origin}/og.png`, width: 1200, height: 630, alt: "The Morii Edition" }],
    },
    twitter: { card: "summary_large_image", title: "The Morii Edition — Morii Tang", description, images: [`${origin}/og.png`] },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <head>
        <meta name="theme-color" content="#f7f4ef" />
      </head>
      <body>{children}</body>
    </html>
  );
}
