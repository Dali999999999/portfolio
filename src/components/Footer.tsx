"use client";

import React from "react";
import { Mail } from "lucide-react";
import { GitHubIcon } from "./GitHubIcon";
import { usePreferences } from "@/context/PreferencesContext";
import { PROFILE, UI_COPY } from "@/data/portfolio";

export function Footer() {
  const { lang } = usePreferences();
  const copy = UI_COPY[lang];
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-zinc-200 bg-[#FAFAFA] dark:border-slate-800 dark:bg-[#090D16]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-xs text-slate-500 sm:flex-row sm:px-6 lg:px-8 dark:text-slate-400">
        <div className="flex flex-col items-center gap-1 sm:items-start">
          <p className="font-medium text-slate-700 dark:text-slate-200">
            © {year} {PROFILE.fullName} | {copy.footer.rights}
          </p>
          <p>{copy.footer.builtWith}</p>
        </div>

        <div className="flex items-center gap-4">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-slate-900 dark:hover:text-white"
          >
            <GitHubIcon className="h-4 w-4" />
            GitHub
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-slate-900 dark:hover:text-white"
          >
            <Mail className="h-4 w-4" />
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
