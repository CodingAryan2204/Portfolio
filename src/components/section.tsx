import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";

type SectionProps = {
  id: string;
  index: string;
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  className?: string;
  children: React.ReactNode;
};

export function Section({ id, index, eyebrow, title, description, className, children }: SectionProps) {
  return (
    <section id={id} className={cn("mx-auto w-full max-w-6xl px-5 py-24 sm:px-8 md:py-32", className)}>
      <Reveal className="mb-14 max-w-2xl">
        <p className="mb-4 flex items-center gap-3 font-mono text-sm tracking-wider text-muted uppercase">
          <span className="text-accent">{index}</span>
          <span className="h-px w-8 bg-line-strong" />
          {eyebrow}
        </p>
        <h2 className="text-3xl font-medium tracking-tight text-balance text-fg sm:text-4xl md:text-5xl">{title}</h2>
        {description && <p className="mt-5 text-lg leading-relaxed text-pretty text-muted">{description}</p>}
      </Reveal>
      {children}
    </section>
  );
}

/** Italic serif accent used inside headings. */
export function Serif({ children }: { children: React.ReactNode }) {
  return <span className="font-serif text-[1.08em] font-normal italic text-accent">{children}</span>;
}

export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full border border-line bg-white/[0.02] px-2.5 py-1 font-mono text-sm text-muted">
      {children}
    </span>
  );
}
