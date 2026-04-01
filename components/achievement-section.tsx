"use client";

import { motion } from "framer-motion";
import { achievements } from "@/data/portfolio";
import { SectionHeading } from "./section-heading";

const listReveal = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.16
    }
  }
};

const itemReveal = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 15
    }
  }
};

export function AchievementSection() {
  return (
    <div className="section-shell">
      <SectionHeading
        eyebrow="Milestones"
        title="ACHIEVEMENT"
        description="Recognition highlights from my quality engineering journey."
      />

      <motion.div
        className="grid gap-4 sm:grid-cols-2"
        variants={listReveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.15 }}
      >
        {achievements.map((achievement) => (
          <motion.article
            key={achievement}
            variants={itemReveal}
            className="glass flex items-start gap-3 rounded-2xl p-5"
          >
            <span className="mt-0.5 inline-flex h-6 w-6 flex-none items-center justify-center rounded-full border border-accent/40 bg-accent/15 text-accent">
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" aria-hidden="true">
                <path
                  d="M7 3.5h10v2.4a5 5 0 0 1-2.5 4.3L12 11.7l-2.5-1.5A5 5 0 0 1 7 5.9V3.5Z"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinejoin="round"
                />
                <path
                  d="M8.6 18.3h6.8M12 11.8v6.5M9.8 20.5h4.4"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <p className="text-sm leading-relaxed text-text">{achievement}</p>
          </motion.article>
        ))}
      </motion.div>
    </div>
  );
}
