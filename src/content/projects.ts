export interface Project {
    title: string;
    description: string;
    technologies: string[];
}

export interface ProjectsContent {
    featured: Project[];
}

export const projectsContent: ProjectsContent = {
    featured: [
        {
            title: "Tagfaa Legal EdTech App (KMP)",
            description: "Cross-platform Android & iOS Legal EdTech app for legal training, exams, and mentor progress tracking. Architecting and building it with Kotlin Multiplatform, Compose Multiplatform, and Clean Architecture with shared domain, REST API, and local persistence layers.",
            technologies: ["KMP", "Compose Multiplatform", "Kotlin", "Clean Architecture", "Ktor"]
        },
        {
            title: "Hamsaia Android Commerce App",
            description: "Cross-border e-commerce app helping customers abroad purchase and deliver essentials to their families. Owned delivery from initial architecture to Google Play launch within 4 months, shipping 10+ production screens across product discovery, cart, and checkout; cut build time by ~10% and crash rate by ~5%.",
            technologies: ["Kotlin", "Jetpack Compose", "KMP", "Clean Architecture", "MVVM/MVI"]
        },
        {
            title: "Gandom Financial Android Ecosystem",
            description: "Developed and modernized 4 production Android apps for brokerage and investment platforms serving ~5 million users and handling 4–6 million daily transactions. Migrated 2 legacy Java/XML (MVP) apps to Kotlin, Compose, and Clean Architecture, cutting cold start by ~50%, crashes by 40%, and app size by 20%.",
            technologies: ["Kotlin", "Jetpack Compose", "Clean Architecture", "Coroutines", "Flow"]
        },
        {
            title: "Investment Fund Analytics App",
            description: "Investment-fund analytics app independently built and shipped in 4 months, with 20+ feature areas, 6 interactive financial chart types, and a configurable market treemap for fund, index, and instrument comparison.",
            technologies: ["Kotlin", "Room", "Paging 3", "Retrofit", "MVVM"]
        },
        {
            title: "Video Streaming App Stabilization",
            description: "Stabilized a legacy video-streaming app by redesigning its caching and download pipeline, resolving 2 critical production defects that caused playback crashes and lost downloads.",
            technologies: ["Kotlin", "ExoPlayer", "WorkManager", "Android Profiler"]
        },
        {
            title: "TrueLearn Android Product Delivery",
            description: "End-to-end EdTech Android flows in Jetpack Compose and modular MVVM, integrating 15 REST API endpoints, authentication, RTL localization, and reactive Room-backed local cart persistence.",
            technologies: ["Kotlin", "Jetpack Compose", "Hilt", "Room", "Retrofit"]
        },
        {
            title: "Tagfaa Enterprise Customer Service Platform",
            description: "Native Android (Kotlin) and iOS (SwiftUI) customer-service apps for an enterprise logistics client with 300,000+ users, shipping real-time shipment tracking, paginated history, and push notifications.",
            technologies: ["Kotlin", "SwiftUI", "Retrofit", "Paging 3", "Firebase"]
        },
        {
            title: "uMind AI Mental Health Platform",
            description: "AI-assisted mental-health platform for personalized mood and habit support. Built Flutter mood/habit-tracking workflows integrated with a conversational AI model and developed Django REST backend APIs.",
            technologies: ["Flutter", "Django REST", "PostgreSQL", "MongoDB"]
        }
    ]
};
