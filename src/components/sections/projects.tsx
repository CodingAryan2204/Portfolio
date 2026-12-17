import { ArrowUpRight } from "lucide-react";
import { projects, profile } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { GithubIcon } from "../icons";
import { Reveal } from "../reveal";
import { Section, Serif, Tag } from "../section";
import { SpotlightCard } from "../spotlight-card";

/** True for the last regular card when it would otherwise sit alone at half width. */
function isLoneCard(index: number) {
  const regular = projects.filter((p) => !p.featured);
  return regular.length % 2 === 1 && projects[index] === regular[regular.length - 1];
}

export function Projects() {
  return (
    <Section
      id="projects"
      index="03"
      eyebrow="Selected work"
      title={
        <>
          Things I&apos;ve <Serif>built</Serif>.
        </>
      }
      description="Quantum machine learning and Web3 — projects I built end to end, from research to a working demo."
    >
      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={(i % 2) * 0.08} className={cn((p.featured || isLoneCard(i)) && "md:col-span-2")}>
            <SpotlightCard className="h-full">
              <article className={cn("flex h-full flex-col p-7 sm:p-8", p.featured && "md:p-10")}>
                <div className="flex items-center justify-between gap-4 font-mono text-sm text-subtle">
                  <span className="flex items-center gap-2">
                    <span className="text-accent">{String(i + 1).padStart(2, "0")}</span>
                    {p.category}
                    {p.featured && (
                      <span className="rounded-full bg-accent-soft px-2 py-0.5 text-accent">Featured</span>
                    )}
                  </span>
                  <span>{p.year}</span>
                </div>

                <h3 className={cn("mt-6 font-medium tracking-tight text-fg", p.featured ? "text-3xl" : "text-2xl")}>
                  {p.title}
                </h3>
                <p className={cn("mt-3 leading-relaxed text-pretty text-muted", p.featured && "max-w-2xl")}>
                  {p.description}
                </p>

                {p.highlights && (
                  <ul className="mt-4 space-y-1.5">
                    {p.highlights.map((h) => (
                      <li key={h} className="flex gap-3 text-base text-muted">
                        <span className="mt-[11px] size-1 shrink-0 rounded-full bg-accent/70" />
                        {h}
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-auto pt-7">
                  <div className="flex flex-wrap gap-2">
                    {p.stack.map((s) => (
                      <Tag key={s}>{s}</Tag>
                    ))}
                  </div>
                  {(p.github || p.live) && (
                    <div className="mt-6 flex items-center gap-5 border-t border-line pt-5 text-base">
                      {p.live && (
                        <a href={p.live} target="_blank" rel="noopener noreferrer" className="group/l inline-flex items-center gap-1.5 text-fg">
                          Live site
                          <ArrowUpRight className="size-4 text-muted transition-transform group-hover/l:translate-x-0.5 group-hover/l:-translate-y-0.5 group-hover/l:text-accent" />
                        </a>
                      )}
                      {p.github && (
                        <a href={p.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-fg">
                          <GithubIcon className="size-4" /> Source
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </article>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-10 text-center">
        <a
          href={profile.socials.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-base text-muted transition-colors hover:text-fg"
        >
          More on GitHub <ArrowUpRight className="size-4" />
        </a>
      </Reveal>
    </Section>
  );
}
