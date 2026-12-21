"use client";

import React, { useState } from "react";
import { Check, Copy, Download, Loader2, Mail, MapPin, Phone, Send } from "lucide-react";
import { GitHubIcon } from "./GitHubIcon";
import { usePreferences } from "@/context/PreferencesContext";
import { PROFILE, UI_COPY } from "@/data/portfolio";

export function ContactSection() {
  const { lang } = usePreferences();
  const copy = UI_COPY[lang];

  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot anti-spam
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; text: string } | null>(
    null
  );

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const resetForm = () => {
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
    setWebsite("");
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFeedback(null);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedSubject = subject.trim() || copy.contact.subjectPlaceholder;
    const trimmedMessage = message.trim();

    if (
      trimmedName.length < 2 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail) ||
      trimmedMessage.length < 5
    ) {
      setFeedback({ type: "error", text: copy.contact.formError });
      return;
    }

    setIsSubmitting(true);

    try {
      const apiRes = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          subject: trimmedSubject,
          message: trimmedMessage,
          website,
        }),
      });

      const apiData = (await apiRes.json().catch(() => ({}))) as {
        ok?: boolean;
        fallback?: string;
        error?: string;
      };

      if (apiRes.ok && apiData.ok) {
        setFeedback({ type: "success", text: copy.contact.formSuccess });
        resetForm();
        return;
      }

      if (apiData.fallback === "formsubmit") {
        // Direct delivery to dalinigba@gmail.com when server SMTP/Resend keys are not configured
        const fsRes = await fetch(`https://formsubmit.co/ajax/${PROFILE.email}`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: trimmedName,
            email: trimmedEmail,
            _subject: `[Portfolio] ${trimmedSubject}`,
            _replyto: trimmedEmail,
            message: trimmedMessage,
          }),
        });

        const fsData = (await fsRes.json().catch(() => ({}))) as {
          success?: string | boolean;
        };

        if (fsRes.ok && (fsData.success === "true" || fsData.success === true)) {
          setFeedback({ type: "success", text: copy.contact.formSuccess });
          resetForm();
          return;
        }
      }

      setFeedback({ type: "error", text: apiData.error || copy.contact.formErrorNetwork });
    } catch {
      setFeedback({ type: "error", text: copy.contact.formErrorNetwork });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="bg-white py-20 sm:py-24 dark:bg-[#0B1120]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-blue-700 dark:text-blue-400">
            {copy.contact.eyebrow}
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            {copy.contact.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-400">
            {copy.contact.subtitle}
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Direct contact info card */}
          <div className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-[#FAFAFA] p-6 sm:p-8 lg:col-span-5 dark:border-slate-800 dark:bg-[#0F172A]">
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                {copy.contact.directTitle}
              </h3>

              <div className="mt-6 space-y-4 text-sm">
                <div className="flex items-center justify-between gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-3 dark:border-slate-700/80 dark:bg-slate-900">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="flex min-w-0 items-center gap-2.5 font-medium text-slate-800 hover:text-blue-700 dark:text-slate-100 dark:hover:text-blue-400"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-blue-700 dark:text-blue-400" />
                    <span className="truncate">{PROFILE.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex shrink-0 items-center gap-1 rounded-md border border-zinc-200 bg-zinc-50 px-2 py-1 text-xs font-medium text-slate-700 transition-colors hover:bg-zinc-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                        {copy.contact.copied}
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        {copy.contact.copyEmail}
                      </>
                    )}
                  </button>
                </div>

                <a
                  href={PROFILE.phoneHref}
                  className="flex items-center gap-2.5 rounded-xl border border-zinc-200 bg-white px-4 py-3 font-medium text-slate-800 transition-colors hover:border-zinc-300 hover:text-blue-700 dark:border-slate-700/80 dark:bg-slate-900 dark:text-slate-100 dark:hover:text-blue-400"
                >
                  <Phone className="h-4 w-4 shrink-0 text-blue-700 dark:text-blue-400" />
                  {PROFILE.phone}
                </a>

                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 rounded-xl border border-zinc-200 bg-white px-4 py-3 font-medium text-slate-800 transition-colors hover:border-zinc-300 hover:text-blue-700 dark:border-slate-700/80 dark:bg-slate-900 dark:text-slate-100 dark:hover:text-blue-400"
                >
                  <GitHubIcon className="h-4 w-4 shrink-0 text-blue-700 dark:text-blue-400" />
                  {PROFILE.githubHandle}
                </a>

                <div className="flex items-center gap-2.5 px-1 pt-1 text-slate-600 dark:text-slate-400">
                  <MapPin className="h-4 w-4 shrink-0" />
                  <span>{PROFILE.location}</span>
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-zinc-200 pt-6 dark:border-slate-800">
              <a
                href={PROFILE.cvPath}
                download={PROFILE.cvDownloadName}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500"
              >
                <Download className="h-4 w-4" />
                {copy.contact.downloadCv}
              </a>
            </div>
          </div>

          {/* Contact form card */}
          <div className="rounded-2xl border border-zinc-200 bg-[#FAFAFA] p-6 sm:p-8 lg:col-span-7 dark:border-slate-800 dark:bg-[#0F172A]">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              {copy.contact.formTitle}
            </h3>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
              {/* Honeypot anti-spam field */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    {copy.contact.nameLabel}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    disabled={isSubmitting}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={copy.contact.namePlaceholder}
                    className="w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none disabled:opacity-60 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:placeholder:text-slate-500"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    {copy.contact.emailLabel}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    disabled={isSubmitting}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={copy.contact.emailPlaceholder}
                    className="w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none disabled:opacity-60 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:placeholder:text-slate-500"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  {copy.contact.subjectLabel}
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  disabled={isSubmitting}
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder={copy.contact.subjectPlaceholder}
                  className="w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none disabled:opacity-60 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:placeholder:text-slate-500"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  {copy.contact.messageLabel}
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  disabled={isSubmitting}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={copy.contact.messagePlaceholder}
                  className="w-full resize-y rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none disabled:opacity-60 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:placeholder:text-slate-500"
                />
              </div>

              {feedback && (
                <p
                  role="status"
                  className={`rounded-lg px-3.5 py-2.5 text-xs font-medium ${
                    feedback.type === "success"
                      ? "border border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/50 dark:text-emerald-300"
                      : "border border-red-200 bg-red-50 text-red-800 dark:border-red-900/60 dark:bg-red-950/50 dark:text-red-300"
                  }`}
                >
                  {feedback.text}
                </p>
              )}

              <div className="flex flex-col items-start justify-between gap-3 pt-1 sm:flex-row sm:items-center">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {copy.contact.formNote}
                </p>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-70 dark:bg-blue-600 dark:hover:bg-blue-500"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      {copy.contact.sending}
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      {copy.contact.sendButton}
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
