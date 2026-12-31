import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import type { Project } from "@/data/types";
import BlockView from "./BlockView";

export default function CaseStudy({ project: p, next }: { project: Project; next: Project }) {
  return (
    <article className="mx-auto max-w-[1140px] px-6 pb-24 pt-[120px]">
      <Reveal>
        <Link href="/#projects" data-hover className="inline-flex items-center gap-2 font-mono text-[13px] text-mute hover:text-ink">
          <ArrowLeft size={15} /> all projects
        </Link>
      </Reveal>
      <header className="pb-12 pt-6">
        <Reveal delay={0.07}><span className="eyebrow mb-3.5">~/projects/{p.slug}</span></Reveal>
        <Reveal delay={0.14}><h1 className="font-display text-[clamp(38px,6vw,68px)] font-bold leading-[1.04] tracking-[-0.03em]">{p.name}</h1></Reveal>
        <Reveal delay={0.21}><p className="mt-5 max-w-3xl text-[19px] text-mute">{p.purpose}</p></Reveal>

        <Reveal delay={0.28}>
          <dl className="mt-9 grid gap-x-10 gap-y-5 border-y border-edge py-6 md:grid-cols-3">
            {[["Status", p.status], ["Built with", p.stack.join(", ")]].map(([k, v]) => (
              <div key={k}><dt className="font-mono text-[12px] uppercase tracking-[0.12em] text-teal">{k}</dt><dd className="mt-1 text-[15px]">{v}</dd></div>
            ))}
            <div>
              <dt className="font-mono text-[12px] uppercase tracking-[0.12em] text-teal">Code</dt>
              <dd className="mt-1 text-[15px]">
                {p.source ? <a href={p.source.href} data-hover className="inline-flex items-center gap-1 text-indi hover:underline">{p.source.label} <ArrowUpRight size={14} /></a> : p.sourceNote}
              </dd>
            </div>
          </dl>
        </Reveal>

        {p.metrics.length > 0 && (
          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {p.metrics.map((m, i) => (
              <Reveal key={m.label} delay={0.3 + i * 0.08}>
                <div className="border-t-2 border-teal pt-4">
                  <p className="grad-text font-display text-[36px] font-bold leading-none tracking-[-0.02em]">{m.value}</p>
                  <p className="mt-2 font-medium">{m.label}</p>
                  <p className="mt-0.5 text-[14px] text-mute">{m.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        )}
      </header>

      {p.sections.length > 3 && (
        <Reveal>
          <nav aria-label="On this page" className="mb-16 flex flex-wrap gap-2 border-b border-edge pb-6">
            {p.sections.map((s) => <a key={s.id} href={`#${s.id}`} data-hover className="chip">{s.title}</a>)}
          </nav>
        </Reveal>
      )}

      <div className="space-y-20">
        {p.sections.map((s) => (
          <section key={s.id} id={s.id} className="scroll-mt-28">
            <Reveal><h2 className="font-display mb-6 text-[clamp(24px,3vw,34px)] font-semibold tracking-[-0.02em]">{s.title}</h2></Reveal>
            <div className="space-y-9">{s.blocks.map((b, i) => <Reveal key={i} delay={0.05}><BlockView block={b} /></Reveal>)}</div>
          </section>
        ))}
        {p.evidence.length > 0 && (
          <section id="evidence">
            <Reveal><h2 className="font-display mb-4 text-[clamp(24px,3vw,34px)] font-semibold tracking-[-0.02em]">Check it yourself</h2></Reveal>
            <ul className="space-y-1">
              {p.evidence.map((e) => (
                <li key={e.href}><a href={e.href} data-hover className="inline-flex items-center gap-1 py-1 text-indi hover:underline">{e.label} <ArrowUpRight size={14} /></a></li>
              ))}
            </ul>
          </section>
        )}
      </div>

      <Reveal>
        <Link href={`/projects/${next.slug}`} data-hover className="group mt-20 flex items-center justify-between gap-6 border-y border-edge py-8">
          <span><span className="block font-mono text-[12px] text-mute">next project</span><span className="font-display text-[26px] font-semibold tracking-[-0.01em] group-hover:text-indi">{next.name}</span></span>
          <ArrowRight className="shrink-0 text-teal transition-transform group-hover:translate-x-1" />
        </Link>
      </Reveal>
    </article>
  );
}
