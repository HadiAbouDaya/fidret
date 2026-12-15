# SEO/GEO safety pruning and interactive focus

- Status: done
- Human owner: Hadi Abou Daya
- Agent or harness: Antigravity (Gemini)
- Branch: hadi/seo-safety-pruning
- Updated: 2026-12-15
- Verification status: passed
- AI-DLC: 1

## Purpose

Protect `fidret.com`'s search and AI-search standing against Google's Scaled Content Abuse, Helpful Content and Search Quality Rater Guidelines (Sections 4.6.5 and 4.6.6) scrutiny by removing AI-drafted essay sprawl, thin companion routes, doorway `/work/` wrappers, empty stubs and defensive boilerplate while keeping a strong, fast interactive experience for visitors. Implements [decision 0017](../decisions/0017-seo-safety-pruning.md) while preserving the [charter](../foundation/charter.md) and [search standard](../collaboration/search-quality.md).

## Scope

- Prune doorway `/work/*` routes, overlapping company pages (`/approach/`, `/charter/`, `/project/`), empty uncredited profile `/people/elie/`, `/explorations/signal-freshness/method/`, all `/lab/<slug>/sources/`, `/blueprint/`, `/scenario-desk/`, `/engineering-notes/`, `/scenarios/`, `/workflow-brief/`, and all three `.md` download endpoints.
- Keep 6 high-signal canonical indexed routes (`/`, `/lab/`, `/lab/robotics-field-guide/`, `/explorations/signal-freshness/`, `/people/hadi/`, `/contact/`) with enriched JSON-LD, inline sources, direct human copy and zero AI-compliance-bot prose.
- Keep `/lab/autonomous-farm/`, `/lab/ai-software-factory/` and `/lab/agentic-company-harness/` live as lean, playable interactive experiences marked `noindex, follow` and excluded from `sitemap.xml` and `llms.txt`.
- Add validated Cloudflare Pages `301` redirects in `public/_redirects` for true semantic consolidations and `X-Robots-Tag: noindex` in `public/_headers` for `/404.html` and `/llms.txt`.
- Synchronize `scripts/check_website.py`, `scripts/check_seo.py`, `tests/`, `lab/README.md`, `docs/architecture/README.md`, `docs/collaboration/search-quality.md`, `docs/collaboration/website-deployment.md`, and `skills/fidret-search/SKILL.md`.

## Execution boundaries

- Authorized scope: Hadi explicitly requested deep SEO/AI-slop research and delegated choosing and implementing the best SEO/GEO + interactive visitor experience architecture while keeping `https://hadi.aboudaya.com/contact/`. Standing authorization covers task branch commits and checked verification; live deployment and account changes remain separate.
- Worktree: `fidret/` on branch `hadi/seo-safety-pruning` created from `origin/main` (`dc8f4a8`).
- Dependencies: [Decision 0017](../decisions/0017-seo-safety-pruning.md), [Decision 0016](../decisions/0016-default-aidlc.md), [Decision 0014](../decisions/0014-search-quality.md), [Decision 0013](../decisions/0013-progressive-lab-experiences.md). No Search Console export was available; redirect choices therefore favor clean `301` consolidation on semantic merges and clean `404` on retired synthetic/stub routes.
- Coordination: Single integration agent on branch `hadi/seo-safety-pruning`; four read-only research subagents completed pre-implementation audits before edits began.

## Plan

1. Record Decision 0017 and this AI-DLC task record.
2. Delete retired routes, companion templates, doorway `/work/` components, AI-drafted conceptual essays and `.md` endpoints.
3. Refine the 6 indexed pages (`/`, `/lab/`, `/lab/robotics-field-guide/`, `/explorations/signal-freshness/`, `/people/hadi/`, `/contact/`) and convert `/lab/autonomous-farm/`, `/lab/ai-software-factory/` and `/lab/agentic-company-harness/` into lean `noindex, follow` interactive demos.
4. Harden `src/lib/seo.ts`, `src/layouts/SiteLayout.astro`, `src/pages/sitemap.xml.ts`, `src/pages/llms.txt.ts`, `public/_headers`, and `public/_redirects`.
5. Update `scripts/check_website.py`, `scripts/check_seo.py`, automated tests, `lab/README.md`, and affected docs/skills; run complete build and validation suite.

## Acceptance criteria

