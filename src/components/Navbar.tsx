"use client";

import React, { useEffect, useState } from "react";
import { Download, Menu, Moon, Sun, X } from "lucide-react";
import { usePreferences } from "@/context/PreferencesContext";
import { PROFILE, UI_COPY } from "@/data/portfolio";

export function Navbar() {
  const { lang, theme, setLang, toggleTheme } = usePreferences();
  const copy = UI_COPY[lang];
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { href: "#projects", label: copy.nav.projects },
    { href: "#experience", label: copy.nav.experience },
    { href: "#skills", label: copy.nav.skills },
    { href: "#contact", label: copy.nav.contact },
  ];

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-blue-700 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        {copy.skipToContent}
      </a>
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-200 ${
          scrolled
            ? "border-b border-zinc-200/80 bg-[#FAFAFA]/85 backdrop-blur-md dark:border-slate-800/80 dark:bg-[#090D16]/85"
            : "border-b border-transparent bg-[#FAFAFA]/70 backdrop-blur-sm dark:bg-[#090D16]/70"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a
            href="#top"
            className="flex items-center gap-2.5 text-slate-900 transition-opacity hover:opacity-85 dark:text-slate-100"
            aria-label={PROFILE.fullName}
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 font-mono text-xs font-semibold tracking-tight text-white dark:bg-blue-600">
              {PROFILE.monogram}
            </span>
            <span className="hidden text-sm font-semibold tracking-tight sm:inline">
              {PROFILE.fullName}
            </span>
          </a>

          <nav className="hidden items-center gap-7 md:flex" aria-label="Navigation principale">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {/* Language switcher */}
            <div
              className="inline-flex items-center rounded-lg border border-zinc-200 bg-white p-0.5 font-mono text-xs dark:border-slate-800 dark:bg-slate-900"
              role="group"
              aria-label="Language switcher"
            >
              <button
                type="button"
                onClick={() => setLang("fr")}
                className={`rounded-md px-2 py-1 font-medium transition-colors ${
                  lang === "fr"
                    ? "bg-slate-900 text-white dark:bg-blue-600"
                    : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
                }`}
                aria-pressed={lang === "fr"}
              >
                FR
              </button>
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`rounded-md px-2 py-1 font-medium transition-colors ${
                  lang === "en"
                    ? "bg-slate-900 text-white dark:bg-blue-600"
                    : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
                }`}
                aria-pressed={lang === "en"}
              >
                EN
              </button>
            </div>

            {/* Theme switcher */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "light" ? "Activer le mode sombre" : "Activer le mode clair"}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-white text-slate-700 transition-colors hover:border-zinc-300 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-slate-700 dark:hover:text-white"
            >
              {theme === "light" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </button>

            {/* CV download */}
            <a
              href={PROFILE.cvPath}
              download={PROFILE.cvDownloadName}
              className="hidden items-center gap-1.5 rounded-lg bg-blue-700 px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-blue-800 sm:inline-flex dark:bg-blue-600 dark:hover:bg-blue-500"
            >
              <Download className="h-3.5 w-3.5" />
              {copy.nav.cv}
            </a>

            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
              aria-expanded={menuOpen}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-white text-slate-700 md:hidden dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile menu panel */}
        {menuOpen && (
          <div className="border-t border-zinc-200 bg-white px-4 py-4 md:hidden dark:border-slate-800 dark:bg-[#0F172A]">
            <nav className="flex flex-col gap-1" aria-label="Navigation mobile">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-zinc-100 hover:text-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={PROFILE.cvPath}
                download={PROFILE.cvDownloadName}
                onClick={() => setMenuOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-blue-700 px-3 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 dark:bg-blue-600"
              >
                <Download className="h-4 w-4" />
                {copy.nav.cv}
              </a>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
