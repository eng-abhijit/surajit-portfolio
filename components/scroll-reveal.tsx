"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type ScrollRevealProps = {
  children: ReactNode;
  className?: string;
  id?: string;
  delay?: number;
};

export function ScrollReveal({
  children,
  className,
  id,
  delay = 0
}: ScrollRevealProps) {
  return (
    <motion.section
      id={id}
      className={className}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.15 }}
      transition={{ type: "spring", stiffness: 100, damping: 15, delay }}
    >
      {children}
    </motion.section>
  );
}
