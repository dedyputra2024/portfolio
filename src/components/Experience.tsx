import { EDUCATION, EXPERIENCES, type Experience as TimelineItem } from "@/data/portfolioData";

function TimelineSection({
  id,
  title,
  items,
}: {
  id: string;
  title: string;
  items: TimelineItem[];
}) {
  return (
    <section id={id} className="py-14 border-t border-zinc-800/80">
      <div className="max-w-4xl mx-auto px-5 grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-4">
          <h2 className="font-mono text-xs uppercase tracking-wider text-zinc-400">
            {title}
          </h2>
        </div>

        <div className="md:col-span-8 divide-y divide-zinc-800/80">
          {items.map((item, idx) => (
            <div key={idx} className="py-5 first:pt-0 last:pb-0 space-y-1.5">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <h3 className="text-sm font-medium text-zinc-100">
                  {item.role} · <span className="text-zinc-400 font-normal">{item.company}</span>
                </h3>
                <span className="font-mono text-xs text-zinc-500 shrink-0">
                  {item.period}
                </span>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed">
                {item.description}
              </p>
              <div className="flex flex-wrap gap-2 pt-1 font-mono text-[11px] text-zinc-500">
                {item.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Experience() {
  return (
    <>
      <TimelineSection id="experience" title="Experience" items={EXPERIENCES} />
      <TimelineSection id="education" title="Education" items={EDUCATION} />
    </>
  );
}
