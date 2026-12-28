export interface TechnicalSkill {
    name: string;
    proficiency: number;
    years?: number;
    icon?: string;
}

export interface SkillCategory {
    title: string;
    skills?: TechnicalSkill[];
    others?: Array<{ name: string; icon: string }>;
}

export interface TechnicalExpertiseContent {
    categories: SkillCategory[];
}

export const technicalExpertiseContent: TechnicalExpertiseContent = {
  categories: [
    {
      title: "Languages & Cross-Platform",
      skills: [
        { name: "Kotlin", proficiency: 90, years: 4, icon: "kotlin" },
        { name: "Java", proficiency: 80, years: 4, icon: "java" },
        { name: "Kotlin Multiplatform (KMP)", proficiency: 80, years: 1.5, icon: "kotlin" },
        { name: "Compose Multiplatform", proficiency: 75, years: 1, icon: "jetpack-compose" },
        { name: "Swift / SwiftUI", proficiency: 65, years: 1, icon: "swift" },
        { name: "Flutter", proficiency: 60, years: 1, icon: "flutter" },
      ],
    },

    {
      title: "Android & UI",
      skills: [
        { name: "Android SDK", proficiency: 90, years: 4, icon: "android" },
        { name: "Jetpack Compose", proficiency: 90, years: 3, icon: "jetpack-compose" },
        { name: "XML Views & ViewBinding", proficiency: 85, years: 4, icon: "android" },
        { name: "Android Jetpack (Lifecycle, ViewModel, LiveData)", proficiency: 85, years: 4, icon: "android" },
        { name: "Navigation Compose & SavedStateHandle", proficiency: 80, years: 3, icon: "jetpack-compose" },
        { name: "Material 3 & Adaptive UI", proficiency: 80, years: 3, icon: "material3" },
        { name: "WorkManager & Foreground Services", proficiency: 75, years: 2, icon: "android" },
        { name: "Accessibility & RTL Localization", proficiency: 75, years: 3, icon: "accessibility" },
      ],
    },

    {
      title: "Architecture & Dependency Injection",
      skills: [
        { name: "Clean Architecture", proficiency: 85, years: 4, icon: "architecture" },
        { name: "MVVM", proficiency: 85, years: 4, icon: "architecture" },
        { name: "MVI", proficiency: 80, years: 3, icon: "architecture" },
        { name: "MVP (Legacy Modernization)", proficiency: 75, years: 3, icon: "architecture" },
        { name: "Modularization / Multi-module", proficiency: 80, years: 3, icon: "architecture" },
        { name: "Hilt", proficiency: 80, years: 3, icon: "android" },
        { name: "Koin", proficiency: 80, years: 3, icon: "kotlin" },
        { name: "Dependency Injection", proficiency: 80, years: 3, icon: "architecture" },
      ],
    },

    {
      title: "Concurrency, Networking & Data",
      skills: [
        { name: "Kotlin Coroutines & Flow", proficiency: 85, years: 4, icon: "async" },
        { name: "RxJava", proficiency: 65, years: 2, icon: "rxjava" },
        { name: "Retrofit & OkHttp", proficiency: 85, years: 4, icon: "api" },
        { name: "Ktor", proficiency: 75, years: 1.5, icon: "ktor" },
        { name: "REST APIs", proficiency: 85, years: 4, icon: "api" },
        { name: "GraphQL", proficiency: 65, years: 2, icon: "graphql" },
        { name: "WebSockets & SSE", proficiency: 65, years: 1.5, icon: "websocket" },
        { name: "Room & DataStore", proficiency: 85, years: 4, icon: "database" },
        { name: "SQLDelight", proficiency: 70, years: 1, icon: "sqlite" },
        { name: "Paging 3", proficiency: 80, years: 3, icon: "android" },
        { name: "Kotlinx Serialization / Gson / Moshi", proficiency: 80, years: 4, icon: "json-schema" },
        { name: "Offline-first Architecture", proficiency: 80, years: 3, icon: "architecture" },
      ],
    },

    {
      title: "Testing",
      skills: [
        { name: "Unit & Integration Testing", proficiency: 75, years: 2, icon: "testing" },
        { name: "JUnit", proficiency: 75, years: 2, icon: "junit" },
        { name: "MockK & Mockito", proficiency: 70, years: 2, icon: "testing" },
        { name: "Compose UI Testing", proficiency: 75, years: 2, icon: "jetpack-compose" },
        { name: "Espresso", proficiency: 65, years: 1.5, icon: "android" },
        { name: "TDD & Test Coverage", proficiency: 70, years: 2, icon: "testing" },
      ],
    },

    {
      title: "Build, CI/CD & Release",
      skills: [
        { name: "Gradle Kotlin DSL & Version Catalogs", proficiency: 80, years: 4, icon: "gradle" },
        { name: "Git", proficiency: 85, years: 4, icon: "git" },
        { name: "GitHub Actions", proficiency: 75, years: 2, icon: "github-actions" },
        { name: "GitLab CI", proficiency: 65, years: 2, icon: "gitlab" },
        { name: "Jenkins", proficiency: 60, years: 1, icon: "jenkins" },
        { name: "Google Play Console & AAB Release", proficiency: 80, years: 3, icon: "google-play" },
      ],
    },

    {
      title: "Security",
      skills: [
        { name: "OAuth 2.0 & JWT", proficiency: 75, years: 2, icon: "security" },
        { name: "SSL Pinning", proficiency: 70, years: 1.5, icon: "security" },
        { name: "Android Keystore & Encrypted Storage", proficiency: 75, years: 2, icon: "security" },
        { name: "Biometric Authentication", proficiency: 70, years: 1.5, icon: "security" },
        { name: "ProGuard / R8", proficiency: 75, years: 3, icon: "security" },
      ],
    },

    {
      title: "Performance & Monitoring",
      skills: [
        { name: "Android Profiler", proficiency: 80, years: 3, icon: "performance" },
        { name: "Perfetto", proficiency: 70, years: 1, icon: "performance" },
        { name: "Cold Start, ANR & Memory Optimization", proficiency: 80, years: 3, icon: "performance" },
        { name: "Firebase Crashlytics & Analytics", proficiency: 80, years: 3, icon: "firebase" },
        { name: "Sentry", proficiency: 75, years: 2, icon: "sentry" },
      ],
    },

    {
      title: "Backend, Cloud & Data",
      skills: [
        { name: "Python", proficiency: 75, years: 2, icon: "python" },
        { name: "FastAPI", proficiency: 70, years: 1, icon: "fastapi" },
        { name: "Django REST Framework", proficiency: 70, years: 1.5, icon: "django" },
        { name: "PostgreSQL & SQL", proficiency: 75, years: 3, icon: "postgresql" },
        { name: "MongoDB & Redis", proficiency: 65, years: 1.5, icon: "mongodb" },
        { name: "Docker", proficiency: 75, years: 1.5, icon: "docker" },
        { name: "Kubernetes", proficiency: 70, years: 1, icon: "kubernetes" },
        { name: "React & TypeScript", proficiency: 65, years: 1.5, icon: "react" },
        { name: "Linux", proficiency: 75, years: 3, icon: "linux" },
      ],
    },

    {
      title: "AI & Agentic Engineering",
      skills: [
        { name: "MCP (Model Context Protocol)", proficiency: 75, years: 1, icon: "mcp" },
        { name: "AI Agents & LLM APIs (Gemini)", proficiency: 75, years: 1, icon: "gemini" },
        { name: "PyTorch", proficiency: 65, years: 1, icon: "pytorch" },
        { name: "Claude Code", proficiency: 80, years: 1, icon: "claude" },
        { name: "OpenAI Codex", proficiency: 75, years: 1, icon: "openai" },
      ],
    },
  ],
};
