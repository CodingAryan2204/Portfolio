import { profile } from "@/data/portfolio";

// Cached at build time, so the page stays fully static.
async function Year() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-8 font-mono text-sm text-subtle sm:flex-row sm:px-8">
        <p>
          © <Year /> {profile.name}
        </p>
        <p>Built with Next.js, TypeScript, Tailwind CSS &amp; Motion</p>
      </div>
    </footer>
  );
}
