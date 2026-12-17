"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { Command as CommandIcon } from "lucide-react";
import { navLinks, profile } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { OPEN_COMMAND_MENU } from "./command-menu";

export function Navbar() {
  const [active, setActive] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));

  // Highlight the section currently in the middle of the viewport.
  useEffect(() => {
    const ids = navLinks.map((l) => l.href.slice(1));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(`#${entry.target.id}`);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const initials = profile.name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* reading progress */}
      <motion.div className="h-px origin-left bg-accent/60" style={{ scaleX: scrollYProgress }} />

      <div
        className={cn(
          "mx-auto mt-3 flex max-w-6xl items-center justify-between gap-4 px-5 transition-all duration-500 sm:px-8",
        )}
      >
        <a
          href="#top"
          className="grid size-9 place-items-center rounded-full border border-line bg-surface/70 font-mono text-sm text-fg backdrop-blur-md transition-colors hover:border-accent/50"
          aria-label="Back to top"
        >
          {initials}
        </a>

        <nav
          className={cn(
            "hidden items-center gap-1 rounded-full border px-1.5 py-1.5 backdrop-blur-md transition-all duration-500 md:flex",
            scrolled ? "border-line-strong bg-surface/80 shadow-lg shadow-black/30" : "border-line bg-surface/40",
          )}
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={cn(
                "relative rounded-full px-4 py-1.5 text-base transition-colors",
                active === link.href ? "text-fg" : "text-muted hover:text-fg",
              )}
            >
              {active === link.href && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-full bg-white/[0.06]"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                />
              )}
              <span className="relative">{link.label}</span>
            </a>
          ))}
        </nav>

        <button
          onClick={() => window.dispatchEvent(new Event(OPEN_COMMAND_MENU))}
          className="flex items-center gap-2 rounded-full border border-line bg-surface/70 px-3 py-2 text-sm text-muted backdrop-blur-md transition-colors hover:border-line-strong hover:text-fg"
          aria-label="Open command menu"
        >
          <CommandIcon className="size-3.5" />
          <span className="font-mono">K</span>
          <span className="md:hidden">Menu</span>
        </button>
      </div>
    </header>
  );
}
