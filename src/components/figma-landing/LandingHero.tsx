import * as React from "react";
import { FigmaButton } from "../FigmaButton";

export function LandingHero() {
  return (
    <section
      style={{
        backgroundColor: "var(--figma-color-background-default-default)",
        color: "var(--figma-color-text-default-default)",
        padding: `var(--figma-size-space-2400) var(--figma-size-space-400) var(--figma-size-space-1200)`,
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto", textAlign: "center" }}>
        <h1
          style={{
            fontFamily: "var(--figma-typo-title-hero-font-family)",
            fontSize: "var(--figma-typo-title-hero-size)",
            fontWeight: "var(--figma-typo-title-hero-font-weight)",
            lineHeight: "var(--figma-typo-line-height-tight)",
            letterSpacing: "-3px",
            margin: 0,
            marginBottom: 12,
          }}
        >
          미래를 설계하는 교육
        </h1>

        <p
          style={{
            fontFamily: "var(--figma-typo-subtitle-font-family)",
            fontSize: "var(--figma-typo-subtitle-size-base)",
            fontWeight: "var(--figma-typo-subtitle-font-weight)",
            lineHeight: "var(--figma-typo-line-height-tight)",
            margin: 0,
            marginBottom: 32,
          }}
        >
          실무 중심 커리큘럼으로 성장하세요
        </p>

        <div style={{ display: "flex", justifyContent: "center", gap: "var(--figma-size-space-400)", flexWrap: "wrap" }}>
          <FigmaButton label="커리큘럼 보기" variant="neutral" />
          <FigmaButton label="수강신청" variant="primary" />
        </div>
      </div>
    </section>
  );
}

