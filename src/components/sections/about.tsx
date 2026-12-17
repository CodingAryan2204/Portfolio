import { profile } from "@/data/portfolio";
import { Reveal } from "../reveal";
import { Section, Serif } from "../section";

export function About() {
  return (
    <Section
      id="about"
      index="01"
      eyebrow="About"
      title={
        <>
          Curious by nature, <Serif>careful</Serif> by habit.
        </>
      }
    >
      <div className="grid gap-12 md:grid-cols-[1.5fr_1fr] md:gap-16">
        <div className="space-y-5 text-lg leading-relaxed text-pretty text-muted">
          {profile.about.map((p, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <p>{p}</p>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15}>
          <dl className="grid grid-cols-3 divide-x divide-line overflow-hidden rounded-2xl border border-line bg-surface/60 md:grid-cols-1 md:divide-x-0 md:divide-y">
            {profile.stats.map((s) => (
              <div key={s.label} className="px-5 py-6 md:px-7">
                <dt className="font-mono text-sm tracking-wider text-subtle uppercase">{s.label}</dt>
                <dd className="mt-2 text-3xl font-medium tracking-tight text-fg md:text-4xl">{s.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  );
}
