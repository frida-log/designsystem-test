import * as React from "react";

export function LandingPanelImageDouble() {
  return (
    <section style={{ padding: `var(--figma-size-space-1600) var(--figma-size-space-400)` }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "flex", gap: "var(--figma-size-space-1200)" }}>
          <div
            style={{
              flex: 1,
              backgroundColor: "var(--figma-color-image-placeholder)",
              borderRadius: "var(--figma-size-radius-200)",
              aspectRatio: "4 / 3",
            }}
          />
          <div
            style={{
              flex: 1,
              backgroundColor: "var(--figma-color-image-placeholder)",
              borderRadius: "var(--figma-size-radius-200)",
              aspectRatio: "4 / 3",
            }}
          />
        </div>
      </div>
    </section>
  );
}

