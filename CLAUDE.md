# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Personal resume site for Ahmed Alsabbahy at **ahmed.alsabbahy.com**, forked from `tbakerx/react-resume-template` v2 (Next.js 14 pages router, React 18, TypeScript, Tailwind, SCSS). Single page, statically rendered.

## Commands

Yarn Berry (`.yarnrc.yml`, `nodeLinker: node-modules`); scripts call tools via `yarn run -T`.

- `yarn dev` — runs `tsc --build` first, then `next dev` (port 3000)
- `yarn build` — `tsc --build` then `next build`; this is the type-check gate
- `yarn compile` — type-check only
- `yarn lint` — Prettier `--write` then ESLint `--fix --max-warnings=0` over `src/` (rewrites files)
- `yarn sitemap` — `next-sitemap` (generates sitemap + robots.txt for `ahmed.alsabbahy.com`)

There is no test suite. The résumé search has one self-check: `node --experimental-strip-types scripts/ask.check.ts` (Node 22+).

## Architecture

Single-page "agentic console" design: petrol background, amber = employment, lilac = side projects, coral = still running. Fonts are Martian Mono (headings, console, `font-stretch` 75–112.5% used deliberately) and Instrument Sans (prose), loaded with `next/font` in `_app.tsx` and exposed as `--font-mono`/`--font-sans` on `:root` so portalled dialogs get them. Colour tokens live in `tailwind.config.js`.

- **All content lives in `src/data/data.tsx`**, typed by `src/data/dataDef.ts`. The core type is `Span`: every role and side project is one span (`kind: 'role' | 'project'`, `start`/`end` as `YYYY-MM`, `end: null` = running, `period` = the CV's own wording). Span `tags` must exactly match strings in `skillGroups`; that link drives skill counts, trace highlighting, and search.
- `src/components/SiteState.tsx` is a context shared by all sections: selected span, active skill, palette open state, toast, `copyEmail`, and the global ⌘K/Ctrl+K listener. Cross-section interactions (console hit → trace, skill → trace highlight, palette → anything) go through it.
- Sections (`components/Sections/`): `Hero` (includes the "ask the résumé" console, which runs `src/lib/ask.ts` keyword search over `spans`; no model or network), `Trace` (waterfall timeline + span detail; exports `TagButton`), `Skills`, `About`, `Contact`, `TopBar`. `components/CommandPalette.tsx` is a Headless UI `Dialog` + `Combobox`.
- The trace renders with the latest end date in the data on the server and swaps in the real current month after mount, to avoid hydration mismatches.
- SEO/OG/Twitter meta is built in `components/Layout/Page.tsx` from `homePageMeta`; the canonical origin is hard-coded there (`SITE_ORIGIN`) and in `next-sitemap.js`.
- The CV download is `public/assets/resume.pdf` (`RESUME_URL`).
- `next.config.js`: `pageExtensions` is `tsx|mdx|ts` only.

## Conventions enforced by lint

- Every component must be wrapped in `memo` and values/callbacks in `useMemo`/`useCallback` (`react-memo/require-memo` and `require-usememo` are errors). Set `Component.displayName` after `memo`.
- JSX props must be alphabetically sorted (`react/jsx-sort-props`); imports/exports sorted by `simple-import-sort`.
- Prettier: single quotes, no bracket spacing (`{foo}`), 120 cols, trailing commas, `arrowParens: avoid`.
- `tsconfig` is strict with `noUnusedLocals`/`noUnusedParameters` — unused imports fail the build.

## Content rules

- Facts come from the current CV (`public/assets/resume.pdf`, from `Staff-Agentic-Ahmed-Alsabbahy.pdf`). Don't invent claims, skills, seniority, or tags a span's CV bullets don't support.
- Domain is `ahmed.alsabbahy.com` and public email is `ahmed@alsabbahy.com`; the old `sabbahy.codes` brand must not appear anywhere user-facing. The site shows no phone number (the PDF keeps its own contact block).
- Netguru is the current role (DigitalZone engagement ended Jul 2026; the agreement remains). LXT has ended. There is no Alsabbahy Technology Owner entry; ChartiAI, Khuta, ABMFY, Zillog, n8n Lead-Gen, VORS.AI, and iCarica are part-time side projects, and ChartiAI is client-owned.
- No template placeholders (fake projects, John/Jane Doe testimonials, demo URLs).
