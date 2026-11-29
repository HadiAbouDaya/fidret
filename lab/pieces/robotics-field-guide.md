---
schema_version: 1
slug: robotics-field-guide
title: "How AI is changing robotics in 2026"
kind: technical-note
status: published
authors: [hadi]
created: "2026-11-29"
published: "2026-11-29"
updated: "2026-11-29"
summary: "A surgeon guides an instrument. A warehouse arm feels for space on a shelf. Explore how four robots work, what they can learn and where they still need help."
resources:
  - label: "Google DeepMind · automotive parts pilot, November 2026"
    url: "https://deepmind.google/blog/gemini-robotics-2-5-accelerates-real-world-physical-intelligence/"
  - label: "REBOOT · precision assembly research benchmark, 2026"
    url: "https://arxiv.org/html/2609.22591v1"
  - label: "Amazon · Vulcan in fulfillment centers"
    url: "https://www.aboutamazon.com/news/operations/amazon-vulcan-robot-pick-stow-touch"
  - label: "Amazon Science · how Vulcan uses touch"
    url: "https://www.amazon.science/blog/how-amazons-vulcan-robots-use-touch-to-plan-and-execute-motions"
  - label: "US Food and Drug Administration · computer-assisted surgical systems"
    url: "https://www.fda.gov/medical-devices/surgery-devices/computer-assisted-surgical-systems"
  - label: "Kim and colleagues · surgical research on pig tissue, 2025"
    url: "https://pubmed.ncbi.nlm.nih.gov/40632876/"
  - label: "Field validation of robotic weed control in organic farming, 2026"
    url: "https://www.mdpi.com/2624-7402/8/4/133"
  - label: "ORION · learning object relationships from a human video, 2026"
    url: "https://doi.org/10.1007/s10514-026-10253-8"
  - label: "Amazon Robotics · learned grasp selection in a deployed fleet, 2023"
    url: "https://arxiv.org/abs/2305.10272"
  - label: "World Robotics 2026 · industrial robots executive summary (PDF)"
    url: "https://ifr.org/img/worldrobotics/Executive_Summary_WR_2026_-_Industrial_Robots.pdf"
  - label: "International Federation of Robotics · 2025 installations by country"
    url: "https://ifr.org/ifr-press-releases/news/five-million-robots-now-operate-in-factories-globally"
  - label: "International Federation of Robotics · 2025 robot density by country"
    url: "https://ifr.org/ifr-press-releases/news/robot-density-highest-in-south-korea-singapore-and-germany"
  - label: "International Federation of Robotics · US suppliers and systems integration (PDF)"
    url: "https://ifr.org/downloads/press_docs/EN-2026-SEP-24-IFR_Press_Release_WR-USA.pdf"
  - label: "Nisingizwe and colleagues · blood delivery by drone in Rwanda, 2022"
    url: "https://biblio.ugent.be/publication/01GQ0FHCZ7ZG2M1HAKC71EEVPR"
  - label: "World Bank · jobs and technology in East Asia and the Pacific"
    url: "https://www.worldbank.org/en/region/eap/publication/future-jobs"
  - label: "Stapleton and Webb · automation and overseas sourcing in Spanish manufacturing, 2026"
    url: "https://www.sciencedirect.com/science/article/pii/S0048733326000636"
  - label: "Faber · US automation and Mexican labor markets, 2020"
    url: "https://edoc.unibas.ch/entities/publication/8bd528d3-2f50-4765-8ec2-d61b7a0ef0e0"
  - label: "RoboColosseum · multisite robot evaluation preprint, November 2026"
    url: "https://arxiv.org/abs/2611.02497"
  - label: "HoMMI · transferring human demonstrations to a mobile robot, 2026"
    url: "https://hommi-robot.github.io/"
---

## Question

### What happens if you move the coaster?

Watch someone put a mug on a coaster. Now slide the coaster to the other side of the table. Copy the person's hand movement exactly and the mug lands on bare wood. The goal stays the same. The mug should come to rest on the coaster.

