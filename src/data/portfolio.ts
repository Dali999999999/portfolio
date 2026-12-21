import type { Lang } from "@/context/PreferencesContext";

export type ProjectCategory = "all" | "web" | "api" | "systems";

export interface LocalizedText {
  fr: string;
  en: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: LocalizedText;
  year: string;
  context: LocalizedText;
  role: LocalizedText;
  categories: Exclude<ProjectCategory, "all">[];
  badge?: LocalizedText;
  summary: LocalizedText;
  challenge: LocalizedText;
  solution: LocalizedText;
  highlights: {
    fr: string[];
    en: string[];
  };
  stack: string[];
  liveUrl?: string;
  liveLabel?: string;
  repoUrl?: string;
  image?: string;
  previewType: "browser" | "othrys" | "netcode";
  domainLabel: string;
  featured?: boolean;
}

export interface ExperienceItem {
  role: LocalizedText;
  company: string;
  location: string;
  period: LocalizedText;
  type: LocalizedText;
  bullets: {
    fr: string[];
    en: string[];
  };
  stack: string[];
  liveUrl?: string;
  liveLabel?: string;
}

export interface EducationItem {
  degree: LocalizedText;
  school: string;
  location: string;
  period: LocalizedText;
  details: LocalizedText;
}

export interface SkillGroup {
  id: string;
  icon: "layout" | "smartphone" | "server" | "shield";
  title: LocalizedText;
  description: LocalizedText;
  items: string[];
}

export interface WorkPillar {
  icon: "layers" | "gauge" | "check";
  title: LocalizedText;
  description: LocalizedText;
}

