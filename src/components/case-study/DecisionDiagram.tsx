import { ArrowDown } from "lucide-react";

const box = "rounded-[12px] border border-edge-hi bg-surface px-4 py-3";
const Down = () => <div aria-hidden className="grid place-items-center py-1.5 text-teal"><ArrowDown size={18} /></div>;

function Step({ title, by, children }: { title: string; by: "Model" | "Code" | "Person"; children: string }) {
  return (
    <div className={box}>
      <p className="flex items-baseline justify-between gap-3 font-display text-[15px] font-semibold">
        {title}<span className="font-mono text-[11px] uppercase tracking-[0.12em] text-teal">{by}</span>
      </p>
      <p className="mt-1 text-[13.5px] leading-snug text-mute">{children}</p>
    </div>
  );
}

export default function DecisionDiagram() {
  return (
    <div className="mx-auto max-w-3xl">
      <Step title="Classify the ticket" by="Model">Pick a category, a priority and a confidence.</Step>
      <Down />
      <Step title="Find policy, then draft" by="Model">Search the knowledge base, ask for a missing detail, or write a reply.</Step>
      <Down />
      <Step title="Review the draft" by="Model">Compare every claim with the retrieved policy.</Step>
      <Down />
      <div className="rounded-[12px] border-2 border-indi bg-surface px-4 py-4">
        <p className="flex items-baseline justify-between gap-3 font-display text-[17px] font-semibold">
          Can this go out on its own?<span className="font-mono text-[11px] uppercase tracking-[0.12em] text-teal">Code</span>
        </p>
        <ul className="mt-2 grid gap-x-6 gap-y-1 text-[13.5px] leading-snug text-mute sm:grid-cols-2">
          <li>Not a refund, billing or safety issue</li><li>Confidence of at least 0.8</li>
          <li>Review passed with no gaps</li><li>Policy evidence attached</li>
        </ul>
      </div>
      <div className="grid gap-x-4 sm:grid-cols-2">
        <div><p className="pt-3 text-center font-mono text-[12px] text-teal">yes to all</p><Down /><Step title="Queue the reply" by="Code">Write it to the outbox with one decision key.</Step></div>
        <div><p className="pt-3 text-center font-mono text-[12px] text-teal">any no</p><Down /><Step title="Pause for review" by="Person">Save a checkpoint. A person approves, edits or rejects.</Step></div>
      </div>
    </div>
  );
}
