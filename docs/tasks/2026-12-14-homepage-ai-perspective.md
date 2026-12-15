# Homepage AI perspective without SEO/GEO harm

- Status: review
- Human owner: Hadi Abou Daya
- Agent or harness: Antigravity (Gemini)
- Branch: hadi/homepage-ai-perspective
- Updated: 2026-12-15
- Verification status: passed
- AI-DLC: 1

## Purpose

Surface Fidret's point of view on enterprise AI and data (developed on the local `hadi/enterprise-agent-strategy` research branch) directly on the public homepage (`/`) without weakening Physical AI positioning or risking the 6-URL SEO/GEO foundation established in [decision 0017](../decisions/0017-seo-safety-pruning.md).

## Scope

- Replace the generic three-step "How we work" section (`#approach-title`) in `src/pages/index.astro` with a concise "How we think about AI" section featuring four convictions, one visual side-by-side `Illustrative example` (`30s quotes` vs `Stock on site`), and the closing renewal question, plus a targeted update to the closing invitation sentence.
- Style the new homepage section exclusively in `src/styles/visitor.css` using existing `--fd-*` tokens, Manrope typography, accessible contrast on `--fd-sage`, responsive breakpoints (`<=900px`, `<=760px`, and `<=360px`), and print rules, leaving `src/styles/styles.css` and Lab stylesheets untouched.
- Update the `/` entry description in `src/pages/llms.txt.ts` while keeping the exact 6 canonical URLs unchanged.
- Add build regression checks in `tests/build.test.mjs` verifying the homepage section, heading hierarchy, zero extra scripts, preserved JSON-LD graph, and unchanged `sitemap.xml` / `llms.txt` route surface.
- Out of scope: merging or publishing the `hadi/enterprise-agent-strategy` research reports or brief, adding new routes or downloads, changing `sitemap.xml` URLs or JSON-LD schema types, pushing to GitHub, merging to `main`, or deploying to Cloudflare Pages.

## Execution boundaries

- Authorized scope: Hadi explicitly asked to show the research points on the homepage without hurting his SEO and GEO; work proceeds locally on a dedicated task branch/worktree for review before publication.
- Worktree: `fidret-homepage-ai-perspective` on branch `hadi/homepage-ai-perspective` created from `origin/main` (`a5c6d5e`).
- Dependencies: [company charter](../foundation/charter.md), [decision 0014](../decisions/0014-search-quality.md), [decision 0017](../decisions/0017-seo-safety-pruning.md), [search standard](../collaboration/search-quality.md), [design brief](../design/fidret-design-brief.md), and the unpublished research thesis on branch `hadi/enterprise-agent-strategy`.
- Coordination: Single integration agent editing `src/pages/index.astro`, `src/styles/visitor.css`, `src/pages/llms.txt.ts`, `tests/build.test.mjs`, `docs/tasks/README.md`, and this task record.

## Plan

1. Branch a clean worktree from `origin/main` (`a5c6d5e`) and install pinned Node/pnpm dependencies.
2. Replace "How we work" in `src/pages/index.astro` with "How we think about AI", retaining Physical AI above the fold, descriptive `h1 -> h2 -> h3` headings, an explicit `Illustrative example` visual comparison, zero JS, and zero em dashes.
3. Implement section layout, `--fd-sage` contrast rules, responsive stacking (`<=900px`, `<=760px`, `<=360px`), and print styles in `src/styles/visitor.css` without touching `src/styles/styles.css`.
4. Synchronize `src/pages/llms.txt.ts` for `/` and add build assertions in `tests/build.test.mjs`.
5. Run `sh scripts/check_deployment.sh`, inspect rendered headless Chrome screenshots across desktop, tablet, mobile, narrow phone, 200% enlarged text, and print PDF, verify keyboard navigation and font budget, tighten after Hadi's `"text heavy"` feedback (cutting `#approach` to 152 words and turning the example into a visual side-by-side comparison), re-verify, and commit locally for review.

## Acceptance criteria

- A1: `website/index.html` retains Physical AI positioning above the fold (`<h1>Experiments in dependable AI</h1>`, Signal Freshness card, `Inside the Lab`) and presents a concise "How we think about AI" section with four convictions, the `Illustrative example` visual comparison (`30s quotes` vs `Stock on site`), and the closing renewal question in plain initial HTML with zero non-`application/ld+json` scripts and zero em dashes.
- A2: SEO/GEO contracts remain intact: zero new routes, `sitemap.xml` and `llms.txt` keep the exact canonical indexed surface, homepage `<title>`, `<meta name="description">`, `canonical`, `og:*`, `twitter:*`, and `Organization`/`WebSite`/`WebPage` JSON-LD remain unchanged, `llms.txt` accurately summarizes `/`, and `src/styles/styles.css` is unmodified.
- A3: Visual layout, typography (preloaded Manrope only), accessible contrast on `--fd-sage`, zero horizontal overflow across `1440px`, `768px`, `390px`, `320px`, and 200% enlarged text, keyboard focus with JS disabled, and print output are verified against the built `website/`.
- A4: `sh scripts/check_deployment.sh` (foundation, typecheck, Node tests, Astro build, website validation, SEO/GEO checks, Python unit tests) and `git diff --check` pass cleanly, with the work committed locally on `hadi/homepage-ai-perspective`.

