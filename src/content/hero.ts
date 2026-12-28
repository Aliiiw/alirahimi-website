import { ButtonVariant, ButtonSize } from "@/components/micro";

export interface CtaButton {
    text: string;
    link: string;
    variant?: ButtonVariant;
    size?: ButtonSize;
    icon?: string;
}

export interface HeroContent {
    name?: string;
    title?: string;
    description?: string;
    location?: string;
    avatarAlt?: string;
    ctaButtons?: CtaButton[];
}

export const heroContent: HeroContent = {
    name: "Ali Rahimi",
    title: "Android & KMP Software Engineer | Kotlin, Jetpack Compose & Clean Arch",
    description: "Android & Kotlin Multiplatform (KMP) Software Engineer with 4+ years of production experience building and modernizing mobile apps across high-scale fintech (~5M users), cross-border e-commerce (0 to Google Play in 4 months), and enterprise logistics (300K+ users). Currently pursuing an M.Sc. in Computer Science at EPITECH Strasbourg (Cloud Specialization, RNCP 7) — available immediately for Alternance in France, Full-Time EU/Remote roles, and contract/freelance mobile delivery.",
    location: "Strasbourg, France • Alternance (EPITECH MSc Cloud) · Full-Time · Freelance",
    avatarAlt: "Ali Rahimi profile picture",
    ctaButtons: [
        {
            text: "Contact Me",
            link: "#contact",
            variant: "default",
            size: "lg",
            icon: "arrow-right"
        },
        {
            text: "View Projects",
            link: "#projects",
            variant: "outline",
            size: "lg"
        },
        {
            text: "CV (EN)",
            link: "/AliRahimiCV.pdf",
            variant: "outline",
            size: "lg",
            icon: "download"
        },
        {
            text: "CV Alternance (FR)",
            link: "/AliRahimiCV_Alternance_FR.pdf",
            variant: "outline",
            size: "lg",
            icon: "download"
        }
    ]
};
