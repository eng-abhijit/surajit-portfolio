"use client";

import { motion } from "framer-motion";
import { experience } from "@/data/portfolio";
import { SectionHeading } from "./section-heading";

export function ExperienceTimeline() {
  return (
    <div className="section-shell">
      <SectionHeading
        eyebrow="Career Journey"
        title="Experience Timeline"
        description="A progression focused on automation quality, API validation, and modern AI-powered testing workflows."
      />

      <div className="relative space-y-6 before:absolute before:left-[11px] before:top-1 before:h-[calc(100%-8px)] before:w-px before:bg-card-border/45 sm:before:left-1/2">
        {experience.map((item, index) => (
          <motion.article
            key={item.role + item.company}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ type: "spring", stiffness: 100, damping: 15, delay: index * 0.08 }}
            className="relative pl-8 sm:grid sm:grid-cols-2 sm:gap-6 sm:pl-0"
          >
            <span className="absolute left-0 top-2 h-6 w-6 rounded-full border border-accent/50 bg-surface shadow-[0_0_0_6px_rgba(102,227,255,0.12)] sm:left-[calc(50%-12px)]" />

            <div className={`mb-4 sm:mb-0 ${index % 2 === 0 ? "sm:pr-12" : "sm:col-start-2 sm:pl-12"}`}>
              <p className="text-xs uppercase tracking-[0.2em] text-accent">{item.duration}</p>
              <h3 className="mt-2 text-lg font-semibold text-text">{item.role}</h3>
              <p className="text-sm text-muted">{item.company}</p>
            </div>

            <ul className={`space-y-2 text-sm text-muted ${index % 2 === 0 ? "sm:col-start-2 sm:pl-12" : "sm:pr-12"}`}>
              {item.highlights.map((point) => (
                <li key={point} className="glass rounded-lg p-3 leading-relaxed">
                  {point}
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
