import { ArrowUpRight } from "lucide-react";
import { experience } from "@/data/portfolio";
import { Reveal } from "../reveal";
import { Section, Serif, Tag } from "../section";

export function Experience() {
  return (
    <Section
      id="experience"
      index="02"
      eyebrow="Experience"
      title={
        <>
          Where I&apos;ve <Serif>learned</Serif> the most.
        </>
      }
    >
      <ol className="relative border-l border-line md:ml-[11.5rem]">
        {experience.map((job, i) => (
          <li key={i} className="relative pb-14 pl-8 last:pb-0 md:pl-12">
            <span className="absolute top-1.5 -left-[5px] size-2.5 rounded-full border-2 border-bg bg-accent ring-4 ring-accent-soft" />
            <p className="mb-2 font-mono text-sm text-subtle md:absolute md:top-1 md:-left-[11.5rem] md:w-40 md:text-right">
              {job.period}
            </p>
            <Reveal delay={i * 0.05}>
              <h3 className="text-xl font-medium text-fg">
                {job.role} <span className="text-muted">· {job.company}</span>
              </h3>
              {job.location && <p className="mt-1 text-base text-subtle">{job.location}</p>}
              <p className="mt-4 max-w-2xl leading-relaxed text-muted">{job.summary}</p>
              <ul className="mt-4 max-w-2xl space-y-2">
                {job.highlights.map((h) => (
                  <li key={h} className="flex gap-3 text-base leading-relaxed text-muted">
                    <span className="mt-[11px] size-1 shrink-0 rounded-full bg-accent/70" />
                    {h}
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap items-center gap-2">
                {job.stack.map((s) => (
                  <Tag key={s}>{s}</Tag>
                ))}
                {job.link && (
                  <a
                    href={job.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-2 inline-flex items-center gap-1 text-base text-fg transition-colors hover:text-accent"
                  >
                    {job.link.label} <ArrowUpRight className="size-3.5" />
                  </a>
                )}
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
