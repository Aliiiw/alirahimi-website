export interface Project {
    title: string;
    description: string;
    technologies: string[];
    githubUrl?: string;
    liveUrl?: string;
}

export interface ProjectsContent {
    featured: Project[];
    openSource: Project[];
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
    ],
    openSource: [
        {
            title: "ShirazMetro Mobile (Open Source)",
            description: "Built the Android & iOS app for ShirazMetro, a community open-source Shiraz Metro timetable (★38). Lines 1 & 2 with live countdown, auto-refresh, and fully RTL Persian UI. Offline cache of stations and recent routes for use in tunnels. Modular Clean Architecture + MVI shared module with Ktor, DataStore, Koin, and unit tests.",
            technologies: ["KMP", "Compose Multiplatform", "Ktor", "Koin", "MVI"],
            githubUrl: "https://github.com/MaxEdison/ShirazMetro/tree/main/mobile",
            liveUrl: "https://metro.sudoshz.ir/"
        },
        {
            title: "FlashCard Learning (Leitner)",
            description: "Offline-first Leitner spaced-repetition flashcard app for Android & iOS, built to study IELTS and French vocabulary. Five progressive review boxes with exponential intervals, bulk word import with native file pickers, automatic keyboard-language switching, and persistent dark/light/custom themes.",
            technologies: ["KMP", "Compose Multiplatform", "SQLDelight", "Koin", "MVI"],
            githubUrl: "https://github.com/Aliiiw/FlashCard-Learning"
        },
        {
            title: "Digikala Clone",
            description: "Native Android shopping app inspired by Digikala. Complete storefront flow: rich home feed, remote categories, and a basket with local persistence and price/discount calculation. Also includes login with validation, checkout, WebView services, pull-to-refresh, and Persian/English RTL–LTR support.",
            technologies: ["Kotlin", "Jetpack Compose", "MVVM", "Hilt", "Room"],
            githubUrl: "https://github.com/Aliiiw/Digikala-clone"
        },
        {
            title: "Animation App (Full-Stack Kotlin & Ktor)",
            description: "Full-stack Kotlin mobile application pairing a Jetpack Compose Android client with a custom Ktor REST backend, Clean Architecture, Dagger Hilt, DataStore, Kotlinx Serialization, and automated unit tests.",
            technologies: ["Kotlin", "Jetpack Compose", "Ktor", "Clean Architecture", "Hilt"],
            githubUrl: "https://github.com/Aliiiw/Animation-App"
        },
        {
            title: "NutriFlow AI — Multi-Agent Diet Concierge",
            description: "Google × Kaggle AI Agents Intensive capstone. Collaborating Dietitian, Chef, and Safety agents generate allergen-safe weekly meal plans from a user's profile and fridge ingredients, recalculating macros in real time. Uses a custom MCP server for recipe and nutrient tools and a deterministic security guardrail.",
            technologies: ["Python", "Google ADK", "MCP", "FastAPI", "Multi-Agent"],
            githubUrl: "https://github.com/Aliiiw/AI-Agents-Intensive-Vibe-Coding-Capstone-Project"
        },
        {
            title: "Bernstein — Kubernetes Multi-Service Deployment",
            description: "Production-ready Kubernetes deployment of a polyglot voting app: Python/Flask, Java worker, Node.js/Socket.IO, Redis, and PostgreSQL. Includes private GHCR images, a StatefulSet PostgreSQL with persistent volumes, health probes, PodDisruptionBudgets, and zero-downtime rolling updates.",
            technologies: ["Kubernetes", "Docker", "PostgreSQL", "Redis", "GHCR"],
            githubUrl: "https://github.com/Aliiiw/bernstein"
        },
        {
            title: "Clozy — EPITECH MSc Showcase",
            description: "Public showcase site and UX mockup for Clozy (“Ton dressing. Les bons choix.”), a startup project co-founded at EPITECH Strasbourg for the national student votes and Mercato recruitment.",
            technologies: ["HTML", "JavaScript", "UX", "GitHub Pages"],
            githubUrl: "https://github.com/Aliiiw/clozy-showcase",
            liveUrl: "https://aliiiw.github.io/clozy-showcase/"
        },
        {
            title: "FPGA Neural Network (CORDIC tanh)",
            description: "Verilog fixed-point MLP inference pipeline with a CORDIC-based tanh activation unit. Includes parameterized arithmetic blocks and generated weight ROMs, simulated and verified with C++/Verilator test benches.",
            technologies: ["Verilog", "C++", "Verilator", "Python"],
            githubUrl: "https://github.com/Aliiiw/FPGA_Project"
        },
        {
            title: "Persian Handwritten Digit Recognition",
            description: "ML pipeline that preprocesses Persian handwritten digit images and compares a scikit-learn Random Forest with a PyTorch neural network, with side-by-side prediction visualizations.",
            technologies: ["Python", "PyTorch", "scikit-learn", "OpenCV"],
            githubUrl: "https://github.com/Aliiiw/Ai-Project"
        },
        {
            title: "Algorithms & Interview Prep in Kotlin",
            description: "Kotlin collection of data structures, sorting/search/graph algorithms (BFS, DFS, Dijkstra, topological sort), and topic-grouped LeetCode, HackerRank, and Cracking the Coding Interview solutions.",
            technologies: ["Kotlin", "Algorithms", "Data Structures", "LeetCode"],
            githubUrl: "https://github.com/Aliiiw/PrepareForAlgorithmInterview"
        }
    ]
};
