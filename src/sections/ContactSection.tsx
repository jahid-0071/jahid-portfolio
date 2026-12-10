"use client";

import { useState, type FormEvent } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Loader2,
  Mail,
  Send,
} from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { Magnetic } from "@/components/Magnetic";
import { ParticleBurst } from "@/components/ParticleBurst";
import { GitHubIcon, LinkedInIcon } from "@/components/SocialIcons";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { soundEngine } from "@/lib/soundEngine";

type SubmitState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "sent"; message: string }
  | { status: "fallback"; message: string; mailtoHref: string | null }
  | { status: "error"; message: string };

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [burstKey, setBurstKey] = useState(0);
  const [submitState, setSubmitState] = useState<SubmitState>({ status: "idle" });

  const github = SITE_CONFIG.socials.find((s) => s.id === "github");
  const linkedin = SITE_CONFIG.socials.find((s) => s.id === "linkedin");
  const publicEmail = SITE_CONFIG.contact.email;

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedSubject = subject.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setSubmitState({
        status: "error",
        message: "Please enter your name (at least 2 characters).",
      });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setSubmitState({
        status: "error",
        message: "Please provide a valid email address.",
      });
      return;
    }

    if (trimmedSubject.length < 3) {
      setSubmitState({
        status: "error",
        message: "Please include a short subject (at least 3 characters).",
      });
      return;
    }

    if (trimmedMessage.length < 10) {
      setSubmitState({
        status: "error",
        message: "Please write a message of at least 10 characters.",
      });
      return;
    }

    setSubmitState({ status: "loading" });

    try {
      const response = await fetch("/api/contact", {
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

      const data = (await response.json()) as {
        ok?: boolean;
        delivered?: boolean;
        message?: string;
      };

      if (!response.ok) {
        setSubmitState({
          status: "error",
          message: data.message || "Unable to process your message right now.",
        });
        return;
      }

      if (data.delivered) {
        setBurstKey((k) => k + 1);
        soundEngine.playParticleBurst();
        setSubmitState({
          status: "sent",
          message:
            data.message || "Your message has been delivered. Thank you for reaching out!",
        });
        setName("");
        setEmail("");
        setSubject("");
        setMessage("");
        return;
      }

      const mailtoHref = publicEmail
        ? `mailto:${publicEmail}?subject=${encodeURIComponent(
            `[Portfolio] ${trimmedSubject}`,
          )}&body=${encodeURIComponent(
            `From: ${trimmedName} (${trimmedEmail})\n\n${trimmedMessage}`,
          )}`
        : null;

      setBurstKey((k) => k + 1);
      soundEngine.playParticleBurst();
      setSubmitState({
        status: "fallback",
        message:
          data.message ||
          "Direct email delivery is not configured on this server yet. Please reach out via LinkedIn or GitHub, or add RESEND_API_KEY in .env.local.",
        mailtoHref,
      });
    } catch {
      setSubmitState({
        status: "error",
        message: "Network error while sending. Please try again or use LinkedIn/GitHub.",
      });
    }
  }

  return (
    <section
      id="contact"
      className="relative border-t border-[var(--border-hairline)] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            index="09"
            eyebrow="Contact"
            title={SITE_CONFIG.contact.heading}
            description={SITE_CONFIG.contact.intro}
          />
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Social & Direct Channels */}
          <Reveal delay={0.05} className="space-y-4 lg:col-span-5">
            {github && github.verified ? (
              <a
                href={github.url}
                target="_blank"
                rel="noopener noreferrer"
                className="surface-card-interactive focus-ring flex items-center justify-between rounded-2xl p-5"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-primary)] text-[var(--text-primary)]">
                    <GitHubIcon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-display text-base font-semibold text-[var(--text-primary)]">
                      GitHub
                    </p>
                    <p className="font-mono text-xs text-[var(--text-secondary)]">
                      @{github.displayName}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)]" />
              </a>
            ) : null}

            {linkedin && linkedin.verified ? (
              <a
                href={linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className="surface-card-interactive focus-ring flex items-center justify-between rounded-2xl p-5"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-sky-500/25 bg-sky-500/10 text-sky-500 dark:text-sky-400">
                    <LinkedInIcon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-display text-base font-semibold text-[var(--text-primary)]">
                      LinkedIn
                    </p>
                    <p className="text-xs text-[var(--text-secondary)]">
                      {linkedin.displayName}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)]" />
              </a>
            ) : null}

            {publicEmail ? (
              <a
                href={`mailto:${publicEmail}`}
                className="surface-card-interactive focus-ring flex items-center justify-between rounded-2xl p-5"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-indigo-500/25 bg-indigo-500/10 text-indigo-400">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-display text-base font-semibold text-[var(--text-primary)]">
                      Email
                    </p>
                    <p className="font-mono text-xs text-[var(--text-secondary)]">
                      {publicEmail}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)]" />
              </a>
            ) : (
              <div className="surface-card rounded-2xl p-5">
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-sky-500 dark:text-sky-400" />
                  <div>
                    <p className="font-display text-sm font-semibold text-[var(--text-primary)]">
                      Direct Email Configuration
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                      Public email can be added anytime in{" "}
                      <code className="rounded bg-[var(--bg-subtle)] px-1 py-0.5 font-mono text-[11px]">
                        src/config/site.ts
                      </code>{" "}
                      and{" "}
                      <code className="rounded bg-[var(--bg-subtle)] px-1 py-0.5 font-mono text-[11px]">
                        .env.local
                      </code>
                      . Meanwhile, GitHub and LinkedIn above are verified and active.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </Reveal>

          {/* Validated Contact Form */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="surface-card rounded-2xl p-6 sm:p-8"
            >
              {/* Honeypot field against automated bots */}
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

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="focus-ring w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="focus-ring w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="What would you like to discuss?"
                  className="focus-ring w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
                />
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message here..."
                  className="focus-ring w-full resize-y rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
                />
              </div>

              {/* Feedback states */}
              {submitState.status === "error" ? (
                <div
                  role="alert"
                  className="mt-5 flex items-start gap-2.5 rounded-xl border border-rose-500/35 bg-rose-500/10 p-3.5 text-xs text-rose-600 dark:text-rose-300"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{submitState.message}</span>
                </div>
              ) : null}

              {submitState.status === "sent" ? (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-2.5 rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-3.5 text-xs text-emerald-700 dark:text-emerald-300"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{submitState.message}</span>
                </div>
              ) : null}

              {submitState.status === "fallback" ? (
                <div
                  role="status"
                  className="mt-5 space-y-2 rounded-xl border border-amber-500/35 bg-amber-500/10 p-3.5 text-xs text-amber-700 dark:text-amber-300"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{submitState.message}</span>
                  </div>
                  {submitState.mailtoHref ? (
                    <a
                      href={submitState.mailtoHref}
                      className="inline-flex items-center gap-1.5 font-semibold underline"
                    >
                      <span>Open in Email Client</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : null}
                </div>
              ) : null}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-[var(--text-muted)]">
                  Validated locally &amp; server-side before submission.
                </p>

                <div className="relative inline-flex">
                  <ParticleBurst triggerKey={burstKey} count={14} />
                  <Magnetic disabled={submitState.status === "loading"}>
                    <button
                      type="submit"
                      onClick={() => soundEngine.playClick()}
                      disabled={submitState.status === "loading"}
                      className="focus-ring inline-flex items-center gap-2 rounded-xl bg-[var(--text-primary)] px-6 py-2.5 text-sm font-semibold text-[var(--bg-primary)] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                    {submitState.status === "loading" ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        <span>Send Message</span>
                      </>
                    )}
                    </button>
                  </Magnetic>
                </div>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
