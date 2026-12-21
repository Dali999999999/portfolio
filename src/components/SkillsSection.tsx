"use client";

import React from "react";
import { CheckSquare, Gauge, Layers, LayoutTemplate, Server, ShieldCheck, Smartphone } from "lucide-react";
import { usePreferences } from "@/context/PreferencesContext";
import { SKILL_GROUPS, UI_COPY, WORK_PILLARS } from "@/data/portfolio";

const GROUP_ICONS = {
  layout: LayoutTemplate,
  smartphone: Smartphone,
  server: Server,
  shield: ShieldCheck,
};

const PILLAR_ICONS = {
  layers: Layers,
  gauge: Gauge,
  check: CheckSquare,
};

export function SkillsSection() {
  const { lang } = usePreferences();
  const copy = UI_COPY[lang];

  return (
    <section
      id="skills"
      className="border-b border-zinc-200/80 py-20 sm:py-24 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-blue-700 dark:text-blue-400">
            {copy.skills.eyebrow}
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            {copy.skills.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-400">
            {copy.skills.subtitle}
          </p>
        </div>

        {/* 4 Skill cards */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SKILL_GROUPS.map((group) => {
            const Icon = GROUP_ICONS[group.icon];
            return (
              <div
                key={group.id}
                className="flex flex-col rounded-2xl border border-zinc-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0F172A]"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-900/70 dark:bg-blue-950/60 dark:text-blue-400">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-base font-bold text-slate-900 dark:text-white">
                  {group.title[lang]}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  {group.description[lang]}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5 pt-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Work pillars */}
        <div className="mt-12 rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-[#0F172A]">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {copy.skills.pillarsTitle}
          </h3>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {WORK_PILLARS.map((pillar) => {
              const Icon = PILLAR_ICONS[pillar.icon];
              return (
                <div key={pillar.title.fr} className="flex gap-3.5">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-900 text-white dark:bg-blue-600">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                      {pillar.title[lang]}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {pillar.description[lang]}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
