"use client";

import { useEffect, useState } from "react";
import { Command } from "cmdk";
import { useLenis } from "lenis/react";
import { ArrowUpRight, Copy, FileText, Hash, Mail } from "lucide-react";
import { navLinks, profile } from "@/data/portfolio";
import { GithubIcon, LinkedinIcon } from "./icons";

export const OPEN_COMMAND_MENU = "open-command-menu";

/** ⌘K / Ctrl+K palette for keyboard navigation and quick actions. */
export function CommandMenu() {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_COMMAND_MENU, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_COMMAND_MENU, onOpen);
    };
  }, []);

  const run = (fn: () => void) => {
    setOpen(false);
    fn();
  };

  const goTo = (hash: string) => {
    if (lenis) lenis.scrollTo(hash, { offset: -80 });
    else document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
  };

  const itemClass =
    "flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-base text-muted transition-colors";

  return (
    <Command.Dialog
      open={open}
      onOpenChange={setOpen}
      label="Command menu"
      className="overflow-hidden rounded-2xl border border-line-strong bg-surface shadow-2xl shadow-black/60"
    >
      <Command.Input
        placeholder="Type a command or search…"
        className="w-full border-b border-line bg-transparent px-4 py-4 text-base text-fg outline-none placeholder:text-subtle"
      />
      <Command.List className="max-h-[360px] overflow-y-auto p-2">
        <Command.Empty className="px-3 py-6 text-center text-base text-subtle">No results.</Command.Empty>

        <Command.Group heading="Navigate">
          {[{ label: "Home", href: "#top" }, ...navLinks].map((l) => (
            <Command.Item key={l.href} className={itemClass} onSelect={() => run(() => goTo(l.href))}>
              <Hash className="size-4" /> {l.label}
            </Command.Item>
          ))}
        </Command.Group>

        <Command.Group heading="Actions">
          <Command.Item
            className={itemClass}
            onSelect={() =>
              navigator.clipboard.writeText(profile.email).then(() => {
                setCopied(true);
                setTimeout(() => {
                  setCopied(false);
                  setOpen(false);
                }, 900);
              })
            }
          >
            <Copy className="size-4" /> {copied ? "Copied!" : "Copy email address"}
          </Command.Item>
          <Command.Item className={itemClass} onSelect={() => run(() => (window.location.href = `mailto:${profile.email}`))}>
            <Mail className="size-4" /> Send an email
          </Command.Item>
          <Command.Item className={itemClass} onSelect={() => run(() => window.open(profile.resume, "_blank"))}>
            <FileText className="size-4" /> View resume
          </Command.Item>
        </Command.Group>

        <Command.Group heading="Socials">
          <Command.Item className={itemClass} onSelect={() => run(() => window.open(profile.socials.github, "_blank"))}>
            <GithubIcon className="size-4" /> GitHub <ArrowUpRight className="ml-auto size-3.5" />
          </Command.Item>
          <Command.Item className={itemClass} onSelect={() => run(() => window.open(profile.socials.linkedin, "_blank"))}>
            <LinkedinIcon className="size-4" /> LinkedIn <ArrowUpRight className="ml-auto size-3.5" />
          </Command.Item>
        </Command.Group>
      </Command.List>
      <div className="flex items-center justify-between border-t border-line px-4 py-2.5 font-mono text-sm text-subtle">
        <span>↑↓ to navigate · ↵ to select</span>
        <span>esc to close</span>
      </div>
    </Command.Dialog>
  );
}
