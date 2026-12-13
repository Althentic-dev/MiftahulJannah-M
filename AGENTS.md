# AGENTS.md

Harmoni Sekitar: single-package Vite + React 19 + TypeScript (strict) PWA for Indonesian grade-4 IPAS. No backend, no cloud, all data lives in the browser. The primary language of the product is Indonesian.

## Commands

```bash
npm run dev          # Vite dev server
npm run lint         # ESLint (flat config)
npm run typecheck    # tsc --noEmit
npm run test         # Vitest + RTL (jsdom)
npm run test:e2e     # Playwright (builds + starts preview itself)
npm run build        # tsc --noEmit then vite build (PWA)
npm run preview      # serve dist
npm run pwa:assets   # regenerate PWA PNG/ICO icons from public/favicon.svg
```

- Required gate before merging: `lint` then `typecheck`, `test`, `build`, and `test:e2e`.
- Single unit test: `npx vitest run tests/unit/lib/scoring.test.ts` (add `-t "name"` for one case).
- Single E2E test: `npx playwright test tests/e2e/offline.spec.ts`.
- `build` already runs `tsc --noEmit`; do not assume it skipped type errors.

## Setup quirks

- Node 24+ and npm 11+ are expected.
- `base` is always `/MiftahulJannah-M/`, including in dev. Open `http://localhost:5173/MiftahulJannah-M/`, not the origin root.
- `test:e2e` needs `npx playwright install chromium` once. Playwright builds the app and starts `vite preview` on port 4173, so it always tests the production PWA build, never the dev server.
- On Windows, Vite preview binds to `localhost` (IPv6). Use `http://localhost:4173/MiftahulJannah-M/`; `127.0.0.1` is refused.
- If E2E reports "Port 4173 is already in use", kill the leftover listener first.
- Offline/PWA behavior only exists in the production build (`dist/sw.js`); it cannot be verified in the dev server.
- Tests run in jsdom with `fake-indexeddb/auto` and manual RTL cleanup (`tests/setup.ts`). jsdom has no canvas 2D context, so the LKPD 3 poster must be tested in Playwright, not unit tests.

## Architecture facts worth knowing

- Entry flow: `src/main.tsx` → `src/app/App.tsx` → `src/app/routes.tsx` (HashRouter with lazy pages). Layout shell is `src/components/layout/AppShell.tsx`.
- Provider order in `App.tsx`: HashRouter → Tooltip → Toast → Profile → TeacherMode. Any component test for `useProfile`, `useTeacherMode`, or `useToast` must provide the matching providers (or mock them).
- Persistence is 100% local: IndexedDB `HarmoniSekitarDB` with 9 tables (`src/db/database.ts`), repositories in `src/db/repositories/`, and Zod-validated JSON backup in `src/db/backup.ts`. `localStorage` is limited to `hs_active_profile_id`, `hs_teacher_mode_unlocked`, and `hs_ui_prefs`.
- Content is data, not JSX: everything from `docs/MODUL_AJAR.md` lives in `src/data/modul/*`. `tests/unit/data/content.test.ts` asserts counts, keys, and total scenario minutes. Do not paraphrase or edit material text casually.
- Scoring and answer keys belong in `src/lib/scoring.ts` (fully unit-tested), never duplicated inside pages.
- Specs live in `docs/`, not the repo root; some README links still point to old root paths.

## Project-specific rules

- No green theme. Palette tokens are in `src/styles/tokens.css` (Deep Indigo + Warm Terracotta); even "success" is indigo.
- UI must be custom Radix + Tailwind + Lucide. Never use `<select>`, `alert()`, `confirm()`, or native `title` tooltips. Native affordances (scrollbar, file input, number spinners, autofill) are normalized in `src/styles/globals.css`.
- Touch targets at least 44x44 px, visible `:focus-visible`, safe-area insets, and zero horizontal overflow. E2E checks overflow at 375, 768, and 1280 px.
- Avoid em-dash (U+2014) in new text; the project standardizes on colons, commas, or periods.
- UI text is Indonesian, kid-friendly for grade 4.

## Git and release conventions

- Work in the repo root (no worktree). One focused issue per PR.
- Conventional Commit, imperative subject, 2 to 5 logical commits per PR, never one commit per file.
- Every commit ends with a blank line then: `Co-authored-by: OpenCode <noreply@opencode.ai>`.
- No force push. Merge to `main`; create a release tag every 5 merged PRs.
- Pushing to `main` triggers `.github/workflows/deploy.yml` (lint, typecheck, test, build, GitHub Pages). Live site: https://althentic-dev.github.io/MiftahulJannah-M/
