# Robotics and the international economy

- Status: review
- Human owner: Hadi Abou Daya
- Agent or harness: Codex
- Branch: hadi/robotics-economies-research
- Updated: 2026-11-29
- Verification status: partial
- AI-DLC: 1

## Purpose

Establish what physical AI can change on a shift and who can gain or lose across a supply chain. Hadi requested research and agreement on the takeaway before writing the website section or building a Lab.

## Scope

Research checkpoint and proposed learning experience for the [physical AI practice](../foundation/physical-ai.md). The main international comparison covers industrial robots because comparable installation and employment denominators exist. Service applications broaden the discussion where outcomes can be measured independently.

## Execution boundaries

- Authorized scope: investigate and propose the conclusion for discussion.
- Worktree: fidret-robotics-economies, based on ca0299d.
- Dependencies: Hadi's editorial agreement before drafting or implementation.
- Coordination: Codex owns the task record and register. Read-only research covered adoption, technical evidence and economic studies.

## Plan

Compare evidence at the levels of the task, factory, worker and trading partner. Present a single interaction that connects them. Revisit the scope with Hadi after the discussion.

## Acceptance criteria

- A1: Date the adoption measures, identify leaders by metric and distinguish deployed robots from AI-specific evidence.
- A2: Explain what AI changes, the strength of the evidence, and why jobs and trade can move in different directions.
- A3: Present a reader interaction and obtain Hadi's decision on the proposed conclusion before writing the section.

## Research evidence as of 29 November 2026

### Where automation is spreading

