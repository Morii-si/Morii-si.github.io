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
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;0,800;0,900;1,600;1,700;1,800;1,900&amp;display=swap" rel="stylesheet" />
        <meta name="theme-color" content="#f7f4ef" />
      </head>
      <body>{children}</body>
    </html>
  );
}
