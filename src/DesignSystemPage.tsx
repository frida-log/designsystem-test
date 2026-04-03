import { Bell, Search } from "lucide-react";
import * as React from "react";
import { FigmaButton } from "./components/FigmaButton";

// ─── Apple-style base ─────────────────────────────────────────────────────────

const sf: React.CSSProperties = {
  fontFamily:
    "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', 'Helvetica Neue', Arial, sans-serif",
  WebkitFontSmoothing: "antialiased",
};

// ─── Token Data (designsystem.md) ─────────────────────────────────────────────

const PALETTE_GRAY = [
  { token: "--gray-950", label: "Gray 950", value: "#030712" },
  { token: "--gray-900", label: "Gray 900", value: "#111827" },
  { token: "--gray-700", label: "Gray 700", value: "#374151" },
  { token: "--gray-500", label: "Gray 500", value: "#6B7280" },
  { token: "--gray-200", label: "Gray 200", value: "#E5E7EB" },
  { token: "--gray-50",  label: "Gray 50",  value: "#F9FAFB" },
];

const PALETTE_BRAND = [
  { token: "--yellowgreen-300", label: "Yellowgreen 300", value: "#D0FF0C", dark: false },
];

const PALETTE_STATUS = [
  { token: "--red-600",    label: "Red 600 — Danger",  value: "#DC2626" },
  { token: "--green-600",  label: "Green 600 — Success", value: "#16A34A" },
  { token: "--yellow-600", label: "Yellow 600 — Caution", value: "#CA8A04" },
];

const PALETTE_ALPHA = [
  { token: "--black-50", label: "Black 50%",  value: "#00000080" },
  { token: "--white-70", label: "White 70%",  value: "#FFFFFFB2" },
  { token: "--white-100",label: "White 100%", value: "#FFFFFF" },
];

const SEMANTIC_TEXT = [
  { token: "--text-primary",         label: "text-primary",         alias: "Gray 950",         value: "#030712" },
  { token: "--text-secondary",       label: "text-secondary",       alias: "Gray 700",         value: "#374151" },
  { token: "--text-muted",           label: "text-muted",           alias: "Gray 500",         value: "#6B7280" },
  { token: "--text-vuddy-highlight", label: "text-vuddy-highlight", alias: "Yellowgreen 300",  value: "#D0FF0C" },
  { token: "--text-white-primary",   label: "text-white-primary",   alias: "White 100",        value: "#FFFFFF" },
];

const SEMANTIC_SURFACE = [
  { token: "--button-primary",       label: "button-primary",       alias: "Gray 900",  value: "#111827" },
  { token: "--button-primary-hover", label: "button-primary-hover", alias: "Gray 950",  value: "#030712" },
  { token: "--surface-primary",      label: "surface-primary",      alias: "White 100", value: "#FFFFFF" },
  { token: "--surface-secondary",    label: "surface-secondary",    alias: "Gray 50",   value: "#F9FAFB" },
  { token: "--line-divider-primary", label: "line-divider-primary", alias: "Gray 200",  value: "#E5E7EB" },
];

const RADIUS_TOKENS = [
  { token: "--radius-xs",    label: "radius-xs",    value: "4px" },
  { token: "--radius-base",  label: "radius-base",  value: "8px" },
  { token: "--radius-large", label: "radius-large", value: "12px" },
  { token: "--radius-xl",    label: "radius-xl",    value: "16px" },
  { token: "--radius-full",  label: "radius-full",  value: "9999px" },
];

const SPACING_TOKENS = [
  { token: "--spacing-xs",    label: "spacing-xs",    value: "4px" },
  { token: "--spacing-small", label: "spacing-small", value: "6px" },
  { token: "--spacing-base",  label: "spacing-base",  value: "8px" },
  { token: "--spacing-large", label: "spacing-large", value: "12px" },
  { token: "--spacing-xl",    label: "spacing-xl",    value: "16px" },
];

const STROKE_TOKENS = [
  { token: "--stroke-base",  label: "stroke-base",  value: "1px" },
  { token: "--stroke-large", label: "stroke-large", value: "2px" },
];

