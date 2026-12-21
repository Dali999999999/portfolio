"use client";

import React from "react";
import { ArrowRight, Download, Mail, MapPin } from "lucide-react";
import { GitHubIcon } from "./GitHubIcon";
import { usePreferences } from "@/context/PreferencesContext";
import { PROFILE, UI_COPY } from "@/data/portfolio";

export function Hero() {
  const { lang } = usePreferences();
  const copy = UI_COPY[lang];

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-zinc-200/80 dark:border-slate-800/80"
    >
      {/* Subtle architectural grid background */}
      <div
        aria-hidden="true"
        className="hero-grid-bg pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_0%,#000_55%,transparent_100%)]"
      />

      <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-14 sm:px-6 sm:pb-20 sm:pt-20 lg:px-8">
        <div className="max-w-3xl">
          {/* Availability badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/90 px-3.5 py-1 text-xs font-medium text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/60 dark:text-emerald-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600 dark:bg-emerald-400" />
            </span>
            {PROFILE.availability[lang]}
          </div>

          {/* Identity & Role */}
          <div className="mt-7">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-blue-700 dark:text-blue-400">
              {PROFILE.roleTitle[lang]}
            </p>
            <h1 className="mt-2.5 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08] dark:text-white">
              {PROFILE.fullName}
            </h1>
            <p className="mt-5 text-xl font-medium leading-snug text-slate-800 sm:text-2xl dark:text-slate-200">
              {PROFILE.headline[lang]}
            </p>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-400">
              {PROFILE.intro[lang]}
            </p>
          </div>

          {/* Primary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500"
            >
              {copy.hero.ctaProjects}
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.cvPath}
              download={PROFILE.cvDownloadName}
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-slate-400 hover:bg-zinc-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-slate-600 dark:hover:bg-slate-800"
            >
              <Download className="h-4 w-4 text-blue-700 dark:text-blue-400" />
              {copy.hero.ctaCv}
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:text-blue-700 dark:text-slate-300 dark:hover:text-blue-400"
            >
              <Mail className="h-4 w-4" />
              {copy.hero.ctaContact}
            </a>
          </div>

          {/* Quick meta links */}
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-500 dark:text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" />
              {PROFILE.location}
            </span>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-slate-900 dark:hover:text-white"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              {PROFILE.githubHandle}
            </a>
          </div>
        </div>

        {/* Verified metrics strip */}
        <div className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-zinc-200 bg-zinc-200 lg:grid-cols-4 dark:border-slate-800 dark:bg-slate-800">
          {PROFILE.metrics.map((metric) => (
            <div
              key={metric.value}
              className="bg-white px-5 py-5 dark:bg-[#0F172A]"
            >
              <p className="font-mono text-2xl font-semibold tracking-tight text-slate-900 sm:text-[1.65rem] dark:text-white">
                {metric.value}
              </p>
              <p className="mt-1 text-sm font-medium text-slate-800 dark:text-slate-200">
                {metric.label[lang]}
              </p>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                {metric.sub[lang]}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
