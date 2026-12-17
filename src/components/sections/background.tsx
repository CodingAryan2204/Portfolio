import { ArrowUpRight, Award, GraduationCap, Users } from "lucide-react";
import { certifications, education, involvement } from "@/data/portfolio";
import { Reveal } from "../reveal";
import { Section, Serif } from "../section";

export function Background() {
  return (
    <Section
      id="education"
      index="05"
      eyebrow="Background"
      title={
        <>
          Education &amp; <Serif>beyond the classroom</Serif>.
        </>
      }
    >
      <div className="grid gap-5 lg:grid-cols-2">
        {/* Education timeline */}
        <Reveal className="rounded-2xl border border-line bg-surface/60 p-7 sm:p-8">
          <h3 className="mb-6 flex items-center gap-2.5 font-mono text-sm tracking-wider text-muted uppercase">
            <GraduationCap className="size-4 text-accent" /> Education
          </h3>
          <ol className="space-y-7">
            {education.map((e, i) => (
              <li key={e.degree} className={i > 0 ? "border-t border-line pt-7" : undefined}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <p className={i === 0 ? "text-xl font-medium text-fg" : "text-fg"}>{e.school}</p>
                  <span className="font-mono text-sm text-subtle">{e.period}</span>
                </div>
                <p className="mt-1 text-base text-muted">{e.degree}</p>
                {e.detail && <p className="mt-1 text-base text-muted">{e.detail}</p>}
                {e.score && (
                  <span className="mt-3 inline-block rounded-full bg-accent-soft px-2.5 py-1 font-mono text-sm text-accent">
                    {e.score}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </Reveal>

        {/* Leadership & volunteering */}
        <Reveal delay={0.1} className="rounded-2xl border border-line bg-surface/60 p-7 sm:p-8">
          <h3 className="mb-6 flex items-center gap-2.5 font-mono text-sm tracking-wider text-muted uppercase">
            <Users className="size-4 text-accent" /> Leadership &amp; volunteering
          </h3>
          <ul className="space-y-6">
            {involvement.map((v) => (
              <li key={v.org} className="flex gap-4">
                <span className="mt-[9px] size-1.5 shrink-0 rounded-full bg-accent/70" />
                <div>
                  <p className="text-fg">
                    {v.org} <span className="text-base text-subtle">· {v.title}</span>
                  </p>
                  <p className="mt-1 text-base leading-relaxed text-muted">{v.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Certifications — only shown once you add some */}
        {certifications.length > 0 && (
          <Reveal delay={0.15} className="rounded-2xl border border-line bg-surface/60 p-3 lg:col-span-2">
            <ul className="grid sm:grid-cols-2">
              {certifications.map((c) => {
                const inner = (
                  <>
                    <Award className="mt-0.5 size-4 shrink-0 text-subtle transition-colors group-hover:text-accent" />
                    <div className="min-w-0 flex-1">
                      <p className="text-fg">{c.title}</p>
                      <p className="text-base text-muted">{c.issuer}</p>
                    </div>
                    <span className="font-mono text-sm text-subtle">{c.year}</span>
                    {c.url && <ArrowUpRight className="size-4 text-subtle transition-colors group-hover:text-fg" />}
                  </>
                );
                const cls = "group flex items-start gap-4 rounded-xl px-4 py-4 transition-colors hover:bg-white/[0.03]";
                return (
                  <li key={c.title}>
                    {c.url ? (
                      <a href={c.url} target="_blank" rel="noopener noreferrer" className={cls}>
                        {inner}
                      </a>
                    ) : (
                      <div className={cls}>{inner}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </Reveal>
        )}
      </div>
    </Section>
  );
}
