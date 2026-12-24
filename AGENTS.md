# AGENTS.md — Braham & Sons website

Rules for every agent (Claude Code, agy/Gemini, others) working in this repo. Read this first.

## Project

Redesign + migration of https://brahamandsons.com (single-page PHP site on Hostinger, Bootstrap + jQuery) to a
Next.js app with a headless CMS. Business: commercial architecture and luxury interiors, Greater Noida / Delhi NCR.

Goals, in priority order:
1. **Client self-service portfolio** — the client uploads and manages projects and photos without a developer.
2. **Performance** — the current homepage ships ~10.5 MB on mobile (LCP 14.7 s). Target: < 1 MB initial load, LCP < 2.5 s on mobile 4G.
3. **SEO** — real per-project pages, metadata, structured data, sitemap, robots. The current site has none of these.
4. **Redesign** — follow `DESIGN.md`. No UI code before the design for that screen is agreed.

Audit of the current site: `docs/audit/current-site-audit.md` (Lighthouse HTML reports are local only, git-ignored).
Market, competitor and local-SEO research: `docs/audit/market-seo-research.md`; v2 reference-site research: `docs/audit/design-research-v2-references.md`.

## Layout

```
/                         repo root (git root)
├── AGENTS.md             this file (CLAUDE.md imports it)
├── DESIGN.md             design system: palette, type, layout, components, motion
├── setup.md              external setup: Sanity, email, hosting, DNS, webhook, CI, Google
├── docs/                 audits, design specs, SEO plan, brand trace data (markdown)
├── client-assets/        git-ignored: client brochures, phone photos, originals (local only)
├── studio-brahamandsons/ standalone Sanity Studio (project o88u8n5h, dataset production) — `npm run dev`, `npm run deploy`, `npm run import:website`
└── brahmansons-website/  the Next.js app — run all npm commands here
    └── src/app, src/components/ui (shadcn + Aceternity), src/lib
```

## Stack

