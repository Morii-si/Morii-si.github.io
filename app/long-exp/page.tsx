import type { Metadata } from "next";
import { LongExpExperience } from "./long-exp-experience";

export const metadata: Metadata = {
  title: "The Morii Edition · Long Experiment",
  description: "The complete Morii Edition collected into one continuous romantic broadsheet.",
};

export default function LongExpPage() {
  return <LongExpExperience />;
}
