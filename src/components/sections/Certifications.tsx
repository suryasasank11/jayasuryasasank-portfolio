import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { certifications } from "@/data/certifications";

export default function Certifications() {
  return (
    <Section
      id="certifications"
      eyebrow="~/certs $ verify --all"
      title="Certifications"
      sub="Credentials from Harvard, NVIDIA, Google, and the Python Institute."
    >
      <div className="grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-4">
        {certifications.map((cert, i) => (
          <Reveal key={cert.title} delay={(i % 3) * 0.08}>
            <SpotlightCard className="flex h-full flex-col gap-3.5 p-6 transition hover:-translate-y-1">
              <div className="flex items-center gap-[13px]">
                <span
                  className="font-display grid h-[42px] w-[42px] shrink-0 place-items-center rounded-[11px] text-[15px] font-bold text-white"
                  style={{ background: cert.color }}
                >
                  {cert.initials}
                </span>
                <div>
                  <h3 className="font-display text-[15.5px] font-semibold leading-[1.3]">{cert.title}</h3>
                  <span className="font-mono text-[13px] text-faint">{cert.issuer}</span>
                </div>
              </div>
              <a
                href={cert.link}
                data-hover
                className="mt-auto inline-flex items-center gap-1.5 text-[13px] font-medium text-indi transition-[gap] hover:gap-2.5"
              >
                View credential →
              </a>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
