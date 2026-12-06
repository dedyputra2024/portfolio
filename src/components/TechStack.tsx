import { TECH_STACK } from "@/data/portfolioData";

export default function TechStack() {
  const categories = ["Backend & AI", "Frontend", "Tools & Data"] as const;

  return (
    <section id="skills" className="py-14 border-t border-zinc-800/80">
      <div className="max-w-4xl mx-auto px-5 grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-4">
          <h2 className="font-mono text-xs uppercase tracking-wider text-zinc-400">
            Skills
          </h2>
        </div>

        <div className="md:col-span-8 space-y-6">
          {categories.map((cat) => {
            const items = TECH_STACK.filter((item) => item.category === cat);
            return (
              <div key={cat} className="space-y-2">
                <h3 className="text-xs font-medium text-zinc-300">{cat}</h3>
                <div className="flex flex-wrap gap-2">
                  {items.map((tech) => (
                    <span
                      key={tech.name}
                      className="px-2.5 py-1 rounded text-xs font-mono bg-zinc-900 text-zinc-300 border border-zinc-800"
                    >
                      {tech.name}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
