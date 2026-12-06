import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolioData";

export default function Hero() {
  return (
    <section className="pt-16 pb-14 md:pt-24 md:pb-20">
      <div className="max-w-4xl mx-auto px-5">
        <div className="flex flex-col-reverse md:flex-row md:items-center justify-between gap-10">
          <div className="space-y-5 max-w-xl">
            <div className="font-mono text-xs text-zinc-400">
              {PERSONAL_INFO.role} · {PERSONAL_INFO.location}
            </div>

            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-100 leading-tight">
              Hi, I&apos;m {PERSONAL_INFO.name}.
            </h1>

            <p className="text-base text-zinc-400 leading-relaxed">
              {PERSONAL_INFO.bio}
            </p>

            <div className="flex flex-wrap items-center gap-5 pt-2 text-sm">
              <Link
                href="#projects"
                className="px-4 py-2 rounded-md bg-zinc-100 text-zinc-950 font-medium hover:bg-zinc-200 transition-colors"
              >
                View projects
              </Link>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-zinc-300 hover:text-white underline underline-offset-4 decoration-zinc-700 hover:decoration-zinc-400"
              >
                GitHub <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-zinc-300 hover:text-white underline underline-offset-4 decoration-zinc-700 hover:decoration-zinc-400"
              >
                LinkedIn <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="inline-flex items-center gap-1 text-zinc-300 hover:text-white underline underline-offset-4 decoration-zinc-700 hover:decoration-zinc-400"
              >
                Email
              </a>
            </div>
          </div>

          <div className="shrink-0">
            <div className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-xl overflow-hidden border border-zinc-800 bg-zinc-900">
              <Image
                src="/images/about-us.jpg"
                alt="Dedy Saputra"
                fill
                sizes="144px"
                priority
                className="object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