In the ORION study, researchers taught a robot from a single video of a person performing a task. The system identified how the objects moved relative to each other, then used that information to guide its own movements. Placing a mug was one of the tasks the team tested with different starting arrangements. **How much can change around a robot while its skill still works?** On that tabletop, moving the coaster was enough to tell different approaches apart. [ORION research paper](https://doi.org/10.1007/s10514-026-10253-8)

## Approach

### Where the AI fits inside a robot

Sometimes AI does one small job inside a much larger machine. Amazon's Robin arm separates parcels from a pile. Its researchers trained a model on more than 394,000 picks to rank possible grasps. A separate check considers whether the arm can make a move without a collision. The team reported that the fleet handled more than 200 million packages during the study period. A learned prediction about **where to pick up a parcel** proved useful at that scale. [Robin fleet study](https://arxiv.org/abs/2305.10272)

A vision-language-action model takes on a different job. It connects a visual observation and an instruction to a sequence of movements. In the Mercedes-Benz parts pilot, one model tracked the work sequence and another controlled the robot's arms and hands. Sorting the correct brackets into a tray was the achievement measured there. Fitting them to a vehicle would be a different skill. [DeepMind's pilot report](https://deepmind.google/blog/gemini-robotics-2-5-accelerates-real-world-physical-intelligence/)

## Takeaways

### Where robots are taking hold

Factories worldwide installed **603,307 industrial robots in 2025**. The International Federation of Robotics (IFR) put the total operating stock at about **5.08 million**. Electronics and automotive manufacturing were the biggest customers for new units. These figures cover industrial robots across control technologies, including conventional automation. [IFR industrial report](https://ifr.org/img/worldrobotics/Executive_Summary_WR_2026_-_Industrial_Robots.pdf)

- **Scale.** China took 59% of new installations in 2025. The US rose to second place, followed by Japan. India reached sixth, installing nearly 10,500 units. [IFR country figures](https://ifr.org/ifr-press-releases/news/five-million-robots-now-operate-in-factories-globally)
- **Intensity.** For every 10,000 manufacturing workers, South Korea had 1,066 industrial robots in operation, Singapore 873 and Germany 469. China had 193 on the same measure. A country with an enormous workforce can lead in purchases while another uses robots more intensively. [IFR November 2026 density figures](https://ifr.org/ifr-press-releases/news/robot-density-highest-in-south-korea-singapore-and-germany)
- **Supply.** Most US industrial robots come from Japan and Europe. US firms also earn income fitting those machines to particular factories, a job called *systems integration*. A robot installed in one country can support engineering work in several. [IFR US report](https://ifr.org/downloads/press_docs/EN-2026-SEP-24-IFR_Press_Release_WR-USA.pdf)

Factory rankings also miss robots that never enter a factory. In Rwanda, researchers looked at emergency blood-product deliveries to health facilities in 2017–19. Drones averaged about 50 minutes per delivery, 79 minutes faster than the locally estimated road journey. For a clinic waiting for blood, the meaningful measure was time to arrival. [Rwanda delivery study](https://biblio.ugent.be/publication/01GQ0FHCZ7ZG2M1HAKC71EEVPR)

### How one factory's robot reaches another country's workers

Suppose a factory automates a step and sells more finished products. Its supplier abroad may receive a bigger order for components. If the factory takes over a step the supplier used to perform, the supplier may lose that contract. Both patterns have precedents. Among Spanish manufacturers studied in 1990–2016, firms that adopted robots became more likely to start sourcing from lower-income countries. For firms already sourcing there, adoption had no measurable effect on offshoring. In Mexican communities exposed to US automation in 1990–2015, researchers found that exports and employment fell. [Spanish manufacturing study](https://www.sciencedirect.com/science/article/pii/S0048733326000636) · [Mexican labor-market study](https://edoc.unibas.ch/entities/publication/8bd528d3-2f50-4765-8ec2-d61b7a0ef0e0)

The workers gaining and losing jobs can also be different people. For five Southeast Asian economies in 2018–22, the World Bank estimates that robot adoption generated employment for about two million skilled formal workers while displacing about 1.4 million lower-skilled formal workers. Those estimates describe a period of industrial automation. The employment effects of today's learning robots remain an open question. [World Bank research](https://www.worldbank.org/en/region/eap/publication/future-jobs)

## Limits

### What travels from one robot to another?

A model that performs well on one arm may struggle on a different machine. In November 2026, the RoboColosseum researchers reported 5,699 head-to-head comparisons at 124 sites. In a separate part of the study, models received 100 demonstrations per task. The leading model varied across hardware and task sets. On one humanoid, the tested models made partial progress but none completed any of the five tasks. A human-shaped body still has to learn the skills we associate with that shape. [RoboColosseum research preprint](https://arxiv.org/abs/2611.02497)

## Next steps

### Learning what to look at

A person and a mobile robot can both look down at a handle. Their heads sit at different heights, and their necks move differently. In the HoMMI project, people wore a camera and demonstrated tasks with handheld grippers. The researchers represented gaze as a point in space. The robot could then work out how to look at that point with its own body while coordinating its hands and movement. [HoMMI research at Stanford and Toyota Research Institute](https://hommi-robot.github.io/)

The near-term prospect is a warehouse arm that copes with a wider range of packages, or a factory robot that learns the next part from fewer demonstrations. A machine that can do unfamiliar work anywhere is a much larger ambition. One sign of progress to watch is what happens when another team moves the objects, changes the robot or takes it to a different site. That is the coaster test at the scale of an industry.