export const PROFILE = {
  monogram: "DG.",
  fullName: "Dalini GBAGUIDI",
  email: "dalinigba@gmail.com",
  phone: "+229 01 66 70 79 98",
  phoneHref: "tel:+2290166707998",
  location: "Cotonou, Bénin",
  githubUrl: "https://github.com/Dali999999999",
  githubHandle: "github.com/Dali999999999",
  cvPath: "/CV_Dalini_GBAGUIDI.pdf",
  cvDownloadName: "CV_Dalini_GBAGUIDI.pdf",
  availability: {
    fr: "Disponible • Cotonou",
    en: "Available • Cotonou",
  },
  roleTitle: {
    fr: "Ingénieur Logiciel",
    en: "Software Engineer",
  },
  headline: {
    fr: "Je conçois des logiciels fiables : du web moderne aux applications multiplateformes et systèmes.",
    en: "I engineer reliable software: from modern web apps to cross-platform and systems tooling.",
  },
  intro: {
    fr: "Diplômé en Réseaux et Génie Logiciel (BAC+3), je développe des interfaces web (React, Next.js, TypeScript), des applications multiplateformes (Flutter), des API REST et des modules système (C/C++).",
    en: "Graduated in Networks & Software Engineering (BAC+3), I build web interfaces (React, Next.js, TypeScript), cross-platform apps (Flutter), REST APIs, and systems tooling (C/C++).",
  },
  metrics: [
    {
      value: "BAC+3",
      label: { fr: "Génie Logiciel", en: "Software Engineering" },
      sub: { fr: "PIGIER-Bénin • 2026", en: "PIGIER-Benin • 2026" },
    },
    {
      value: "6",
      label: { fr: "Projets livrés", en: "Shipped projects" },
      sub: { fr: "Web, API, Desktop & Système", en: "Web, API, Desktop & Systems" },
    },
    {
      value: "217",
      label: { fr: "Tests automatisés", en: "Automated tests" },
      sub: { fr: "100 % réussis sur Othrys", en: "100% passing on Othrys" },
    },
    {
      value: "FR / EN",
      label: { fr: "Bilingue technique", en: "Technical bilingual" },
      sub: { fr: "Français natif • Anglais B1", en: "Native French • English B1" },
    },
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "invoicer",
    title: "Invoicer",
    subtitle: {
      fr: "Plateforme de facturation certifiée DGI e-MECeF",
      en: "DGI e-MECeF compliant invoicing platform",
    },
    year: "2026",
    context: { fr: "Projet personnel", en: "Personal project" },
    role: {
      fr: "Ingénierie Front-End React & API REST",
      en: "React Front-End & REST API Engineering",
    },
    categories: ["web", "api"],
    badge: { fr: "DGI e-MECeF", en: "DGI e-MECeF" },
    summary: {
      fr: "Application de facturation normalisée conforme au standard béninois e-MECeF : tableau de bord de suivi, gestion des rôles et génération PDF.",
      en: "Standardized invoicing platform aligned with Benin's e-MECeF rules: tracking dashboard, role-based access, and PDF export.",
    },
    challenge: {
      fr: "Simplifier la saisie, le suivi et l'émission de factures normalisées dans une interface claire, rapide et sécurisée, tout en respectant les règles métier et les profils d'autorisation.",
      en: "Streamline creation, tracking, and issuance of standardized invoices in a clear, fast, and secure interface respecting strict business rules and role permissions.",
    },
    solution: {
      fr: "Architecture découpée avec une interface React 18 connectée à des API REST asynchrones FastAPI / PostgreSQL. Gestion des états de chargement, validation stricte des formulaires et génération automatisée de PDF.",
      en: "Decoupled architecture pairing a React 18 interface with asynchronous FastAPI / PostgreSQL REST APIs. Clean loading state handling, strict form validation, and automated PDF generation.",
    },
    highlights: {
      fr: [
        "Interface React 18 claire et réactive pour le pilotage quotidien des factures",
        "Intégration d'API REST asynchrones avec authentification et autorisation par rôles",
        "Émission de factures normalisées DGI e-MECeF et génération PDF instantanée",
        "Persistance structurée sur PostgreSQL avec modélisation métier rigoureuse",
      ],
      en: [
        "Clear, responsive React 18 interface for daily invoice operations",
        "Asynchronous REST API integration with role-based authentication and authorization",
        "DGI e-MECeF compliant invoice issuance with instant PDF generation",
        "Structured PostgreSQL persistence with clean domain modeling",
      ],
    },
    stack: ["React 18", "API REST", "FastAPI", "PostgreSQL"],
    liveUrl: "https://devinvoicer.vercel.app",
    liveLabel: "devinvoicer.vercel.app",
    image: "/projects/invoicer.png",
    previewType: "browser",
    domainLabel: "devinvoicer.vercel.app",
    featured: true,
  },
  {
    id: "lylybakery",
    title: "LylyBakery",
    subtitle: {
      fr: "Plateforme e-commerce artisanale",
      en: "Artisan e-commerce platform",
    },
    year: "2025 - 2026",
    context: { fr: "Stage • INOVACT Sarl", en: "Internship • INOVACT Sarl" },
    role: {
      fr: "Analyste-programmeur (Front-End & API)",
      en: "Analyst-Programmer (Front-End & API)",
    },
    categories: ["web", "api"],
    badge: { fr: "Stage", en: "Internship" },
    summary: {
      fr: "Boutique e-commerce complète avec rendu côté serveur (SSR), panier dynamique, tunnel de commande responsive et optimisation des performances.",
      en: "Full e-commerce storefront with server-side rendering (SSR), dynamic cart, responsive checkout flow, and performance tuning.",
    },
    challenge: {
      fr: "Offrir une navigation fluide et rapide sur mobile comme sur desktop pour consulter le catalogue, gérer le panier et finaliser les commandes sans friction.",
      en: "Deliver fast, frictionless browsing across mobile and desktop for catalog discovery, cart updates, and checkout completion.",
    },
    solution: {
      fr: "Développement en équipe avec Next.js, TypeScript et Tailwind CSS côté client, connecté à une API Django / PostgreSQL. Mise en place du SSR, du chargement différé des images et de composants modulaires.",
      en: "Team-built with Next.js, TypeScript, and Tailwind CSS on the front-end connected to a Django / PostgreSQL API. Implemented SSR, lazy-loaded images, and modular typed UI components.",
    },
    highlights: {
      fr: [
        "Rendu côté serveur (SSR) pour un affichage rapide et un meilleur référencement",
        "Panier dynamique et tunnel de commande entièrement responsive",
        "Lazy loading des images et découpage en composants TypeScript réutilisables",
        "Collaboration en équipe sur dépôt Git partagé et intégration continue back-end",
      ],
      en: [
        "Server-side rendering (SSR) for fast first paint and stronger SEO",
        "Fully responsive dynamic cart and checkout workflow",
        "Lazy-loaded media and reusable typed TypeScript UI components",
        "Team collaboration on a shared Git repository with continuous back-end integration",
      ],
    },
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Django", "PostgreSQL"],
    liveUrl: "https://lylybakery.vercel.app",
    liveLabel: "lylybakery.vercel.app",
    image: "/projects/lylybakery.png",
    previewType: "browser",
    domainLabel: "lylybakery.vercel.app",
    featured: true,
  },
  {
    id: "parvis",
    title: "Parvis",
    subtitle: {
      fr: "Site vitrine e-commerce flagship & 3D interactive",
      en: "Flagship e-commerce storefront & interactive 3D",
    },
    year: "2026",
    context: { fr: "Open source", en: "Open source" },
    role: {
      fr: "Architecture Front-End & Intégration UI",
      en: "Front-End Architecture & UI Engineering",
    },
    categories: ["web"],
    badge: { fr: "Open source", en: "Open source" },
    summary: {
      fr: "Expérience e-commerce contemporaine en Next.js (App Router) et TypeScript, avec animations GSAP et visualisation produit 3D interactive (Three.js).",
      en: "Contemporary e-commerce experience built with Next.js (App Router) and TypeScript, featuring GSAP motion and interactive 3D product viewing (Three.js).",
    },
    challenge: {
      fr: "Allier direction artistique éditoriale, animations fluides et rendu 3D temps réel sans compromettre la lisibilité du code ni la fluidité sur différents écrans.",
      en: "Blend editorial art direction, smooth motion, and real-time 3D viewing without sacrificing code clarity or responsiveness.",
    },
    solution: {
      fr: "Architecture Next.js App Router modulaire typée en TypeScript strict, styling Tailwind CSS v4, chorégraphies d'interface GSAP et intégration Three.js proprement isolée en composants client.",
      en: "Modular Next.js App Router architecture in strict TypeScript, Tailwind CSS v4 styling, GSAP interface transitions, and isolated Three.js client components.",
    },
    highlights: {
      fr: [
        "Code source public propre, structuré et vérifié avec TypeScript strict",
        "Visualisation produit 3D PBR interactive propulsée par Three.js",
        "Animations fluides GSAP respectant la hiérarchie visuelle éditoriale",
        "Interface responsive construite avec Tailwind CSS v4",
      ],
      en: [
        "Clean, structured open-source codebase verified with strict TypeScript",
        "Interactive PBR 3D product viewer powered by Three.js",
        "Smooth GSAP animations supporting editorial visual hierarchy",
        "Responsive interface engineered with Tailwind CSS v4",
      ],
    },
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Three.js", "GSAP"],
    liveUrl: "https://parvis-eight.vercel.app",
    liveLabel: "parvis-eight.vercel.app",
    repoUrl: "https://github.com/Dali999999999/Parvis",
    image: "/projects/parvis.png",
    previewType: "browser",
    domainLabel: "parvis-eight.vercel.app",
    featured: true,
  },
  {
    id: "maison-des-saveurs",
    title: "Maison des Saveurs",
    subtitle: {
      fr: "Site vitrine gastronomique responsive",
      en: "Responsive fine-dining showcase",
    },
    year: "2026",
    context: { fr: "Projet personnel", en: "Personal project" },
    role: {
      fr: "Intégration Front-End mobile-first",
      en: "Mobile-first Front-End Engineering",
    },
    categories: ["web"],
    summary: {
      fr: "Interface vitrine soignée orientée mobile-first : hiérarchie typographique, composants réutilisables typés TypeScript et navigation fluide.",
      en: "Polished mobile-first showcase interface with refined typography, reusable typed TypeScript components, and fluid navigation.",
    },
    challenge: {
      fr: "Concevoir une vitrine élégante et rapide mettant en valeur l'univers gastronomique sur smartphone, tablette et écran large.",
      en: "Craft a crisp, fast editorial showcase highlighting culinary storytelling seamlessly across mobile, tablet, and widescreen displays.",
    },
    solution: {
      fr: "Développement en Next.js, TypeScript et Tailwind CSS autour d'une bibliothèque de sections et cartes modulaires faciles à maintenir et à faire évoluer.",
      en: "Built with Next.js, TypeScript, and Tailwind CSS using a maintainable library of modular sections and reusable cards.",
    },
    highlights: {
      fr: [
        "Approche mobile-first et responsive sur tous les formats d'écran",
        "Composants UI modulaires et réutilisables typés en TypeScript",
        "Soin particulier porté aux contrastes, espacements et temps de chargement",
      ],
      en: [
        "Mobile-first responsive layout across all viewport sizes",
        "Modular, reusable UI components strictly typed in TypeScript",
        "Careful attention to contrast, rhythm, and loading speed",
      ],
    },
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://maison-des-saveur.vercel.app",
    liveLabel: "maison-des-saveur.vercel.app",
    image: "/projects/maison-des-saveurs.png",
    previewType: "browser",
    domainLabel: "maison-des-saveur.vercel.app",
  },
  {
    id: "othrys",
    title: "Othrys",
    subtitle: {
      fr: "Suite de gestion de serveurs Linux (open source)",
      en: "Open-source Linux server management suite",
    },
    year: "2026",
    context: { fr: "Open source", en: "Open source" },
    role: {
      fr: "Conception, Architecture Clean & Qualité",
      en: "Design, Clean Architecture & QA",
    },
    categories: ["systems"],
    badge: { fr: "217 tests", en: "217 tests" },
    summary: {
      fr: "Client multiplateforme Flutter/Dart sans agent distant : orchestration Docker, systemd, terminal SSH multi-onglets, SFTP et sécurité AES-256-GCM.",
      en: "Agentless cross-platform Flutter/Dart desktop suite: Docker orchestration, systemd control, multi-tab SSH terminal, SFTP, and AES-256-GCM vault.",
    },
    challenge: {
      fr: "Rendre l'administration de serveurs Linux visuelle, sûre et ergonomique sans installer d'agent propriétaire ni exposer de panneau web public.",
      en: "Make remote Linux administration visual, safe, and ergonomic without installing proprietary agents or exposing public web panels.",
    },
    solution: {
      fr: "Application Flutter / Dart en Clean Architecture avec Riverpod, communiquant uniquement via SSH/SFTP natifs, coffre local chiffré AES-256-GCM, vérification TOFU et suite complète de tests automatisés.",
      en: "Clean Architecture Flutter / Dart application powered by Riverpod, communicating strictly over native SSH/SFTP with local AES-256-GCM encryption, TOFU host checks, and full automated test coverage.",
    },
    highlights: {
      fr: [
        "217 tests automatisés réussis à 100 % et 0 avertissement de lint",
        "Sécurité native : chiffrement local AES-256-GCM et vérification des clés TOFU",
        "Gestion Docker (logs temps réel, cycle de vie), systemd, SFTP et tunnels SSH",
        "Interface bilingue FR/EN complète, licence MIT, documentation exhaustive",
      ],
      en: [
        "217 automated tests passing at 100% with zero lint warnings",
        "Built-in security: local AES-256-GCM vault and TOFU host key verification",
        "Docker lifecycle & live logs, systemd control, SFTP explorer, and SSH tunnels",
        "Complete FR/EN localization, MIT licensed, thorough documentation",
      ],
    },
    stack: ["Flutter", "Dart", "Riverpod", "Docker", "SSH/SFTP", "AES-256-GCM"],
    liveUrl: "https://github.com/Dali999999999/Othrys/releases",
    liveLabel: "Releases GitHub",
    repoUrl: "https://github.com/Dali999999999/Othrys",
    image: "/projects/othrys-logo.png",
    previewType: "othrys",
    domainLabel: "github.com/Dali999999999/Othrys",
    featured: true,
  },
  {
    id: "storm-netcode",
    title: "Hybrid Rollback Netcode",
    subtitle: {
      fr: "Netcode GGPO Rollback hybride & stabilité en ligne (Windows x64)",
      en: "Hybrid GGPO Rollback Netcode & stability overhaul (Windows x64)",
    },
    year: "2026",
    context: { fr: "Open source • Systèmes", en: "Open source • Systems" },
    role: {
      fr: "Ingénierie réseau & systèmes C/C++",
      en: "Network & Systems Engineering (C/C++)",
    },
    categories: ["systems"],
    badge: { fr: "v3.0 • C/C++", en: "v3.0 • C/C++" },
    summary: {
      fr: "Refonte bas niveau du mode en ligne PC (Storm Connections) : GGPO Rollback 1 à 7 frames, Audio Rollback, HUD télémétrie D3D11 et Live Chat en mémoire.",
      en: "Low-level online networking overhaul for PC (Storm Connections): 1-7 frame GGPO Rollback, Audio Rollback, D3D11 telemetry HUD, and in-memory Live Chat.",
    },
    challenge: {
      fr: "Corriger la latence rigide du lockstep d'origine et les crashs réseau sans modifier aucun fichier du jeu sur le disque tout en restant rétrocompatible.",
      en: "Overcome rigid lockstep latency and network crashes without modifying any game files on disk while keeping backward compatibility.",
    },
    solution: {
      fr: "Proxy mémoire x64 (`d3dcompiler_47.dll`) combinant rollback GGPO hybride (1 à 7 frames), repli transparent vers Lockstep v3.0, Audio Rollback CRIWARE ADX2, délai dynamique et releases signées SHA-256.",
      en: "In-memory x64 proxy (`d3dcompiler_47.dll`) combining hybrid GGPO rollback (1-7 frames), transparent Lockstep v3.0 fallback, CRIWARE ADX2 Audio Rollback, dynamic delay, and SHA-256 verified releases.",
    },
    highlights: {
      fr: [
        "GGPO Rollback hybride (1 à 7 frames) avec repli transparent vers Lockstep v3.0",
        "Audio Rollback CRIWARE ADX2 et délai dynamique selon les pics de ping",
        "HUD télémétrie D3D11 temps réel et Live Chat bilingue FR/EN en jeu",
        "Zéro fichier modifié sur disque (proxy mémoire) et empreintes SHA-256",
      ],
      en: [
        "Hybrid GGPO Rollback (1-7 frames) with seamless Lockstep v3.0 fallback",
        "CRIWARE ADX2 Audio Rollback and adaptive input delay for ping spikes",
        "Real-time D3D11 telemetry HUD and bilingual FR/EN in-game Live Chat",
        "Zero disk file modifications (in-memory proxy) with SHA-256 checksums",
      ],
    },
    stack: ["C / C++", "Windows x64", "GGPO Rollback", "Direct3D 11", "DLL Proxy"],
    liveUrl: "https://github.com/Dali999999999/Storm-Connections-Online-Crash-Fix-Netcode-Overhaul/releases",
    liveLabel: "Releases GitHub",
    repoUrl: "https://github.com/Dali999999999/Storm-Connections-Online-Crash-Fix-Netcode-Overhaul",
    previewType: "netcode",
    domainLabel: "Storm-Connections • v3.0",
    featured: true,
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: {
      fr: "Informaticien analyste-programmeur (stage académique de Licence)",
      en: "IT Analyst-Programmer (Bachelor's Internship)",
    },
    company: "INOVACT Sarl",
    location: "Cotonou, Bénin",
    period: { fr: "13 nov. 2025 - 13 fév. 2026", en: "Nov 13, 2025 - Feb 13, 2026" },
    type: { fr: "Stage • 3 mois", en: "Internship • 3 months" },
    bullets: {
      fr: [
        "Développement front-end et intégration d'API REST sur la plateforme e-commerce LylyBakery (Next.js, TypeScript, Tailwind CSS, Django, PostgreSQL).",
        "Mise en place du rendu côté serveur (SSR), du panier dynamique, du tunnel de commande et de l'interface responsive.",
        "Optimisation front-end : lazy loading des images et conception de composants modulaires typés en TypeScript.",
        "Travail en équipe sur un dépôt Git partagé et intégration continue avec le back-end.",
      ],
      en: [
        "Front-end development and REST API integration on the LylyBakery e-commerce platform (Next.js, TypeScript, Tailwind CSS, Django, PostgreSQL).",
        "Implemented server-side rendering (SSR), dynamic cart, checkout flow, and responsive layout.",
        "Front-end optimization: lazy-loaded images and modular TypeScript UI components.",
        "Team collaboration on a shared Git repository with continuous back-end integration.",
      ],
    },
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Django", "PostgreSQL", "Git"],
    liveUrl: "https://lylybakery.vercel.app",
    liveLabel: "lylybakery.vercel.app",
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: {
      fr: "Licence Professionnelle Réseaux et Génie Logiciel (BAC+3)",
      en: "Professional Bachelor's in Networks & Software Engineering (BAC+3)",
    },
    school: "PIGIER-Bénin",
    location: "Cotonou",
    period: { fr: "Attestation du 24 juin 2026", en: "Completed June 24, 2026" },
    details: {
      fr: "Mémoire soutenu avec succès ; ensemble des unités d'enseignement validées.",
      en: "Thesis defended successfully; all academic credits completed.",
    },
  },
  {
    degree: {
      fr: "Baccalauréat série C (Mathématiques & Sciences)",
      en: "High School Diploma, Series C (Math & Sciences)",
    },
    school: "CPÉG Saint Luc",
    location: "Misserété",
    period: { fr: "2022 - 2023", en: "2022 - 2023" },
    details: {
      fr: "Solides bases en mathématiques, algorithmique et raisonnement logique.",
      en: "Strong foundations in mathematics, algorithms, and analytical reasoning.",
    },
  },
];

