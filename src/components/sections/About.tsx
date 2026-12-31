import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { aboutCards } from "@/data/about";

const spanClass: Record<number, string> = {
  4: "lg:col-span-4",
  5: "lg:col-span-5",
  7: "lg:col-span-7",
  12: "lg:col-span-12",
};

export default function About() {
  return (
    <Section
      id="about"
      eyebrow="~/about $ whoami"
      title={
        <>
          Research-grade models.
          <br />
          <span className="grad-text">Production-grade pipelines.</span>
        </>
      }
      sub="I build data-engineering pipelines and the applied ML/AI that runs on top of them — raw events to models whose output holds up in production. Published researcher, shipping engineer."
    >
      <div className="grid grid-cols-1 gap-[18px] lg:grid-cols-12">
        {aboutCards.map((card, i) => (
          <Reveal key={card.title} delay={(i % 3) * 0.08} className={spanClass[card.span]}>
            <SpotlightCard className="h-full p-[30px]">
              <span className="mb-3.5 block font-mono text-[11.5px] uppercase tracking-[0.1em] text-teal">
                {card.tag}
              </span>
              <h3 className="font-display mb-2.5 text-[19px] font-semibold tracking-[-0.01em]">
                {card.title}
              </h3>
              {card.body && <p className="text-[15px] text-mute">{card.body}</p>}
              {card.list && (
                <ul className="mt-1.5 grid gap-[11px]">
                  {card.list.map((item) => (
                    <li key={item} className="flex items-baseline gap-[11px] text-[14.5px] text-mute">
                      <span className="shrink-0 font-mono text-indi">→</span>
                      <span
                        className="[&_b]:font-medium [&_b]:text-ink"
                        dangerouslySetInnerHTML={{ __html: item }}
                      />
                    </li>
                  ))}
                </ul>
              )}
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
