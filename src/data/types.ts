export type Category = "Software Engineering" | "AI Engineering" | "Data Engineering" | "Research";

export interface Metric {
  value: string;
  label: string;
  /** Conditions the number was measured under. Always shown next to it. */
  detail: string;
}

export interface Link {
  label: string;
  href: string;
}

export interface FlowNode {
  label: string;
  detail?: string;
}

export interface BarGroup {
  label: string;
  bars: { series: number; value: number; display: string }[];
}

export type Block =
  | { type: "text"; paragraphs: string[] }
  | { type: "points"; items: { term: string; detail: string }[] }
  /** Stages run left to right on desktop, top to bottom on mobile. Nodes in a stage are parallel. */
  | { type: "flow"; stages: FlowNode[][]; caption: string }
  | { type: "decision"; caption: string }
  | {
      type: "bars";
      title: string;
      series: string[];
      max: number;
      groups: BarGroup[];
      caption: string;
    }
  | { type: "table"; head: string[]; rows: string[][]; caption: string }
  | { type: "shots"; images: { src: string; alt: string; label: string }[]; caption: string }
  | {
      type: "compare";
      before: { title: string; items: string[] };
      after: { title: string; items: string[] };
      caption: string;
    };

export interface Section {
  id: string;
  title: string;
  blocks: Block[];
}

export interface Project {
  slug: string;
  name: string;
  /** What it is, in a few words. */
  kind: string;
  /** One or two sentences: the problem and the approach. */
  purpose: string;
  status: string;
  categories: Category[];
  stack: string[];
  /** One result for the card. Omit when nothing has been measured. */
  result?: string;
  metrics: Metric[];
  source?: Link;
  sourceNote?: string;
  evidence: Link[];
  featured?: { problem: string; outcome: string };
  sections: Section[];
}
