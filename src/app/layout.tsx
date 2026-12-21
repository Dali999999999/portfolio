import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { PreferencesProvider } from "@/context/PreferencesContext";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const SITE_URL = "https://dalini-gbaguidi.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Dalini GBAGUIDI | Ingénieur Logiciel : Web, Mobile & Systèmes",
    template: "%s | Dalini GBAGUIDI",
  },
  description:
    "Portfolio de Dalini GBAGUIDI, ingénieur logiciel basé à Cotonou (Bénin). Développement web (React, Next.js, TypeScript), applications multiplateformes (Flutter), API REST et systèmes (C/C++).",
  keywords: [
    "Dalini GBAGUIDI",
    "Amen Dalini GBAGUIDI",
    "Ingénieur Logiciel",
    "Software Engineer",
    "Développeur Cotonou",
    "Développeur Bénin",
    "React",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "Flutter",
    "API REST",
    "C++",
    "Portfolio",
  ],
  authors: [{ name: "Dalini GBAGUIDI", url: "https://github.com/Dali999999999" }],
  creator: "Dalini GBAGUIDI",
  category: "technology",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Dalini GBAGUIDI",
    title: "Dalini GBAGUIDI | Ingénieur Logiciel",
    description:
      "Du web moderne aux applications multiplateformes, API REST et modules système (C/C++).",
    locale: "fr_FR",
    alternateLocale: ["en_US"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dalini GBAGUIDI | Ingénieur Logiciel",
    description:
      "Portfolio d'ingénierie logicielle : React, Next.js, TypeScript, Flutter, API REST et C/C++.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('ag-theme');
    if (saved === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    var savedLang = localStorage.getItem('ag-lang');
    if (savedLang === 'en' || savedLang === 'fr') {
      document.documentElement.lang = savedLang;
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      suppressHydrationWarning
      className={`${inter.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen bg-[#FAFAFA] text-slate-900 antialiased transition-colors duration-200 dark:bg-[#090D16] dark:text-slate-100">
        <PreferencesProvider>{children}</PreferencesProvider>
      </body>
    </html>
  );
}