- A1: `website/sitemap.xml` and `website/llms.txt` contain only the 6 canonical indexed HTML URLs (`/`, `/lab/`, `/lab/robotics-field-guide/`, `/explorations/signal-freshness/`, `/people/hadi/`, `/contact/`), with zero retired, stub or `noindex` routes.
- A2: All retired doorway, companion, stub and Markdown download routes are absent from `website/`, and `public/_redirects` defines valid static `301` consolidations without loops or Soft-404 bulk redirects.
- A3: All three interactive demos (`/lab/autonomous-farm/`, `/lab/ai-software-factory/`, `/lab/agentic-company-harness/`) render working interactive controls with `<meta name="robots" content="noindex, follow">`, zero `Article` schema, zero hidden `.experience-legacy` links and zero static `?scene=` query links.
- A4: `/lab/robotics-field-guide/` renders its interactive 4-setting guide, inline sources (`#piece-resources`) and complete `Article` JSON-LD (with `image`, `Person` and verified dates), and `/explorations/signal-freshness/` renders its interactive SVG timeline without `/method/`, `"synthetic units"` or `"agent-prepared"` notices.
- A5: `src/lib/seo.ts`, `public/_headers` and `scripts/check_seo.py` / `scripts/check_website.py` enforce enriched `Person`/`Organization` schema, valid `BreadcrumbList` (>=2 items, omitted on `/`), `X-Robots-Tag: noindex` on `/404.html` and `/llms.txt`, strict CSP, zero em dashes, zero outbound GitHub links and zero orphaned indexed pages.
- A6: Foundation, typecheck, Node tests, Astro build, website check, SEO check and Python unit tests all pass cleanly.

## AI-DLC

- Profile: refactor
- Depth: Standard
- Rationale: Restructuring an existing static Astro website to eliminate thin/AI-slop routes while preserving interactive visitor craft fits `refactor` at `Standard` depth; research, architecture contracts, code/test updates and foundation checks apply, while new cloud infrastructure, team formation and live deployment execution are skipped as out of scope.
- Current phase: complete
- Gate basis: Hadi's explicit request on 2026-12-09/10 authorizing deep SEO/AI-slop pruning, PR review, fixes, merge and deployment while retaining `https://hadi.aboudaya.com/contact/`, plus 2026-12-15 closeout verification.
- Operation status: PR #81 merged to `main` (`a5c6d5e`) and live on `https://fidret.com/`; verified all 6 canonical URLs, 3 `noindex, follow` interactive demos, `301` redirects, and `404` retired routes on 2026-12-15 (followed by `/404` `X-Robots-Tag: noindex` and dead-CSS cleanup on `hadi/seo-cleanup-verification`).

| Stages | Disposition | Evidence or reason |
| --- | --- | --- |
| state-init, workspace-detection, workspace-scaffold | complete | Inspected Git state, synced `origin/main` (`dc8f4a8`), created branch `hadi/seo-safety-pruning` and initialized this task record |
| intent-capture, scope-definition, feasibility, market-research | complete | Completed four parallel audits covering 2024–2026 Google Spam/Core/QRG policies, Lab/companion content, core/work/people pages and technical SEO/CI contracts |
| approval-handoff, rough-mockups, team-formation | skipped | Single-owner refactor authorized directly by Hadi; existing design system and typography are retained |
| requirements-analysis, reverse-engineering, domain-design, contract-design, delivery-planning, units-generation | complete | Mapped every route, JSON-LD contract, `_headers`, `_redirects`, and CI test dependency into Decision 0017 and A1–A6 |
| practices-discovery, refined-mockups, user-stories | skipped | Existing Fidret design, search, craft and AI-DLC standards already govern implementation |
| functional-design, nfr-requirements, nfr-design, code-generation, build-and-test | complete | Implemented 6-URL indexed core, 3 `noindex, follow` interactive demos, enriched JSON-LD, `public/_redirects`, updated validators/tests and passed full local gate on 2026-12-09 |
| ci-pipeline, infrastructure-design | skipped | Existing static Cloudflare Pages config and GitHub `foundation`/`runtime-bootstrap`/`seo-geo` workflows remain unchanged |
| deployment-execution | complete | PR #81 merged to `main` (`a5c6d5e`) and deployed live to `https://fidret.com/`; all 6 canonical URLs, 3 `noindex, follow` demos, static `301` redirects, and retired `404`s verified live on 2026-12-15. |
| deployment-pipeline, environment-provisioning, feedback-optimization, incident-response, observability-setup, performance-validation | skipped | Existing Cloudflare Pages pipeline retained; external Search Console monitoring and real-reader validation remain separate post-launch activities. |

## Traceability

