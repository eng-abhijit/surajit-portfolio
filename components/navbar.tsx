"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { profile } from "@/data/portfolio";
import { ThemeToggle } from "./theme-toggle";

const navLinks = [
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Achievement", href: "#achievement" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" }
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-card-border/45 bg-background/75 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <a href="#home" className="focus-ring text-sm font-medium tracking-wide text-text">
          {profile.name}
        </a>

        <nav className="hidden items-center gap-4 lg:gap-6 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="focus-ring text-sm text-muted transition hover:text-text"
            >
              {link.label}
            </a>
          ))}
          <ThemeToggle />
          <a
            href={profile.resumePath}
            download
            className="focus-ring rounded-full border border-accent/30 bg-accent/10 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-accent transition hover:scale-[1.03] hover:bg-accent/20"
          >
            Resume
          </a>
        </nav>

        <button
          type="button"
          className="focus-ring theme-outline inline-flex items-center rounded-md border px-3 py-2 text-xs text-text md:hidden"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          Menu
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="border-t border-card-border/45 bg-surface/90 px-4 py-4 md:hidden"
          >
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="focus-ring block rounded-md px-3 py-3 text-sm text-muted transition hover:bg-card/70 hover:text-text"
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="px-1 py-1">
                <ThemeToggle />
              </li>
              <li>
                <a
                  href={profile.resumePath}
                  download
                  className="focus-ring block rounded-md border border-accent/30 bg-accent/10 px-3 py-3 text-sm text-accent"
                  onClick={() => setOpen(false)}
                >
                  Download Resume
                </a>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