## AI-DLC

- Profile: feature
- Depth: Standard
- Rationale: Replacing a core homepage section while preserving SEO/GEO, design craft, and static CSP invariants maps to `feature` at `Standard` depth; domain/code/test/visual verification stages run, while team formation, new infrastructure, and live deployment stages are skipped.
- Current phase: operation
- Gate basis: Hadi requested surfacing the AI perspective on the website while protecting SEO and GEO, and approved the tightened 2026-12-15 copy/visual comparison (`"okk"`). Standing authorization (`AGENTS.md`, `CONTRIBUTING.md`) covers opening the PR, confirming required GitHub checks (`foundation`, `runtime-bootstrap`, `seo-geo`), and merging to `main`.
- Operation status: Implemented and verified locally on `hadi/homepage-ai-perspective`; opening PR against `main` for required GitHub Actions checks before merge. Cloudflare Pages deployment remains separate.

| Stages | Disposition | Evidence or reason |
| --- | --- | --- |
| state-init, workspace-detection, workspace-scaffold | complete | Inspected Git state, created isolated worktree `fidret-homepage-ai-perspective` on `hadi/homepage-ai-perspective` from `origin/main` (`a5c6d5e`), installed frozen dependencies (`Node v24.22.1`). |
| intent-capture, scope-definition, feasibility, market-research | complete | Reused Hadi's revised research thesis from `hadi/enterprise-agent-strategy` and Fidret's active SEO/GEO baseline ([decision 0017](../decisions/0017-seo-safety-pruning.md)). |
| approval-handoff, rough-mockups, team-formation | skipped | Single-agent execution within established design system tokens and Hadi's explicit homepage request. |
| requirements-analysis, reverse-engineering, domain-design, contract-design, delivery-planning, units-generation | complete | Mapped homepage copy, `visitor.css`, `llms.txt.ts`, and `tests/build.test.mjs` against A1-A4 and [search standard](../collaboration/search-quality.md). |
| practices-discovery, refined-mockups, user-stories | skipped | Covered by [design brief](../design/fidret-design-brief.md), [search skill](../../skills/fidret-search/SKILL.md), and existing homepage grammar. |
| functional-design, nfr-requirements, nfr-design, code-generation, build-and-test | complete | Implemented edits in `src/pages/index.astro`, `src/styles/visitor.css`, `src/pages/llms.txt.ts`, and `tests/build.test.mjs`; passed `sh scripts/check_deployment.sh` and headless Chrome visual/keyboard/font/print audit on built `website/`. |
| ci-pipeline, infrastructure-design | skipped | Existing Cloudflare Pages config, `_headers`, `_redirects`, and GitHub Actions workflows stay unchanged. |
| deployment-execution, deployment-pipeline, environment-provisioning, feedback-optimization, incident-response, observability-setup, performance-validation | skipped | Local review branch only; remote push, PR merge, and Cloudflare Pages deployment await Hadi's review of the homepage copy and rendered layout. |

## Traceability

| Criterion | Implementation | Verification | Result |
| --- | --- | --- | --- |
| A1 | `src/pages/index.astro` | `tests/build.test.mjs` (`homepage shows AI perspective...`) and `python3 scripts/check_website.py` passed 2026-12-15 | pass |
| A2 | `src/pages/index.astro`, `src/pages/llms.txt.ts`, `src/styles/visitor.css` | `python3 scripts/check_seo.py`, `tests/build.test.mjs`, and `git diff` confirmed `styles.css` untouched and 6-URL surface unchanged (2026-12-15) | pass |
| A3 | `src/styles/visitor.css`, `src/pages/index.astro` | Headless Chrome (`/usr/bin/google-chrome`) audit over loopback with `_headers` CSP verified Manrope-only fonts, heading hierarchy, 152-word section scanability, zero overflow (1440/768/390/320px + 200% enlarged 32px root), JS-disabled focus/nav, and print PDF inspection (2026-12-15) | pass |
| A4 | All changed files and task record | `sh scripts/check_deployment.sh` and `git diff --check` passed 2026-12-15 | pass |

## Decisions

