"use client";

import { motion, useReducedMotion } from "framer-motion";
import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { skillGroups } from "@/data/skills";

export default function Skills() {
  const reduce = useReducedMotion();
  return (
    <Section
      id="skills"
      eyebrow="~/skills $ import toolkit"
      title="The toolkit"
      sub="Depth in data engineering and applied ML — breadth across the full stack."
    >
      <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-[18px]">
        {skillGroups.map((group, gi) => (
          <Reveal key={group.group} delay={(gi % 2) * 0.08}>
            <SpotlightCard className="h-full p-7">
              <h3 className="font-display mb-1.5 flex items-center gap-2.5 text-[16.5px] font-semibold">
                <span
                  className="h-[9px] w-[9px] rounded-[3px]"
                  style={{ background: group.color, boxShadow: `0 0 12px ${group.color}` }}
                />
                {group.group}
              </h3>
              <p className="mb-5 font-mono text-[13px] text-faint">{group.sub}</p>
              {group.bars.map(([name, pct], bi) => (
                <div key={name} className="mb-[15px]">
                  <div className="mb-[7px] flex justify-between text-[13.5px]">
                    <span className="font-medium">{name}</span>
                    <span className="font-mono text-xs text-faint">{pct}%</span>
                  </div>
                  <div className="h-[5px] overflow-hidden rounded-full bg-surface-2">
                    <motion.div
                      className="h-full rounded-full"
                      style={{
                        background: `linear-gradient(90deg, ${group.color}, transparent 160%)`,
                        boxShadow: `0 0 10px -2px ${group.color}`,
                      }}
                      initial={reduce ? { width: `${pct}%` } : { width: 0 }}
                      whileInView={{ width: `${pct}%` }}
                      viewport={{ once: true, amount: 0.6 }}
                      transition={{ duration: 1.3, delay: bi * 0.12, ease: [0.22, 0.9, 0.28, 1] }}
                    />
                  </div>
                </div>
              ))}
              {group.cloud.length > 0 && (
                <div className="mt-[18px] flex flex-wrap gap-2">
                  {group.cloud.map((skill) => (
                    <span key={skill} className="chip" data-hover>
                      {skill}
                    </span>
                  ))}
                </div>
              )}
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
