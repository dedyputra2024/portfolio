import { PERSONAL_INFO } from "@/data/portfolioData";

export default function About() {
  return (
    <section id="about" className="py-14 border-t border-zinc-800/80">
      <div className="max-w-4xl mx-auto px-5 grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-4">
          <h2 className="font-mono text-xs uppercase tracking-wider text-zinc-400">
            About
          </h2>
        </div>

        <div className="md:col-span-8 space-y-4 text-sm sm:text-base text-zinc-300 leading-relaxed">
          <p>{PERSONAL_INFO.tagline}</p>
          <p className="text-zinc-400">
            I enjoy working across the stack—from designing clean TypeScript and React interfaces to building Python FastAPI backends, vector search with pgvector, and reliable relational schemas. Most of my recent work is open source on GitHub.
          </p>
        </div>
      </div>
    </section>
  );
}
