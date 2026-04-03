import React, { useEffect, useRef, memo } from "react";
import { motion } from "framer-motion";

// ─── VideoPlayer ──────────────────────────────────────────────────────────────

const VideoPlayer = memo(function VideoPlayer() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const HLS_SRC =
      "https://stream.mux.com/9JXDljEVWYwWu01PUkAemafDugK89o01BR6zqJ3aS9u00A.m3u8";

    let hls: InstanceType<typeof import("hls.js").default> | null = null;

    async function initHls() {
      const Hls = (await import("hls.js")).default;
      if (Hls.isSupported()) {
        hls = new Hls({ enableWorker: false });
        hls.loadSource(HLS_SRC);
        hls.attachMedia(video!);
      } else if (video!.canPlayType("application/vnd.apple.mpegurl")) {
        video!.src = HLS_SRC;
      }
    }

    initHls();

    return () => {
      hls?.destroy();
    };
  }, []);

  return (
    <video
      ref={videoRef}
      autoPlay
      muted
      loop
      playsInline
      style={{
        width: "100%",
        height: "100%",
        objectFit: "cover",
        display: "block",
      }}
    />
  );
});

// ─── Placeholder SVG Logos ────────────────────────────────────────────────────

const LOGOS = [
  { id: 1, label: "Vercel" },
  { id: 2, label: "Stripe" },
  { id: 3, label: "Linear" },
  { id: 4, label: "Notion" },
  { id: 5, label: "Figma" },
  { id: 6, label: "GitHub" },
  { id: 7, label: "Slack" },
  { id: 8, label: "AWS" },
];

function LogoSVG({ label }: { label: string }) {
  return (
    <svg
      width="80"
      height="28"
      viewBox="0 0 80 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label={label}
    >
      <rect width="80" height="28" rx="4" fill="white" fillOpacity="0.15" />
      <text
        x="40"
        y="18"
        textAnchor="middle"
        fill="white"
        fontSize="11"
        fontWeight="600"
        fontFamily="system-ui, sans-serif"
        letterSpacing="-0.3"
      >
        {label}
      </text>
    </svg>
  );
}

// ─── Animation variants ───────────────────────────────────────────────────────

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    // framer-motion transition.ease typing mismatch:
    // cubic-bezier array is supported at runtime, so we cast for TS.
    transition: {
      delay: i * 0.12,
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1] as any,
    },
  }),
};

// ─── Navbar ───────────────────────────────────────────────────────────────────

function Navbar() {
  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 32px",
        height: 60,
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        backgroundColor: "rgba(0,0,0,0.55)",
        borderBottom: "1px solid rgba(255,255,255,0.07)",
      }}
    >
      {/* Logo */}
      <span
        style={{
          fontFamily: "Inter, system-ui, sans-serif",
          fontWeight: 500,
          fontSize: 18,
          letterSpacing: "-0.05em",
          color: "#ffffff",
        }}
      >
        Synapse
      </span>

      {/* Nav Links */}
      <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
        {/* Features — active with gradient border-bottom */}
        <NavLink label="Features" active />
        <NavLink label="Insights" />
        <NavLink label="About" />
        {/* Case Studies — strikethrough */}
        <NavLink label="Case Studies" strikethrough />
        <NavLink label="Contact" />
      </div>

      {/* CTA */}
      <button
        style={{
          padding: "8px 18px",
          borderRadius: 8,
          border: "none",
          background: "linear-gradient(135deg, #ffffff 0%, #a0a0a0 100%)",
          color: "#000000",
          fontSize: 13,
          fontWeight: 600,
          cursor: "pointer",
          fontFamily: "Inter, system-ui, sans-serif",
          letterSpacing: "-0.02em",
        }}
      >
        Get Started for Free
      </button>
    </nav>
  );
}

function NavLink({
  label,
  active,
  strikethrough,
}: {
  label: string;
  active?: boolean;
  strikethrough?: boolean;
}) {
  return (
    <span
      style={{
        position: "relative",
        padding: "6px 12px",
        fontSize: 13,
        fontWeight: active ? 600 : 400,
        color: active ? "#ffffff" : "rgba(255,255,255,0.55)",
        cursor: "pointer",
        fontFamily: "Inter, system-ui, sans-serif",
        letterSpacing: "-0.01em",
        textDecoration: strikethrough ? "line-through" : "none",
        textDecorationColor: "rgba(255,255,255,0.4)",
      }}
    >
      {label}
      {active && (
        <span
          style={{
            position: "absolute",
            bottom: 0,
            left: 12,
            right: 12,
            height: 2,
            borderRadius: 9999,
            background:
              "linear-gradient(90deg, #a78bfa 0%, #60a5fa 50%, #34d399 100%)",
          }}
        />
      )}
    </span>
  );
}