export const LANGUAGES = [
  {
    name: { fr: "Français", en: "French" },
    level: { fr: "Langue maternelle", en: "Native" },
  },
  {
    name: { fr: "Anglais", en: "English" },
    level: { fr: "Professionnel technique (B1)", en: "Technical professional (B1)" },
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "frontend",
    icon: "layout",
    title: { fr: "Web & Interfaces", en: "Web & Interfaces" },
    description: {
      fr: "Interfaces modernes, typées, responsives et orientées accessibilité.",
      en: "Modern, strictly typed, responsive, and accessibility-minded interfaces.",
    },
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Responsive Design",
    ],
  },
  {
    id: "mobile",
    icon: "smartphone",
    title: { fr: "Mobile & Desktop", en: "Mobile & Desktop" },
    description: {
      fr: "Applications multiplateformes structurées en Clean Architecture.",
      en: "Cross-platform apps structured with Clean Architecture.",
    },
    items: ["Flutter", "Dart", "Riverpod", "Clean Architecture", "i18n (FR / EN)"],
  },
  {
    id: "backend",
    icon: "server",
    title: { fr: "Back-end & API REST", en: "Back-end & REST APIs" },
    description: {
      fr: "Intégration et conception d'API fiables, sécurisées et bien modélisées.",
      en: "Integration and design of reliable, secure, well-modeled APIs.",
    },
    items: [
      "API REST",
      "FastAPI",
      "Django",
      "Flask",
      "Auth & rôles",
      "PostgreSQL",
      "MySQL",
    ],
  },
  {
    id: "quality",
    icon: "shield",
    title: { fr: "Systèmes, Qualité & DevOps", en: "Systems, Quality & DevOps" },
    description: {
      fr: "Programmation système, rigueur de tests et livraison fiable.",
      en: "Systems programming, test rigor, and dependable delivery.",
    },
    items: [
      "C / C++",
      "Python",
      "SQL",
      "Git / GitHub",
      "Docker & Compose",
      "Linux",
      "Notions CI/CD",
      "Tests & TDD",
    ],
  },
];

