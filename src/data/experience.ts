import type { Company } from "@/types/portfolio";

export const companies: Company[] = [
  {
    id: "ubisoft-la-forge",
    name: "Ubisoft La Forge",
    location: "Bordeaux, France",
    timeframe: "Apr 2026 – Sep 2026",
    links: [{ label: "Ubisoft La Forge", href: "https://www.ubisoft.com/en-us/studio/laforge" }],
    roles: [
      {
        id: "ubisoft-ml-rd",
        title: "Software Engineer — Machine Learning, R&D",
        timeframe: "Apr 2026 – Sep 2026",
        location: "Bordeaux, France",
        summary:
          "Researched and trained physics-based reinforcement learning policies for full-body character animation and cross-simulator transfer.",
        defaultExpanded: true,
        highlights: [
          {
            id: "ubi-1",
            metric: ">50% gap cut",
            text: "Applied reinforcement learning fine-tuning methods—including KL anchors, residual network heads, and domain randomization—to improve policy transfer and cut the sim-to-sim gap by over 50%.",
          },
          {
            id: "ubi-2",
            text: "Researched AMP/SMP reinforcement learning techniques for physics-based full-body character animation, improving motion stability and motion matching quality.",
          },
          {
            id: "ubi-3",
            text: "Developed and evaluated RL control policies across MuJoCo, Newton Physics, and Godot Engine to achieve stable, dynamic simulated character motion.",
          },
        ],
        skills: ["Python", "PyTorch", "Reinforcement Learning", "MuJoCo", "Godot", "C++"],
      },
    ],
  },
  {
    id: "arenanet",
    name: "ArenaNet LLC",
    location: "Bellevue, WA",
    timeframe: "Sep 2022 – Jul 2024",
    links: [
      { label: "ArenaNet", href: "https://www.arena.net/" },
      {
        label: "Guild Wars 2 on Steam",
        href: "https://store.steampowered.com/app/1284210/Guild_Wars_2/",
      },
    ],
    roles: [
      {
        id: "arenanet-gameplay",
        title: "Software Engineer — Gameplay",
        timeframe: "Sep 2022 – Jul 2024",
        location: "Bellevue, WA",
        summary:
          "Engineered core matchmaking algorithms, live-service deployment automation, analytics pipelines, and public APIs for Guild Wars 2.",
        defaultExpanded: true,
        highlights: [
          {
            id: "anet-1",
            metric: "90× faster",
            text: "Optimized the PvP matchmaking algorithm for World vs. World—supporting hundreds of concurrent players per instance—cutting end-to-end matchmaking runtime by a factor of 90.",
          },
          {
            id: "anet-2",
            metric: "9M+ players",
            text: "Owned and maintained a public-facing API serving over 9 million Guild Wars 2 players.",
          },
          {
            id: "anet-3",
            text: "Developed and maintained Jenkins pipelines automating zero-downtime deployments for live-service updates.",
          },
          {
            id: "anet-4",
            text: "Automated player-statistics ingestion and visualization pipelines in Snowflake for live gameplay analysis.",
          },
        ],
        skills: ["C++", "Python", "SQL", "Jenkins", "Snowflake", "APIs"],
      },
    ],
  },
  {
    id: "gaman-games",
    name: "Gaman Games",
    location: "Nantes, France",
    timeframe: "May 2025 – Jul 2025",
    links: [
      { label: "Gaman Games", href: "https://gaman.games/" },
      {
        label: "Moonwakers on Steam",
        href: "https://store.steampowered.com/app/1800470/Moonwakers/",
      },
      {
        label: "InnerQuest on Steam",
        href: "https://store.steampowered.com/app/2621180/InnerQuest/",
      },
    ],
    roles: [
      {
        id: "gaman-gameplay",
        title: "Gameplay Programmer",
        timeframe: "May 2025 – Jul 2025",
        location: "Nantes, France",
        summary:
          "Built enemy AI, runtime procedural terrain generation, and C++ gameplay systems in Unreal Engine 5.",
        defaultExpanded: false,
        highlights: [
          {
            id: "gaman-1",
            text: "Designed and implemented enemy AI architectures using finite state machines and Behavior Trees in Unreal Engine 5.",
          },
          {
            id: "gaman-2",
            text: "Refactored core gameplay systems from Blueprint to C++ for stronger runtime performance and maintainability.",
          },
          {
            id: "gaman-3",
            text: "Developed runtime procedural terrain generation and streamlined gameplay UI and editor workflows.",
          },
        ],
        skills: ["C++", "Unreal Engine", "AI Systems"],
      },
    ],
  },
  {
    id: "amazon",
    name: "Amazon",
    location: "Seattle, WA",
    timeframe: "May 2020 – Aug 2022",
    roles: [
      {
        id: "amazon-sde",
        title: "Software Engineer — Amazon.com",
        timeframe: "Aug 2021 – Aug 2022",
        location: "Seattle, WA",
        summary:
          "Scaled Amazon's Choice impression architecture for multi-region traffic and hardened production reliability.",
        defaultExpanded: false,
        highlights: [
          {
            id: "amzn-1",
            metric: "Multi-region",
            text: "Designed and implemented a Java schema refactor of Amazon's Choice impression architecture, enabling multi-region scalability and millions of additional daily requests.",
          },
          {
            id: "amzn-2",
            text: "Built operational tooling and standardized deployment runbooks to shorten incident response times and curb recurring failures.",
          },
          {
            id: "amzn-3",
            text: "Authored production alarms and tuned trigger thresholds to catch regressions earlier with less alert fatigue.",
          },
        ],
        skills: ["Java", "Distributed Systems", "APIs"],
      },
      {
        id: "aws-intern",
        title: "Software Engineer Intern — AWS",
        timeframe: "May 2020 – Jul 2020",
        location: "Seattle, WA",
        summary:
          "Redesigned internal annotation workflows for AWS Transcribe using React and Python.",
        defaultExpanded: false,
        highlights: [
          {
            id: "aws-1",
            metric: "+100% speed",
            text: "Led enhancements to AWS Transcribe annotation tooling, doubling annotator productivity.",
          },
          {
            id: "aws-2",
            text: "Designed and shipped a React and Python annotation UI that streamlined review workflows.",
          },
        ],
        skills: ["React", "Python", "TypeScript"],
      },
    ],
  },
  {
    id: "stem-sims",
    name: "STEM Sims",
    location: "Gainesville, FL",
    timeframe: "Jun 2019 – Jan 2021",
    links: [{ label: "STEM Sims", href: "https://stemsims.com/" }],
    roles: [
      {
        id: "stemsims-fullstack",
        title: "Full Stack Software Engineer",
        timeframe: "Jun 2019 – Jan 2021",
        location: "Gainesville, FL",
        summary:
          "Modernized a classroom STEM platform used by hundreds of students daily from PHP to TypeScript and React.",
        defaultExpanded: false,
        highlights: [
          {
            id: "stem-1",
            text: "Led and owned the full migration of a student-facing PHP platform to TypeScript.",
          },
          {
            id: "stem-2",
            text: "Maintained the MySQL schema and database migrations powering all platform content, payment processing, and browsing.",
          },
          {
            id: "stem-3",
            text: "Integrated low-latency live video and chat rooms using React and Twilio.",
          },
        ],
        skills: ["TypeScript", "React", "SQL", "Node.js"],
      },
    ],
  },
  {
    id: "immersed-games",
    name: "Immersed Games",
    location: "Gainesville, FL",
    timeframe: "Nov 2017 – Jan 2019",
    links: [
      { label: "Tyto Online", href: "https://www.tytoonline.com/" },
      {
        label: "Tyto Ecology on Steam",
        href: "https://store.steampowered.com/app/453750/Tyto_Ecology/",
      },
    ],
    roles: [
      {
        id: "immersed-intern",
        title: "Gameplay Programmer Intern",
        timeframe: "Nov 2017 – Jan 2019",
        location: "Gainesville, FL",
        summary:
          "Developed Unreal Engine gameplay systems and optimized asset generation for an educational game.",
        defaultExpanded: false,
        highlights: [
          {
            id: "imm-1",
            metric: ">50% faster",
            text: "Improved asset generation algorithms, cutting time complexity by over 50%.",
          },
          {
            id: "imm-2",
            text: "Shipped Unreal Engine features for an educational game serving over 1,000 students.",
          },
        ],
        skills: ["C++", "Unreal Engine"],
      },
    ],
  },
];