// ─── Badge ────────────────────────────────────────────────────────────────────

function Badge({ icon, label }: { icon: string; label: string }) {
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        padding: "6px 14px",
        borderRadius: 9999,
        background: "rgba(255,255,255,0.08)",
        border: "1px solid rgba(255,255,255,0.12)",
        backdropFilter: "blur(8px)",
        fontSize: 12,
        fontWeight: 500,
        color: "rgba(255,255,255,0.7)",
        fontFamily: "Inter, system-ui, sans-serif",
        letterSpacing: "-0.01em",
        whiteSpace: "nowrap",
      }}
    >
      <span style={{ fontSize: 14 }}>{icon}</span>
      {label}
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export function SynapsePage() {
  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#000000",
        color: "#ffffff",
        fontFamily: "Inter, system-ui, sans-serif",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <Navbar />

      {/* Background Video — absolute, bottom-[35vh], 80vh tall */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: "35vh",
          height: "80vh",
          zIndex: 0,
          pointerEvents: "none",
        }}
      >
        <VideoPlayer />
        {/* subtle top fade so text reads cleanly */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to bottom, #000 0%, transparent 20%, transparent 80%, #000 100%)",
          }}
        />
      </div>

      {/* Hero Content */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "100vh",
          paddingTop: 60,
          paddingBottom: 120,
          textAlign: "center",
          paddingLeft: 24,
          paddingRight: 24,
        }}
      >
        {/* Badges */}
        <motion.div
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          style={{
            display: "flex",
            gap: 10,
            flexWrap: "wrap",
            justifyContent: "center",
            marginBottom: 36,
          }}
        >
          <Badge icon="⚡" label="Integrated with Vercel" />
          <Badge icon="🔗" label="Integrated with Stripe" />
          <Badge icon="🚀" label="Integrated with Linear" />
        </motion.div>

        {/* Headline */}
        <motion.h1
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          style={{
            fontSize: "clamp(48px, 7vw, 80px)",
            fontWeight: 700,
            letterSpacing: "-0.04em",
            lineHeight: 1.05,
            margin: "0 0 24px 0",
            maxWidth: 820,
            background: "linear-gradient(180deg, #ffffff 60%, rgba(255,255,255,0.5) 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          Where Innovation
          <br />
          Meets Execution
        </motion.h1>

        {/* Subtext */}
        <motion.p
          custom={2}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          style={{
            fontSize: 16,
            lineHeight: 1.65,
            color: "rgba(255,255,255,0.5)",
            maxWidth: 480,
            margin: "0 0 40px 0",
          }}
        >
          Ship faster with AI-powered testing and zero-downtime deployment.
          <br />
          From staging to production in seconds, not hours.
        </motion.p>

        {/* Buttons */}
        <motion.div
          custom={3}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}
        >
          {/* Get Started for Free */}
          <button
            style={{
              padding: "13px 26px",
              borderRadius: 10,
              backgroundColor: "#000000",
              color: "#ffffff",
              fontSize: 14,
              fontWeight: 600,
              border: "1.5px solid rgba(255,255,255,0.85)",
              cursor: "pointer",
              fontFamily: "Inter, system-ui, sans-serif",
              letterSpacing: "-0.02em",
            }}
          >
            Get Started for Free
          </button>
          {/* Let's Get Connected */}
          <button
            style={{
              padding: "13px 26px",
              borderRadius: 10,
              background: "rgba(255,255,255,0.08)",
              border: "1px solid rgba(255,255,255,0.12)",
              backdropFilter: "blur(8px)",
              color: "rgba(255,255,255,0.75)",
              fontSize: 14,
              fontWeight: 500,
              cursor: "pointer",
              fontFamily: "Inter, system-ui, sans-serif",
              letterSpacing: "-0.02em",
            }}
          >
            Let's Get Connected
          </button>
        </motion.div>
      </div>

      {/* Logo Marquee */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          paddingBottom: 48,
        }}
      >
        <p
          style={{
            textAlign: "center",
            fontSize: 11,
            fontWeight: 500,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.25)",
            marginBottom: 20,
          }}
        >
          Trusted by teams at
        </p>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 24,
            flexWrap: "wrap",
            padding: "0 40px",
            opacity: 0.4,
            filter: "grayscale(100%)",
          }}
        >
          {LOGOS.map((logo) => (
            <LogoSVG key={logo.id} label={logo.label} />
          ))}
        </div>
      </div>
    </div>
  );
}
