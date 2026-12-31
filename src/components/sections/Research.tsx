import { ArrowUpRight } from "lucide-react";
import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import SpotlightCard from "@/components/ui/SpotlightCard";
import Magnetic from "@/components/ui/Magnetic";
import { research } from "@/data/research";

export default function Research() {
  return (
    <Section
      id="research"
      eyebrow="~/research $ open publication.pdf"
      title="Published Research"
      sub="Peer-reviewed work at the intersection of computer vision and accessibility."
    >
      <Reveal>
        <SpotlightCard
          className="grid grid-cols-[auto_1fr] items-start gap-[clamp(24px,4vw,48px)] p-[clamp(30px,5vw,54px)] max-lg:grid-cols-1"
          style={{
            background:
              "linear-gradient(140deg, rgba(95,109,255,.07), rgba(45,212,191,.04)), var(--glass)",
          }}
        >
          <div
            className="seal-orbit relative grid h-24 w-24 shrink-0 place-items-center rounded-3xl border"
            style={{
              background: "linear-gradient(140deg,#0a2a5e,#0d47a1)",
              borderColor: "rgba(120,160,255,.4)",
              boxShadow: "0 14px 44px -12px rgba(30,80,200,.5)",
            }}
          >
            <span className="font-display text-[19px] font-bold tracking-[0.04em] text-[#dce8ff]">
              {research.publisher}
            </span>
          </div>
          <div>
            <div className="mb-[18px] flex flex-wrap gap-2.5">
              <span className="chip">📄 Peer-reviewed</span>
              <span className="chip">{research.venue}</span>
              <span className="chip">{research.year}</span>
            </div>
            <h3 className="font-display mb-4 text-[clamp(21px,2.6vw,28px)] font-semibold leading-[1.25] tracking-[-0.015em]">
              {research.title}
            </h3>
            <p
              className="mb-[26px] max-w-[640px] border-l-2 border-indi pl-[18px] text-[15px] text-mute [&_b]:font-medium [&_b]:text-ink"
              dangerouslySetInnerHTML={{ __html: research.abstract }}
            />
            <dl className="mb-7 flex flex-wrap gap-x-10 gap-y-4">
              {research.results.map((r) => (
                <div key={r.label}>
                  <dt className="font-display text-[30px] font-bold leading-none tracking-[-0.02em]">{r.value}</dt>
                  <dd className="mt-1 text-[14px] text-mute">{r.label} · {r.detail}</dd>
                </div>
              ))}
            </dl>
            <Magnetic>
              <a
                href={research.link}
                target="_blank"
                rel="noopener noreferrer"
                data-hover
                className="btn-primary font-display inline-flex items-center gap-2 rounded-full px-[26px] py-[13px] text-[15px] font-semibold"
              >
                Read paper <ArrowUpRight size={17} />
              </a>
            </Magnetic>
          </div>
        </SpotlightCard>
      </Reveal>
    </Section>
  );
}
