# /ship — Commit, Push & PR

변경된 파일을 커밋하고 푸시합니다. `pr` 옵션을 붙이면 PR까지 생성합니다.

**사용법**
- `/ship` — 커밋 + 푸시
- `/ship pr` — 커밋 + 푸시 + PR 생성

---

아래 단계를 순서대로 실행하세요.

## 1. 현재 상태 파악

```bash
git status
git diff --stat
git log --oneline -5
```

staged/unstaged 변경 파일 목록과 최근 커밋 스타일을 확인합니다.

## 2. 스테이징

`scripts/`, `node_modules/`, `.env` 등 불필요한 파일은 제외하고, 실제 소스 변경 파일만 스테이징합니다.

```bash
git add <변경된 파일들>
```

## 3. 커밋 메시지 작성 규칙

- 형식: `<type>: <subject>` (영문, 50자 이내)
- type: `feat` | `fix` | `style` | `refactor` | `chore` | `docs`
- 변경 내용을 정확히 반영, 추측 금지
- Co-Authored-By 트레일러 포함

예시:
```
feat: add Button component with primary/neutral/subtle/danger variants

Co-Authored-By: Claude Sonnet 4.6 <noreply@anthropic.com>
```

## 4. 커밋 & 푸시

```bash
git commit -m "..."
git push origin main
```

## 5. PR 생성 (`pr` 옵션일 때만)

`gh` CLI가 없으면 이 단계를 건너뛰고 사용자에게 안내합니다.

PR 형식:
```
제목: 커밋 메시지와 동일 (70자 이내)

본문:
## Summary
- 변경 내용 bullet 1~3개

## Files Changed
- 주요 변경 파일 목록

🤖 Generated with Claude Code
```

## 완료 후

커밋 해시, 푸시 결과, PR URL(있으면)을 간결하게 보고합니다.
