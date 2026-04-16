import {
  Bell,
  ChevronRight,
  Heart,
  Play,
  Search,
  ShoppingBag,
  Star,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import * as React from "react";
import { FigmaButton } from "./components/FigmaButton";
import { DesignSystemPage } from "./DesignSystemPage";
import { LandingPage } from "./pages/LandingPage";
import { SynapsePage } from "./pages/SynapsePage";
import { LoginPage } from "./pages/LoginPage";

// ─── Mock Data ───────────────────────────────────────────────────────────────

const CATEGORIES = ["전체", "뷰티", "패션", "IT/테크", "게임", "라이프스타일", "요리"];

const CREATORS = [
  {
    id: 1,
    name: "김미소",
    category: "뷰티",
    handle: "@misso_beauty",
    subscribers: "12.4만",
    products: 38,
    isLive: true,
    emoji: "💄",
    color: "#FFE4E1",
  },
  {
    id: 2,
    name: "Tech러버",
    category: "IT/테크",
    handle: "@techlover_kr",
    subscribers: "8.7만",
    products: 21,
    isLive: false,
    emoji: "💻",
    color: "#E8F4FD",
  },
  {
    id: 3,
    name: "스타일리스트J",
    category: "패션",
    handle: "@stylist_j",
    subscribers: "24.1만",
    products: 65,
    isLive: true,
    emoji: "👗",
    color: "#F3E8FF",
  },
  {
    id: 4,
    name: "게임왕최강",
    category: "게임",
    handle: "@gamekingmax",
    subscribers: "31.5만",
    products: 12,
    isLive: false,
    emoji: "🎮",
    color: "#E8FFE8",
  },
  {
    id: 5,
    name: "요리하는남자",
    category: "요리",
    handle: "@cookingman",
    subscribers: "6.2만",
    products: 29,
    isLive: false,
    emoji: "🍳",
    color: "#FFF8E1",
  },
  {
    id: 6,
    name: "라이프로그",
    category: "라이프스타일",
    handle: "@lifelog_daily",
    subscribers: "19.8만",
    products: 44,
    isLive: true,
    emoji: "🌿",
    color: "#E8F5E9",
  },
];

const PRODUCTS = [
  {
    id: 1,
    name: "비건 립밤 세트",
    creator: "김미소",
    price: "28,000",
    originalPrice: "35,000",
    badge: "크리에이터 픽",
    emoji: "💋",
    sold: "1.2k",
    rating: 4.9,
  },
  {
    id: 2,
    name: "무선 키보드 추천템",
    creator: "Tech러버",
    price: "89,000",
    originalPrice: null,
    badge: "HOT",
    emoji: "⌨️",
    sold: "847",
    rating: 4.7,
  },
  {
    id: 3,
    name: "오버사이즈 린넨 셔츠",
    creator: "스타일리스트J",
    price: "52,000",
    originalPrice: "68,000",
    badge: "한정수량",
    emoji: "👔",
    sold: "2.3k",
    rating: 4.8,
  },
  {
    id: 4,
    name: "프로 게이밍 마우스패드",
    creator: "게임왕최강",
    price: "34,000",
    originalPrice: null,
    badge: null,
    emoji: "🖱️",
    sold: "612",
    rating: 4.6,
  },
  {
    id: 5,
    name: "천연 참기름 세트",
    creator: "요리하는남자",
    price: "19,000",
    originalPrice: "24,000",
    badge: "크리에이터 픽",
    emoji: "🫙",
    sold: "934",
    rating: 4.9,
  },
  {
    id: 6,
    name: "캔들 & 디퓨저 세트",
    creator: "라이프로그",
    price: "45,000",
    originalPrice: null,
    badge: "NEW",
    emoji: "🕯️",
    sold: "378",
    rating: 4.8,
  },
];

const FEATURES = [
  {
    icon: ShoppingBag,
    title: "통합 판매 채널",
    desc: "크리에이터가 직접 상품을 등록하고 어필리에이트 상품도 한 곳에서 관리하세요.",
  },
  {
    icon: Users,
    title: "전용 소통 채널",
    desc: "팬들과 실시간으로 대화하고 피드, Q&A, 라이브로 깊은 관계를 쌓으세요.",
  },
  {
    icon: Search,
    title: "다채널 탐색",
    desc: "다양한 카테고리의 크리에이터를 쉽게 발견하고 관심사 기반 추천을 받으세요.",
  },
  {
    icon: TrendingUp,
    title: "판매 분석 도구",
    desc: "판매 현황, 수익, 팬 반응 데이터를 한눈에 확인하고 전략적으로 운영하세요.",
  },
];

const STATS = [
  { value: "2.4만+", label: "활성 크리에이터" },
  { value: "180만+", label: "등록 팬" },
  { value: "14만+", label: "판매 상품" },
  { value: "98%", label: "크리에이터 만족도" },
];

// ─── Components ──────────────────────────────────────────────────────────────

function Header() {
  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        backgroundColor: "var(--surface-primary)",
        borderBottom: "1px solid var(--line-divider-primary)",
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "0 24px",
          height: 64,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 24,
        }}
      >
        {/* Logo */}
        <a
          href="#"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            textDecoration: "none",
          }}
        >
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: "var(--radius-base)",
              backgroundColor: "var(--gray-900)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span style={{ color: "var(--yellowgreen-300)", fontWeight: 900, fontSize: 16 }}>V</span>
          </div>
          <span
            style={{
              fontFamily: "var(--font-base)",
              fontWeight: 800,
              fontSize: 20,
              color: "var(--text-primary)",
              letterSpacing: "-0.5px",
            }}
          >
            Vuddy
          </span>
        </a>

        {/* Search Bar */}
        <div
          style={{
            flex: 1,
            maxWidth: 480,
            position: "relative",
            display: "flex",
            alignItems: "center",
          }}
        >
          <Search
            size={16}
            style={{
              position: "absolute",
              left: 14,
              color: "var(--text-muted)",
              pointerEvents: "none",
            }}
          />
          <input
            type="text"
            placeholder="크리에이터, 상품 검색"
            style={{
              width: "100%",
              padding: "10px 14px 10px 40px",
              borderRadius: "var(--radius-full)",
              border: "1.5px solid var(--line-divider-primary)",
              backgroundColor: "var(--surface-secondary)",
              color: "var(--text-primary)",
              fontSize: 14,
              outline: "none",
              fontFamily: "inherit",
            }}
          />
        </div>

        {/* Actions */}
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <button
            style={{
              padding: "8px 16px",
              borderRadius: "var(--radius-base)",
              border: "1.5px solid var(--line-divider-primary)",
              backgroundColor: "transparent",
              color: "var(--text-primary)",
              fontSize: 14,
              fontWeight: 600,
              cursor: "pointer",
              fontFamily: "inherit",
            }}
          >
            로그인
          </button>
          <button
            style={{
              padding: "8px 16px",
              borderRadius: "var(--radius-base)",
              border: "none",
              backgroundColor: "var(--button-primary)",
              color: "var(--text-white-primary)",
              fontSize: 14,
              fontWeight: 600,
              cursor: "pointer",
              fontFamily: "inherit",
            }}
          >
            크리에이터 시작하기
          </button>
        </div>
      </div>
    </header>
  );
}

