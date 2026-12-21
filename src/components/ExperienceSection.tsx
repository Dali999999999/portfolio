"use client";

import React from "react";
import { ArrowUpRight, Briefcase, GraduationCap, Languages, MapPin } from "lucide-react";
import { usePreferences } from "@/context/PreferencesContext";
import { EDUCATION, EXPERIENCES, LANGUAGES, UI_COPY } from "@/data/portfolio";

export function ExperienceSection() {
  const { lang } = usePreferences();
  const copy = UI_COPY[lang];

  return (
    <section
      id="experience"
      className="border-b border-zinc-200/80 bg-white py-20 sm:py-24 dark:border-slate-800/80 dark:bg-[#0B1120]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-blue-700 dark:text-blue-400">
            {copy.experience.eyebrow}
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            {copy.experience.title}
          </h2>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          {/* Experience column */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2.5 text-slate-900 dark:text-white">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-900/70 dark:bg-blue-950/60 dark:text-blue-400">
                <Briefcase className="h-4 w-4" />
              </span>
              <h3 className="text-lg font-bold tracking-tight">
                {copy.experience.expHeading}
              </h3>
            </div>

            <div className="mt-6 space-y-6">
              {EXPERIENCES.map((exp) => (
                <div
                  key={exp.company}
                  className="rounded-2xl border border-zinc-200 bg-[#FAFAFA] p-6 dark:border-slate-800 dark:bg-[#0F172A]"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <p className="font-mono text-xs font-semibold text-blue-700 dark:text-blue-400">
                        {exp.period[lang]}
                      </p>
                      <h4 className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
                        {exp.role[lang]}
                      </h4>
                      <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium text-slate-600 dark:text-slate-300">
                        <span>{exp.company}</span>
                        <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                          <MapPin className="h-3.5 w-3.5" />
                          {exp.location}
                        </span>
                      </p>
                    </div>
                    <span className="rounded-full border border-zinc-200 bg-white px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                      {exp.type[lang]}
                    </span>
                  </div>

                  <ul className="mt-5 space-y-2.5 border-l-2 border-blue-200 pl-4 text-sm leading-relaxed text-slate-700 dark:border-blue-900/80 dark:text-slate-300">
                    {exp.bullets[lang].map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200 pt-4 dark:border-slate-800">
                    <div className="flex flex-wrap gap-1.5">
                      {exp.stack.map((item) => (
                        <span
                          key={item}
                          className="rounded border border-zinc-200 bg-white px-2 py-0.5 font-mono text-[11px] text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                    {exp.liveUrl && (
                      <a
                        href={exp.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline dark:text-blue-400"
                      >
                        {copy.experience.viewLive} {exp.liveLabel}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education & Languages column */}
          <div className="space-y-8 lg:col-span-5">
            <div>
              <div className="flex items-center gap-2.5 text-slate-900 dark:text-white">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-900/70 dark:bg-blue-950/60 dark:text-blue-400">
                  <GraduationCap className="h-4 w-4" />
                </span>
                <h3 className="text-lg font-bold tracking-tight">
                  {copy.experience.eduHeading}
                </h3>
              </div>

              <div className="mt-6 space-y-4">
                {EDUCATION.map((edu) => (
                  <div
                    key={edu.school}
                    className="rounded-2xl border border-zinc-200 bg-[#FAFAFA] p-5 dark:border-slate-800 dark:bg-[#0F172A]"
                  >
                    <p className="font-mono text-xs font-medium text-blue-700 dark:text-blue-400">
                      {edu.period[lang]}
                    </p>
                    <h4 className="mt-1 text-sm font-bold leading-snug text-slate-900 dark:text-white">
                      {edu.degree[lang]}
                    </h4>
                    <p className="mt-1 text-xs font-medium text-slate-600 dark:text-slate-300">
                      {edu.school} • {edu.location}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                      {edu.details[lang]}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2.5 text-slate-900 dark:text-white">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-900/70 dark:bg-blue-950/60 dark:text-blue-400">
                  <Languages className="h-4 w-4" />
                </span>
                <h3 className="text-lg font-bold tracking-tight">
                  {copy.experience.langHeading}
                </h3>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {LANGUAGES.map((item) => (
                  <div
                    key={item.name.fr}
                    className="rounded-xl border border-zinc-200 bg-[#FAFAFA] px-4 py-3 dark:border-slate-800 dark:bg-[#0F172A]"
                  >
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      {item.name[lang]}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                      {item.level[lang]}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
