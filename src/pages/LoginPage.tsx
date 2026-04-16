
// ─── Figma Asset URLs ─────────────────────────────────────────────────────────
const VUDDY_WORDMARK = "https://www.figma.com/api/mcp/asset/dbb18bc4-13b0-47e7-8d65-a239a2b3e9b1";
const APPLE_ICON    = "https://www.figma.com/api/mcp/asset/04f1a4df-30c7-4bde-a468-e236bf5d24b8";
const GOOGLE_ICON   = "https://www.figma.com/api/mcp/asset/0988c9f9-7261-4f48-a68f-d240a870f079";
const NAVER_ICON    = "https://www.figma.com/api/mcp/asset/2d483373-b946-4eec-85d7-a8c70b223a89";
const TOOLTIP_ARROW = "https://www.figma.com/api/mcp/asset/259c77ed-252f-4447-9826-d1379fa407b4";


const FONT = '"Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, sans-serif';

// ─── Vuddy Logo ───────────────────────────────────────────────────────────────
function VuddyLogo() {
  return (
    <div style={{ position: "relative", width: 186, height: 80, overflow: "hidden", flexShrink: 0 }}>
      {/* Yellow-green rotated background */}
      <div style={{
        position: "absolute", inset: 0,
        display: "flex", alignItems: "center", justifyContent: "center",
      }}>
        <div style={{
          width: 180.715, height: 60.238,
          backgroundColor: "#d0ff0c",
          transform: "rotate(-5.97deg)",
          flexShrink: 0,
        }} />
      </div>
      {/* Wordmark image */}
      <div style={{
        position: "absolute",
        left: "50%", top: "50%",
        width: 145.017, height: 38.5,
        transform: "translate(-50%, -50%) rotate(-5.97deg)",
      }}>
        <img
          src={VUDDY_WORDMARK}
          alt="vuddy"
          style={{ width: "100%", height: "100%", objectFit: "contain" }}
        />
      </div>
    </div>
  );
}

// ─── Recent Login Tooltip ─────────────────────────────────────────────────────
function RecentLoginTooltip() {
  return (
    <div style={{
      position: "absolute",
      right: 16,
      top: -14,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      zIndex: 10,
      pointerEvents: "none",
      paddingBottom: 10,
      filter: "drop-shadow(0px 4px 6px rgba(0,0,0,0.1)) drop-shadow(0px 2px 4px rgba(0,0,0,0.05))",
    }}>
      <div style={{
        backgroundColor: "#d0ff0c",
        height: 36, borderRadius: 24,
        padding: "0 16px",
        display: "flex", alignItems: "center", justifyContent: "center",
        marginBottom: -10,
        backdropFilter: "blur(20px)",
      }}>
        <span style={{
          fontFamily: FONT,
          fontSize: 14, fontWeight: 600, lineHeight: "20px",
          color: "var(--text-primary)",
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis",
        }}>최근 로그인</span>
      </div>
      <div style={{ width: 22, height: 24, marginBottom: -10, flexShrink: 0 }}>
        <img alt="" src={TOOLTIP_ARROW} style={{ width: "100%", height: "100%" }} />
      </div>
    </div>
  );
}

// ─── Login Button ─────────────────────────────────────────────────────────────
function LoginButton({ icon, label }: { icon: string; label: string }) {
  return (
    <button style={{
      width: "100%", height: 52,
      display: "flex", alignItems: "center", justifyContent: "center",
      gap: 8,
      backgroundColor: "var(--surface-primary)",
      border: "1px solid var(--line-divider-primary)",
      borderRadius: "var(--radius-large)",
      cursor: "pointer",
      padding: "0 16px",
      fontFamily: FONT,
    }}>
      <div style={{ width: 24, height: 24, flexShrink: 0, position: "relative" }}>
        <img alt="" src={icon} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "contain" }} />
      </div>
      <span style={{
        fontSize: 16, fontWeight: 600, lineHeight: "22px",
        color: "var(--text-secondary)",
        whiteSpace: "nowrap",
      }}>{label}</span>
    </button>
  );
}

// ─── LoginPage ────────────────────────────────────────────────────────────────
export function LoginPage() {
  return (
    <div style={{
      minHeight: "100vh",
      backgroundColor: "var(--surface-primary)",
      fontFamily: FONT,
    }}>
      {/* Login Content */}
      <div style={{
        maxWidth: 480,
        margin: "0 auto",
        padding: "80px 24px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 48,
      }}>
        {/* Logo */}
        <VuddyLogo />

        {/* Text + Buttons */}
        <div style={{
          width: "100%",
          display: "flex", flexDirection: "column",
          alignItems: "center", gap: 32,
        }}>
          {/* Text */}
          <div style={{
            width: "100%",
            display: "flex", flexDirection: "column",
            gap: 12,
            textAlign: "center",
          }}>
            <p style={{
              fontSize: 20, fontWeight: 700, lineHeight: "26px",
              color: "var(--text-primary)",
              margin: 0,
            }}>
              버디에 오신 것을 환영합니다!
            </p>
            <div style={{
              fontSize: 15, fontWeight: 400, lineHeight: "20px",
              color: "var(--text-muted)",
            }}>
              <p style={{ margin: "0 0 0 0" }}>간편하게 로그인 또는 회원가입하고</p>
              <p style={{ margin: 0 }}>버디에서 다양한 크리에이터 굿즈들을 만나보세요!</p>
            </div>
          </div>

          {/* Button list */}
          <div style={{
            width: "100%",
            display: "flex", flexDirection: "column",
            gap: 12,
            cursor: "pointer",
          }}>
            {/* Apple button — with Recent Login tooltip */}
            <div style={{ position: "relative" }}>
              <LoginButton icon={APPLE_ICON} label="Apple로 시작하기" />
              <RecentLoginTooltip />
            </div>
            <LoginButton icon={GOOGLE_ICON} label="Google로 시작하기" />
            <LoginButton icon={NAVER_ICON}  label="네이버로 시작하기" />
          </div>
        </div>
      </div>
    </div>
  );
}
