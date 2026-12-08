import type { CaseStudyMeta, Experiment, StageArtifact } from "@/types/portfolio";

export const caseStudies: CaseStudyMeta[] = [
  {
    slug: "soundweave",
    title: "SoundWeave",
    subtitle: "Local-first Spotify Extended Streaming History analytics & graph studio",
    year: "2026",
    roleContext: "Creator · Full-Stack & Data Visualization",
    summary:
      "Interactive listening analytics workspace, force-directed artist/track relationship graph, and 3D era Time Machine powered by local SQLite with optional Spotify OAuth 2.0 PKCE.",
    highlights: [
      { id: "sw-1", metric: "9 Views", text: "Analytics, Relationship Graph Lab, Time Machine, and zero-key discovery." },
      { id: "sw-2", metric: "84 Checks", text: "Offline multi-scale Playwright visual & layout regression suite." },
      { id: "sw-3", metric: "7 ADRs", text: "Three-tier SQLite storage split and directed transition graph model." },
    ],
    skills: ["TypeScript", "React", "Python", "SQL", "D3"],
    repoUrl: "https://github.com/Novacane01/SoundWeave",
    liveUrl: "https://soundweave-eaq.pages.dev/",
    visual: "soundweave",
  },
  {
    slug: "neurocoda",
    title: "Neurocoda",
    subtitle: "Real-time neural audio codec & VoIP pipeline for edge hardware",
    year: "2026",
    roleContext: "Creator · ML & Networking",
    summary:
      "Convolutional encoder–quantizer–decoder audio codec in PyTorch paired with a low-latency WebSocket/UDP multi-user VoIP relay engineered for Raspberry Pi edge deployment.",
    highlights: [
      { id: "nc-1", metric: "16 kHz Mono", text: "Streams 320-frame audio chunks through ring buffers in real time." },
      { id: "nc-2", metric: "1→16→32→64", text: "Lightweight stride-2 1D conv autoencoder tuned for weak edge CPUs." },
      { id: "nc-3", metric: "WS + UDP", text: "LAN auto-discovery, room signaling over WebSocket, audio over UDP." },
    ],
    skills: ["Python", "PyTorch", "Audio Processing", "TCP/UDP", "Raspberry Pi"],
    repoUrl: "https://github.com/Novacane01/neurocoda",
    visual: "neurocoda",
  },
  {
    slug: "audio-image-generation",
    title: "AIG — Acoustic Scene Summaries",
    subtitle: "Visual scene generation from soundscapes using BEATs & VAEs",
    year: "2026",
    roleContext: "Centrale Nantes Final Project · Audio ML",
    summary:
      "Helps sound editors scan large sound libraries visually by combining BEATs audio transformers, Power Mean temporal aggregation, and layered visual scene composition.",
    highlights: [
      { id: "aig-1", metric: "69.1%", text: "Aggregated accuracy validated in a 17-participant perceptual study." },
      { id: "aig-2", metric: "5s / 1s", text: "Sliding-window BEATs inference mapped to Google AudioSet ontology." },
      { id: "aig-3", metric: "Power Mean", text: "k=2..3 aggregation preserves transient cues like horns over silence." },
    ],
    skills: ["Python", "PyTorch", "Audio Processing", "Deep Learning"],
    repoUrl: "https://github.com/Novacane01/AIG-Audio-Image-Generation",
    visual: "aig",
  },
];

export const experiments: Experiment[] = [
  {
    id: "pispy",
    title: "PiSpy",
    year: "2026",
    summary:
      "Raspberry Pi home-security system pairing Motion-triggered capture and a Python Flask media server with a Flutter mobile client.",
    skills: ["Dart", "Python", "Flask", "Raspberry Pi"],
    repoUrl: "https://github.com/Novacane01/PiSpy",
  },
  {
    id: "genetic-algorithm",
    title: "Genetic Algorithm Navigation",
    year: "2024",
    summary:
      "C++ evolutionary simulation where populations of agents mutate and select steering policies to traverse obstacle courses.",
    skills: ["C++", "AI Systems"],
    repoUrl: "https://github.com/Novacane01/Genetic-Algorithm",
  },
  {
    id: "flappy-io",
    title: "Flappy-I-O",
    year: "2024",
    summary:
      "Custom C++ neural network trained from scratch to play and master Flappy Bird without external ML frameworks.",
    skills: ["C++", "AI Systems"],
    repoUrl: "https://github.com/Novacane01/Flappy-I-O",
  },
  {
    id: "virus-spread-sim",
    title: "Virus Spread Simulation",
    year: "2020",
    summary:
      "University of Florida CS Senior Project modeling contagion dynamics and intervention parameters in an interactive C# simulation.",
    skills: ["C#", "AI Systems"],
    repoUrl: "https://github.com/Novacane01/Virus-Spread-Simulation-Senior-Project",
  },
  {
    id: "waengine",
    title: "WAEngine",
    year: "2018",
    summary:
      "Custom C++ game engine co-authored from the ground up to explore rendering loops, entity systems, and low-level architecture.",
    skills: ["C++"],
    repoUrl: "https://github.com/Novacane01/WAEngine",
  },
];

export const stageArtifacts: StageArtifact[] = [
  {
    id: "artifact-soundweave",
    title: "SoundWeave",
    caption: "Spotify graph & analytics studio",
    metric: "d3-force · SQLite",
    href: "/projects/soundweave",
    linkLabel: "Read SoundWeave case study",
    visual: "soundweave",
    skills: ["TypeScript", "React", "D3"],
    layout: { x: 10, y: 12, rotate: -2.2, zIndex: 4 },
  },
  {
    id: "artifact-neurocoda",
    title: "Neurocoda",
    caption: "Real-time neural VoIP codec",
    metric: "16 kHz · UDP · RPi",
    href: "/projects/neurocoda",
    linkLabel: "Read Neurocoda case study",
    visual: "neurocoda",
    skills: ["PyTorch", "Audio Processing", "TCP/UDP"],
    layout: { x: 248, y: 34, rotate: 1.8, zIndex: 3 },
  },
  {
    id: "artifact-aig",
    title: "Acoustic Scenes",
    caption: "BEATs + VAE audio-to-image",
    metric: "69.1% study accuracy",
    href: "/projects/audio-image-generation",
    linkLabel: "Read AIG Acoustic Scene Summaries case study",
    visual: "aig",
    skills: ["PyTorch", "Deep Learning", "Audio Processing"],
    layout: { x: 34, y: 218, rotate: 1.4, zIndex: 2 },
  },
  {
    id: "artifact-ubisoft",
    title: "Ubisoft La Forge",
    caption: "RL character animation R&D",
    metric: ">50% sim-to-sim cut",
    href: "#experience",
    linkLabel: "Jump to Ubisoft La Forge role in Experience",
    visual: "ubisoft-rl",
    skills: ["Reinforcement Learning", "MuJoCo", "Godot"],
    layout: { x: 266, y: 234, rotate: -1.6, zIndex: 1 },
  },
];
