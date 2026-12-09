# Repository and current system map

This map describes the implementation in Git, not a live service-health report. The [charter](../foundation/charter.md) defines why Fidret exists; the [decision register](../decisions/README.md) records choices and their status. Check the relevant task and current service evidence before claiming something is deployed or still available.

## Current implementation

Fidret has a public company website and a shared technical Lab built with Astro in static mode, strict TypeScript, custom CSS, SVG assets and local fonts. Validated Markdown collections supply Lab articles and their metadata. Node 24.22.1 and pnpm 11.28.9 are pinned for development/builds; Python 3.12 runs the repository and public-output validators. Exact direct and resolved dependencies live in `package.json` and `pnpm-lock.yaml`.

Astro generates plain HTML/CSS/assets in ignored `website/`. Most pages require no browser JavaScript. The two interactive Lab workspaces (`/lab/autonomous-farm/` and `/lab/ai-software-factory/`) progressively enhance complete HTML with one approved same-origin native module under [decision 0013](../decisions/0013-progressive-lab-experiences.md) and [decision 0017](../decisions/0017-seo-safety-pruning.md), while carrying `noindex, follow` outside `sitemap.xml` and `llms.txt`. No application server, database or authentication service is introduced. There is no React/MDX integration or server adapter; add one only for an actual requirement under a separate task.

Cloudflare Pages Free is configured to build from GitHub `main`, run `sh scripts/check_deployment.sh`, and publish only `website/`. GitHub Actions runs the repository checks on pushes and pull requests. Its required `foundation` job additionally runs focused Chromium browser regressions after the shared gate. This development-only check has a separate command and temporary loopback server; the production build does not install or run browsers. The [deployment guide](../collaboration/website-deployment.md) owns the settings and recovery steps; the [website task](../tasks/2026-10-24-static-website.md) and subsequent tasks own dated deployment evidence. CI configuration does not establish that branch protection is enabled.

## Sources and outputs

The Node launcher can be 22.22 or newer; `devEngines.runtime` in `package.json` and the lockfile provision exact Node 24.22.1 for pnpm scripts. `.node-version`/`.nvmrc` agree with that pin. Stores/caches stay under ignored `.local/`; no machine-wide NVM update is required. CI exercises both the supported Node 22 bootstrap and the pinned build environment. Follow the [maintenance guide](../collaboration/dependency-maintenance.md) for reviewed dependency proposals and coherent runtime upgrades.

