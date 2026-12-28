import type { Metadata } from "next";
import { JetBrains_Mono, Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from '@/lib/theme'
import { ProgressBar } from '@/components/micro';

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ali Rahimi - Android & KMP Software Engineer | Kotlin, Jetpack Compose & Cloud",
  description: "Portfolio of Ali Rahimi, Android & Kotlin Multiplatform (KMP) Software Engineer (4+ years, ~5M fintech scale, 0 to Google Play in 4 months) & EPITECH Strasbourg M.Sc. Cloud student — available for Alternance, Full-Time, and Freelance projects.",
  keywords: "Ali Rahimi, Android Software Engineer, Android Developer, Kotlin, Jetpack Compose, Kotlin Multiplatform, KMP, Compose Multiplatform, Clean Architecture, MVVM, MVI, Ktor, FastAPI, Docker, Kubernetes, EPITECH Strasbourg, Alternance, Freelance Mobile, France",
  authors: [{ name: "Ali Rahimi" }],
  creator: "Ali Rahimi",
  publisher: "Ali Rahimi",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://alirahimi.dev'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: "Ali Rahimi - Android & KMP Software Engineer | Kotlin, Jetpack Compose & Cloud",
    description: "Android & KMP Software Engineer (4+ years, ~5M users fintech scale, 0 to Google Play in 4 months). Available for Alternance (EPITECH MSc Cloud), Full-Time EU/Remote, and Freelance mobile projects.",
    url: 'https://alirahimi.dev',
    siteName: 'Ali Rahimi Portfolio',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Ali Rahimi — Android & Kotlin Multiplatform Software Engineer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Ali Rahimi - Android & KMP Software Engineer | Kotlin, Jetpack Compose & Cloud",
    description: "Android & KMP Software Engineer (4+ years, ~5M fintech scale). Available for Alternance (EPITECH MSc Cloud), Full-Time, and Freelance mobile projects.",
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${jetbrainsMono.variable} ${inter.variable} antialiased`}
        suppressHydrationWarning={true}
      >
        <ProgressBar />
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
