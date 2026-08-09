import type { Metadata } from "next";
import WorkLogExperience from "./ai-native/WorkLogExperience";

export const metadata: Metadata = {
  title: "AI Native Journey — The Morii Edition",
  description: "Morii Tang 的五段 AI Native 产品经历与 35mm 显影时间线。",
};

export default async function WorkLogPage({ searchParams }: { searchParams: Promise<{ longExp?: string }> }) {
  const params = await searchParams;
  return <WorkLogExperience embedded={params.longExp === "1"} />;
}
