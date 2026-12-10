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
    title: "Android Software Engineer | Kotlin, Jetpack Compose & KMP",
    description: "Android Software Engineer with 4+ years of experience building and modernizing production mobile applications across high-scale fintech (~5M users) and consumer e-commerce. Proven track record migrating legacy codebases to modern architectures, stabilizing high-traffic apps, and owning products from initial architecture to Google Play launch.",
    location: "Based in France • Open to relocation • Available full-time",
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
            text: "Download CV",
            link: "/AliRahimiCV.pdf",
            variant: "outline",
            size: "lg",
            icon: "download"
        }
    ]
};
