# Vuddy Design System Specification

이 파일은 Vuddy 프로젝트의 공식 디자인 가이드라인입니다. AI는 코드를 생성할 때 반드시 이 토큰 체계와 컴포넌트 구조를 최우선으로 준수해야 합니다.

---

## 1. Foundation: Global Palette (Raw Colors)
모든 컬러의 원천이 되는 기본 팔레트입니다.

- **Gray Scale**: `--gray-950`: #030712 | `--gray-900`: #111827 | `--gray-700`: #374151 | `--gray-500`: #6B7280 | `--gray-200`: #E5E7EB | `--gray-50`: #F9FAFB
- **Brand (Vuddy)**: `--yellowgreen-300`: #D0FF0C (Main Highlight)
- **Status**: `--red-600` (Danger) | `--green-600` (Success) | `--yellow-600` (Caution)
- **Alpha**: `--black-50`: #00000080 | `--white-70`: #FFFFFFB2

---

## 2. Design Tokens: Alias (Semantic Colors)
디자인의 의미와 용도에 따라 정의된 컬러입니다. 코드 구현 시 이 변수명을 우선적으로 사용하세요.

### Text & Icons
- Primary: `var(--text-primary)` (Gray-950)
- Secondary: `var(--text-secondary)` (Gray-700)
- Highlight: `var(--text-vuddy-highlight)` (Yellowgreen-300)
- White: `var(--text-white-primary)` (White-100)

### Buttons & Surface
- Button Bg: `var(--button-primary)` (Gray-900)
- Button Hover: `var(--button-primary-hover)` (Gray-950)
- Surface: `var(--surface-primary)` (White-100)
- Divider: `var(--line-divider-primary)` (Gray-200)

---

## 3. Size & Spacing
- **Radius**: `xs`: 4px | `base`: 8px | `large`: 12px | `xl`: 16px | `full`: 9999px
- **Spacing/Gap**: `xs`: 4px | `small`: 6px | `base`: 8px | `large`: 12px | `xl`: 16px
- **Stroke**: `base`: 1px | `large`: 2px