export const WORK_PILLARS: WorkPillar[] = [
  {
    icon: "layers",
    title: {
      fr: "Architecture claire & maintenable",
      en: "Clean, maintainable architecture",
    },
    description: {
      fr: "Découpage modulaire, typage strict et conventions lisibles pour faciliter les évolutions et le travail en équipe.",
      en: "Modular structure, strict typing, and readable conventions that keep iteration and teamwork smooth.",
    },
  },
  {
    icon: "gauge",
    title: {
      fr: "Performance & fiabilité",
      en: "Performance & reliability",
    },
    description: {
      fr: "SSR, lazy loading, optimisation réseau et sécurité native, du front-end web jusqu'aux modules bas niveau.",
      en: "SSR, lazy loading, network tuning, and security by design, from web UIs down to low-level modules.",
    },
  },
  {
    icon: "check",
    title: {
      fr: "Rigueur, tests & documentation",
      en: "Rigor, testing & documentation",
    },
    description: {
      fr: "Validation par les tests automatisés, zéro avertissement de lint et documentation technique précise.",
      en: "Automated test verification, zero lint warnings, and precise technical documentation.",
    },
  },
];

export const UI_COPY: Record<
  Lang,
  {
    skipToContent: string;
    nav: {
      projects: string;
      experience: string;
      skills: string;
      contact: string;
      cv: string;
    };
    hero: {
      ctaProjects: string;
      ctaCv: string;
      ctaContact: string;
      githubLabel: string;
    };
    projects: {
      eyebrow: string;
      title: string;
      subtitle: string;
      filters: Record<ProjectCategory, string>;
      live: string;
      source: string;
      caseStudy: string;
    };
    modal: {
      close: string;
      context: string;
      role: string;
      challenge: string;
      solution: string;
      highlights: string;
      stack: string;
      visitLive: string;
      viewCode: string;
    };
    experience: {
      eyebrow: string;
      title: string;
      expHeading: string;
      eduHeading: string;
      langHeading: string;
      viewLive: string;
    };
    skills: {
      eyebrow: string;
      title: string;
      subtitle: string;
      pillarsTitle: string;
    };
    contact: {
      eyebrow: string;
      title: string;
      subtitle: string;
      directTitle: string;
      copyEmail: string;
      copied: string;
      downloadCv: string;
      formTitle: string;
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      subjectLabel: string;
      subjectPlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      sendButton: string;
      sending: string;
      formNote: string;
      formSuccess: string;
      formError: string;
      formErrorNetwork: string;
    };
    footer: {
      builtWith: string;
      rights: string;
    };
  }
