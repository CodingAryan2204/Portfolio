"use client";

import { motion, useMotionTemplate, useMotionValue, useSpring } from "motion/react";
import { ArrowDown, ArrowUpRight, FileText, MapPin } from "lucide-react";
import { profile } from "@/data/portfolio";
import { GithubIcon, LinkedinIcon } from "../icons";

const ease = [0.22, 1, 0.36, 1] as const;
const item = {
  hidden: { opacity: 0, y: 20, filter: "blur(8px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8, ease } },
};

export function Hero() {
  // Soft glow that trails the cursor across the hero.
  const mx = useMotionValue(-400);
  const my = useMotionValue(-400);
  const x = useSpring(mx, { stiffness: 80, damping: 20 });
  const y = useSpring(my, { stiffness: 80, damping: 20 });
  const glow = useMotionTemplate`radial-gradient(500px circle at ${x}px ${y}px, rgb(127 209 191 / 0.07), transparent 70%)`;

  const [first, ...rest] = profile.name.split(" ");

  return (
    <section
      id="top"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set(e.clientX - r.left);
        my.set(e.clientY - r.top);
      }}
      className="relative isolate flex min-h-dvh items-center overflow-hidden"
    >
      {/* Background layers */}
      <div aria-hidden className="bg-grid absolute inset-0 -z-10" />
      <motion.div aria-hidden className="absolute inset-0 -z-10" style={{ background: glow }} />
      <motion.div
        aria-hidden
        className="absolute -top-40 left-1/2 -z-10 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(127_209_191/0.10),transparent)] blur-2xl"
        animate={{ scale: [1, 1.08, 1], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="absolute right-[-10%] bottom-[-20%] -z-10 h-[420px] w-[520px] rounded-full bg-[radial-gradient(closest-side,rgb(120_140_220/0.08),transparent)] blur-2xl"
        animate={{ x: [0, -40, 0], y: [0, -20, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="mx-auto w-full max-w-6xl px-5 pt-28 pb-20 sm:px-8"
        initial="hidden"
        animate="show"
        variants={{ show: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } } }}
      >
        {profile.available && (
          <motion.div variants={item} className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/60 px-3.5 py-1.5 text-sm text-muted backdrop-blur">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-accent" />
            </span>
            Available for internships &amp; full-time roles
          </motion.div>
        )}

        <motion.p variants={item} className="mb-4 font-mono text-base text-muted">
          Hi, I&apos;m
        </motion.p>

        <motion.h1
          variants={item}
          className="text-5xl leading-[0.95] font-medium tracking-tighter text-fg sm:text-7xl md:text-8xl"
        >
          {first} <span className="font-serif font-normal italic text-accent">{rest.join(" ")}</span>
        </motion.h1>

        <motion.p variants={item} className="mt-8 max-w-2xl text-xl leading-snug text-balance text-fg/90 sm:text-2xl">
          {profile.role}. {profile.headline}
        </motion.p>

        <motion.p variants={item} className="mt-5 max-w-xl leading-relaxed text-pretty text-muted">
          {profile.intro}
        </motion.p>

        <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-3">
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 rounded-full bg-fg px-5 py-3 text-base font-medium text-bg transition-transform hover:-translate-y-0.5"
          >
            View my work
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <a
            href={profile.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-3 text-base text-fg transition-colors hover:bg-white/[0.04]"
          >
            <FileText className="size-4" /> Resume
          </a>
          <div className="ml-1 flex items-center gap-1">
            <SocialLink href={profile.socials.github} label="GitHub">
              <GithubIcon className="size-[18px]" />
            </SocialLink>
            <SocialLink href={profile.socials.linkedin} label="LinkedIn">
              <LinkedinIcon className="size-[18px]" />
            </SocialLink>
          </div>
        </motion.div>

        <motion.div variants={item} className="mt-16 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-sm text-subtle">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="size-3.5" /> {profile.location}
          </span>
          <span className="hidden sm:inline">
            Press <kbd className="rounded border border-line bg-surface px-1.5 py-0.5 text-muted">Ctrl</kbd>{" "}
            <kbd className="rounded border border-line bg-surface px-1.5 py-0.5 text-muted">K</kbd> to navigate
          </span>
        </motion.div>
      </motion.div>

      <motion.a
        href="#about"
        aria-label="Scroll to about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-subtle transition-colors hover:text-fg"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <ArrowDown className="size-5" />
      </motion.a>
    </section>
  );
}

function SocialLink({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="grid size-11 place-items-center rounded-full text-muted transition-colors hover:bg-white/[0.04] hover:text-fg"
    >
      {children}
    </a>
  );
}
