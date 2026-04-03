import * as React from "react";
import { LandingHeader } from "../components/figma-landing/LandingHeader";
import { LandingHero } from "../components/figma-landing/LandingHero";
import { LandingPanelImageDouble } from "../components/figma-landing/LandingPanelImageDouble";
import { CurriculumCardGrid } from "../components/figma-landing/CurriculumCardGrid";
import { LandingFooter } from "../components/figma-landing/LandingFooter";

export function LandingPage() {
  return (
    <div style={{ minHeight: "100vh", backgroundColor: "var(--figma-color-background-default-default)" }}>
      <LandingHeader />
      <main>
        <LandingHero />
        <LandingPanelImageDouble />
        <CurriculumCardGrid />
      </main>
      <LandingFooter />
    </div>
  );
}

