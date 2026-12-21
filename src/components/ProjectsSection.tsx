"use client";

import React, { useState } from "react";
import { ArrowUpRight, BookOpen, Cpu, Lock, Terminal } from "lucide-react";
import { GitHubIcon } from "./GitHubIcon";
import { usePreferences } from "@/context/PreferencesContext";
import { PROJECTS, UI_COPY, type ProjectCategory, type ProjectItem } from "@/data/portfolio";
import { ProjectModal } from "./ProjectModal";

const FILTER_ORDER: ProjectCategory[] = ["all", "web", "api", "systems"];

function NetcodePreview() {
  return (
    <div className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden bg-slate-950 p-4 text-slate-200">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-10 -bottom-10 h-36 w-36 rounded-full bg-blue-600/20 blur-2xl"
      />
      {/* Header */}
      <div className="relative flex items-center justify-between border-b border-slate-800 pb-2.5">
        <div className="flex items-center gap-2">
          <Cpu className="h-3.5 w-3.5 text-blue-400" />
          <span className="font-mono text-[11px] font-medium text-slate-300">
            d3dcompiler_47.dll • x64
          </span>
        </div>
        <span className="inline-flex items-center rounded bg-blue-500/15 px-1.5 py-0.5 font-mono text-[10px] font-medium text-blue-400">
          v3.0
        </span>
      </div>

      {/* Center visual */}
      <div className="relative flex flex-1 flex-col items-center justify-center py-3 text-center">
        <p className="font-display text-lg font-bold tracking-tight text-white">
          Hybrid GGPO Rollback
        </p>
        <p className="mt-1.5 font-mono text-[10px] text-slate-400">
          Audio Rollback • Lockstep Fallback • In-Memory Proxy
        </p>
      </div>

      {/* Metrics footer */}
      <div className="relative grid grid-cols-3 gap-2 rounded-lg border border-slate-800 bg-slate-900/90 px-3 py-2 font-mono text-[10px]">
        <div>
          <span className="text-slate-500">rollback</span>
          <p className="font-semibold text-emerald-400">1-7f</p>
        </div>
        <div>
          <span className="text-slate-500">overlay</span>
          <p className="font-semibold text-blue-400">D3D11 HUD</p>
        </div>
        <div>
          <span className="text-slate-500">release</span>
          <p className="font-semibold text-slate-200">SHA-256</p>
        </div>
      </div>
    </div>
  );
}

