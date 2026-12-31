import { Download, FileText } from "lucide-react";
import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import SpotlightCard from "@/components/ui/SpotlightCard";
import Magnetic from "@/components/ui/Magnetic";
import { resumes } from "@/data/resumes";

export default function Resumes() {
  return (
    <Section
      id="resumes"
      eyebrow="~/resumes $ ls *.pdf"
      title={<>One background, <span className="grad-text">three resumes</span></>}
      sub="Each is one page and ordered for the role you're hiring for. Updated December 2026."
    >
      <div className="grid gap-[18px] md:grid-cols-3">
        {resumes.map((r, i) => (
          <Reveal key={r.role} delay={i * 0.08}>
            <SpotlightCard className="flex h-full flex-col p-7">
              <h3 className="font-display text-[22px] font-semibold tracking-[-0.01em]">{r.role}</h3>
              <p className="mb-7 mt-2 text-[15px] text-mute">{r.leads}</p>
              <div className="mt-auto flex flex-wrap gap-2.5">
                <Magnetic>
                  <a href={r.file} target="_blank" rel="noopener" data-hover className="btn-primary font-display inline-flex items-center gap-2 rounded-full px-5 py-[11px] text-[14px] font-semibold">
                    <FileText size={15} /> View PDF
                  </a>
                </Magnetic>
                <a href={r.file} download data-hover className="font-display inline-flex items-center gap-2 rounded-full border border-edge-hi bg-surface px-5 py-[11px] text-[14px] font-semibold transition hover:bg-surface-2">
                  <Download size={15} /> Download
                </a>
              </div>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
