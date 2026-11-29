# A simpler reading experience

- Status: done
- Human owner: Hadi Abou Daya
- Agent or harness: Codex
- Branch: hadi/site-reading-experience
- Updated: 2026-11-30
- Verification status: passed
- AI-DLC: 1

## Purpose

Make it easier to enter Fidret's work and read its explanations on a phone or larger screen.

## Scope

Shared navigation and typography, public company and Work pages, Lab index and article families. Preserve the charter, identity, evidence, routes, keyboard paths and interactive examples.

## Execution boundaries

- Authorized scope: Hadi requested a whole-site redesign for readability. Use the established static site and protected release path.
- Worktree: fidret-reading, based on main at 0af5262.
- Dependencies: Existing static publication and source contracts.
- Coordination: The company/work and Lab editors own distinct page families. The integration owner maintains shared styles, navigation, checks and release. A separate reviewer inspects actual reading paths.

## Plan

Measure the existing pages, edit the shared presentation and entrances, inspect both wide and narrow renders, check deeper paths and adjust before release.

## Acceptance criteria

- A1: Visitors can reach the work, Lab, company and contact from the shared header and find approach and charter from the footer.
- A2: Reduce repeated text and the distance to a useful work or Lab entry while keeping the actual evidence and author/source routes.
- A3: Verify narrow and wide layouts, keyboard operation, static content, print and the existing interactive regressions.

## AI-DLC

- Profile: feature
- Depth: Standard
- Rationale: Change reading journeys across an existing static site.
- Current phase: complete
- Gate basis: Hadi's request and existing publication workflow.
- Operation status: Feature merged and the redesign verified on fidret.com.

| Stages | Disposition | Evidence or reason |
| --- | --- | --- |
| state-init, workspace-detection, workspace-scaffold, feasibility, scope-definition, intent-capture, team-formation, practices-discovery, reverse-engineering, user-stories, requirements-analysis, delivery-planning, domain-design, units-generation, nfr-requirements | complete | Reviewed current checkout and existing visitor journeys, selected priority readers and divided page ownership. |
| rough-mockups, refined-mockups, functional-design, nfr-design, code-generation, build-and-test, feedback-optimization, performance-validation | complete | Compared real pages with the published baseline, corrected a doubled-text overflow, and independently rechecked all 30 routes. |
| contract-design, market-research, ci-pipeline, infrastructure-design, deployment-pipeline, environment-provisioning, incident-response, observability-setup | skipped | Existing product identity, readers, content, infrastructure and test contracts suffice. |
| approval-handoff, deployment-execution | complete | Protected release and custom-domain checks passed. See the release evidence below. |

## Traceability

| Criterion | Implementation | Verification | Result |
| --- | --- | --- | --- |
| A1 | Shared site header and footer | Desktop and phone keyboard paths passed; 320px navigation also has an automated static-site regression. | pass |
| A2 | Company, Work and Lab templates | Independent before/after measurements and visual checks recorded below. | pass |
| A3 | Shared styles and existing reading controls | Production build, browser regressions, output checks and enlarged-text route scan passed. | pass |

## Decisions

Keep the licensed typefaces, semantic colors and stable URLs. Prioritize first-time visitors on the landing pages and focused reading within an article. Retain technical depth on the dedicated evidence pages.

## Verification

Compared the production-shaped main build at 0af5262 with revised pages in Chromium. At 390 × 844 CSS pixels, the homepage went from 538 to 180 visible main-content words and from 5,153 to 1,961 pixels in height. The first Lab article link moved from y=724 to 249, the first reference on the robotics sources page from 1,144 to 300 and the outbound contact link from 471 to 263. Results depend on the viewport and loaded fonts.

Reviewed mobile and desktop renders. An independent reviewer found a 200%-text overflow in the homepage grid; after its fix, all 30 routes fit a 320px viewport at both normal and doubled browser default text. All current internal fragments resolved. Checked keyboard navigation from Home to Lab, the robotics guide, its sources and Contact. The protected deployment gate passed (68 Node tests, 122 Python tests and 30 built pages); the browser suite passed 66 tests. These checks do not measure comprehension in a human reader study.

[Release PR 77](https://github.com/HadiAbouDaya/fidret/pull/77) merged head 5e3b5a3 as 5c10eee after the required foundation, runtime-bootstrap and seo-geo checks succeeded, with no outstanding review threads. [Cloudflare Pages](https://1f9a580e.fidret.pages.dev) reported successful deployment. A direct comparison against fidret.com matched the released HTML documents, sitemap, llms.txt and linked stylesheets to the tested build. A live 390px Chromium check with JavaScript disabled followed Home, Lab, the robotics farm comparison, its 19 references and the Contact destination. The first reference appeared about 300 CSS pixels from the page top.

## Handoff

- Checkpoint: Redesign published, independently reviewed and verified live.
- Remaining work: None for this release.
- Next action: A future reader study could test comprehension.
- Blockers: None.
- Acceptance basis: Hadi's request and repository authorization.
- Publication: Feature branch pushed and merged in PR 77. The production site serves the redesign.
- Last verified: 2026-11-30, main 5c10eee, public route/stylesheet comparison and mobile browser journey.
