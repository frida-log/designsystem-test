import * as React from "react";
import { Heart, Search, ShoppingBag, TrendingUp, Users, Zap } from "lucide-react";

const ICON_MAP = {
  fe: Zap,
  ux: Heart,
  da: TrendingUp,
  pm: Users,
  cm: ShoppingBag,
  tp: Search,
} as const;

function CurriculumCard({
  title,
  desc,
  Icon,
}: {
  title: string;
  desc: string;
  Icon: React.ComponentType<{ size?: number }>;
}) {
  return (
    <div style={{ display: "flex", gap: "var(--figma-size-space-400)", alignItems: "flex-start" }}>
      <div style={{ marginTop: 2, color: "var(--figma-color-text-brand-default)" }}>
        <Icon size={32} />
      </div>
      <div>
        <div
          style={{
            fontFamily: "var(--figma-typo-heading-font-family)",
            fontSize: "var(--figma-typo-heading-size-base)",
            fontWeight: "var(--figma-typo-heading-font-weight)",
            color: "var(--figma-color-text-brand-default)",
            marginBottom: 10,
            lineHeight: "var(--figma-typo-line-height-tight)",
            letterSpacing: "-2px",
          }}
        >
          {title}
        </div>
        <p
          style={{
            fontFamily: "var(--figma-typo-body-font-family)",
            fontSize: "var(--figma-typo-body-size-medium)",
            fontWeight: "var(--figma-typo-body-font-weight-regular)",
            lineHeight: "var(--figma-typo-line-height-body)",
            color: "var(--figma-color-text-default-secondary)",
            margin: 0,
          }}
        >
          {desc}
        </p>
      </div>
    </div>
  );
}

const CARDS = [
  {
    key: "fe",
    title: "프론트엔드 개발",
    desc: "React, TypeScript, Next.js 등 최신 프론트엔드 기술 스택을 실습 중심으로 학습합니다. 포트폴리오 프로젝트를 통해 실무 역량을 갖춥니다.",
    iconKey: "fe",
  },
  {
    key: "ux",
    title: "UX/UI 디자인",
    desc: "사용자 리서치부터 와이어프레임, 프로토타이핑까지 UX 디자인의 전 과정을 Figma와 함께 체계적으로 배웁니다.",
    iconKey: "ux",
  },
  {
    key: "da",
    title: "데이터 분석",
    desc: "Python과 SQL을 활용한 데이터 분석 기초부터 시각화, 머신러닝 입문까지. 데이터 기반 의사결정 능력을 키웁니다.",
    iconKey: "da",
  },
  {
    key: "pm",
    title: "프로덕트 매니지먼트",
    desc: "제품 기획부터 출시, 성장까지 PM의 핵심 역량을 실제 케이스 스터디와 함께 학습합니다. 애자일 방법론도 포함됩니다.",
    iconKey: "pm",
  },
  {
    key: "cm",
    title: "콘텐츠 마케팅",
    desc: "SEO, 소셜 미디어, 브랜딩 전략까지 디지털 마케팅의 핵심을 배웁니다. 실제 캠페인 기획 실습이 포함됩니다.",
    iconKey: "cm",
  },
  {
    key: "tp",
    title: "팀 프로젝트 실습",
    desc: "다양한 직군의 수강생들과 팀을 이루어 실제 서비스를 기획하고 개발합니다. 협업 경험과 네트워킹을 동시에 쌓으세요.",
    iconKey: "tp",
  },
] as const;

export function CurriculumCardGrid() {
  return (
    <section style={{ backgroundColor: "var(--figma-color-background-default-default)" }}>
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: `var(--figma-size-space-1200) var(--figma-size-space-400)`,
        }}
      >
        <div style={{ marginBottom: 32 }}>
          <div
            style={{
              fontFamily: "var(--figma-typo-heading-font-family)",
              fontSize: "var(--figma-typo-heading-size-base)",
              fontWeight: "var(--figma-typo-heading-font-weight)",
              color: "var(--figma-color-text-brand-default)",
              marginBottom: 8,
            }}
          >
            커리큘럼 소개
          </div>
          <div
            style={{
              fontFamily: "var(--figma-typo-subheading-font-family)",
              fontSize: "var(--figma-typo-subheading-size-medium)",
              fontWeight: "var(--figma-typo-subheading-font-weight)",
              color: "var(--figma-color-text-default-secondary)",
            }}
          >
            당신의 목표에 맞는 과정을 선택하세요
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
            gap: "var(--figma-size-space-1200)",
          }}
        >
          {CARDS.map((card) => {
            const Icon = ICON_MAP[card.iconKey];
            return <CurriculumCard key={card.key} title={card.title} desc={card.desc} Icon={Icon} />;
          })}
        </div>
      </div>
    </section>
  );
}

