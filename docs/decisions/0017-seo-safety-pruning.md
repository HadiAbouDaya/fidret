# SEO/GEO safety pruning and two-layer interactive architecture

- Status: active
- Date: 2026-12-09
- Human decision owner: Hadi Abou Daya
- Related task: [SEO safety pruning and interactive focus](../tasks/2026-12-09-seo-safety-pruning.md)
- Basis: Hadi explicitly requested removing content and routes that risk SEO/AI-slop penalties while keeping a strong interactive visitor experience, and delegated the exact SEO/GEO architecture while keeping `https://hadi.aboudaya.com/contact/` as the inquiry destination

## Context

By December 2026, Google's Scaled Content Abuse enforcement, Search Quality Rater Guidelines Sections 4.6.5 and 4.6.6, and site-wide helpful-content signals penalize small domains where a high share of indexed URLs consist of AI-synthesized essays, fictional architectures, thin companion stubs, doorway wrapper pages, or boilerplate disclaimers.

`fidret.com` had expanded to 29 indexable HTML pages plus 3 crawlable Markdown files, including five `/work/<slug>/` doorway wrappers (one showcasing the site's own static build), eight `/lab/*/` companion routes (`/sources/`, `/blueprint/`, `/scenario-desk/`, `/engineering-notes/`, `/scenarios/`, `/workflow-brief/`), an orphaned 66-word `/people/elie/` stub, overlapping `/project/`, `/charter/` and `/approach/` company pages, and an unauthored `/explorations/signal-freshness/method/` notice. Meanwhile, visitors genuinely benefit from the site's interactive visual models (the Robotics Field Guide plates, the Signal Freshness timeline, the Autonomous Farm and AI Software Factory policy workspaces, and the Agent Authority Boundary bench).

## Decision

Separate the **indexed SEO/GEO surface** from **interactive illustrative demos**:

1. **Focused indexed canonical surface (`sitemap.xml` and `llms.txt` — 6 URLs):**
   - `/` (Home): crisp Physical AI positioning, direct entry to the illustrated Robotics Field Guide, Signal Freshness experiment, interactive Lab models, concise "How we work" steps, and Hadi contact link.
   - `/lab/`: clean index linking directly to published field guides, software experiments and interactive policy models.
   - `/lab/robotics-field-guide/`: flagship indexed Physical AI piece with interactive 4-setting visual plates, primary 2025–2026 citations, inline `#piece-resources` (retiring `/sources/`), and complete `Article` structured data.
   - `/explorations/signal-freshness/`: flagship indexed interactive software exploration with the 5-moment SVG timeline, clean rules and concise replay summary (retiring `/method/` and `/work/signal-freshness/`).
   - `/people/hadi/`: authoritative founder/author profile carrying company background, published credits and enriched `Person` JSON-LD (`jobTitle`, `worksFor`, `sameAs: ["https://hadi.aboudaya.com/about/"]`). Generate `/people/[author]/` only for active profiles with real content or published credits (retiring empty uncredited stubs such as `/people/elie/`).
   - `/contact/`: concise inquiry page linking to `https://hadi.aboudaya.com/contact/`.

2. **Interactive visitor demos kept live and playable, shielded from search indexation (`noindex, follow`, outside `sitemap.xml` and `llms.txt`):**
   - `/lab/autonomous-farm/`: pure 5-situation interactive decision workspace using the bounded `lab-experience.js` module, with all companion essays, 28-scenario dumps, Markdown downloads, hidden legacy link blocks, static `?scene=` query links and `Article` schema removed.
   - `/lab/ai-software-factory/`: pure 5-situation interactive release workspace under the same clean boundary.
   - `/lab/agentic-company-harness/`: pure 3-tab interactive authority boundary bench (`AgenticBoundary`) plus the static `control-boundary.svg` diagram, with the derivative roundup essay, workflow brief, sources page and Markdown download removed.

3. **Retire doorway, companion and redundant routes cleanly:**
   - Remove `/work/`, `/work/<slug>/`, `/approach/`, `/charter/`, `/project/`, `/people/elie/`, `/explorations/signal-freshness/method/`, all `/lab/<slug>/sources/`, `/blueprint/`, `/scenario-desk/`, `/engineering-notes/`, `/scenarios/`, `/workflow-brief/`, and all public `.md` download endpoints.
   - Add validated static `301` redirects in `public/_redirects` solely for true semantic consolidations (`/work/` to `/lab/`, `/work/signal-freshness/` and `/explorations/signal-freshness/method/` to `/explorations/signal-freshness/`, `/lab/robotics-field-guide/sources/` to `/lab/robotics-field-guide/`, `/project/` and `/charter/` to `/people/hadi/`, and `/approach/` to `/`). Allow dropped synthetic, stub and filler URLs to return a clean `404` (`noindex`).
   - Serve `X-Robots-Tag: noindex` in `public/_headers` on `/404.html` and `/llms.txt`. Remove `<link rel="describedby" href="/llms.txt">` from HTML heads.
   - Update `scripts/check_website.py` and `scripts/check_seo.py` to enforce the explicit `NOINDEX_HTML_ROUTES` allowlist, validate `public/_redirects`, confine `lab-experience.js` to the 2 workspace routes, remove empty-profile orphan exceptions, and require `BreadcrumbList` only on subpages with at least 2 items.

4. **Preserve existing craft, privacy and hosting boundaries:**
   - Static Cloudflare Pages Free output only (`./website`), strict CSP without inline executable scripts or forms, local fonts, zero em dashes, zero outbound GitHub anchors in public HTML, and honest claims without invented clients or credentials.

## Consequences

Google and AI search crawlers evaluate only 6 concise, original, evidence-backed canonical URLs, eliminating site-wide thin-page, YMYL-fiction and doorway-wrapper drag while keeping every interactive model one click away for human visitors.

Withdrawing the AI-drafted conceptual essays and companion routes simplifies maintenance and removes ~22,000 words of redundant prose. Future published Lab pieces follow a one-piece, one-canonical-URL rule with inline sources and no automatic companion proliferation.

## Review

Established under Hadi's explicit request on 9 December 2026. Supersedes [decision 0015](0015-visitor-outcomes.md) and refines the public route footprint of [decisions 0011](0011-onsite-knowledge-and-evidence.md), [0013](0013-progressive-lab-experiences.md) and [0014](0014-search-quality.md). Revisit when new real-world client work, measured Physical AI experiments or credited contributor articles are ready for publication.