function OthrysPreview({ logo }: { logo?: string }) {
  return (
    <div className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden bg-slate-950 p-4 text-slate-200">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-indigo-500/20 blur-2xl"
      />
      {/* Mini app window header */}
      <div className="relative flex items-center justify-between border-b border-slate-800 pb-2.5">
        <div className="flex items-center gap-2">
          <Terminal className="h-3.5 w-3.5 text-indigo-400" />
          <span className="font-mono text-[11px] font-medium text-slate-300">
            othrys-desktop • ssh-session
          </span>
        </div>
        <span className="inline-flex items-center gap-1 rounded bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[10px] font-medium text-emerald-400">
          <Lock className="h-2.5 w-2.5" />
          AES-256-GCM
        </span>
      </div>

      {/* Logo + summary center */}
      <div className="relative flex flex-1 flex-col items-center justify-center py-3 text-center">
        {logo ? (
          <img
            src={logo}
            alt="Othrys Linux Server Suite"
            className="h-16 w-auto object-contain opacity-95 drop-shadow-[0_4px_16px_rgba(99,102,241,0.3)]"
          />
        ) : (
          <p className="font-display text-2xl font-bold tracking-tight text-white">Othrys</p>
        )}
        <p className="mt-2.5 max-w-[260px] font-mono text-[10px] text-slate-400">
          Docker • systemd • SFTP • Port Tunnels
        </p>
      </div>

      {/* Status footer strip */}
      <div className="relative grid grid-cols-3 gap-2 rounded-lg border border-slate-800 bg-slate-900/90 px-3 py-2 font-mono text-[10px]">
        <div>
          <span className="text-slate-500">tests</span>
          <p className="font-semibold text-emerald-400">217 pass</p>
        </div>
        <div>
          <span className="text-slate-500">lint</span>
          <p className="font-semibold text-blue-400">0 warn</p>
        </div>
        <div>
          <span className="text-slate-500">host</span>
          <p className="font-semibold text-slate-200">TOFU ok</p>
        </div>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const { lang } = usePreferences();
  const copy = UI_COPY[lang];
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>("all");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const visibleProjects =
    activeFilter === "all"
      ? PROJECTS
      : PROJECTS.filter((project) => project.categories.includes(activeFilter));

  return (
    <section
      id="projects"
      className="border-b border-zinc-200/80 py-20 sm:py-24 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-blue-700 dark:text-blue-400">
              {copy.projects.eyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              {copy.projects.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-400">
              {copy.projects.subtitle}
            </p>
          </div>

          {/* Filter pills */}
          <div
            className="flex flex-wrap gap-1.5 rounded-xl border border-zinc-200 bg-white p-1 dark:border-slate-800 dark:bg-[#0F172A]"
            role="tablist"
            aria-label="Filtrer les projets"
          >
            {FILTER_ORDER.map((category) => {
              const isActive = activeFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(category)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                    isActive
                      ? "bg-slate-900 text-white shadow-sm dark:bg-blue-600"
                      : "text-slate-600 hover:bg-zinc-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
                  }`}
                >
                  {copy.projects.filters[category]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid: symmetric 3x2 grid when showing all 6 */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-md dark:border-slate-800 dark:bg-[#0F172A] dark:hover:border-slate-700"
            >
              {/* Browser window chrome */}
              <div className="border-b border-zinc-200 bg-zinc-50 dark:border-slate-800 dark:bg-slate-900/90">
                <div className="flex items-center justify-between gap-2 px-3 py-2">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-slate-700" />
                    <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-slate-700" />
                    <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-slate-700" />
                  </div>
                  <span className="truncate rounded bg-white px-2 py-0.5 font-mono text-[10px] text-slate-500 ring-1 ring-zinc-200/80 dark:bg-slate-950 dark:text-slate-400 dark:ring-slate-800">
                    {project.domainLabel}
                  </span>
                </div>

                <div className="overflow-hidden border-t border-zinc-200/80 dark:border-slate-800">
                  {project.previewType === "browser" && project.image ? (
                    <div className="aspect-[16/10] w-full overflow-hidden bg-zinc-100 dark:bg-slate-900">
                      <img
                        src={project.image}
                        alt={`Aperçu de ${project.title}`}
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                  ) : project.previewType === "netcode" ? (
                    <NetcodePreview />
                  ) : (
                    <OthrysPreview logo={project.image} />
                  )}
                </div>
              </div>

              {/* Card content */}
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="truncate font-mono text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      {project.year} • {project.context[lang]}
                    </p>
                    <h3 className="mt-1 text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                      {project.title}
                    </h3>
                  </div>
                  {project.badge && (
                    <span className="shrink-0 whitespace-nowrap rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-[10px] font-semibold text-blue-700 dark:border-blue-900/70 dark:bg-blue-950/60 dark:text-blue-300">
                      {project.badge[lang]}
                    </span>
                  )}
                </div>

                <p className="mt-1 text-xs font-medium text-slate-600 dark:text-slate-300">
                  {project.subtitle[lang]}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {project.summary[lang]}
                </p>

                {/* Tech badges */}
                <div className="mb-5 mt-4 flex flex-wrap gap-1.5">
                  {project.stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[11px] text-slate-700 dark:border-slate-700/80 dark:bg-slate-800/80 dark:text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.stack.length > 4 && (
                    <span className="rounded border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[11px] text-slate-500 dark:border-slate-700/80 dark:bg-slate-800/80 dark:text-slate-400">
                      +{project.stack.length - 4}
                    </span>
                  )}
                </div>

                {/* Action footer */}
                <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-zinc-100 pt-4 text-xs font-semibold dark:border-slate-800/80">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 text-blue-700 transition-colors hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    {copy.projects.caseStudy}
                  </button>

                  <div className="flex items-center gap-3">
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-slate-600 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                        {copy.projects.source}
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-slate-800 transition-colors hover:text-blue-700 dark:text-slate-200 dark:hover:text-blue-400"
                      >
                        {copy.projects.live}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