- Next.js 16 (App Router, `cacheComponents`, Turbopack), React 19, TypeScript strict
- Tailwind CSS 4, shadcn (base-ui), Aceternity registry (`@aceternity`), `motion`, `lucide-react`, GSAP + ScrollTrigger (scroll story), MUI only for the project gallery (`ImageList`, never on the home page)
- Jest 30 + Testing Library (jsdom)
- CMS: **Sanity** (decided 2026-12-18). Without Sanity env vars, content comes from `src/content/seed.json` (the original site's real content) via `src/lib/sanity/fetch.ts`; `npm run import:website` (in `studio-brahamandsons/`) imports that file into Sanity. Local media lives in `public/media/` (`/images/*` is a legacy redirect). Standalone Studio deployed at https://brahamandsons.sanity.studio (schema lives in `studio-brahamandsons/schemaTypes`); images via Sanity's CDN (`@sanity/image-url`, AVIF/WebP, LQIP, hotspot crop).

## Commands (run in `brahmansons-website/`)

| Task | Command |
|---|---|
| Install | `npm ci` |
| Dev server | `npm run dev` (http://localhost:3000) |
| Build (production gate) | `npm run build` |
| Lint | `npm run lint` |
| Tests | `npm test` · watch: `npm run test:watch` |
| Add shadcn component | `npx shadcn@latest add <name>` |
| Add Aceternity component | `npx shadcn@latest add @aceternity/<name>` |
| Lighthouse (local) | `npx lighthouse <url> --chrome-flags="--headless=new" --output=html --output-path=./lh` (needs `CHROME_PATH`; install one with `npx @puppeteer/browsers install chrome-headless-shell@stable`) |
| Re-index code graph | `graphify update .` from repo root (see Indexing) |

**Done = `npm run lint && npm test && npm run build` all pass.** Run them yourself; never trust a self-reported pass.

## Working rules

1. **Design before code.** The developer (ashupal86) owns design decisions; the client only approves. Flow: `DESIGN.md` → Stitch prototype (agy + `stitch::*` skills, export to Figma) → client approval → components. Brief for Stitch: `docs/design/stitch-brief-v2.md`. v1 is frozen at tag/branch `v1`; v2 work happens on branch `v2`. No components before the screen is approved.
2. **Images are the product and the main cost.** Always `next/image` (or the CMS image URL builder) with explicit `sizes`, AVIF/WebP, blur placeholder, lazy below the fold, `preload` (Next 16 replacement for the deprecated `priority`) only on the single LCP image. Never commit raw photos > 500 KB to the repo; originals live in the CMS asset store.
3. **No hero video autoplay on mobile.** If a video is used it is ≤ 1.5 MB, poster-first, and loaded after LCP.
4. **No runtime CDNs** for CSS/JS/fonts (the old site loads jQuery, Bootstrap, Font Awesome, AOS, Fancybox, SweetAlert from 5 CDNs). Fonts via `next/font`, icons via `lucide-react`.
5. **Server Components by default.** `"use client"` only for real interactivity (filters, lightbox, form). Keep client JS small.
6. **SEO on every route:** `generateMetadata`, canonical URL, Open Graph image, JSON-LD (`LocalBusiness`/`HomeAndConstructionBusiness` sitewide, per-project `CreativeWork`), `app/sitemap.ts`, `app/robots.ts`. Keep old URLs working with redirects where they existed.
7. **Accessibility floor:** every image has meaningful `alt` (CMS field is required), labelled form controls, visible focus, ≥ 4.5:1 text contrast, `prefers-reduced-motion` respected, heading order h1→h2→h3.
8. **Simplest thing that works.** No speculative abstractions, config for fixed values, or extra dependencies without a stated reason.
9. **Tests** for logic (data mapping, utilities, form validation) and key component behaviour. Co-locate as `*.test.ts(x)`.
10. **Secrets** only in `.env.local` (git-ignored). Document required vars in `.env.example`.

## Agents and skills

- **Claude conducts, agy executes.** Claude owns requirements, design decisions, architecture and verification. Delegate bulk/mechanical work (scaffolding many files, exhaustive tests, migrations, web research) to agy:
  `agy-delegate --dir <repo-root> [--read-only] [--mode accept-edits] "<task>"`. Small or judgement-heavy edits: do them directly.
- After any agy write: check `git status` / `git diff` and run the Done gate.
- agy headless permissions live in `~/.gemini/antigravity-cli/settings.json` → `permissions.allow`. MCP rules must be `mcp(<server>/<tool>)` (bare `mcp(stitch)` does not match); Stitch tools are allow-listed individually, `delete_project` deliberately excluded. `--read-only` ignores MCP allow rules, so Stitch runs go without it and agy is told to run no shell commands.
- Stitch via MCP: `list_screens` can return `{}` for a project that has screens. Fetch them with `get_screen` (`name: projects/<p>/screens/<s>`) using the IDs from the generating run. Screenshot download URLs return JSON (`dataString` = base64 PNG) and need the API key header. Commit only compressed previews (≤ 720 px wide WebP) under `docs/design/prototype/roundN/`; originals stay in Stitch.
- Skills to use: `frontend-design` (all UI work), `graphify` (indexing/architecture questions), `antigravity:*` (delegation, research, review), agy's `stitch::*` skills (prototype screens in Google Stitch from `DESIGN.md`), `code-review` / `simplify` / `security-review` before merging, `dataviz` for any charts, `run` to launch and check the app.

## Indexing

Keep the knowledge graph current so agents query it instead of re-reading files:
- First build: `/graphify .` from repo root. After changes: `graphify update .`.
- Answer architecture questions from `graphify-out/` first. `graphify-out/` is git-ignored.

## Git

- Author and committer: `ashupal86 <mr.ashu1810@gmail.com>` only (set in repo-local git config). No `Co-Authored-By` or other attribution lines.
- Conventional commits, concise, imperative, ≤ 72-char subject: `feat: add project gallery`, `fix: …`, `docs: …`, `chore: …`, `test: …`, `perf: …`.
- Small focused commits. Never commit secrets, `.env*` (except `.env.example`), build output or raw photo dumps.
- Commit only when asked or when a task is complete and the Done gate passes.