type ButtonVariant = "primary" | "neutral" | "subtle" | "danger";
type ButtonSize = "medium" | "small";
const BUTTON_VARIANTS: ButtonVariant[] = ["primary", "neutral", "subtle", "danger"];
const BUTTON_SIZES: ButtonSize[] = ["medium", "small"];

// ─── Layout primitives ────────────────────────────────────────────────────────

function SectionWrap({
  id,
  children,
  alt,
}: {
  id: string;
  children: React.ReactNode;
  alt?: boolean;
}) {
  return (
    <section
      id={id}
      style={{
        backgroundColor: alt ? "var(--surface-secondary)" : "var(--surface-primary)",
        padding: "88px 0",
        borderBottom: "1px solid var(--line-divider-primary)",
      }}
    >
      <div style={{ maxWidth: 1080, margin: "0 auto", padding: "0 48px" }}>
        {children}
      </div>
    </section>
  );
}

function SectionHeader({
  eyebrow,
  title,
  desc,
}: {
  eyebrow: string;
  title: string;
  desc?: string;
}) {
  return (
    <div style={{ marginBottom: 56 }}>
      <p
        style={{
          ...sf,
          fontSize: 12,
          fontWeight: 600,
          letterSpacing: "0.08em",
          textTransform: "uppercase" as const,
          color: "var(--text-muted)",
          marginBottom: 10,
        }}
      >
        {eyebrow}
      </p>
      <h2
        style={{
          ...sf,
          fontSize: 44,
          fontWeight: 700,
          lineHeight: 1.05,
          letterSpacing: "-0.03em",
          color: "var(--text-primary)",
          marginBottom: desc ? 14 : 0,
        }}
      >
        {title}
      </h2>
      {desc && (
        <p
          style={{
            ...sf,
            fontSize: 17,
            lineHeight: 1.6,
            color: "var(--text-secondary)",
            maxWidth: 540,
          }}
        >
          {desc}
        </p>
      )}
    </div>
  );
}

function GroupLabel({ children }: { children: React.ReactNode }) {
  return (
    <p
      style={{
        ...sf,
        fontSize: 12,
        fontWeight: 600,
        letterSpacing: "0.06em",
        textTransform: "uppercase" as const,
        color: "var(--text-muted)",
        marginBottom: 16,
      }}
    >
      {children}
    </p>
  );
}

// ─── Color Swatch ─────────────────────────────────────────────────────────────

function Swatch({
  token,
  label,
  value,
  alias,
  checkered,
}: {
  token: string;
  label: string;
  value: string;
  alias?: string;
  checkered?: boolean;
}) {
  return (
    <div>
      <div
        style={{
          position: "relative",
          height: 64,
          borderRadius: 12,
          backgroundColor: `var(${token})`,
          border: "1px solid rgba(0,0,0,0.09)",
          marginBottom: 10,
          overflow: "hidden",
          backgroundImage: checkered
            ? "repeating-conic-gradient(#ccc 0% 25%, #fff 0% 50%) 0 0 / 16px 16px"
            : undefined,
        }}
        title={`${token} → ${value}`}
      >
        {checkered && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundColor: `var(${token})`,
            }}
          />
        )}
      </div>
      <div style={{ ...sf, fontSize: 12, fontWeight: 600, color: "var(--text-primary)", marginBottom: 2 }}>
        {label}
      </div>
      {alias && (
        <div style={{ ...sf, fontSize: 11, color: "var(--text-muted)", marginBottom: 2 }}>
          ↳ {alias}
        </div>
      )}
      <div
        style={{
          fontFamily: "'SF Mono', 'Roboto Mono', monospace",
          fontSize: 11,
          color: "var(--text-muted)",
        }}
      >
        {value}
      </div>
    </div>
  );
}

// ─── Sections ─────────────────────────────────────────────────────────────────

