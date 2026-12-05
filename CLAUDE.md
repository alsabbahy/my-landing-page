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

There is no test suite.

## Architecture

- **All content lives in `src/data/data.tsx`**, typed by `src/data/dataDef.ts`. Section components in `src/components/Sections/` are presentational and import their data directly from there. Content edits almost never need component changes.
- `src/pages/index.tsx` composes the page from section components in order. `Header` is loaded with `dynamic(..., {ssr: false})` because it uses `IntersectionObserver` (`src/hooks/useNavObserver.tsx`) to highlight the active nav item.
- `SectionId` (in `data.tsx`) is the single source of section anchor IDs; `Section` (`components/Layout/Section.tsx`) renders `id={sectionId}` and nav links target `#<id>`.
- Testimonials are gated on data: `Testimonials` returns `null` and `Header` drops the nav entry when `testimonial.testimonials` is empty. Remove a section by emptying its data, not by deleting components.
- SEO/OG/Twitter meta is built in `components/Layout/Page.tsx` from `homePageMeta`; the canonical origin is hard-coded there (`SITE_ORIGIN`) and in `next-sitemap.js`.
- Images are imported statically from `src/images/` (Next image optimization via `sharp`). Static downloads live in `public/assets/` — the Resume CTA points to `/assets/resume.pdf`.
- `next.config.js`: `pageExtensions` is `tsx|mdx|ts` only; remote images allowed only from Unsplash hosts.

## Conventions enforced by lint

- Every component must be wrapped in `memo` and values/callbacks in `useMemo`/`useCallback` (`react-memo/require-memo` and `require-usememo` are errors). Set `Component.displayName` after `memo`.
- JSX props must be alphabetically sorted (`react/jsx-sort-props`); imports/exports sorted by `simple-import-sort`.
- Prettier: single quotes, no bracket spacing (`{foo}`), 120 cols, trailing commas, `arrowParens: avoid`.
- `tsconfig` is strict with `noUnusedLocals`/`noUnusedParameters` — unused imports fail the build.

## Content rules

`docs/plans/2026-07-14-001-feat-personal-site-content-refresh-plan.md` is the product contract for site copy. Key constraints:

- Facts come from the sibling `my-cv` project (`Ahmed-Alsabbahy-CV-2026.pdf`) plus the LinkedIn Alsabbahy Technology Owner role. Don't invent claims, skills, or seniority.
- Domain is `ahmed.alsabbahy.com` and public email is `ahmed@alsabbahy.com`; the old `sabbahy.codes` brand must not appear anywhere user-facing.
- Netguru is the primary current role; Alsabbahy Technology Owner is a separate, concurrent timeline entry; LXT has ended (never "Present").
- No template placeholders (fake projects, John/Jane Doe testimonials, demo URLs) and no public phone number.
