"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { profile } from "@/data/portfolio";

export function HeroSection() {
  const infoItems = [
    {
      key: "location",
      value: profile.location,
      icon: (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
          <path
            d="M12 21s6-5.4 6-10a6 6 0 1 0-12 0c0 4.6 6 10 6 10Z"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="11" r="2.3" stroke="currentColor" strokeWidth="1.7" />
        </svg>
      )
    },
    {
      key: "email",
      value: profile.email,
      icon: (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
          <rect x="3.5" y="6.5" width="17" height="11" rx="2" stroke="currentColor" strokeWidth="1.7" />
          <path d="M4.5 8l7.5 6 7.5-6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      )
    },
    {
      key: "phone",
      value: profile.phone,
      icon: (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
          <path
            d="M7.1 4.7a1.7 1.7 0 0 1 2.4 0l1.3 1.3a1.7 1.7 0 0 1 0 2.4L9.7 9.5a12.3 12.3 0 0 0 4.8 4.8l1.1-1.1a1.7 1.7 0 0 1 2.4 0l1.3 1.3a1.7 1.7 0 0 1 0 2.4l-1 1c-.8.8-2 1.1-3.1.7-3.3-1.1-6.8-4.6-7.9-7.9-.4-1.1-.1-2.3.7-3.1l1-1Z"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
        </svg>
      )
    }
  ];

  return (
    <section id="home" className="relative overflow-hidden pt-16 sm:pt-24">
      <div className="section-shell relative">
        <div className="grid gap-8 md:grid-cols-[220px,1fr] md:items-center lg:grid-cols-[280px,1fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="hero-photo-frame relative mx-auto h-44 w-44 overflow-hidden rounded-3xl border border-card-border/50 bg-card/75 sm:h-52 sm:w-52 md:rounded-full lg:h-64 lg:w-64"
          >
            <Image
              src={profile.photoPath}
              alt={`${profile.name} profile photo`}
              fill
              priority
              sizes="(max-width: 640px) 176px, (max-width: 1024px) 208px, 256px"
              className="object-cover object-center"
            />
          </motion.div>

          <div>
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="mb-4 inline-flex rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-accent"
            >
              {profile.title}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="max-w-4xl text-3xl font-semibold leading-tight text-text sm:text-5xl"
            >
              {profile.headline}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-5 max-w-3xl text-sm leading-relaxed text-muted sm:text-lg"
            >
              {profile.summary}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <a
                href={profile.resumePath}
                download
                className="focus-ring rounded-full bg-text px-6 py-3 text-sm font-semibold text-background transition hover:scale-[1.02]"
              >
                Download Resume
              </a>
              <a
                href="#contact"
                className="focus-ring rounded-full border border-card-border/65 bg-background/20 px-6 py-3 text-sm text-text transition hover:scale-[1.02] hover:border-accent/50 hover:text-accent"
              >
                Let&apos;s Connect
              </a>
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.5 }}
          className="mt-10 grid gap-3 text-xs text-muted sm:grid-cols-3 sm:text-sm"
        >
          {infoItems.map((item) => (
            <p key={item.key} className="glass flex items-center gap-2 rounded-xl px-4 py-3" aria-label={item.key}>
              <span className="text-accent">{item.icon}</span>
              <span>{item.value}</span>
            </p>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
