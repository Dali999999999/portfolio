"use client";

import React, { useEffect, useRef } from "react";
import { CheckCircle2, ExternalLink, X } from "lucide-react";
import { GitHubIcon } from "./GitHubIcon";
import { usePreferences } from "@/context/PreferencesContext";
import { UI_COPY, type ProjectItem } from "@/data/portfolio";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const { lang } = usePreferences();
  const copy = UI_COPY[lang];
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-zinc-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-[#0F172A]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-zinc-200 bg-white/95 px-6 py-4 backdrop-blur-sm dark:border-slate-800 dark:bg-[#0F172A]/95">
          <div>
            <p className="font-mono text-xs font-medium text-blue-700 dark:text-blue-400">
              {project.year} • {project.context[lang]}
            </p>
            <h3
              id="case-study-title"
              className="mt-1 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl dark:text-white"
            >
              {project.title}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              {project.subtitle[lang]}
            </p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={copy.modal.close}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-200 text-slate-600 transition-colors hover:bg-zinc-100 hover:text-slate-900 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Preview banner */}
        {project.previewType === "browser" && project.image && (
          <div className="border-b border-zinc-200 bg-zinc-100 p-4 dark:border-slate-800 dark:bg-slate-900/80">
            <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm dark:border-slate-700">
              <img
                src={project.image}
                alt={project.title}
                className="aspect-[16/10] w-full object-cover object-top"
              />
            </div>
          </div>
        )}

        {project.previewType === "othrys" && (
          <div className="border-b border-zinc-200 bg-slate-950 px-6 py-8 dark:border-slate-800">
            <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
              {project.image && (
                <img
                  src={project.image}
                  alt="Othrys logo"
                  className="h-16 w-auto object-contain"
                />
              )}
              <div className="grid grid-cols-3 gap-4 text-center sm:text-right">
                <div>
                  <p className="font-mono text-lg font-semibold text-emerald-400">217/217</p>
                  <p className="text-[11px] text-slate-400">Tests</p>
                </div>
                <div>
                  <p className="font-mono text-lg font-semibold text-blue-400">0</p>
                  <p className="text-[11px] text-slate-400">Lint warnings</p>
                </div>
                <div>
                  <p className="font-mono text-lg font-semibold text-slate-100">AES-256</p>
                  <p className="text-[11px] text-slate-400">GCM + TOFU</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {project.previewType === "netcode" && (
          <div className="border-b border-zinc-200 bg-slate-950 px-6 py-8 dark:border-slate-800">
            <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
              <div>
                <p className="font-mono text-xs text-blue-400">d3dcompiler_47.dll • Windows x64</p>
                <p className="mt-1 font-display text-xl font-bold text-white">
                  Hybrid GGPO Rollback
                </p>
              </div>
              <div className="grid grid-cols-3 gap-4 text-center sm:text-right">
                <div>
                  <p className="font-mono text-lg font-semibold text-emerald-400">v3.0</p>
                  <p className="text-[11px] text-slate-400">Release</p>
                </div>
                <div>
                  <p className="font-mono text-lg font-semibold text-blue-400">1-7f</p>
                  <p className="text-[11px] text-slate-400">Rollback</p>
                </div>
                <div>
                  <p className="font-mono text-lg font-semibold text-slate-100">D3D11</p>
                  <p className="text-[11px] text-slate-400">Telemetry HUD</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Details */}
        <div className="space-y-6 p-6">
          <div className="grid gap-4 rounded-xl border border-zinc-200 bg-zinc-50/70 p-4 sm:grid-cols-2 dark:border-slate-800 dark:bg-slate-900/50">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {copy.modal.context}
              </p>
              <p className="mt-1 text-sm font-medium text-slate-900 dark:text-slate-100">
                {project.context[lang]}
              </p>
            </div>
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {copy.modal.role}
              </p>
              <p className="mt-1 text-sm font-medium text-slate-900 dark:text-slate-100">
                {project.role[lang]}
              </p>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
                {copy.modal.challenge}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {project.challenge[lang]}
              </p>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
                {copy.modal.solution}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {project.solution[lang]}
              </p>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
              {copy.modal.highlights}
            </h4>
            <ul className="mt-3 space-y-2">
              {project.highlights[lang].map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
              {copy.modal.stack}
            </h4>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 border-t border-zinc-200 pt-5 dark:border-slate-800">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 transition-colors hover:bg-zinc-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
              >
                <GitHubIcon className="h-4 w-4" />
                {copy.modal.viewCode}
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500"
              >
                <ExternalLink className="h-4 w-4" />
                {copy.modal.visitLive}
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
