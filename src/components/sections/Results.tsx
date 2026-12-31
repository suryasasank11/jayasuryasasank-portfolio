import { ArrowRight } from "lucide-react";
import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import SpotlightCard from "@/components/ui/SpotlightCard";
import Counter from "@/components/ui/Counter";

const results = [
  { slug: "valueye", name: "ValuEye", value: 212, decimals: 0, suffix: "", text: "mobile regression tests passed in local testing" },
  { slug: "verity", name: "Verity", value: 10.5, decimals: 1, suffix: "%", text: "relative improvement in retrieval nDCG@10 on NFCorpus" },
  { slug: "pulse", name: "Pulse", value: 30.8, decimals: 1, suffix: "%", text: "less end-to-end clean-load time, 100,000-row local synthetic benchmark" },
];

export default function Results() {
  return (
    <section id="results" aria-label="Measured results" className="relative py-6">
      <div className="mx-auto grid max-w-[1140px] gap-[18px] px-6 md:grid-cols-3">
        {results.map((r, i) => (
          <Reveal key={r.slug} delay={i * 0.08}>
            <Link href={`/projects/${r.slug}`} data-hover className="group block h-full">
              <SpotlightCard className="flex h-full flex-col p-7 transition hover:-translate-y-1">
                <span className="mb-3 flex items-center justify-between font-mono text-[12px] uppercase tracking-[0.12em] text-teal">
                  {r.name} <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                </span>
                <Counter value={r.value} decimals={r.decimals} suffix={r.suffix} className="grad-text font-display text-[42px] font-bold leading-none tracking-[-0.02em]" />
                <span className="mt-3 text-[15px] text-mute">{r.text}</span>
              </SpotlightCard>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
