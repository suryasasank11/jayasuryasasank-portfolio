import Image from "next/image";
import type { ReactNode } from "react";
import SpotlightCard from "@/components/ui/SpotlightCard";
import type { Block } from "@/data/types";
import BarChart from "./BarChart";
import DecisionDiagram from "./DecisionDiagram";
import FlowDiagram from "./FlowDiagram";

function Figure({ caption, children, bare = false }: { caption: string; children: ReactNode; bare?: boolean }) {
  return (
    <figure>
      {bare ? children : <SpotlightCard className="p-5 md:p-7">{children}</SpotlightCard>}
      <figcaption className="mt-3 max-w-2xl text-[14px] text-mute">{caption}</figcaption>
    </figure>
  );
}

export default function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "text":
      return <div className="max-w-2xl space-y-4 text-[16px] text-mute">{block.paragraphs.map((p) => <p key={p}>{p}</p>)}</div>;
    case "points":
      return (
        <dl className="border-t border-edge">
          {block.items.map((i) => (
            <div key={i.term} className="grid gap-x-8 gap-y-1 border-b border-edge py-4 md:grid-cols-[13rem_1fr]">
              <dt className="font-display font-semibold">{i.term}</dt>
              <dd className="max-w-2xl text-[15px] text-mute">{i.detail}</dd>
            </div>
          ))}
        </dl>
      );
    case "flow":
      return <Figure caption={block.caption}><FlowDiagram stages={block.stages} /></Figure>;
    case "decision":
      return <Figure caption={block.caption}><DecisionDiagram /></Figure>;
    case "bars":
      return <Figure caption={block.caption}><BarChart title={block.title} series={block.series} max={block.max} groups={block.groups} /></Figure>;
    case "table":
      return (
        <Figure caption={block.caption} bare>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead><tr className="border-b border-edge-hi">{block.head.map((h, i) => <th key={i} scope="col" className="py-3 pr-4 font-mono text-[12px] uppercase tracking-[0.1em] text-teal">{h}</th>)}</tr></thead>
              <tbody>
                {block.rows.map((row) => (
                  <tr key={row[0]} className="border-b border-edge align-top">
                    {row.map((c, i) => i === 0
                      ? <th key={i} scope="row" className="py-3 pr-4 text-[15px] font-medium">{c}</th>
                      : <td key={i} className="py-3 pr-4 text-[15px] text-mute">{c}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Figure>
      );
    case "shots":
      return (
        <Figure caption={block.caption} bare>
          <ul className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
            {block.images.map((img) => (
              <li key={img.src}>
                <Image src={img.src} alt={img.alt} width={720} height={1536} sizes="(min-width: 1024px) 250px, 45vw" className="h-auto w-full rounded-[18px] border border-edge-hi shadow-[var(--shadow-soft)]" />
                <p className="mt-2 font-mono text-[12.5px] text-mute">{img.label}</p>
              </li>
            ))}
          </ul>
        </Figure>
      );
    case "compare":
      return (
        <Figure caption={block.caption}>
          <div className="grid gap-8 sm:grid-cols-2">
            {[block.before, block.after].map((side, s) => (
              <div key={side.title}>
                <p className="font-display font-semibold">{side.title}</p>
                <ol className="mt-3 space-y-1.5">
                  {side.items.map((item, i) => (
                    <li key={item} className="flex gap-3 rounded-[10px] border border-edge bg-surface px-3 py-1.5 text-[14.5px]">
                      <span className={`w-4 font-mono tabular-nums ${s ? "text-teal" : "text-faint"}`}>{i + 1}</span>{item}
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </Figure>
      );
  }
}