| Location | Responsibility | How to change it |
| --- | --- | --- |
| `src/lib/contact.ts`, `src/pages/contact.astro` | Current project-inquiry destination and concise contact handoff | Change the shared destination only from an authorized real contact route; no fictional mailbox or implied form submission |
| `src/lib/people.ts`, `src/pages/people/[author].astro`, `src/styles/visitor.css` | Approved founder profile, company context and visitor-journey presentation | Keep individual background distinct from Fidret delivery history; generate author profiles only for active founders or credited published authors |
| `scripts/generate_social_previews.py`, `public/social/` | Source-generated 1200 by 630 PNG sharing diagrams (including `robotics-field-guide.png` and interactive models) | Manually render with Python/Pillow and licensed Manrope, inspect the images and keep canonical preview resolution tested |
| `skills/fidret-aidlc/`, `docs/collaboration/aidlc.md`, `vendor/aidlc/`, `scripts/check_aidlc.py` | Default adaptive AI-DLC methodology, pinned upstream references and lifecycle/integrity validation | Automatically route website tasks from AGENTS; keep one task cursor and traceability table, preserve local authority, update pins through reviewed work |
| `AGENTS.md` | Canonical shared agent policy | Update it once; keep harness adapters as pointers |
| `src/lib/seo.ts`, `src/layouts/SiteLayout.astro`, `src/pages/llms.txt.ts`, `scripts/check_seo.py` | Shared canonical/social/schema identity (`Organization`, `Person` with `sameAs`, `Article` with `image`, `ContactPage`), published-only optional AI directory and search regression contracts | Follow [search quality](../collaboration/search-quality.md) and [decision 0017](../decisions/0017-seo-safety-pruning.md); retain safe inert-data serialization and `noindex, follow` separation for interactive demos |
| `docs/foundation/` | Company purpose, practice scope, evidence needed to progress | Preserve established direction; record meaningful choices in decisions |
| `docs/decisions/` | Durable choices, rationale, status and basis | Add a numbered record and register it; preserve superseded history |
| `docs/tasks/` | Ownership, scope, authorization, verification and next action | Keep the relevant task current at meaningful checkpoints |
| `src/lib/lab-journeys.ts`, `src/lib/lab-workspaces.ts`, `src/lib/autonomous-farm.ts`, `src/lib/software-factory.ts`, `src/components/LabExperience.astro`, `WorkspaceArtifact.astro`, `AgenticBoundary.astro`, `src/scripts/lab-experience.js`, `workspace.css`, `agentic-boundary.css` | Standalone `noindex, follow` interactive visitor demos (`/lab/autonomous-farm/`, `/lab/ai-software-factory/`, `/lab/agentic-company-harness/`) with build-time finite policy models and bounded progressive enhancement | Complete starting examples precede execution; click listeners attach only to interactive controls; Back-button focus repair and fallback stay tested; keep outside `sitemap.xml` and `llms.txt` under [decision 0017](../decisions/0017-seo-safety-pruning.md) |
| `src/pages/`, `src/layouts/`, `src/components/` | Canonical Astro routes, shared structure and presentation | Edit using the design brief; preserve public URLs and page semantics |
| `src/components/RoboticsFieldGuide.astro`, `src/styles/robotics-field-guide.css` | Illustrated factory, warehouse, hospital and farm field notes on the published robotics article (with inline `#piece-resources`) | Keep native navigation, primary evidence and CSS local to the guide. The Home entry follows the article’s publication status. |
| `lab/pieces/*.md`, `lab/TEMPLATE.md`, `lab/authors.json` | Canonical Lab prose, metadata, template and bylines | Follow the Lab guide; create drafts with `pnpm lab:new`; one canonical URL per published piece |
| `src/content.config.ts`, `src/lib/lab-schema.ts`, `src/lib/lab.ts` | Typed collections, publication rules and published-entry queries | Preserve author/date/schema rules and draft exclusion |
| `src/plugins/lab-policy.mjs` | Markdown AST policy for safe content and complete published narrative | Keep meaningful injection, link and completeness failure tests |
| `scripts/lab.mjs` | Safe draft creation | Preserve explicit authors, UTC dates and filesystem boundaries |
| `experiments/` | Reproducible local software explorations, outside website output | Read the experiment assumptions/task; retain baseline, actual evidence, tests and limits |
| `src/pages/sitemap.xml.ts` | Root sitemap with the 6 canonical indexed URLs and published Lab pieces | Keep drafts, empty profiles and `noindex` interactive demos out |
| `src/lib/signal-walkthrough.ts`, `src/components/SignalWalkthrough.astro`, `src/pages/explorations/signal-freshness.astro`, `src/styles/exploration.css` | Interactive 5-moment signal freshness walkthrough and Python-verified replay summary | Keep snapshots and replay counts aligned with `experiments/sensor_freshness/` through `tests/signal-walkthrough.test.ts` |
| `src/styles/` | Shared primitives and page-family CSS, including separate Lab, knowledge and 404 consumers | Astro imports produce external fingerprinted CSS; keep family imports at their consumers and test affected/unaffected asset identities |
| `src/integrations/` | Build-time compatibility assets | Keep `/styles.css` and `/lab.css` generated from the canonical CSS; no duplicate editable copies |
| `public/` | Public media, licensed fonts, favicon, robots, `_headers` and `_redirects` | Edit assets here; every asset is public regardless of an article's draft status |
| `website/` | Disposable generated site, including Lab pages and sitemap | Rebuild with `pnpm build`; never hand-edit or commit |
| `astro.config.mjs`, `tsconfig.json`, `package.json`, `pnpm-lock.yaml`, runtime pin files | Static build, strict types and reproducible toolchain | Update coherently; install from the frozen lockfile and verify compatibility |
| `scripts/check_foundation.py`, `scripts/check_website.py`, `tests/` | Executable repository contracts, `_redirects` validation, public em-dash policy, no outbound GitHub anchors and regression checks | Update checks with the behavior they protect; retain meaningful failure cases |
| `tests/browser/`, `package.json`'s `test:browser` command | Repeatable built-page regressions for Lab reading, focus, history, exact conditions and fallback | Build first, use the pinned development-only browser driver and isolated loopback server; keep production builds browser-free and retain manual/assistive/human checks |
| `scripts/check_build_boundary.mjs`, `scripts/check_deployment.sh` | Safe output preflight and common validation/test/build entry point | Run from the repository root using the pinned toolchain |
| `.github/workflows/`, `wrangler.json`, `public/_headers`, `public/_redirects` | CI, publish directory, public response headers and static 301 consolidations | Follow the deployment guide and task's authorization |

Internal documents, source drafts and author registries stay outside the public website output. This GitHub repository is public, so that separation does not make repository content private. Never put confidential material here.

## Reading routes

Every substantive task starts with `AGENTS.md`, the charter, contribution workflow, task register and relevant task. Then read the smallest applicable route:

| Work | Additional context |
| --- | --- |
| Public pages or styling | [Design language](../design/fidret-design-brief.md), [Fidret design skill](../../skills/fidret-design/SKILL.md), [research/provenance](../design/research.md), [deployment guide](../collaboration/website-deployment.md), current [hosting decision](../decisions/0004-pages-git-deployment.md) |
| Lab content or publishing | [Lab guide](../../lab/README.md), [current publishing decision](../decisions/0008-astro-publishing.md), sources and collections above |
| Company or practice direction | [Roadmap](../foundation/roadmap.md), [physical AI brief](../foundation/physical-ai.md), relevant decision records |
| Physical experiments | Physical AI brief, [engagement brief](../templates/engagement-brief.md), task-specific operating authorization and evaluation evidence |
| Local practice prototypes | [Experiment index](../../experiments/README.md), the prototype's README/task and [sensor timing research](../foundation/sensor-freshness-research.md); no equipment action is authorized by a software check |
| Website lifecycle, review or maintenance | [AI-DLC skill](../../skills/fidret-aidlc/SKILL.md), [local adaptation](../collaboration/aidlc.md), selected pinned upstream profile/stages, current task lifecycle and traceability |
| Shared instructions, tooling or handoffs | [Agent workflow](../collaboration/agent-workflow.md), [context decision](../decisions/0002-shared-agent-context.md), [readiness convention](../decisions/0006-agent-readiness.md), validators and tests |

## Accepted stack and future choices

[Decision 0007](../decisions/0007-static-website-growth.md) records Hadi's acceptance of Astro with TypeScript on 2026-10-28. [Decision 0008](../decisions/0008-astro-publishing.md) records Markdown authoring and disposable output; the [migration task](../tasks/2026-10-28-astro-migration.md) owns implementation, test and delivery evidence. Product backends, orchestration services, MDX/interactive components and additional practices remain separate choices attached to actual requirements. Update this map and all affected operating instructions alongside future architecture changes.
