import * as React from "react";
import { FigmaButton } from "../FigmaButton";

const NAV_ITEMS = ["커리큘럼 보기", "강사진", "커뮤니티", "후기", "요금제", "문의"] as const;

const imgFigma = "http://localhost:3845/assets/a2e947b1f6aae2cf14cdf48914649d9ae7b2db49.svg";

export function LandingHeader() {
  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        backgroundColor: "var(--figma-color-background-default-default)",
        borderBottom: `var(--figma-size-stroke-border) solid var(--figma-color-border-default-default)`,
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: `0 var(--figma-size-space-400)`,
          height: 99,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Header logo: missing SVG asset from CodeConnect export.
            Placeholder uses text. Replace with the real SVG when available. */}
        <div style={{ display: "flex", alignItems: "center", gap: "var(--figma-size-space-200)" }}>
          <img
            alt="Figma"
            src={imgFigma}
            style={{
              display: "block",
              width: 28,
              height: 28,
            }}
          />
        </div>

        <nav style={{ display: "flex", alignItems: "center", gap: "var(--figma-size-space-300)" }}>
          {NAV_ITEMS.map((item, idx) => {
            const isActive = idx === 0;
            return (
              <FigmaButton
                key={item}
                label={item}
                size="small"
                variant="subtle"
                disabled={false}
                style={{
                  // FigmaButton variants are figma-token-based; for header nav we want outline/transparent look.
                  // This keeps colors token-based while matching the screenshot closer.
                  backgroundColor: isActive
                    ? "var(--figma-color-background-default-default)"
                    : "transparent",
                  color: "var(--figma-color-text-default-default)",
                  borderColor: isActive ? "var(--figma-color-border-default-default)" : "transparent",
                  borderStyle: "solid",
                  borderWidth: "var(--figma-size-border-width)",
                }}
              />
            );
          })}
        </nav>
      </div>
    </header>
  );
}

