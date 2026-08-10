import { site } from "@/data/site";

export default function Marquee() {
  const items = [...site.marquee, ...site.marquee];
  return (
    <div className="marquee-mask relative overflow-hidden border-y border-edge py-[26px]" aria-hidden>
      <div className="marquee-track flex w-max gap-12">
        {items.map((t, i) => (
          <span key={`${t}-${i}`} className="flex items-center gap-12 font-mono text-sm text-faint">
            {t}
            <i className="text-[8px] not-italic text-indi opacity-60">◆</i>
          </span>
        ))}
      </div>
    </div>
  );
}
