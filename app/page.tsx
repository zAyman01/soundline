import type { Metadata } from "next";
import { Hero } from "@/components/sections/hero";
import { ProofRegister } from "@/components/sections/proof-register";
import { Drift } from "@/components/sections/drift";
import { Showcase } from "@/components/sections/showcase";
import { Passage } from "@/components/sections/passage";
import { Metrics } from "@/components/sections/metrics";
import { CaseTeaser } from "@/components/sections/case-teaser";
import { Voices } from "@/components/sections/voices";
import { Closing } from "@/components/sections/closing";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  description: site.description,
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProofRegister />
      <Drift />
      <Showcase />
      <Passage />
      <Metrics />
      <CaseTeaser />
      <Voices />
      <Closing />
    </>
  );
}
