import type { Metadata } from "next";
import "./globals.css";

const description = "A dreamer's AI-native log — AI 产品、商业判断与生活档案。";

export const metadata: Metadata = {
  metadataBase: new URL("https://morii-edition.cn"),
  title: "The Morii Edition — Morii Tang",
  description,
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
  openGraph: {
    title: "The Morii Edition — Morii Tang",
    description,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "The Morii Edition" }],
  },
  twitter: { card: "summary_large_image", title: "The Morii Edition — Morii Tang", description, images: ["/og.png"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <head>
        <meta name="theme-color" content="#f7f4ef" />
        <link
          rel="preload"
          href="/fonts/ChillHuoKai-Condensed-Regular-subset.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <div hidden aria-hidden="true" data-design-contract dangerouslySetInnerHTML={{ __html: "<!-- THESIS: A personal newspaper where three colored story windows turn work, judgment, and life into explorable columns; refuse generic portfolio cards. OWN-WORLD: warm dotted newsprint, black editorial rules, coral/blue/peach paper layers, authored chibi portraits, fine botanical and waveform marks. STORY: understand Morii through three stable columns and enter Work Log, Life Notes, or Photo Diary. FIRST VIEWPORT: one 1680x900 broadsheet, compact utility bar and masthead above a one-third/two-thirds editorial grid; story entrances sit directly on their destination regions. FORM: approved Version One reference, exact-reproduction path. FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, and DESIGN.md -->" }} />
        {children}
      </body>
    </html>
  );
}