function FoundationSection() {
  return (
    <SectionWrap id="foundation">
      <SectionHeader
        eyebrow="Section 1"
        title="Foundation Palette"
        desc="All color origins. Every semantic token maps back to one of these raw values."
      />

      {/* Gray Scale */}
      <div style={{ marginBottom: 52 }}>
        <GroupLabel>Gray Scale</GroupLabel>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 12 }}>
          {PALETTE_GRAY.map((t) => (
            <Swatch key={t.token} token={t.token} label={t.label} value={t.value} />
          ))}
        </div>
      </div>

      {/* Brand */}
      <div style={{ marginBottom: 52 }}>
        <GroupLabel>Brand</GroupLabel>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 12 }}>
          {PALETTE_BRAND.map((t) => (
            <Swatch key={t.token} token={t.token} label={t.label} value={t.value} />
          ))}
        </div>
      </div>

      {/* Status */}
      <div style={{ marginBottom: 52 }}>
        <GroupLabel>Status</GroupLabel>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 12 }}>
          {PALETTE_STATUS.map((t) => (
            <Swatch key={t.token} token={t.token} label={t.label} value={t.value} />
          ))}
        </div>
      </div>

      {/* Alpha */}
      <div>
        <GroupLabel>Alpha</GroupLabel>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 12 }}>
          {PALETTE_ALPHA.map((t) => (
            <Swatch key={t.token} token={t.token} label={t.label} value={t.value} checkered />
          ))}
        </div>
      </div>
    </SectionWrap>
  );
}