- Follows [decision 0017](../decisions/0017-seo-safety-pruning.md) (6-URL indexed surface, no new routes or thin companion pages) and [decision 0014](../decisions/0014-search-quality.md) (meaningful initial HTML, truthful metadata, no keyword stuffing).
- Research depth remains unpublished in `hadi/enterprise-agent-strategy`; homepage presents the point of view concisely with an explicit `Illustrative example` label per [charter](../foundation/charter.md) evidence boundaries.

## Verification

- 2026-12-14: Initial implementation passed `sh scripts/check_deployment.sh` and headless Chrome inspection (`c4f055b`).
- 2026-12-15: After Hadi's `"text heavy"` feedback, reduced `#approach` to 152 words and replaced the two-paragraph card with a side-by-side `30s quotes` vs `Stock on site` `<figure>` comparison; re-ran `sh scripts/check_deployment.sh` on `hadi/homepage-ai-perspective` (Node `v24.22.1`, pnpm `11.28.9`):
  - `python3 scripts/check_foundation.py`: `Foundation OK: 158 documents, 35 task records including template, 3 harness adapters.`
  - `pnpm typecheck`: `Result (62 files): 0 errors, 0 warnings, 0 hints.`
  - `pnpm test`: 62 of 62 Node tests passed (including the updated homepage AI perspective & SEO/GEO build test in `tests/build.test.mjs` and all stylesheet fingerprint isolation tests).
  - `pnpm build`: built 10 pages cleanly into `website/`.
  - `python3 scripts/check_website.py`: `Website OK: public assets, local links, metadata, redirects, and static-only Cloudflare configuration.`
  - `python3 scripts/check_seo.py`: `SEO/GEO OK: canonical metadata, identity, sitemap, crawler access and published discovery.`
  - `python3 -m unittest discover -s tests -v`: 124 tests OK.
- 2026-12-15: Re-ran headless Chrome visual, font, heading, overflow, keyboard, and print audit via `.local/review/verify-homepage.mjs` (Playwright + `/usr/bin/google-chrome`) serving built `website/` over loopback with built `_headers` CSP:
  - Loaded fonts on `/`: `Manrope` (`400 600`) only (Newsreader not loaded).
  - Heading outline on `/`: 1 `h1` (`Experiments in dependable AI`), 4 `h2`s (`When is a signal too old?`, `Inside the Lab`, `How we think about AI`, `Have a question of your own?`), 4 `h3`s inside `#approach`.
  - Scripts on `/`: only inert `application/ld+json`; zero em dashes in visible text; zero console/page errors and zero external requests.
  - Zero horizontal overflow (`scrollWidth <= innerWidth`) at `1440x900`, `768x1024`, `390x844`, `320x740`, and `1280x900` with 200% enlarged root font size (`32px`); `#approach` desktop height reduced from `963.5px` to `691.4px`.
  - JS-disabled keyboard navigation verified visible focus outlines on `.skip-link`, Hadi profile link, `Contact Hadi`, and header navigation (`Lab` -> `/lab/`, `About` -> `/people/hadi/`, `Contact` -> `/contact/`).
  - Visually inspected updated screenshots (`home-section-desktop-1440.png`, `home-desktop-1440.png`, `home-tablet-768.png`, `home-mobile-390.png`, `home-narrow-320.png`, `home-enlarged-200pct.png`) and `home-print.pdf`.
- Limits and checks not run: `pnpm test:browser` (`tests/browser/*.test.mjs`) was not run directly because Playwright's `.local/playwright` headless shell binary is not installed in this worktree (covered instead for `/` via Playwright + `/usr/bin/google-chrome`). Live Cloudflare Pages deployment, live Search Console / Bing Webmaster indexing/AI citation reports, real-user comprehension testing, and screen-reader listening were not performed.

## Handoff

- Checkpoint: Refined homepage "How we think about AI" section (152 words + visual comparison card), `src/styles/visitor.css`, `src/pages/llms.txt.ts`, `tests/build.test.mjs`, and this AI-DLC task record are implemented, visually inspected, and verified on local branch `hadi/homepage-ai-perspective`.
- Remaining work: Open PR to `main`, confirm required GitHub Actions checks (`foundation`, `runtime-bootstrap`, `seo-geo`) pass, merge PR, and verify live Cloudflare Pages deployment afterward.
- Next action: Push `hadi/homepage-ai-perspective`, open PR to `main`, and verify required GitHub checks before merging.
- Blockers: None.
- Acceptance basis: Hadi's request to show the research points on the website without hurting SEO and GEO, plus his 2026-12-15 approval (`"okk"`) of the tightened copy and visual comparison; standing authorization applies for PR and checked merge to `main`.
- Publication: Local commits (`c4f055b`, `6ee0c79`, plus this task-record update) on branch `hadi/homepage-ai-perspective` in worktree `fidret-homepage-ai-perspective`; preparing to push and open PR to `main`.
- Last verified: 2026-12-15 (`sh scripts/check_deployment.sh`, headless Chrome audit, and `git diff --check`).
