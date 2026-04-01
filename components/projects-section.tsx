"use client";

import { motion } from "framer-motion";
import { projects } from "@/data/portfolio";
import { SectionHeading } from "./section-heading";

const gridReveal = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.14
    }
  }
};

const cardReveal = {
  hidden: { opacity: 0, y: 28 },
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

export function ProjectsSection() {
  return (
    <div className="section-shell">
      <SectionHeading
        eyebrow="Execution"
        title="Featured Projects"
        description="Selected projects from enterprise QA, API validation, and AI-evaluation initiatives."
      />

      <motion.div
        className="grid gap-4 sm:grid-cols-2"
        variants={gridReveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.15 }}
      >
        {projects.map((project) => (
          <motion.article
            key={project.name}
            variants={cardReveal}
            whileHover={{ y: -6, scale: 1.01 }}
            className="group relative overflow-hidden rounded-2xl border border-card-border/45 bg-gradient-to-b from-card/85 to-surface/45 p-5"
          >
            <div className="pointer-events-none absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(102,227,255,0.18),_transparent_45%)]" />
            </div>

            <h3 className="relative text-lg font-semibold text-text">{project.name}</h3>
            <p className="relative mt-3 text-sm leading-relaxed text-muted">{project.description}</p>
            <p className="relative mt-4 text-xs uppercase tracking-[0.16em] text-accent">{project.impact}</p>

            <div className="relative mt-5 flex flex-wrap gap-2">
              {project.stack.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-card-border/45 bg-card/65 px-3 py-1 text-[11px] text-text"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </motion.div>
    </div>
  );
}