function SemanticSection() {
  return (
    <SectionWrap id="semantic" alt>
      <SectionHeader
        eyebrow="Section 2"
        title="Semantic Aliases"
        desc="Tokens named by purpose, not appearance. Use these in all component code."
      />

      {/* Text & Icons */}
      <div style={{ marginBottom: 52 }}>
        <GroupLabel>Text &amp; Icons</GroupLabel>
        <div
          style={{
            borderRadius: 16,
            border: "1px solid var(--line-divider-primary)",
            overflow: "hidden",
            backgroundColor: "var(--surface-primary)",
          }}
        >
          {SEMANTIC_TEXT.map((t, i) => (
            <div
              key={t.token}
              style={{
                display: "grid",
                gridTemplateColumns: "40px 200px 1fr 120px",
                alignItems: "center",
                gap: 20,
                padding: "16px 24px",
                borderBottom:
                  i < SEMANTIC_TEXT.length - 1
                    ? "1px solid var(--line-divider-primary)"
                    : "none",
              }}
            >
              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 8,
                  backgroundColor: `var(${t.token})`,
                  border: "1px solid rgba(0,0,0,0.09)",
                  flexShrink: 0,
                  backgroundImage:
                    t.token === "--white-70" || t.token === "--text-white-primary"
                      ? "repeating-conic-gradient(#ccc 0% 25%, #fff 0% 50%) 0 0 / 12px 12px"
                      : undefined,
                }}
              />
              <div
                style={{
                  fontFamily: "'SF Mono', 'Roboto Mono', monospace",
                  fontSize: 13,
                  fontWeight: 700,
                  color: "var(--text-primary)",
                }}
              >
                {t.token}
              </div>
              <div style={{ ...sf, fontSize: 13, color: "var(--text-secondary)" }}>
                {t.alias}
              </div>
              <div
                style={{
                  fontFamily: "'SF Mono', 'Roboto Mono', monospace",
                  fontSize: 12,
                  color: "var(--text-muted)",
                  textAlign: "right" as const,
                }}
              >
                {t.value}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Buttons & Surface */}
      <div>
        <GroupLabel>Buttons &amp; Surface</GroupLabel>
        <div
          style={{
            borderRadius: 16,
            border: "1px solid var(--line-divider-primary)",
            overflow: "hidden",
            backgroundColor: "var(--surface-primary)",
          }}
        >
          {SEMANTIC_SURFACE.map((t, i) => (
            <div
              key={t.token}
              style={{
                display: "grid",
                gridTemplateColumns: "40px 200px 1fr 120px",
                alignItems: "center",
                gap: 20,
                padding: "16px 24px",
                borderBottom:
                  i < SEMANTIC_SURFACE.length - 1
                    ? "1px solid var(--line-divider-primary)"
                    : "none",
              }}
            >
              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 8,
                  backgroundColor: `var(${t.token})`,
                  border: "1px solid rgba(0,0,0,0.09)",
                  flexShrink: 0,
                }}
              />
              <div
                style={{
                  fontFamily: "'SF Mono', 'Roboto Mono', monospace",
                  fontSize: 13,
                  fontWeight: 700,
                  color: "var(--text-primary)",
                }}
              >
                {t.token}
              </div>
              <div style={{ ...sf, fontSize: 13, color: "var(--text-secondary)" }}>
                {t.alias}
              </div>
              <div
                style={{
                  fontFamily: "'SF Mono', 'Roboto Mono', monospace",
                  fontSize: 12,
                  color: "var(--text-muted)",
                  textAlign: "right" as const,
                }}
              >
                {t.value}
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrap>
  );
}

function SizingSection() {
  return (
    <SectionWrap id="sizing">
      <SectionHeader
        eyebrow="Section 3"
        title="Size &amp; Spacing"
        desc="Radius, spacing/gap, and stroke tokens. These values are fixed — never use arbitrary numbers."
      />

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 48 }}>
        {/* Radius */}
        <div>
          <GroupLabel>Border Radius</GroupLabel>
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {RADIUS_TOKENS.map((t) => (
              <div key={t.token} style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: `var(${t.token})`,
                    backgroundColor: "var(--gray-900)",
                    flexShrink: 0,
                  }}
                />
                <div>
                  <div style={{ ...sf, fontSize: 13, fontWeight: 600, color: "var(--text-primary)" }}>
                    {t.label}
                  </div>
                  <div
                    style={{
                      fontFamily: "'SF Mono', 'Roboto Mono', monospace",
                      fontSize: 11,
                      color: "var(--text-muted)",
                    }}
                  >
                    {t.value}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Spacing */}
        <div>
          <GroupLabel>Spacing / Gap</GroupLabel>
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {SPACING_TOKENS.map((t) => (
              <div key={t.token} style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <div
                  style={{
                    width: `var(${t.token})`,
                    minWidth: 4,
                    height: 48,
                    borderRadius: 4,
                    backgroundColor: "var(--gray-900)",
                    flexShrink: 0,
                  }}
                />
                <div>
                  <div style={{ ...sf, fontSize: 13, fontWeight: 600, color: "var(--text-primary)" }}>
                    {t.label}
                  </div>
                  <div
                    style={{
                      fontFamily: "'SF Mono', 'Roboto Mono', monospace",
                      fontSize: 11,
                      color: "var(--text-muted)",
                    }}
                  >
                    {t.value}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stroke */}
        <div>
          <GroupLabel>Stroke</GroupLabel>
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {STROKE_TOKENS.map((t) => (
              <div key={t.token} style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 8,
                    border: `var(${t.token}) solid var(--gray-900)`,
                    flexShrink: 0,
                  }}
                />
                <div>
                  <div style={{ ...sf, fontSize: 13, fontWeight: 600, color: "var(--text-primary)" }}>
                    {t.label}
                  </div>
                  <div
                    style={{
                      fontFamily: "'SF Mono', 'Roboto Mono', monospace",
                      fontSize: 11,
                      color: "var(--text-muted)",
                    }}
                  >
                    {t.value}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrap>
  );
}

function ComponentsSection() {
  const iconLeft = <Search size={16} />;
  const iconOnly = <Bell size={16} />;

  return (
    <SectionWrap id="components" alt>
      <SectionHeader
        eyebrow="Components"
        title="FigmaButton"
        desc="All variant × size × icon × disabled combinations. src/components/FigmaButton.tsx"
      />

      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        {BUTTON_VARIANTS.map((variant) => (
          <div
            key={variant}
            style={{
              borderRadius: 16,
              border: "1px solid var(--line-divider-primary)",
              overflow: "hidden",
              backgroundColor: "var(--surface-primary)",
            }}
          >
            {/* Variant header */}
            <div
              style={{
                padding: "10px 24px",
                backgroundColor: "var(--surface-secondary)",
                borderBottom: "1px solid var(--line-divider-primary)",
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <span
                style={{
                  fontFamily: "'SF Mono', 'Roboto Mono', monospace",
                  fontSize: 11,
                  color: "var(--text-muted)",
                }}
              >
                variant
              </span>
              <span
                style={{
                  fontFamily: "'SF Mono', 'Roboto Mono', monospace",
                  fontSize: 13,
                  fontWeight: 700,
                  color: "var(--text-primary)",
                }}
              >
                {variant}
              </span>
            </div>

            {/* Size columns */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr" }}>
              {BUTTON_SIZES.map((size, si) => (
                <div
                  key={size}
                  style={{
                    padding: 24,
                    borderRight:
                      si === 0 ? "1px solid var(--line-divider-primary)" : "none",
                  }}
                >
                  <div
                    style={{
                      fontFamily: "'SF Mono', 'Roboto Mono', monospace",
                      fontSize: 11,
                      color: "var(--text-muted)",
                      marginBottom: 16,
                    }}
                  >
                    size: {size}
                  </div>
                  <div
                    style={{
                      display: "flex",
                      gap: 8,
                      flexWrap: "wrap" as const,
                      marginBottom: 12,
                    }}
                  >
                    <FigmaButton label="Label"     variant={variant} size={size} />
                    <FigmaButton label="With Icon" icon={iconLeft} variant={variant} size={size} />
                    <FigmaButton icon={iconOnly}   aria-label="icon" variant={variant} size={size} />
                  </div>
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap" as const }}>
                    <FigmaButton label="Disabled"  variant={variant} size={size} disabled />
                    <FigmaButton label="Disabled"  icon={iconLeft} variant={variant} size={size} disabled />
                    <FigmaButton icon={iconOnly}   aria-label="icon" variant={variant} size={size} disabled />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </SectionWrap>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export function DesignSystemPage() {
  return (
    <div
      style={{
        ...sf,
        minHeight: "100vh",
        backgroundColor: "var(--surface-primary)",
      }}
    >
      {/* Hero */}
      <div
        style={{
          backgroundColor: "var(--gray-950)",
          padding: "96px 48px 80px",
          textAlign: "center" as const,
        }}
      >
        <div style={{ maxWidth: 720, margin: "0 auto" }}>
          <p
            style={{
              ...sf,
              fontSize: 13,
              fontWeight: 600,
              letterSpacing: "0.1em",
              textTransform: "uppercase" as const,
              color: "var(--white-70)",
              marginBottom: 20,
            }}
          >
            Vuddy Design System
          </p>
          <h1
            style={{
              ...sf,
              fontSize: 72,
              fontWeight: 700,
              lineHeight: 1.0,
              letterSpacing: "-0.045em",
              color: "var(--white-100)",
              marginBottom: 20,
            }}
          >
            Token &amp;<br />Components
          </h1>
          <p
            style={{
              ...sf,
              fontSize: 18,
              lineHeight: 1.6,
              color: "var(--white-70)",
            }}
          >
            Foundation · Semantic Aliases · Size &amp; Spacing
          </p>
        </div>
      </div>

      {/* Sticky nav */}
      <nav
        style={{
          position: "sticky" as const,
          top: 0,
          zIndex: 100,
          backgroundColor: "rgba(255,255,255,0.88)",
          backdropFilter: "saturate(180%) blur(20px)",
          WebkitBackdropFilter: "saturate(180%) blur(20px)",
          borderBottom: "1px solid var(--line-divider-primary)",
        }}
      >
        <div
          style={{
            maxWidth: 1080,
            margin: "0 auto",
            padding: "0 48px",
            display: "flex",
          }}
        >
          {[
            { label: "Foundation", id: "foundation" },
            { label: "Semantic",   id: "semantic" },
            { label: "Sizing",     id: "sizing" },
            { label: "Components", id: "components" },
          ].map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              style={{
                ...sf,
                display: "block",
                padding: "14px 22px",
                fontSize: 14,
                fontWeight: 500,
                color: "var(--text-secondary)",
                textDecoration: "none",
                whiteSpace: "nowrap" as const,
              }}
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>

      {/* Content */}
      <FoundationSection />
      <SemanticSection />
      <SizingSection />
      <ComponentsSection />

      {/* Footer */}
      <footer
        style={{
          backgroundColor: "var(--gray-950)",
          padding: "40px 48px",
          textAlign: "center" as const,
        }}
      >
        <p
          style={{
            ...sf,
            fontSize: 13,
            color: "var(--white-70)",
          }}
        >
          Vuddy Design System · designsystem.md · CSS variables only · No raw hex in components
        </p>
      </footer>
    </div>
  );
}
