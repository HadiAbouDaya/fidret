# Decision register

Record durable choices here so both contributors and their agents can understand the reasoning. Reference the relevant decision from the task, PR, and any document it changes.

| Record | Status | Subject |
| --- | --- | --- |
| [0017](0017-seo-safety-pruning.md) | active | SEO/GEO safety pruning and two-layer interactive architecture |
| [0016](0016-default-aidlc.md) | active | Automatic AI-DLC methodology with pinned guidance and task traceability |
| [0015](0015-visitor-outcomes.md) | superseded | Visitor outcomes, curated work evidence and an actual contact journey |
| [0014](0014-search-quality.md) | active | Search metadata, shared SEO/GEO skill and required PR checks |
| [0013](0013-progressive-lab-experiences.md) | active | Bounded progressive enhancement for guided Lab experiences |
| [0001](0001-company-purpose.md) | accepted | Founding purpose and first practice |
| [0002](0002-shared-agent-context.md) | active | Shared agent context and collaboration structure |
| [0003](0003-free-static-hosting.md) | superseded | Initial Workers static hosting implementation |
| [0004](0004-pages-git-deployment.md) | active | Native Pages Free deployment from main |
| [0005](0005-shared-fidret-lab.md) | superseded | Founding Lab format/bylines and original Python publishing implementation |
| [0006](0006-agent-readiness.md) | active | Resumable, verifiable shared agent work |
| [0007](0007-static-website-growth.md) | accepted | Static Astro and TypeScript website stack |
| [0008](0008-astro-publishing.md) | active | Markdown Lab publishing and disposable Astro output |
| [0009](0009-reviewed-maintenance.md) | active | Reviewed updates and synchronized runtime maintenance |
| [0010](0010-evidence-design-language.md) | active | Evidence-led website design language and project skill |
| [0012](0012-website-craft.md) | active | Website craft review and public em-dash policy |
| [0011](0011-onsite-knowledge-and-evidence.md) | active | Onsite knowledge, contributor credits and article evidence |

## Creating a decision

Copy [the template](TEMPLATE.md) to the next available `NNNN-short-name.md` and add it to the table. Check for a number collision before merging concurrent work.

Use **proposed** for a choice awaiting its named human decision owner, **accepted** after that owner accepts it, **active** for an implementation convention established within an authorized task, **rejected** for a declined proposal, and **superseded** when a later decision replaces it. An active convention does not imply both contributors have reviewed it.

Keep the original rationale when changing a decision. Link a superseding record and update the affected instructions or company document in the same change. Git history preserves earlier wording; private chats must not be the only place the decision can be understood.

Every record has a named human decision owner, date, context, decision, consequences and review. For `accepted` or `active`, record the actual acceptance or authorized implementation basis. For `superseded`, add a `Superseded by` metadata link to the replacement. The validator checks metadata, unique numbers, registration, matching register status, basis presence and supersession references; it cannot verify that approval really occurred.
