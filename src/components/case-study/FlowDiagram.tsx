import { ArrowDown, ArrowRight } from "lucide-react";
import { Fragment } from "react";
import type { FlowNode } from "@/data/types";

export default function FlowDiagram({ stages }: { stages: FlowNode[][] }) {
  return (
    <ol className="flex flex-col items-stretch lg:flex-row">
      {stages.map((nodes, i) => (
        <Fragment key={nodes[0].label}>
          {i > 0 && (
            <li aria-hidden className="grid shrink-0 place-items-center py-1.5 text-teal lg:px-1.5 lg:py-0">
              <ArrowDown size={18} className="lg:hidden" />
              <ArrowRight size={18} className="hidden lg:block" />
            </li>
          )}
          <li className="flex min-w-0 flex-1 flex-col justify-center gap-2">
            {nodes.map((n) => (
              <div key={n.label} className="rounded-[12px] border border-edge-hi bg-surface px-4 py-3 backdrop-blur-sm">
                <p className="font-display text-[15px] font-semibold leading-snug">{n.label}</p>
                {n.detail && <p className="mt-1 text-[13.5px] leading-snug text-mute">{n.detail}</p>}
              </div>
            ))}
          </li>
        </Fragment>
      ))}
    </ol>
  );
}
