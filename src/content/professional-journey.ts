export interface ProfessionalMilestone {
    id: string;
    date: string;
    role: string;
    company: string;
    description: string;
    highlights?: string[];
    achievement: string;
}

export const professionalMilestones: ProfessionalMilestone[] = [
  {
    id: "1",
    date: "Dec 2026 – Present",
    role: "Mobile Software Engineer (Contract)",
    company: "Tagfaa",
    description:
      "Cross-platform Legal EdTech mobile platform for legal training, exams, and mentor progress tracking.",
    highlights: [
      "Architecting and building an Android & iOS Legal EdTech app using Kotlin Multiplatform (KMP) and Compose Multiplatform.",
      "Applying Clean Architecture with shared domain, REST API, and local persistence layers across platforms."
    ],
    achievement:
      "Leading the cross-platform architecture remotely, maximizing shared code between Android and iOS.",
  },
  {
    id: "2",
    date: "Oct 2026 – Sep 2028",
    role: "M.Sc. in Computer Science (RNCP Level 7 · Cloud)",
    company: "EPITECH Strasbourg",
    description:
      "Master of Science in Computer Science at EPITECH Strasbourg, France — Cloud Specialization (Promo 2028). Alternance rhythm: 4–6 weeks in company / 2 weeks in training.",
    achievement:
      "Available immediately for Alternance in France (through Sep 2028), Full-Time EU/Remote roles, and contract mobile projects.",
  },
  {
    id: "3",
    date: "Apr 2026 – Dec 2026",
    role: "Android Software Engineer (Contract)",
    company: "Hamsaia",
    description:
      "Cross-border e-commerce platform helping customers abroad purchase and deliver essentials to their families.",
    highlights: [
      "Owned end-to-end delivery of Hamsaia’s Android app from initial architecture to Google Play launch within 4 months.",
      "Built a modular Kotlin Multiplatform (KMP) and Jetpack Compose codebase, shipping 10+ production screens across product discovery, cart, REST API integration, and checkout flows.",
      "Refactored the beta codebase and added structured logging and crash monitoring."
    ],
    achievement:
      "Launched on Google Play in 4 months; cut build time by ~10% and lowered observed crash rate by ~5%.",
  },
  {
    id: "4",
    date: "Sep 2023 – Dec 2025",
    role: "Android Software Engineer",
    company: "Gandom Company",
    description:
      "Fintech company operating brokerage and investment platforms serving approximately 5 million users.",
    highlights: [
      "Developed and modernized 4 production Android applications in a financial ecosystem handling 4–6 million daily transactions, API requests, and market-data operations.",
      "Migrated 2 legacy Java/XML (MVP) apps to Kotlin, Jetpack Compose, and Clean Architecture.",
      "Independently built and shipped an investment-fund analytics app in 4 months with 20+ feature areas, 6 interactive financial chart types, and a configurable market treemap.",
      "Stabilized a legacy video-streaming app by redesigning its caching and download pipeline, resolving 2 critical production defects that caused playback crashes and lost downloads."
    ],
    achievement:
      "Cut cold start time by ~50%, reduced crash rate by 40%, and shrank app size by 20%.",
  },
  {
    id: "5",
    date: "Mar 2023 – Aug 2023",
    role: "Android Engineer",
    company: "TrueLearn",
    description:
      "EdTech company building digital learning and commerce applications.",
    highlights: [
      "Delivered end-to-end Android flows in Jetpack Compose and modular MVVM.",
      "Integrated authentication, RTL localization, and reactive Room-backed local cart persistence."
    ],
    achievement:
      "Integrated 15 REST API endpoints across end-to-end learning and commerce flows.",
  },
  {
    id: "6",
    date: "Sep 2022 – Mar 2023",
    role: "Mobile Software Engineer",
    company: "Tagfaa",
    description:
      "Software development company delivering mobile and automation platforms for enterprise clients.",
    highlights: [
      "Built native Android (Kotlin) and iOS (SwiftUI) customer-service apps for an enterprise logistics client.",
      "Shipped real-time shipment tracking, paginated history, and push notifications."
    ],
    achievement:
      "Delivered native apps serving an enterprise logistics client with 300,000+ users.",
  },
  {
    id: "7",
    date: "Mar 2022 – Sep 2022",
    role: "Software Engineer Intern",
    company: "uMind",
    description:
      "AI-assisted mental-health platform providing personalized mood and habit support.",
    highlights: [
      "Built Flutter mood/habit-tracking workflows integrated with a conversational AI model.",
      "Developed Django REST backend APIs backed by PostgreSQL and MongoDB."
    ],
    achievement:
      "Worked across mobile, backend, and AI using Flutter, Django, PostgreSQL, and MongoDB.",
  },
  {
    id: "8",
    date: "Sep 2021 – Sep 2025",
    role: "Head Teaching Assistant & Workshop Instructor",
    company: "Shiraz University",
    description:
      "Teaching and leadership across Android Programming, Software Design, and OOP.",
    highlights: [
      "Mentored 100+ students across Android Programming, Software Design, and OOP while leading TA teams."
    ],
    achievement:
      "Taught 2 Android/Kotlin workshops, including a 12-hour session for ~70 participants.",
  },
  {
    id: "9",
    date: "Nov 2020 – Jan 2025",
    role: "B.Sc. in Computer Science & Engineering",
    company: "Shiraz University",
    description:
      "Bachelor of Science in Computer Science and Engineering at Shiraz University, Shiraz, Iran.",
    achievement:
      "Built a strong foundation across programming, software design, systems, and applied mobile development.",
  }
];
