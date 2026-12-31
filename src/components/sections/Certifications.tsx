import { ArrowUpRight } from "lucide-react";
import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { certifications } from "@/data/certifications";

export default function Certifications() {
  return (
    <Section
      id="certifications"
      eyebrow="~/certs $ ls --group"
      title="Certifications"
      sub="Grouped so a professional certification isn't confused with a course certificate."
    >
      <div className="space-y-10">
        {certifications.map((g) => (
          <div key={g.group}>
            <Reveal><h3 className="mb-4 font-mono text-[12px] uppercase tracking-[0.14em] text-teal">{g.group}</h3></Reveal>
            <div className="grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-4">
              {g.items.map((cert, i) => (
                <Reveal key={cert.title} delay={(i % 3) * 0.08}>
                  <SpotlightCard className="flex h-full flex-col gap-3.5 p-6 transition hover:-translate-y-1">
                    <div className="flex items-center gap-[13px]">
                      <span
                        className="font-display grid h-[42px] w-[42px] shrink-0 place-items-center rounded-[11px] font-bold text-white"
                        style={{ background: cert.color, fontSize: cert.initials.length > 2 ? "12px" : "15px" }}
                      >
                        {cert.initials}
                      </span>
                      <div>
                        <h4 className="font-display text-[15.5px] font-semibold leading-[1.3]">{cert.title}</h4>
                        <span className="font-mono text-[13px] text-faint">{[cert.issuer, cert.date].filter(Boolean).join(" · ")}</span>
                      </div>
                    </div>
                    {cert.url && (
                      <a href={cert.url} data-hover className="mt-auto inline-flex items-center gap-1.5 text-[13px] font-medium text-indi">
                        View credential <ArrowUpRight size={13} />
                      </a>
                    )}
                  </SpotlightCard>
                </Reveal>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
