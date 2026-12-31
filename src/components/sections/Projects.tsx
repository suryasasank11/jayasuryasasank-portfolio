"use client";

import { ArrowRight, Github } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { cardMeta } from "@/data/projectCards";
import { categories, projects } from "@/data/projects";
import type { Category } from "@/data/types";
import { cn } from "@/lib/utils";

const spanClass: Record<number, string> = {
  3: "lg:col-span-3", 4: "lg:col-span-4", 5: "lg:col-span-5", 6: "lg:col-span-6", 7: "lg:col-span-7", 12: "lg:col-span-12",
};

export default function Projects() {
  const [active, setActive] = useState<Category | "All">("All");
  const shown = active === "All" ? projects : projects.filter((p) => p.categories.includes(active));

  return (
    <Section
      id="projects"
      eyebrow="~/projects $ ls --with-evidence"
      title={<>Projects, with their <span className="grad-text">real status</span></>}
      sub="Every card shows what the project is, where it stands, and one measured result where I have one. The case study has the architecture, the numbers and the limits."
    >
      <Reveal>
        <div role="group" aria-label="Filter projects" className="mb-8 flex flex-wrap gap-2">
          {(["All", ...categories] as const).map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={active === c}
              onClick={() => setActive(c)}
              data-hover
              className={cn("chip", active === c && "border-indi text-ink shadow-[0_0_18px_-6px_var(--glow-indi)]")}
            >
              {c}
            </button>
          ))}
        </div>
      </Reveal>
      <div className="grid grid-cols-1 gap-[18px] lg:grid-cols-12">
        {shown.map((p, i) => {
          const m = cardMeta[p.slug];
          const span = active === "All" ? m.span : 4;
          return (
            <Reveal key={p.slug} delay={(i % 3) * 0.08} className={spanClass[span]}>
              <SpotlightCard className="anim-border group flex h-full flex-col p-0 transition hover:-translate-y-[5px]">
                {m.featured && (
                  <span className="absolute left-4 top-4 z-[2] rounded-full border border-white/25 bg-black/30 px-[11px] py-[5px] font-mono text-[10.5px] uppercase tracking-[0.14em] text-white backdrop-blur-sm">
                    ★ Featured
                  </span>
                )}
                <Link href={`/projects/${p.slug}`} data-hover className="relative grid h-[170px] place-items-center overflow-hidden border-b border-edge" style={{ background: m.gradient }}>
                  <div
                    className="absolute inset-0 transition-transform duration-700 group-hover:scale-[1.06]"
                    style={{
                      backgroundImage: "linear-gradient(rgba(255,255,255,.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.06) 1px, transparent 1px)",
                      backgroundSize: "28px 28px",
                      maskImage: "radial-gradient(circle at 50% 0%, #000, transparent 80%)",
                    }}
                  />
                  <span className="font-display relative z-[1] text-[38px] font-bold text-white/90" style={{ textShadow: "0 4px 30px rgba(0,0,0,.4)" }}>{m.glyph}</span>
                </Link>
                <div className="flex flex-1 flex-col p-7 pt-[22px]">
                  <span className="mb-2 font-mono text-[11.5px] text-teal">{p.status}</span>
                  <h3 className="font-display mb-2 text-[21px] font-semibold tracking-[-0.01em]">{p.name}</h3>
                  <p className="mb-4 text-[14.5px] text-mute">{p.purpose}</p>
                  {p.result && <p className="mb-4 border-l-2 border-indi pl-3 text-[14px] font-medium">{p.result}</p>}
                  <div className="mb-5 mt-auto flex flex-wrap gap-[7px]">
                    {p.stack.slice(0, 6).map((t) => (
                      <span key={t} className="rounded-[7px] border border-edge bg-surface px-2.5 py-1 font-mono text-[11.5px] text-mute">{t}</span>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    <Link href={`/projects/${p.slug}`} data-hover className="inline-flex items-center gap-[7px] rounded-full border border-edge-hi px-4 py-[9px] text-[13.5px] font-medium text-mute transition hover:border-indi hover:bg-surface-2 hover:text-ink">
                      Case study <ArrowRight size={14} />
                    </Link>
                    {p.source ? (
                      <a href={p.source.href} target="_blank" rel="noopener noreferrer" data-hover className="inline-flex items-center gap-[7px] rounded-full border border-edge-hi px-4 py-[9px] text-[13.5px] font-medium text-mute transition hover:border-indi hover:bg-surface-2 hover:text-ink">
                        <Github size={14} /> Source
                      </a>
                    ) : (
                      <span className="inline-flex items-center rounded-full border border-edge px-4 py-[9px] text-[13px] text-faint">Private code</span>
                    )}
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
