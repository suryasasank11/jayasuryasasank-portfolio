import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import Reveal from "./Reveal";

export default function Section({
  id,
  eyebrow,
  title,
  sub,
  children,
  className,
}: {
  id: string;
  eyebrow: string;
  title: ReactNode;
  sub?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={cn("relative py-[110px] max-md:py-20", className)}>
      <div className="mx-auto max-w-[1140px] px-6">
        <Reveal>
          <span className="eyebrow mb-3.5">{eyebrow}</span>
        </Reveal>
        <Reveal delay={0.07}>
          <h2 className="font-display text-[clamp(30px,4.4vw,46px)] font-semibold leading-[1.12] tracking-[-0.02em] mb-3.5">
            {title}
          </h2>
        </Reveal>
        {sub && (
          <Reveal delay={0.14}>
            <p className="text-mute max-w-[560px] text-[16.5px] mb-12">{sub}</p>
          </Reveal>
        )}
        {children}
      </div>
    </section>
  );
}