| Criterion | Implementation | Verification | Result |
| --- | --- | --- | --- |
| A1 | `src/pages/sitemap.xml.ts`, `src/pages/llms.txt.ts`, `src/pages/people/[author].astro` | `python3 scripts/check_seo.py` and `tests/build.test.mjs` passed 2026-12-09 | pass |
| A2 | Removed routes under `src/pages/work/`, `src/pages/lab/[slug]/`, `public/_redirects` | `python3 scripts/check_website.py`, `tests/test_website.py` and `tests/build.test.mjs` passed 2026-12-09 | pass |
| A3 | `src/pages/lab/autonomous-farm.astro`, `ai-software-factory.astro`, `agentic-company-harness.astro`, `src/components/LabExperience.astro` | `tests/build.test.mjs`, `tests/lab-runtime.test.mjs` and `scripts/check_website.py` passed 2026-12-09 | pass |
| A4 | `src/pages/lab/[...slug].astro`, `src/pages/explorations/signal-freshness.astro`, `src/components/SignalWalkthrough.astro` | `tests/build.test.mjs`, `tests/signal-walkthrough.test.ts` and `scripts/check_seo.py` passed 2026-12-09 | pass |
| A5 | `src/lib/seo.ts`, `src/layouts/SiteLayout.astro`, `public/_headers`, `scripts/check_seo.py`, `scripts/check_website.py` | `tests/seo.test.ts`, `tests/test_seo.py` and `tests/test_website.py` passed 2026-12-09 | pass |
| A6 | Full repository sources, tests and docs | `sh scripts/check_deployment.sh` passed 2026-12-09 (foundation, typecheck, Node tests, build, website, SEO, 123 Python tests) | pass |

## Decisions

- [Decision 0017](../decisions/0017-seo-safety-pruning.md): SEO/GEO safety pruning and two-layer interactive architecture (active).

## Verification

- 2026-12-09: Ran `pnpm_config_verify_deps_before_run=false sh scripts/check_deployment.sh` on `hadi/seo-safety-pruning`:
  - `python3 scripts/check_foundation.py`: OK (157 documents, 34 task records including template, 3 harness adapters).
  - `pnpm typecheck`: 62 files, 0 errors, 0 warnings, 0 hints.
  - `pnpm test`: all Node test suites passed.
  - `pnpm build`: static output built cleanly into `./website`.
  - `python3 scripts/check_website.py`: Website OK (including `_redirects`, `NOINDEX_HTML_ROUTES`, zero `.md`, zero outbound GitHub links, zero em dashes, strict CSP).
  - `python3 scripts/check_seo.py`: SEO/GEO OK (6 indexed canonical URLs in `sitemap.xml` and `llms.txt`, 0 orphans, valid `BreadcrumbList`/`Person`/`Article`).
  - `python3 -m unittest discover -s tests -v`: 123 tests OK.
- 2026-12-15 (Live verification & closeout): Verified live `https://fidret.com/` after PR #81 (`a5c6d5e`) and PR #82 (`372aa4b`): all 6 canonical URLs (`/`, `/lab/`, `/lab/robotics-field-guide/`, `/explorations/signal-freshness/`, `/people/hadi/`, `/contact/`) return `HTTP/2 200` with exact canonicals, unique titles/descriptions, valid JSON-LD graphs, and matching `sitemap.xml`/`llms.txt`; all 3 demos (`/lab/autonomous-farm/`, `/lab/ai-software-factory/`, `/lab/agentic-company-harness/`) return `HTTP/2 200` with `<meta name="robots" content="noindex, follow">`; all `public/_redirects` sources (`/work/`, `/work`, `/work/signal-freshness/`, `/explorations/signal-freshness/method/`, `/lab/robotics-field-guide/sources/`, `/project/`, `/charter/`, `/approach/`, `/approach`) return `HTTP/2 301`; retired synthetic routes (`/people/elie/`, `/lab/autonomous-farm/sources/`, `/lab/autonomous-farm/operating-brief.md`, `/lab/agentic-company-harness/workflow-brief/`, `/AGENTS.md`) return `HTTP/2 404` with `noindex`. Also added `/404` `X-Robots-Tag: noindex` in `public/_headers` and pruned remaining unused selectors in `visitor.css` and `knowledge.css` on `hadi/seo-cleanup-verification`.

## Handoff

- Checkpoint: PR #81 merged (`a5c6d5e`), verified live across all canonical routes, `noindex` demos, `301` redirects, and `404`s on 2026-12-15; `/404` header hardening and dead CSS pruning completed on follow-up branch `hadi/seo-cleanup-verification`.
- Remaining work: None for this task.
- Next action: Inspect Search Console / Bing Webmaster indexing and coverage once Google/Bing recrawl `fidret.com`.
- Blockers: None.
- Acceptance basis: Hadi's explicit request on 2026-12-09/10 to prune AI-slop/doorway routes and deploy after full review and checks, plus 2026-12-15 live verification and cleanup.
- Publication: PR #81 (`https://github.com/HadiAbouDaya/fidret/pull/81`) merged into `main` (`a5c6d5e`) and live on `https://fidret.com/`.
- Last verified: 2026-12-15 (live `https://fidret.com/` crawl across all canonicals, `noindex` demos, `301`s, `404`s, and `sitemap.xml`/`llms.txt`).
