import Image from "next/image";
import { PROJECTS, type Project } from "@/data/portfolioData";
import { ArrowUpRight } from "lucide-react";

export default function Projects({ projects = PROJECTS }: { projects?: Project[] }) {
  return (
    <section id="projects" className="py-14 border-t border-zinc-800/80">
      <div className="max-w-4xl mx-auto px-5 space-y-8">
        <div>
          <h2 className="font-mono text-xs uppercase tracking-wider text-zinc-400">
            Projects
          </h2>
        </div>

        {projects.length === 0 ? (
          <div className="rounded-lg border border-dashed border-zinc-800 bg-zinc-950/40 p-6 text-xs font-mono text-zinc-400">
            Projects are currently being updated. New work will be published here soon.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {projects.map((project) => (
            <article
              key={project.id}
              className="rounded-lg border border-zinc-800 bg-zinc-950/60 overflow-hidden flex flex-col justify-between hover:border-zinc-700 transition-colors"
            >
              <div>
                {project.image && (
                  <div className="relative aspect-[16/9] bg-zinc-900 border-b border-zinc-800">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 420px"
                      className="object-cover object-top"
                    />
                  </div>
                )}

                <div className="p-4 space-y-2">
                  <h3 className="text-sm font-semibold text-zinc-100">
                    {project.title}
                  </h3>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>

              <div className="px-4 pb-4 pt-2 space-y-3">
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded text-[11px] font-mono bg-zinc-900 text-zinc-400 border border-zinc-800"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="pt-2.5 border-t border-zinc-800/80 flex items-center gap-4 text-xs font-mono">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`View ${project.title} source code on GitHub (opens in a new tab)`}
                      className="inline-flex items-center gap-1 text-zinc-300 hover:text-white underline underline-offset-4 decoration-zinc-700"
                    >
                      GitHub <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                    </a>
                  )}
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open ${project.title} live demo (opens in a new tab)`}
                      className="inline-flex items-center gap-1 text-zinc-300 hover:text-white underline underline-offset-4 decoration-zinc-700"
                    >
                      Live Demo <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
          </div>
        )}
      </div>
    </section>
  );
}