The 2026 World Robotics report covers calendar 2025. Globally, 603,307 new industrial robots were installed, up 11%, and 5.079 million were operating. Electronics, automotive and metal/machinery were the three largest customer industries. These are counts of industrial machines of varying capabilities. A sale reveals little about how the machine is programmed, its hours in use or its return on investment. IFR forecasts 655,000 new installations in 2026 and 806,000 in 2029. Both are forecasts of industrial units. [IFR executive summary](https://ifr.org/img/worldrobotics/Executive_Summary_WR_2026_-_Industrial_Robots.pdf)

- **China** took 354,226 new units in 2025. Domestic manufacturers supplied 55% of its installations. Its huge manufacturing workforce puts it 19th for density at 193 operating robots per 10,000 manufacturing workers, using the employment census cited in the November release. Use one density vintage consistently. [IFR China](https://ifr.org/downloads/press_docs/EN-2026-SEP-24-IFR_Press_Release_WR-CHINA.pdf) · [IFR density, 12 November 2026](https://ifr.org/ifr-press-releases/news/robot-density-highest-in-south-korea-singapore-and-germany)
- **United States and Japan** installed 38,428 and 36,219 respectively. Most US industrial robots are imported, while many US companies integrate them into production lines. Japan Robot Association members exported 41,226 of 50,403 manipulator and robot shipments in Q3 2026. This member survey measures shipments over one quarter. It illustrates how a supplier can benefit from demand abroad even when domestic installations decline. [IFR country results](https://ifr.org/ifr-press-releases/news/five-million-robots-now-operate-in-factories-globally) · [IFR United States](https://ifr.org/downloads/press_docs/EN-2026-SEP-24-IFR_Press_Release_WR-USA.pdf) · [JARA quarterly statistics](https://www.jara.jp/e/data/dl/quarter/July-September-2026.pdf)
- **South Korea, Singapore and Germany** led in 2025 factory robot density. Industry composition matters because electronics and automotive plants have different automation opportunities from garment workshops. The **EU-27** reached 240 robots per 10,000 manufacturing workers, up roughly 35% in five years. The EU's current research programme explicitly funds manufacturing robotics and skills development. This indicates policy intent. [IFR density](https://ifr.org/ifr-press-releases/news/robot-density-highest-in-south-korea-singapore-and-germany) · [Horizon Europe 2026–27 work programme](https://ec.europa.eu/info/funding-tenders/opportunities/docs/2021-2027/horizon/wp-call/2026-2027/wp-7-digital-industry-and-space_horizon-2026-2027_en.pdf)
- **India, Brazil and Mexico** illustrate the importance of industry cycles. India ranked sixth at about 10,500 installations in 2025, up 15%. Brazil grew 38% to about 4,300. Mexico declined 7% to just under 5,200. A single year's investment is sensitive to automotive projects. **France** installed around 4,500, down 8%, while Germany remained Europe's largest buyer. [IFR country results](https://ifr.org/ifr-press-releases/news/five-million-robots-now-operate-in-factories-globally)
- **Singapore and Rwanda** illustrate uses that factory counts miss. Singapore's Tuas Port already uses guided vehicles and automated cranes. Its November 2026 announcement describes a further generation of vehicles with dynamic routing. In Rwanda, a study spanning 20 health facilities found emergency blood-product deliveries by drone averaged 49.6 minutes, 79 minutes faster than the locally estimated road alternative. The authors left cost-effectiveness open. Each example measures a specific service. [Singapore Ministry of Transport](https://www.mot.gov.sg/news-resources/newsroom/opening-speech-by-minister-for-transport-and--second-minister-for-finance-mr-jeffrey-siow--at-tuas-port-phase-2-groundbreaking-ceremony-20-novemb-2026/) · [Rwanda study](https://biblio.ugent.be/publication/01GQ0FHCZ7ZG2M1HAKC71EEVPR)

### What AI is adding

IFR's surveyed suppliers reported 117,500 professional service robots sold for logistics and transportation in 2025, 47% of reported professional units. This survey uses a different population from the industrial series. DHL separately reported ten million cases cumulatively unloaded by specialized Stretch robots and described experimental adaptive systems. Compare evidence using the same unit and environment. [IFR service statistics](https://ifr.org/ifr-press-releases/news/global-sales-of-professional-service-robots-surge-24-percent) · [DHL operations, 9 November 2026](https://www.dhl.com/us-en/home/press/press-archive/2026/dhl-supply-chain-doubles-down-on-digitalization-strategy-pilots-adaptive-robotics-and-ai-orchestration.html)

- **Perception and touch.** A camera can locate a part in a jumbled bin. Fingertip sensing can reveal slip or contact during the grasp. A 12-task physical experiment reported 65% mean success with tactile feedback and 42% without it. Amazon describes actual picking and stowing with force feedback at named sites. One is a controlled comparison, the other an operator account. [Tactile research](https://arxiv.org/abs/2606.17055) · [Amazon operations](https://www.aboutamazon.com/news/operations/amazon-vulcan-robot-pick-stow-touch)
- **Learning actions from demonstrations, images and instructions.** DeepMind combines synthetic and physical data, then adapts the model to the task. In a November 2026 proof of concept at Mercedes-Benz sites in Germany and Hungary, it reported 96% success picking and packing automotive parts. Missing quantities for a business case include intervention duration, throughput at sustained uptime, integration costs and service requirements. [Google DeepMind](https://deepmind.google/blog/gemini-robotics-2-5-accelerates-real-world-physical-intelligence/)
- **Testing what transfers.** The November RoboColosseum preprint tested several other systems at 124 sites with 5,699 blinded comparisons. Rankings shifted with the robot body. On the humanoid adaptation tasks, partial progress coexisted with zero full completions across five tasks. This is evidence about those systems and protocols. [RoboColosseum](https://arxiv.org/abs/2611.02497)

### How gains and losses travel

1. **Productivity and prices.** Graetz and Michaels estimated that industrial robots contributed about 0.36 percentage points to annual labor-productivity growth across industries in 17 countries, 1993–2007. A 2024 replication approximately halved the productivity effect when restricting analysis to robotizing industries. The magnitude is sensitive to the comparison group. Neither study isolates frontier AI. [Original study](https://cep.lse.ac.uk/_new/publications/abstract.asp?index=7089) · [Replication](https://onlinelibrary.wiley.com/doi/10.1002/jae.3073)
2. **Worker transitions.** Across five ASEAN economies in 2018–22, the World Bank estimates that adoption created employment for around two million skilled formal workers while displacing about 1.4 million lower-skilled formal workers. Some workers shifted into informal employment. Growing factory sales can coexist with a lasting loss for an individual worker. These are modeled effects for distinct groups. [World Bank](https://www.worldbank.org/en/region/eap/publication/future-jobs)
3. **Trade and sourcing.** A 2026 study of Spanish manufacturers in 1990–2016 found that adopters began sourcing from lower-income countries. Prior sourcing relationships changed the result. Faber found that exposure to US robot adoption reduced exports and employment in affected Mexican labor markets. A factory expanding output may order more components abroad, while automating work previously contracted abroad can remove an order. The studies concern different firms, times and outcomes. [Stapleton and Webb](https://www.sciencedirect.com/science/article/pii/S0048733326000636) · [Faber](https://edoc.unibas.ch/entities/publication/8bd528d3-2f50-4765-8ec2-d61b7a0ef0e0)
4. **Who earns the investment.** One payment purchases hardware, another pays for integration, and a recurring contract may purchase software, service and spares. The supplier and the adopting economy can both earn income. For a smaller firm, integration and downtime spread over fewer saleable units can change the decision even with the same robot price. This is an economic mechanism. The installation series cannot assign domestic value added, profitability or employment to each link. [IFR US supplier and integrator structure](https://ifr.org/downloads/press_docs/EN-2026-SEP-24-IFR_Press_Release_WR-USA.pdf)
5. **Competition within an economy.** Of 55,390 French manufacturing firms studied, 598 adopted robots during 2010–15. Those adopters represented 20% of manufacturing employment. A result from the average adopting firm gives disproportionate weight to larger businesses. Competition also lets a customer shift orders from one plant to another, so additional output at one plant can partly displace output elsewhere. [Acemoglu, Lelarge and Restrepo](https://www.nber.org/papers/w26738)
6. **Outlook.** If setup becomes reusable across products, more short production runs could become economical. If new products still require extensive demonstrations or assistance, demand may remain concentrated in larger sites. Changes in hours between interventions, time to teach a new product, cost per accepted unit and repeat orders after a pilot would help distinguish those futures. No credible aggregate forecast of the incremental GDP or job effect of these AI models follows from the evidence reviewed.

## Decisions

Proposed for Hadi's discussion: AI can make robots useful when physical work varies. Who benefits depends on sustained performance, who supplies and services the system, which tasks people can move into, and whether customers buy more output.

Proposed interaction: follow one tray of components from an overseas supplier to an assembly line. Predict what happens with aligned parts, change to a mixed bin, and choose fixed automation, an AI-assisted arm or manual handling. A worked shift exposes accepted trays, minutes waiting for help and human work. Switch between a factory that already kits loose components and one that imports completed trays. Vary customer demand independently, and replay the change from the perspective of the supplier and operator. For example, an assumed order of 100 trays with two components each means 200 components. An order of 125 means 250. Moving tray preparation to the customer affects a separate service contract even with component demand held constant. Keep teaching assumptions editable or visible and empirical country measures dated separately. No correlation between a country's observed robot density and the scenario's assigned operating parameters is assumed.

## AI-DLC

- Profile: feature
- Depth: Standard
- Rationale: Discovery for a prospective Lab and section. Hold subsequent work for the owner's editorial decision.
- Current phase: ideation
- Gate basis: Hadi requested review of the conclusion before writing.
- Operation status: Research discussion only.

| Stages | Disposition | Evidence or reason |
| --- | --- | --- |
| state-init, workspace-detection, workspace-scaffold, intent-capture, scope-definition, market-research, team-formation | complete | Inspected the existing Lab and divided primary-source research across technology, geography and economic effects. |
| feasibility, approval-handoff | active | The proposed teaching sequence awaits Hadi's decision. |
| rough-mockups, contract-design, delivery-planning, domain-design, practices-discovery, refined-mockups, requirements-analysis, reverse-engineering, units-generation, user-stories, build-and-test, ci-pipeline, code-generation, functional-design, infrastructure-design, nfr-design, nfr-requirements | deferred | Revisit proportionately after agreement on the reader takeaway. |
| deployment-execution, deployment-pipeline, environment-provisioning, feedback-optimization, incident-response, observability-setup, performance-validation | skipped | Publication and operation are outside this research checkpoint. |

## Traceability

| Criterion | Implementation | Verification | Result |
| --- | --- | --- | --- |
| A1 | Adoption evidence above | Cross-checked the 2026 industrial and service releases, November density release and Japanese shipment denominator. | pass |
| A2 | Technical evidence and economic studies above | Compared a field deployment, an industry pilot, a multisite preprint, labor studies and a replication. | pass |
| A3 | Proposed interaction in Decisions | Discussion scenario prepared. Hadi's response is pending. | pending |

## Verification

The repository gate `sh scripts/check_deployment.sh` passed with the pinned dependencies. It rebuilt the existing 28 pages locally. Checked evidence against named primary sources and distinguished observed outcomes, forecasts, and scenario assumptions on 29 November 2026.

## Handoff

- Checkpoint: Research and interaction proposal ready for discussion.
- Remaining work: Review and agree the conclusion before authoring the section and Lab.
- Next action: Hadi can accept or revise the proposed emphasis on task performance and how economic gains are distributed.
- Blockers: Hadi's editorial decision for website work.
- Acceptance basis: Research requested. Conclusion proposed.
- Publication: Local research checkpoint only.
- Last verified: 2026-11-29 against the linked releases, papers and operating reports.
