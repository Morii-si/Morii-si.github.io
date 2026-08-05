import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Morii Tang — AI Product Manager",
  description: "A configurable editorial opening canvas for Morii Tang's portfolio.",
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
