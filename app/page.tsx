import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { MoriiHome } from "./morii-home";

export default async function Home() {
  const requestHeaders = await headers();
  const host = (requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "").split(":")[0];

  if (host === "morii-edition-long-exp.finches-breads4z.chatgpt.site") {
    redirect("/long-exp");
  }

  return <MoriiHome layoutVariant="wide-column-one" />;
}
