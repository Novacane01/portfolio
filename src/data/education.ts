import type { EducationEntry } from "@/types/portfolio";

export const educationEntries: EducationEntry[] = [
  {
    id: "centrale-nantes",
    institution: "École Centrale de Nantes",
    credential: "Master of Science in Engineering (Diplôme d'Ingénieur)",
    specialization: "Artificial Intelligence",
    location: "Nantes, France",
    timeframe: "Sep 2024 – Dec 2026",
    highlights: [
      {
        id: "ecn-gpa",
        metric: "3.85 / 4.0",
        text: "Year 3 GPA (3.66 / 4.0 Year 2); awarded Engineering Degree (Master's) on October 8, 2026.",
      },
      {
        id: "ecn-tfe",
        metric: "18 / 20",
        text: "Top marks on Final Year Internship (Ubisoft La Forge) and AI Research Project 2 (17 / 20 on Project 1).",
      },
      {
        id: "ecn-coursework",
        text: "Coursework: Reinforcement Learning, Deep Learning, GPGPU Programming, Graphs & Algorithms, Algorithmic Game Theory, Mobile Robots, and Acoustics & Signal Perception.",
      },
    ],
  },
  {
    id: "university-of-florida",
    institution: "University of Florida",
    credential: "Bachelor of Science in Computer Science",
    specialization: "College of Liberal Arts and Sciences",
    location: "Gainesville, FL",
    timeframe: "Jun 2017 – Dec 2020",
    highlights: [
      {
        id: "uf-ta",
        metric: "200+ students",
        text: "Teaching Assistant for C++ Programming (Aug 2018 – May 2020), guiding labs, office hours, and curriculum resources.",
      },
      {
        id: "uf-sec",
        text: "Technical Officer, Software Engineering Club — led engineering students building Clubfinity for campus club discovery.",
      },
    ],
  },
];
