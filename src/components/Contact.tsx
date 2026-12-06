"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolioData";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    await navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <section id="contact" className="py-14 border-t border-zinc-800/80">
      <div className="max-w-4xl mx-auto px-5 grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-4">
          <h2 className="font-mono text-xs uppercase tracking-wider text-zinc-400">
            Contact
          </h2>
        </div>

        <div className="md:col-span-8 space-y-5">
          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
            Interested in working together or discussing an engineering project? Reach out directly via email.
          </p>

          <div className="flex flex-wrap items-center gap-3 text-sm">
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              aria-label={`Send an email to ${PERSONAL_INFO.email}`}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-zinc-100 text-zinc-950 font-medium hover:bg-zinc-200 transition-colors"
            >
              Email me
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={copyEmail}
              aria-label={copied ? "Email address copied to clipboard" : `Copy email address ${PERSONAL_INFO.email}`}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-zinc-800 text-zinc-300 hover:border-zinc-600 hover:text-white transition-colors font-mono text-xs"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  {PERSONAL_INFO.email}
                </>
              )}
            </button>
          </div>
          <span className="sr-only" aria-live="polite">
            {copied ? "Email address copied to clipboard." : ""}
          </span>
        </div>
      </div>
    </section>
  );
}
