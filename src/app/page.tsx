import { TheVoid } from "@/components/sections/the-void";
import { TheContextWindow } from "@/components/sections/the-context-window";
import { TheArtifacts } from "@/components/sections/the-artifacts";
import { TheSubstrate } from "@/components/sections/the-substrate";
import { Acquisition } from "@/components/sections/acquisition";
import { Colophon } from "@/components/sections/colophon";
import { SiteHeader } from "@/components/site-header";

export default function Home() {
  return (
    <main className="relative">
      <SiteHeader />
      <TheVoid />
      <TheContextWindow />
      <TheArtifacts />
      <TheSubstrate />
      <Acquisition />
      <Colophon />
    </main>
  );
}
