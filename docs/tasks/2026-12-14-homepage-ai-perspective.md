# Homepage AI perspective without SEO/GEO harm

- Status: done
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
- Current phase: complete
- Gate basis: Hadi requested surfacing the AI perspective on the website while protecting SEO and GEO, approved the tightened 2026-12-15 copy/visual comparison (`"okk"`), authorized merging (`"You can do it, you can merge and continue to do everything"`), and requested final SEO/GEO hardening and cleanup.
- Operation status: PR #82 merged to `main` (`372aa4b`) and deployed via Cloudflare Pages (`e604e6a8-0b2d-48ed-aef2-b7715c4a2ca7`); verified live on `https://fidret.com/`, followed by `/404` header hardening and dead CSS pruning on `hadi/seo-cleanup-verification`.

| Stages | Disposition | Evidence or reason |
| --- | --- | --- |
| state-init, workspace-detection, workspace-scaffold | complete | Inspected Git state, created isolated worktree `fidret-homepage-ai-perspective` on `hadi/homepage-ai-perspective` from `origin/main` (`a5c6d5e`), installed frozen dependencies (`Node v24.22.1`). |
| intent-capture, scope-definition, feasibility, market-research | complete | Reused Hadi's revised research thesis from `hadi/enterprise-agent-strategy` and Fidret's active SEO/GEO baseline ([decision 0017](../decisions/0017-seo-safety-pruning.md)). |
| approval-handoff, rough-mockups, team-formation | skipped | Single-agent execution within established design system tokens and Hadi's explicit homepage request. |
| requirements-analysis, reverse-engineering, domain-design, contract-design, delivery-planning, units-generation | complete | Mapped homepage copy, `visitor.css`, `llms.txt.ts`, and `tests/build.test.mjs` against A1-A4 and [search standard](../collaboration/search-quality.md). |
| practices-discovery, refined-mockups, user-stories | skipped | Covered by [design brief](../design/fidret-design-brief.md), [search skill](../../skills/fidret-search/SKILL.md), and existing homepage grammar. |
| functional-design, nfr-requirements, nfr-design, code-generation, build-and-test | complete | Implemented edits in `src/pages/index.astro`, `src/styles/visitor.css`, `src/pages/llms.txt.ts`, and `tests/build.test.mjs`; passed `sh scripts/check_deployment.sh` and headless Chrome visual/keyboard/font/print audit on built `website/`. |
| ci-pipeline, infrastructure-design | skipped | Existing Cloudflare Pages config, `_headers`, `_redirects`, and GitHub Actions workflows stay unchanged. |
| deployment-execution | complete | PR #82 merged to `main` (`372aa4b`), Cloudflare Pages deployed `e604e6a8-0b2d-48ed-aef2-b7715c4a2ca7`, and live `https://fidret.com/` passed HTML/CSS parity, security header, and Chrome render checks on 2026-12-15. |
| deployment-pipeline, environment-provisioning, feedback-optimization, incident-response, observability-setup, performance-validation | skipped | Existing Cloudflare Pages pipeline used; live Search Console/CrUX telemetry and human comprehension study remain separate post-launch observation. |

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
- 2026-12-15 (PR #82 CI, merge, and live verification): GitHub Actions passed `runtime-bootstrap`, `foundation` (including `pnpm test:browser`), and `seo-geo` on head `283bab2` across both `push` and `pull_request` runs (`0` review comments). PR #82 (`https://github.com/HadiAbouDaya/fidret/pull/82`) squash-merged into `main` as `372aa4b`. `Cloudflare Pages` succeeded (`e604e6a8-0b2d-48ed-aef2-b7715c4a2ca7`). Live `https://fidret.com/` returned `HTTP/2 200` with exact HTML/CSS byte parity (`/_astro/visitor.CHd5BlDt.css` and `/_astro/SiteLayout.BxFRD3Zi.css`), strict CSP/security headers, exact 6-URL `sitemap.xml` and `llms.txt` (`x-robots-tag: noindex`), `/approach/` `301` -> `/`, and clean headless Chrome renders at `1440x900`, `390x844`, and JS disabled (Cloudflare edge-injected `static.cloudflareinsights.com/beacon.min.js` blocked twice by Fidret's `script-src 'self'` CSP).
- 2026-12-15 (SEO/CSS cleanup on `hadi/seo-cleanup-verification`): Hardened `/404` `X-Robots-Tag: noindex` in `public/_headers` (matching Cloudflare's `/404.html` -> `308` -> `/404` normalization), pruned 23 unused selectors from `src/styles/visitor.css` and 8 from `src/styles/knowledge.css`, closed completed task records, and re-verified `sh scripts/check_deployment.sh`.
- Limits and checks not run: Search Console / Bing Webmaster indexing, impressions, AI citations, field Core Web Vitals, and real-reader validation require external accounts or human feedback outside repository checks.

## Handoff

- Checkpoint: Homepage AI perspective shipped in PR #82 (`372aa4b`), live on `https://fidret.com/`, with `/404` header hardening and unused CSS cleanup packaged in follow-up branch `hadi/seo-cleanup-verification`.
- Remaining work: None for this release.
- Next action: Optionally disable Cloudflare Web Analytics automatic beacon injection in the Cloudflare dashboard if desired so Chrome console shows zero blocked-beacon CSP notices, and review Search Console / Bing Webmaster reports once crawled.
- Blockers: None.
- Acceptance basis: Hadi's request, 2026-12-15 design approval (`"okk"`), merge authorization, and final cleanup/SEO-GEO optimization request.
- Publication: PR #82 merged to `main` (`372aa4b`) and deployed to `https://fidret.com/`; cleanup closeout on `hadi/seo-cleanup-verification`.
- Last verified: 2026-12-15 (PR #82 CI, live `https://fidret.com/` verification, and `sh scripts/check_deployment.sh` on cleanup branch).
