"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { profile } from "@/data/portfolio";
import { GithubIcon, LinkedinIcon } from "../icons";
import { Reveal } from "../reveal";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section id="contact" className="mx-auto w-full max-w-6xl px-5 py-24 sm:px-8 md:py-32">
      <Reveal className="relative overflow-hidden rounded-3xl border border-line bg-surface/60 px-6 py-16 text-center sm:px-12 md:py-24">
        <div
          aria-hidden
          className="absolute inset-x-0 -top-40 mx-auto h-80 w-[640px] max-w-full rounded-full bg-[radial-gradient(closest-side,rgb(127_209_191/0.12),transparent)] blur-2xl"
        />
        <p className="relative mb-4 flex items-center justify-center gap-3 font-mono text-sm tracking-wider text-muted uppercase">
          <span className="text-accent">06</span>
          <span className="h-px w-8 bg-line-strong" />
          Contact
        </p>
        <h2 className="relative mx-auto max-w-2xl text-4xl font-medium tracking-tight text-balance text-fg sm:text-5xl md:text-6xl">
          Let&apos;s build something <span className="font-serif font-normal italic text-accent">together</span>.
        </h2>
        <p className="relative mx-auto mt-6 max-w-lg leading-relaxed text-pretty text-muted">
          I&apos;m open to internships, full-time roles and freelance projects. My inbox is always open — I usually
          reply within a day.
        </p>

        <div className="relative mt-10 flex flex-wrap items-center justify-center gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="group inline-flex items-center gap-2 rounded-full bg-fg px-6 py-3 text-base font-medium text-bg transition-transform hover:-translate-y-0.5"
          >
            <Mail className="size-4" /> Say hello
          </a>
          <button
            onClick={copy}
            className="inline-flex min-w-[220px] items-center justify-center gap-2 rounded-full border border-line-strong px-5 py-3 font-mono text-base text-muted transition-colors hover:bg-white/[0.04] hover:text-fg"
          >
            <AnimatePresence mode="wait" initial={false}>
              {copied ? (
                <motion.span key="ok" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} className="inline-flex items-center gap-2 text-accent">
                  <Check className="size-4" /> Copied to clipboard
                </motion.span>
              ) : (
                <motion.span key="copy" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} className="inline-flex items-center gap-2">
                  <Copy className="size-4" /> {profile.email}
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>

        <div className="relative mt-10 flex items-center justify-center gap-6 text-base">
          <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-muted transition-colors hover:text-fg">
            <LinkedinIcon className="size-4" /> LinkedIn <ArrowUpRight className="size-3.5" />
          </a>
          <a href={profile.socials.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-muted transition-colors hover:text-fg">
            <GithubIcon className="size-4" /> GitHub <ArrowUpRight className="size-3.5" />
          </a>
        </div>
      </Reveal>
    </section>
  );
}
