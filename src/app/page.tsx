import { ContactSection } from "@/components/ContactSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SkillsSection } from "@/components/SkillsSection";
import { PROJECTS } from "@/data/portfolio";

const SITE_URL = "https://dalini-gbaguidi.vercel.app";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Dalini GBAGUIDI",
      alternateName: "Amen Dalini GBAGUIDI",
      jobTitle: "Ingénieur Logiciel",
      description:
        "Ingénieur logiciel diplômé en Réseaux et Génie Logiciel (BAC+3), basé à Cotonou (Bénin). Web (React, Next.js, TypeScript), applications multiplateformes (Flutter), API REST et systèmes (C/C++).",
      url: SITE_URL,
      email: "mailto:dalinigba@gmail.com",
      telephone: "+2290166707998",
      sameAs: ["https://github.com/Dali999999999"],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Cotonou",
        addressCountry: "BJ",
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "PIGIER-Bénin",
      },
      knowsLanguage: ["fr", "en"],
      knowsAbout: [
        "React",
        "Next.js",
        "TypeScript",
        "JavaScript",
        "Tailwind CSS",
        "Flutter",
        "Dart",
        "API REST",
        "FastAPI",
        "Django",
        "PostgreSQL",
        "Docker",
        "Linux",
        "C",
        "C++",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Dalini GBAGUIDI | Ingénieur Logiciel",
      inLanguage: ["fr", "en"],
      publisher: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "ItemList",
      "@id": `${SITE_URL}/#projects`,
      name: "Projets phares de Dalini GBAGUIDI",
      itemListElement: PROJECTS.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "SoftwareSourceCode",
          name: project.title,
          description: project.summary.fr,
          url: project.liveUrl || project.repoUrl || SITE_URL,
          codeRepository: project.repoUrl,
          programmingLanguage: project.stack,
          author: { "@id": `${SITE_URL}/#person` },
        },
      })),
    },
  ],
};

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <main id="main-content" className="flex-1">
        <Hero />
        <ProjectsSection />
        <ExperienceSection />
        <SkillsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
