"use client";

import { useRef, type ReactNode, type MouseEvent, type CSSProperties } from "react";
import { cn } from "@/lib/utils";

export default function SpotlightCard({
  children,
  className,
  style,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);

  function onMouseMove(e: MouseEvent<HTMLDivElement>) {
    const node = ref.current;
    if (!node) return;
    const r = node.getBoundingClientRect();
    node.style.setProperty("--cx", `${e.clientX - r.left}px`);
    node.style.setProperty("--cy", `${e.clientY - r.top}px`);
  }

  return (
    <div ref={ref} onMouseMove={onMouseMove} style={style} className={cn("glass spot", className)}>
      {children}
    </div>
  );
}
