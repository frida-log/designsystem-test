import * as React from "react";

const imgFigma = "http://localhost:3845/assets/a2e947b1f6aae2cf14cdf48914649d9ae7b2db49.svg";
const imgXLogo = "http://localhost:3845/assets/5c51b844fb854708851caed98d87ed82615ad4d2.svg";
const imgLogoInstagram = "http://localhost:3845/assets/7dfdefc8aa2596f807bed6752c771c6e1b929f97.svg";
const imgLogoYouTube = "http://localhost:3845/assets/8d1b6c3d77a9c85e83e787c236c3299eea0364ef.svg";
const imgLinkedIn = "http://localhost:3845/assets/cc4b3a91a7c5ecb8233ac83db43644ecb17ceaec.svg";

const FOOTER_COLUMNS: Array<{ title: string; items: string[] }> = [
  {
    title: "커리큘럼",
    items: [
      "프론트엔드 개발",
      "UX/UI 디자인",
      "데이터 분석",
      "프로덕트 매니지먼트",
      "콘텐츠 마케팅",
      "팀 프로젝트 실습",
      "어플리케이션 출시",
    ],
  },
  {
    title: "학습 지원",
    items: [
      "멘토링 프로그램",
      "포트폴리오 리뷰",
      "취업 연계",
      "스터디 그룹",
      "온라인 Q&A",
      "학습 로드맵",
      "강사진 소개",
    ],
  },
  {
    title: "리소스",
    items: [
      "블로그",
      "수강 후기",
      "FAQ",
      "이용약관",
      "개인정보처리방침",
      "마케팅활용방침",
      "고객센터",
    ],
  },
];

function FooterColumn({ title, items }: { title: string; items: string[] }) {
  return (
    <div style={{ width: 262 }}>
      <div style={{ marginBottom: "var(--figma-size-space-400)" }}>
        <div
          style={{
            fontFamily: "var(--figma-typo-body-font-family)",
            fontSize: "var(--figma-typo-body-size-medium)",
            fontWeight: "var(--figma-typo-body-font-weight-strong)",
            lineHeight: "1.4",
            color: "var(--figma-color-text-default-default)",
            marginBottom: 16,
          }}
        >
          {title}
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "var(--figma-size-space-300)" }}>
        {items.map((item) => (
          <a
            key={item}
            href="#"
            style={{
              fontFamily: "var(--figma-typo-body-font-family)",
              fontSize: "var(--figma-typo-body-size-medium)",
              fontWeight: "var(--figma-typo-body-font-weight-regular)",
              lineHeight: "1.4",
              color: "var(--figma-color-text-default-default)",
              textDecoration: "none",
              whiteSpace: "nowrap",
            }}
          >
            {item}
          </a>
        ))}
      </div>
    </div>
  );
}

export function LandingFooter() {
  return (
    <footer
      style={{
        backgroundColor: "var(--figma-color-background-default-default)",
        borderTop: `var(--figma-size-stroke-border) solid var(--figma-color-border-default-default)`,
        paddingTop: "var(--figma-size-space-800)",
        paddingBottom: "var(--figma-size-space-4000)",
        paddingLeft: "var(--figma-size-space-800)",
        paddingRight: "var(--figma-size-space-800)",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", alignItems: "flex-start", gap: "var(--figma-size-space-400)" }}>
        {/* Left branding + social icons */}
        <div style={{ width: 262 }}>
          <div style={{ height: 35, marginBottom: "var(--figma-size-space-300)" }}>
            <div style={{ position: "relative", height: 35 }}>
              <div style={{ position: "absolute", inset: "-5% -7.5%" }}>
                <img alt="" src={imgFigma} style={{ display: "block", width: "100%", height: "100%" }} />
              </div>
            </div>
          </div>

          <div style={{ display: "flex", gap: "var(--figma-size-space-400)", alignItems: "center" }}>
            <div style={{ width: 24, height: 24 }}>
              <img alt="" src={imgXLogo} style={{ display: "block", width: "100%", height: "100%" }} />
            </div>
            <div style={{ width: 24, height: 24 }}>
              <img alt="" src={imgLogoInstagram} style={{ display: "block", width: "100%", height: "100%" }} />
            </div>
            <div style={{ width: 24, height: 24 }}>
              <img alt="" src={imgLogoYouTube} style={{ display: "block", width: "100%", height: "100%" }} />
            </div>
            <div style={{ width: 24, height: 24 }}>
              <img alt="" src={imgLinkedIn} style={{ display: "block", width: "100%", height: "100%" }} />
            </div>
          </div>
        </div>

        {FOOTER_COLUMNS.map((col) => (
          <FooterColumn key={col.title} title={col.title} items={col.items} />
        ))}
      </div>
    </footer>
  );
}

