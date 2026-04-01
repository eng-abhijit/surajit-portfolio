"use client";

import { motion } from "framer-motion";
import { skills } from "@/data/portfolio";
import { SectionHeading } from "./section-heading";

type SkillColumnProps = {
  title: string;
  values: string[];
};

function SkillColumn({ title, values }: SkillColumnProps) {
  return (
    <div className="glass rounded-2xl p-4 sm:p-5">
      <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-accent">{title}</h3>
      <div className="flex flex-wrap gap-2">
        {values.map((value) => (
          <span
            key={value}
            className="rounded-full border border-card-border/45 bg-card/65 px-3 py-1 text-xs text-text"
          >
            {value}
          </span>
        ))}
      </div>
    </div>
  );
}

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

export function SkillsSection() {
  const ticker = [...skills.tools, ...skills.frameworks, ...skills.languages];

  return (
    <div className="section-shell">
      <SectionHeading
        eyebrow="Capabilities"
        title="Skills"
        description="A practical stack built for modern test engineering, from browser automation to AI output evaluation."
      />

      <div className="mb-6 overflow-hidden rounded-xl border border-card-border/45 bg-card/35 py-3">
        <div className="animate-scroll-tag flex w-[200%] gap-3 px-3">
          {[...ticker, ...ticker].map((item, index) => (
            <span
              key={`${item}-${index}`}
              className="whitespace-nowrap rounded-full border border-accent/20 bg-accent/10 px-3 py-1 text-xs text-accent"
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      <motion.div
        className="grid gap-4 md:grid-cols-3"
        variants={gridReveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.15 }}
      >
        <motion.div variants={cardReveal}>
          <SkillColumn title="Languages" values={skills.languages} />
        </motion.div>
        <motion.div variants={cardReveal}>
          <SkillColumn title="Frameworks" values={skills.frameworks} />
        </motion.div>
        <motion.div variants={cardReveal}>
          <SkillColumn title="Tools" values={skills.tools} />
        </motion.div>
      </motion.div>
    </div>
  );
}
