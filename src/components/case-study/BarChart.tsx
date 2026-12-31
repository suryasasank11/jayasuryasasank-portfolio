"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { BarGroup } from "@/data/types";

const colors = ["var(--faint)", "var(--teal)"];

export default function BarChart({ title, series, max, groups }: { title: string; series: string[]; max: number; groups: BarGroup[] }) {
  const reduce = useReducedMotion();
  const single = series.length === 1;
  return (
    <div>
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <p className="font-display font-semibold">{title}</p>
        {!single && (
          <ul className="flex gap-5 font-mono text-[12px] text-mute">
            {series.map((s, i) => (
              <li key={s} className="flex items-center gap-2"><span aria-hidden className="h-3 w-3 rounded-[3px]" style={{ background: colors[i] }} />{s}</li>
            ))}
          </ul>
        )}
      </div>
      <dl className={single ? "space-y-2.5" : "space-y-5"}>
        {groups.map((g) => (
          <div key={g.label} className="grid gap-x-5 gap-y-1.5 sm:grid-cols-[10.5rem_1fr] sm:items-center">
            <dt className="text-[14.5px] leading-snug">{g.label}</dt>
            <dd className="space-y-1">
              {g.bars.map((b, j) => {
                const color = single ? colors[1] : colors[b.series];
                return (
                  <div key={b.series} className="flex items-center gap-3">
                    <div className="h-[9px] flex-1 overflow-hidden rounded-full bg-surface-2">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ background: `linear-gradient(90deg, ${color}, transparent 160%)`, boxShadow: `0 0 10px -2px ${color}` }}
                        initial={reduce ? { width: `${(b.value / max) * 100}%` } : { width: 0 }}
                        whileInView={{ width: `${(b.value / max) * 100}%` }}
                        viewport={{ once: true, amount: 0.6 }}
                        transition={{ duration: 1.1, delay: j * 0.1, ease: [0.22, 0.9, 0.28, 1] }}
                      />
                    </div>
                    <span className="w-14 text-right font-mono text-[13px] tabular-nums">
                      {!single && <span className="sr-only">{series[b.series]}: </span>}{b.display}
                    </span>
                  </div>
                );
              })}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
