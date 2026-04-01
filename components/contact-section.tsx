"use client";

import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import { profile } from "@/data/portfolio";
import { SectionHeading } from "./section-heading";

type SubmitState = "idle" | "submitting" | "success" | "error";

export function ContactSection() {
  const [status, setStatus] = useState<SubmitState>("idle");
  const [feedbackMessage, setFeedbackMessage] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setStatus("submitting");
    setFeedbackMessage("");

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "");
    const email = String(formData.get("email") ?? "");
    const message = String(formData.get("message") ?? "");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name,
          email,
          message
        })
      });

      const payload: { message?: string } = await response.json();

      if (!response.ok) {
        setStatus("error");
        setFeedbackMessage(payload.message ?? "Something went wrong. Please try again.");
        return;
      }

      setStatus("success");
      setFeedbackMessage(payload.message ?? "Message sent successfully.");
      event.currentTarget.reset();
    } catch (error) {
      setStatus("error");
      setFeedbackMessage(
        error instanceof Error ? error.message : "Network error. Please try again in a minute."
      );
    }
  };

  return (
    <div className="section-shell">
      <SectionHeading
        eyebrow="Open To Opportunities"
        title="Contact"
        description="If you are hiring for quality engineering, automation architecture, or AI-evaluation initiatives, let's connect."
      />

      <div className="grid gap-5 lg:grid-cols-2">
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ type: "spring", stiffness: 100, damping: 15 }}
          onSubmit={handleSubmit}
          className="space-y-4 rounded-2xl border border-card-border/45 bg-surface/55 p-5"
        >
          <div>
            <label htmlFor="name" className="mb-2 block text-xs uppercase tracking-[0.16em] text-muted">
              Name
            </label>
            <input
              id="name"
              name="name"
              required
              className="focus-ring w-full rounded-lg border border-card-border/45 bg-card/70 px-3 py-2 text-sm text-text placeholder:text-muted"
              placeholder="Your name"
            />
          </div>
          <div>
            <label htmlFor="email" className="mb-2 block text-xs uppercase tracking-[0.16em] text-muted">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              className="focus-ring w-full rounded-lg border border-card-border/45 bg-card/70 px-3 py-2 text-sm text-text placeholder:text-muted"
              placeholder="you@company.com"
            />
          </div>
          <div>
            <label htmlFor="message" className="mb-2 block text-xs uppercase tracking-[0.16em] text-muted">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              required
              className="focus-ring w-full rounded-lg border border-card-border/45 bg-card/70 px-3 py-2 text-sm text-text placeholder:text-muted"
              placeholder="Tell me a little about your project or role..."
            />
          </div>

          <button
            type="submit"
            disabled={status === "submitting"}
            className="focus-ring rounded-full bg-accent px-6 py-3 text-sm font-semibold text-background transition hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(102,227,255,0.35)]"
          >
            {status === "submitting" ? "Sending..." : "Send Message"}
          </button>
          {feedbackMessage && (
            <p className={`text-xs ${status === "success" ? "text-accent" : "text-rose-400"}`}>
              {feedbackMessage}
            </p>
          )}
        </motion.form>

        <motion.aside
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ type: "spring", stiffness: 100, damping: 15, delay: 0.1 }}
          className="rounded-2xl border border-card-border/45 bg-surface/55 p-5"
        >
          <h3 className="text-lg font-semibold text-text">Direct Links</h3>
          <p className="mt-2 text-sm text-muted">
            I am currently based in {profile.location} and available for remote and hybrid roles.
          </p>
          <div className="mt-6 space-y-3">
            <a
              href={`mailto:${profile.email}`}
              className="focus-ring flex items-center gap-3 rounded-lg border border-card-border/45 bg-card/65 px-4 py-3 text-sm text-text transition hover:border-accent/50 hover:text-accent"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-card-border/55 bg-background/45 text-accent">
                <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" aria-hidden="true">
                  <rect x="3.2" y="5.6" width="17.6" height="12.8" rx="2.3" stroke="currentColor" strokeWidth="1.8" />
                  <path d="M4.8 7.6L12 13.1l7.2-5.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </span>
              {profile.email}
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="focus-ring flex items-center gap-3 rounded-lg border border-card-border/45 bg-card/65 px-4 py-3 text-sm text-text transition hover:border-accent/50 hover:text-accent"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-card-border/55 bg-background/45 text-accent">
                <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="currentColor" aria-hidden="true">
                  <path d="M6.8 8.7H3.8V20h3V8.7ZM5.3 3.9a1.74 1.74 0 1 0 0 3.48 1.74 1.74 0 0 0 0-3.48ZM20.2 12.9c0-3.3-1.8-4.8-4.3-4.8-2 0-2.9 1.1-3.4 1.9V8.7h-3V20h3v-5.9c0-1.6.3-3.1 2.3-3.1 2 0 2 1.9 2 3.2V20h3.1v-7.1Z" />
                </svg>
              </span>
              LinkedIn
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="focus-ring flex items-center gap-3 rounded-lg border border-card-border/45 bg-card/65 px-4 py-3 text-sm text-text transition hover:border-accent/50 hover:text-accent"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-card-border/55 bg-background/45 text-accent">
                <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="currentColor" aria-hidden="true">
                  <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.49v-1.9c-2.78.6-3.37-1.19-3.37-1.19-.46-1.16-1.11-1.47-1.11-1.47-.9-.63.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02A9.56 9.56 0 0 1 12 6.8c.85 0 1.7.12 2.49.36 1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.85-2.34 4.69-4.57 4.94.36.31.68.93.68 1.88V21c0 .27.18.59.69.49A10 10 0 0 0 12 2Z" />
                </svg>
              </span>
              GitHub
            </a>
          </div>
        </motion.aside>
      </div>
    </div>
  );
}