> = {
  fr: {
    skipToContent: "Aller au contenu principal",
    nav: {
      projects: "Projets",
      experience: "Parcours",
      skills: "Compétences",
      contact: "Contact",
      cv: "CV (PDF)",
    },
    hero: {
      ctaProjects: "Voir mes projets",
      ctaCv: "Télécharger le CV",
      ctaContact: "Me contacter",
      githubLabel: "Profil GitHub",
    },
    projects: {
      eyebrow: "Sélection de réalisations",
      title: "Projets phares",
      subtitle:
        "Applications web, API REST, outils desktop et ingénierie système, déployés ou testés de bout en bout.",
      filters: {
        all: "Tous",
        web: "Web",
        api: "API & Back-end",
        systems: "Desktop & Système",
      },
      live: "Voir",
      source: "Code",
      caseStudy: "Étude de cas",
    },
    modal: {
      close: "Fermer",
      context: "Contexte",
      role: "Rôle",
      challenge: "Objectif",
      solution: "Architecture & solution",
      highlights: "Résultats clés",
      stack: "Technologies utilisées",
      visitLive: "Ouvrir le projet",
      viewCode: "Voir sur GitHub",
    },
    experience: {
      eyebrow: "Parcours",
      title: "Parcours & Formation",
      expHeading: "Expérience",
      eduHeading: "Formation",
      langHeading: "Langues",
      viewLive: "Visiter",
    },
    skills: {
      eyebrow: "Socle technique",
      title: "Compétences & Méthode",
      subtitle:
        "Du front-end moderne aux API REST, applications multiplateformes et programmation système.",
      pillarsTitle: "Ma façon de travailler",
    },
    contact: {
      eyebrow: "Contact",
      title: "Discutons de votre projet",
      subtitle:
        "Disponible pour vos projets et opportunités (web, mobile, desktop ou système).",
      directTitle: "Coordonnées directes",
      copyEmail: "Copier l'email",
      copied: "Copié !",
      downloadCv: "Télécharger le CV (PDF)",
      formTitle: "Envoyer un message",
      nameLabel: "Nom complet",
      namePlaceholder: "Ex. Marie Koudou",
      emailLabel: "Votre email",
      emailPlaceholder: "nom@organisation.bj",
      subjectLabel: "Objet",
      subjectPlaceholder: "Ex. Projet applicatif ou opportunité",
      messageLabel: "Message",
      messagePlaceholder: "Décrivez brièvement votre projet ou besoin...",
      sendButton: "Envoyer le message",
      sending: "Envoi en cours...",
      formNote: "Réponse généralement sous 24h.",
      formSuccess: "Message envoyé. Merci, je vous répondrai rapidement.",
      formError: "Merci de renseigner votre nom, un email valide et un message (5 caractères minimum).",
      formErrorNetwork: "L'envoi a échoué. Vous pouvez m'écrire directement à dalinigba@gmail.com.",
    },
    footer: {
      builtWith: "Conçu avec Next.js, TypeScript & Tailwind CSS.",
      rights: "Tous droits réservés.",
    },
  },
  en: {
    skipToContent: "Skip to main content",
    nav: {
      projects: "Projects",
      experience: "Background",
      skills: "Skills",
      contact: "Contact",
      cv: "Resume (PDF)",
    },
    hero: {
      ctaProjects: "View projects",
      ctaCv: "Download Resume",
      ctaContact: "Get in touch",
      githubLabel: "GitHub profile",
    },
    projects: {
      eyebrow: "Selected work",
      title: "Featured Projects",
      subtitle:
        "Web applications, REST APIs, desktop tooling, and systems engineering, shipped and verified end to end.",
      filters: {
        all: "All",
        web: "Web",
        api: "API & Back-end",
        systems: "Desktop & Systems",
      },
      live: "Open",
      source: "Code",
      caseStudy: "Case study",
    },
    modal: {
      close: "Close",
      context: "Context",
      role: "Role",
      challenge: "Goal",
      solution: "Architecture & solution",
      highlights: "Key highlights",
      stack: "Tech stack",
      visitLive: "Open project",
      viewCode: "View on GitHub",
    },
    experience: {
      eyebrow: "Background",
      title: "Background & Education",
      expHeading: "Experience",
      eduHeading: "Education",
      langHeading: "Languages",
      viewLive: "Visit",
    },
    skills: {
      eyebrow: "Technical foundation",
      title: "Skills & Engineering",
      subtitle:
        "From modern front-end to REST APIs, cross-platform apps, and systems programming.",
      pillarsTitle: "How I work",
    },
    contact: {
      eyebrow: "Contact",
      title: "Let's work together",
      subtitle:
        "Available for new projects and opportunities (web, mobile, desktop, or systems).",
      directTitle: "Direct contact",
      copyEmail: "Copy email",
      copied: "Copied!",
      downloadCv: "Download Resume (PDF)",
      formTitle: "Send a message",
      nameLabel: "Full name",
      namePlaceholder: "e.g. Jane Doe",
      emailLabel: "Your email",
      emailPlaceholder: "name@company.com",
      subjectLabel: "Subject",
      subjectPlaceholder: "e.g. Software project or opportunity",
      messageLabel: "Message",
      messagePlaceholder: "Briefly describe your project or needs...",
      sendButton: "Send message",
      sending: "Sending...",
      formNote: "Usually replies within 24h.",
      formSuccess: "Message sent. Thank you, I will reply shortly.",
      formError: "Please enter your name, a valid email address, and a message (at least 5 characters).",
      formErrorNetwork: "Delivery failed. Please email me directly at dalinigba@gmail.com.",
    },
    footer: {
      builtWith: "Built with Next.js, TypeScript & Tailwind CSS.",
      rights: "All rights reserved.",
    },
  },
};
