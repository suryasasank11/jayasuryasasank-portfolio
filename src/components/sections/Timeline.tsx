import Reveal from "@/components/ui/Reveal";
import SpotlightCard from "@/components/ui/SpotlightCard";
import type { TimelineEntry } from "@/data/education";

export default function Timeline({ entries }: { entries: TimelineEntry[] }) {
  return (
    <div className="tline grid gap-[34px]">
      {entries.map((entry, i) => (
        <Reveal key={entry.title} delay={i * 0.1} className="tnode">
          <SpotlightCard className="px-7 py-[26px]">
            <div className="mb-[7px] flex flex-wrap items-center gap-3 font-mono text-xs text-teal">
              <span className="rounded-full border border-teal/30 bg-teal/5 px-2.5 py-[2.5px]">
                {entry.when}
              </span>
              {entry.badge && <span>{entry.badge}</span>}
            </div>
            <h3 className="font-display text-[20px] font-semibold tracking-[-0.01em]">{entry.title}</h3>
            <div className="my-1 mb-[13px] flex items-center gap-[11px]">
              <span
                className="font-display grid h-[34px] w-[34px] shrink-0 place-items-center rounded-[9px] text-sm font-bold text-white"
                style={{ background: entry.color }}
              >
                {entry.initials}
              </span>
              <span className="text-[14.5px] text-mute">{entry.subtitle}</span>
            </div>
            <ul className="grid gap-2">
              {entry.points.map((p) => (
                <li key={p} className="flex gap-2.5 text-[14.5px] text-mute">
                  <span className="shrink-0 text-indi">▸</span>
                  {p}
                </li>
              ))}
            </ul>
            {entry.gpa && (
              <span className="mt-2.5 inline-block rounded-full border border-edge bg-surface-2 px-3 py-1 font-mono text-[13px] text-ink">
                {entry.gpa}
              </span>
            )}
          </SpotlightCard>
        </Reveal>
      ))}
    </div>
  );
}
