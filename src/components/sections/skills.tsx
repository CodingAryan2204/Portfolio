import { skills } from "@/data/portfolio";
import { Reveal } from "../reveal";
import { Section, Serif } from "../section";

export function Skills() {
  const all = skills.flatMap((g) => g.items);

  return (
    <Section
      id="skills"
      index="04"
      eyebrow="Toolkit"
      title={
        <>
          Tools I <Serif>reach for</Serif>.
        </>
      }
    >
      {/* slow, endless marquee of every skill */}
      <Reveal className="relative mb-12 overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]">
        <div className="flex w-max animate-[marquee_40s_linear_infinite] gap-10 hover:[animation-play-state:paused]">
          {[...all, ...all].map((s, i) => (
            <span key={i} className="font-serif text-3xl whitespace-nowrap text-subtle italic transition-colors hover:text-fg">
              {s}
            </span>
          ))}
        </div>
      </Reveal>

      <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((group, i) => (
          <Reveal key={group.title} delay={(i % 3) * 0.06} className="bg-bg p-7">
            <h3 className="font-mono text-sm tracking-wider text-accent uppercase">{group.title}</h3>
            <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
              {group.items.map((s) => (
                <li key={s} className="text-base text-muted">
                  {s}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
