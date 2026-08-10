import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { LongExpExperience } from "./long-exp/long-exp-experience";

export default async function Home() {
  const requestHeaders = await headers();
  const host = (requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "").split(":")[0];

  if ([
    "morii-edition-long-exp.finches-breads4z.chatgpt.site",
    "the-morii-edition-portfolio.honey-swan-3812.chatgpt.site",
  ].includes(host)) {
    redirect("/long-exp");
  }

  return <LongExpExperience />;
}
