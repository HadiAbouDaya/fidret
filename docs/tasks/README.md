# Task register

Task records make work transferable between people and harnesses. Create a record from [the template](TEMPLATE.md), link it here, and update it in the same branch as the work. Each active task names a human owner and its branch; do not treat an assignment as accepted without the person's agreement.

| Task | Human owner | State |
| --- | --- | --- |
| [Three illustrated X posts on robotics](2026-12-28-x-field-briefs-10-12.md) | Hadi Abou Daya | See task record |
| [Homepage AI perspective](2026-12-14-homepage-ai-perspective.md) | Hadi Abou Daya | See task record |
| [SEO/GEO safety pruning and interactive focus](2026-12-09-seo-safety-pruning.md) | Hadi Abou Daya | See task record |
| [Site reading experience](2026-11-30-reading-experience.md) | Hadi Abou Daya | See task record |
| [Robotics field guide](2026-11-29-robotics-economies.md) | Hadi Abou Daya | See task record |
| [Public AI-DLC adoption explanation](2026-11-06-public-aidlc.md) | Hadi Abou Daya | See task record |
| [Default AI-DLC website workflow](2026-11-06-aidlc-adoption.md) | Hadi Abou Daya | See task record |
| [Human-centered discovery implementation](2026-11-06-human-centered-experience.md) | Hadi Abou Daya | See task record |
| [Human-centered website review](2026-11-05-human-centered-review.md) | Hadi Abou Daya | See task record |
| [Visitor clarity follow-up](2026-11-05-visitor-followup.md) | Hadi Abou Daya | See task record |
| [Deep website improvement](2026-11-05-website-deep-improvement.md) | Hadi Abou Daya | See task record |
| [Visitor experience and credible project journey](2026-11-05-visitor-experience.md) | Hadi Abou Daya | See task record |
| [Visitor review and partnership-readiness plan](2026-11-05-visitor-site-review.md) | Hadi Abou Daya | See task record |
| [Hands-on Lab workspaces](2026-11-05-lab-workspaces.md) | Hadi Abou Daya | See task record |
| [Search and AI-search foundations](2026-11-04-seo-geo.md) | Hadi Abou Daya | See task record |
| [Guided Lab reading experience](2026-11-04-lab-reader-experience.md) | Hadi Abou Daya | See task record |
| [Autonomous mixed-farm Lab](2026-11-04-autonomous-farm-lab.md) | Hadi Abou Daya | See task record |
| [AI software factory Lab](2026-11-04-ai-software-factory-lab.md) | Hadi Abou Daya | See task record |
| [One-minute website tour](2026-11-03-site-tour-video.md) | Hadi Abou Daya | See task record |
| [Website clarity and design discipline](2026-11-03-website-craft.md) | Hadi Abou Daya | See task record |
| [A reusable agent-workflow brief](2026-10-29-workflow-brief.md) | Hadi Abou Daya | See task record |
| [Agentic-company article and onsite pages](2026-10-29-agentic-company-post.md) | Hadi Abou Daya | See task record |
| [Website design revamp](2026-10-28-design-revamp.md) | Hadi Abou Daya | See task record |
| [Shared foundation](2026-10-24-foundation.md) | Hadi Abou Daya | See task record |
| [Free static website](2026-10-24-static-website.md) | Hadi Abou Daya | See task record |
| [Shared Fidret Lab](2026-10-24-fidret-lab.md) | Hadi Abou Daya | See task record |
| [Shared agent readiness](2026-10-28-agent-readiness.md) | Hadi Abou Daya | See task record |
| [Static Astro migration](2026-10-28-astro-migration.md) | Hadi Abou Daya | See task record |
| [Purpose-aligned improvement session](2026-10-28-project-hardening.md) | Hadi Abou Daya | See task record |
| [Managed Node bootstrap](2026-10-28-managed-runtime.md) | Hadi Abou Daya | See task record |
| [Synthetic sensor freshness prototype](2026-10-28-sensor-freshness.md) | Hadi Abou Daya | See task record |
| [Public release policy checks](2026-10-28-publication-contracts.md) | Hadi Abou Daya | See task record |
| [Dependency maintenance](2026-10-28-dependency-maintenance.md) | Hadi Abou Daya | See task record |
| [Package-manager security update](2026-10-28-pnpm-security.md) | Hadi Abou Daya | See task record |
| [Reliable stylesheet delivery](2026-10-28-fingerprinted-styles.md) | Hadi Abou Daya | See task record |

The task file is authoritative for status and progress. This register provides discovery and ownership; it avoids copying detailed progress into several places.

## States

| State | Meaning |
| --- | --- |
| planned | Scope and acceptance criteria are being prepared |
| active | An owner has taken the task and work is underway |
| blocked | A specific dependency prevents the next step; record what would unblock it |
| review | Implementation and checks are ready for human review |
| done | Acceptance criteria and checks are met, and the result is accepted explicitly or completed under the owner's standing authorization; record the basis and publication state |

## Handoff requirements

Keep the current state concise. Include what changed, verification commands and results, unresolved questions, and a concrete next action. Link a PR or commit when one exists; label local changes as local. A long agent transcript is unnecessary.

Use the template's seven handoff fields: checkpoint, remaining work, next action, blockers, acceptance basis, publication and last verified. Set `Verification status` to `not-run`, `partial` or `passed`; a done task requires passed verification and actual completion under acceptance or applicable standing authorization. Preserve historical evidence as dated evidence and verify current Git/external state before acting on an old handoff.

Use the PR description for a trivial correction. Substantive work needs a task record so it remains understandable outside a particular harness or GitHub thread.