function HeroSection() {
  return (
    <section
      style={{
        backgroundColor: "var(--gray-950)",
        color: "var(--text-white-primary)",
        padding: "80px 24px",
        textAlign: "center",
      }}
    >
      <div style={{ maxWidth: 720, margin: "0 auto" }}>
        {/* Badge */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            padding: "6px 14px",
            borderRadius: "var(--radius-full)",
            backgroundColor: "var(--yellowgreen-300)",
            color: "var(--gray-950)",
            fontSize: 13,
            fontWeight: 700,
            marginBottom: 28,
          }}
        >
          <Zap size={13} />
          크리에이터 커머스 & 팬 소통 플랫폼
        </div>

        {/* Headline */}
        <h1
          style={{
            fontSize: "clamp(36px, 6vw, 60px)",
            fontWeight: 800,
            lineHeight: 1.4,
            letterSpacing: "-1.5px",
            marginBottom: 20,
          }}
        >
          좋아하는 크리에이터의 채널,
          <br />
          <span style={{ color: "var(--text-white-primary)" }}>이제 한 곳에서</span>
        </h1>

        {/* Sub */}
        <p
          style={{
            fontSize: 18,
            lineHeight: 1.7,
            color: "var(--white-70)",
            marginBottom: 40,
          }}
        >
          크리에이터가 직접 운영하는 채널에서 상품을 구매하고,
          <br />
          실시간 소통으로 더 가까워지세요.
        </p>

        {/* CTAs */}
        <div
          style={{
            display: "flex",
            gap: 12,
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <button
            style={{
              padding: "14px 28px",
              borderRadius: "var(--radius-base)",
              backgroundColor: "var(--surface-secondary)",
              color: "var(--gray-950)",
              fontSize: 16,
              fontWeight: 700,
              border: "none",
              cursor: "pointer",
              fontFamily: "inherit",
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            채널 둘러보기
            <ChevronRight size={18} />
          </button>
          <button
            style={{
              padding: "14px 28px",
              borderRadius: "var(--radius-base)",
              backgroundColor: "transparent",
              color: "var(--text-white-primary)",
              fontSize: 16,
              fontWeight: 600,
              border: "1.5px solid rgba(255,255,255,0.3)",
              cursor: "pointer",
              fontFamily: "inherit",
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <Play size={16} />
            크리에이터로 시작하기
          </button>
        </div>

        {/* Stats */}
        <div
          style={{
            marginTop: 60,
            paddingTop: 40,
            borderTop: "1px solid rgba(255,255,255,0.1)",
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: 16,
          }}
        >
          {STATS.map((stat) => (
            <div key={stat.label}>
              <div
                style={{
                  fontSize: 26,
                  fontWeight: 800,
                  color: "var(--text-white-primary)",
                  letterSpacing: "-0.5px",
                }}
              >
                {stat.value}
              </div>
              <div style={{ fontSize: 13, color: "var(--white-70)", marginTop: 4 }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CategoryNav() {
  return (
    <div
      style={{
        backgroundColor: "var(--surface-primary)",
        borderBottom: "1px solid var(--line-divider-primary)",
        overflowX: "auto",
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "0 24px",
          display: "flex",
          gap: 4,
        }}
      >
        {CATEGORIES.map((cat, i) => (
          <button
            key={cat}
            style={{
              padding: "14px 16px",
              fontSize: 14,
              fontWeight: i === 0 ? 700 : 500,
              color: i === 0 ? "var(--text-primary)" : "var(--text-secondary)",
              backgroundColor: "transparent",
              border: "none",
              borderBottom: i === 0 ? "2px solid var(--gray-950)" : "2px solid transparent",
              cursor: "pointer",
              whiteSpace: "nowrap",
              fontFamily: "inherit",
              transition: "color 0.15s",
            }}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  );
}

function CreatorChannels() {
  return (
    <section style={{ padding: "48px 24px", backgroundColor: "var(--surface-secondary)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 24,
          }}
        >
          <div>
            <h2
              style={{
                fontSize: 22,
                fontWeight: 800,
                color: "var(--text-primary)",
                letterSpacing: "-0.5px",
              }}
            >
              인기 크리에이터 채널
            </h2>
            <p style={{ fontSize: 14, color: "var(--text-secondary)", marginTop: 4 }}>
              지금 가장 핫한 채널을 만나보세요
            </p>
          </div>
          <button
            style={{
              display: "flex",
              alignItems: "center",
              gap: 4,
              fontSize: 14,
              fontWeight: 600,
              color: "var(--text-secondary)",
              backgroundColor: "transparent",
              border: "none",
              cursor: "pointer",
              fontFamily: "inherit",
            }}
          >
            전체보기 <ChevronRight size={16} />
          </button>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: 16,
          }}
        >
          {CREATORS.map((creator) => (
            <div
              key={creator.id}
              style={{
                backgroundColor: "var(--surface-primary)",
                borderRadius: "var(--radius-xl)",
                border: "1px solid var(--line-divider-primary)",
                padding: 20,
                cursor: "pointer",
                transition: "box-shadow 0.15s",
              }}
            >
              {/* Creator Avatar Area */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: 16,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: "var(--radius-full)",
                      backgroundColor: creator.color,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 24,
                      position: "relative",
                    }}
                  >
                    {creator.emoji}
                    {creator.isLive && (
                      <div
                        style={{
                          position: "absolute",
                          bottom: -2,
                          right: -2,
                          backgroundColor: "#EF4444",
                          color: "#fff",
                          fontSize: 9,
                          fontWeight: 800,
                          padding: "1px 5px",
                          borderRadius: "var(--radius-full)",
                          border: "1.5px solid #fff",
                          letterSpacing: "0.5px",
                        }}
                      >
                        LIVE
                      </div>
                    )}
                  </div>
                  <div>
                    <div
                      style={{
                        fontSize: 15,
                        fontWeight: 700,
                        color: "var(--text-primary)",
                      }}
                    >
                      {creator.name}
                    </div>
                    <div style={{ fontSize: 12, color: "var(--text-muted)" }}>
                      {creator.handle}
                    </div>
                  </div>
                </div>
                <button
                  style={{
                    padding: "6px 12px",
                    borderRadius: "var(--radius-base)",
                    backgroundColor: "var(--button-primary)",
                    color: "var(--text-white-primary)",
                    fontSize: 12,
                    fontWeight: 700,
                    border: "none",
                    cursor: "pointer",
                    fontFamily: "inherit",
                  }}
                >
                  구독
                </button>
              </div>

              {/* Category Tag */}
              <div
                style={{
                  display: "inline-block",
                  padding: "3px 10px",
                  borderRadius: "var(--radius-full)",
                  backgroundColor: "var(--surface-secondary)",
                  fontSize: 12,
                  fontWeight: 600,
                  color: "var(--text-secondary)",
                  marginBottom: 12,
                }}
              >
                {creator.category}
              </div>

              {/* Stats */}
              <div
                style={{
                  display: "flex",
                  gap: 16,
                  paddingTop: 12,
                  borderTop: "1px solid var(--line-divider-primary)",
                }}
              >
                <div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: "var(--text-primary)" }}>
                    {creator.subscribers}
                  </div>
                  <div style={{ fontSize: 11, color: "var(--text-muted)" }}>구독자</div>
                </div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: "var(--text-primary)" }}>
                    {creator.products}
                  </div>
                  <div style={{ fontSize: 11, color: "var(--text-muted)" }}>상품</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HotProducts() {
  return (
    <section style={{ padding: "48px 24px", backgroundColor: "var(--surface-primary)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 24,
          }}
        >
          <div>
            <h2
              style={{
                fontSize: 22,
                fontWeight: 800,
                color: "var(--text-primary)",
                letterSpacing: "-0.5px",
              }}
            >
              지금 인기 상품
            </h2>
            <p style={{ fontSize: 14, color: "var(--text-secondary)", marginTop: 4 }}>
              크리에이터가 직접 추천하는 상품들
            </p>
          </div>
          <button
            style={{
              display: "flex",
              alignItems: "center",
              gap: 4,
              fontSize: 14,
              fontWeight: 600,
              color: "var(--text-secondary)",
              backgroundColor: "transparent",
              border: "none",
              cursor: "pointer",
              fontFamily: "inherit",
            }}
          >
            전체보기 <ChevronRight size={16} />
          </button>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
            gap: 16,
          }}
        >
          {PRODUCTS.map((product) => (
            <div
              key={product.id}
              style={{
                backgroundColor: "var(--surface-secondary)",
                borderRadius: "var(--radius-xl)",
                border: "1px solid var(--line-divider-primary)",
                overflow: "hidden",
                cursor: "pointer",
              }}
            >
              {/* Product Image Placeholder */}
              <div
                style={{
                  height: 160,
                  backgroundColor: "var(--gray-200)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 48,
                  position: "relative",
                }}
              >
                {product.emoji}
                {product.badge && (
                  <div
                    style={{
                      position: "absolute",
                      top: 10,
                      left: 10,
                      padding: "3px 8px",
                      borderRadius: "var(--radius-xs)",
                      backgroundColor:
                        product.badge === "HOT" || product.badge === "한정수량"
                          ? "var(--gray-950)"
                          : product.badge === "NEW"
                            ? "#3B82F6"
                            : "var(--yellowgreen-300)",
                      color:
                        product.badge === "크리에이터 픽"
                          ? "var(--gray-950)"
                          : "var(--text-white-primary)",
                      fontSize: 11,
                      fontWeight: 800,
                      letterSpacing: "0.3px",
                    }}
                  >
                    {product.badge}
                  </div>
                )}
                <button
                  style={{
                    position: "absolute",
                    top: 10,
                    right: 10,
                    width: 32,
                    height: 32,
                    borderRadius: "var(--radius-full)",
                    backgroundColor: "var(--surface-primary)",
                    border: "none",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                  }}
                >
                  <Heart size={14} color="var(--gray-500)" />
                </button>
              </div>

              {/* Product Info */}
              <div style={{ padding: 14 }}>
                <div
                  style={{
                    fontSize: 11,
                    color: "var(--text-muted)",
                    marginBottom: 4,
                  }}
                >
                  {product.creator}
                </div>
                <div
                  style={{
                    fontSize: 14,
                    fontWeight: 700,
                    color: "var(--text-primary)",
                    marginBottom: 8,
                    lineHeight: 1.4,
                  }}
                >
                  {product.name}
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    marginBottom: 8,
                  }}
                >
                  <span
                    style={{
                      fontSize: 16,
                      fontWeight: 800,
                      color: "var(--text-primary)",
                    }}
                  >
                    {product.price}원
                  </span>
                  {product.originalPrice && (
                    <span
                      style={{
                        fontSize: 12,
                        color: "var(--text-muted)",
                        textDecoration: "line-through",
                      }}
                    >
                      {product.originalPrice}원
                    </span>
                  )}
                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 3,
                      fontSize: 12,
                      color: "var(--text-muted)",
                    }}
                  >
                    <Star size={11} fill="var(--yellowgreen-300)" color="var(--yellowgreen-300)" />
                    <span style={{ fontWeight: 600, color: "var(--text-secondary)" }}>
                      {product.rating}
                    </span>
                    <span>· {product.sold} 판매</span>
                  </div>
                  <button
                    style={{
                      width: 30,
                      height: 30,
                      borderRadius: "var(--radius-base)",
                      backgroundColor: "var(--button-primary)",
                      border: "none",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      cursor: "pointer",
                    }}
                  >
                    <ShoppingBag size={13} color="var(--text-white-primary)" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PlatformFeatures() {
  return (
    <section
      style={{
        padding: "72px 24px",
        backgroundColor: "var(--gray-50)",
        borderTop: "1px solid var(--line-divider-primary)",
        borderBottom: "1px solid var(--line-divider-primary)",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <h2
            style={{
              fontSize: 30,
              fontWeight: 800,
              color: "var(--text-primary)",
              letterSpacing: "-0.75px",
              marginBottom: 12,
            }}
          >
            크리에이터와 팬 모두를 위한 플랫폼
          </h2>
          <p style={{ fontSize: 16, color: "var(--text-secondary)", lineHeight: 1.7 }}>
            복잡한 판매 채널 없이, 크리에이터와 팬이 직접 만나는 공간
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: 20,
          }}
        >
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                style={{
                  backgroundColor: "var(--surface-primary)",
                  borderRadius: "var(--radius-xl)",
                  border: "1px solid var(--line-divider-primary)",
                  padding: 24,
                }}
              >
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: "var(--radius-large)",
                    backgroundColor: "var(--gray-950)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: 16,
                  }}
                >
                  <Icon size={20} color="var(--yellowgreen-300)" />
                </div>
                <h3
                  style={{
                    fontSize: 16,
                    fontWeight: 700,
                    color: "var(--text-primary)",
                    marginBottom: 8,
                  }}
                >
                  {feature.title}
                </h3>
                <p
                  style={{
                    fontSize: 14,
                    color: "var(--text-secondary)",
                    lineHeight: 1.65,
                  }}
                >
                  {feature.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function CreatorCTA() {
  return (
    <section style={{ padding: "80px 24px", backgroundColor: "var(--gray-950)" }}>
      <div
        style={{
          maxWidth: 640,
          margin: "0 auto",
          textAlign: "center",
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            padding: "6px 14px",
            borderRadius: "var(--radius-full)",
            border: "1px solid rgba(255,255,255,0.15)",
            color: "var(--white-70)",
            fontSize: 13,
            fontWeight: 600,
            marginBottom: 28,
          }}
        >
          <Bell size={13} />
          지금 합류하면 초기 크리에이터 혜택
        </div>

        <h2
          style={{
            fontSize: "clamp(28px, 5vw, 44px)",
            fontWeight: 800,
            color: "var(--text-white-primary)",
            letterSpacing: "-1px",
            lineHeight: 1.2,
            marginBottom: 16,
          }}
        >
          당신의 채널을<br />
          <span style={{ color: "var(--yellowgreen-300)" }}>Vuddy</span>에서 시작하세요
        </h2>

        <p
          style={{
            fontSize: 16,
            color: "var(--white-70)",
            lineHeight: 1.7,
            marginBottom: 36,
          }}
        >
          팬들과 직접 소통하며 상품을 판매하고,
          <br />
          나만의 커머스 채널을 만들어보세요.
        </p>

        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <button
            style={{
              padding: "14px 32px",
              borderRadius: "var(--radius-base)",
              backgroundColor: "var(--yellowgreen-300)",
              color: "var(--gray-950)",
              fontSize: 16,
              fontWeight: 800,
              border: "none",
              cursor: "pointer",
              fontFamily: "inherit",
            }}
          >
            크리에이터로 합류하기
          </button>
          <button
            style={{
              padding: "14px 24px",
              borderRadius: "var(--radius-base)",
              backgroundColor: "transparent",
              color: "var(--text-white-primary)",
              fontSize: 16,
              fontWeight: 600,
              border: "1.5px solid rgba(255,255,255,0.25)",
              cursor: "pointer",
              fontFamily: "inherit",
            }}
          >
            더 알아보기
          </button>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer
      style={{
        backgroundColor: "var(--surface-primary)",
        borderTop: "1px solid var(--line-divider-primary)",
        padding: "28px 24px",
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 16,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div
            style={{
              width: 24,
              height: 24,
              borderRadius: "var(--radius-xs)",
              backgroundColor: "var(--gray-900)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span style={{ color: "var(--yellowgreen-300)", fontWeight: 900, fontSize: 12 }}>V</span>
          </div>
          <span style={{ fontWeight: 800, fontSize: 15, color: "var(--text-primary)" }}>Vuddy</span>
          <span style={{ fontSize: 13, color: "var(--text-muted)", marginLeft: 8 }}>
            © 2026. All rights reserved.
          </span>
        </div>
        <div style={{ display: "flex", gap: 24 }}>
          {["이용약관", "개인정보처리방침", "크리에이터 가이드", "고객센터"].map((item) => (
            <a
              key={item}
              href="#"
              style={{
                fontSize: 13,
                color: "var(--text-muted)",
                textDecoration: "none",
              }}
            >
              {item}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

// ─── App ─────────────────────────────────────────────────────────────────────

export function App() {
  const [view, setView] = React.useState<"synapse" | "landing" | "designSystem" | "login">("synapse");

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "var(--surface-primary)" }}>
      <div style={{ position: "fixed", top: 12, right: 12, zIndex: 9999, display: "flex", gap: 12 }}>
        <FigmaButton
          label="Synapse"
          size="small"
          variant={view === "synapse" ? "primary" : "subtle"}
          onClick={() => setView("synapse")}
        />
        <FigmaButton
          label="랜딩"
          size="small"
          variant={view === "landing" ? "primary" : "subtle"}
          onClick={() => setView("landing")}
        />
        <FigmaButton
          label="디자인시스템"
          size="small"
          variant={view === "designSystem" ? "primary" : "subtle"}
          onClick={() => setView("designSystem")}
        />
        <FigmaButton
          label="로그인"
          size="small"
          variant={view === "login" ? "primary" : "subtle"}
          onClick={() => setView("login")}
        />
      </div>

      {view === "synapse" ? (
        <SynapsePage />
      ) : view === "designSystem" ? (
        <DesignSystemPage />
      ) : view === "login" ? (
        <LoginPage />
      ) : (
        <LandingPage />
      )}
    </div>
  );
}
