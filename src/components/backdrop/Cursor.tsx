"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    setEnabled(window.matchMedia("(pointer: fine)").matches && !reduce);
  }, [reduce]);

  useEffect(() => {
    if (!enabled) return;
    let tx = 0, ty = 0, rx = 0, ry = 0;
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${tx}px,${ty}px) translate(-50%,-50%)`;
      }
      const target = e.target as HTMLElement;
      const hovering = !!target.closest("a,button,[data-hover]");
      ringRef.current?.classList.toggle("cursor-ring-hover", hovering);
    };

    const lerp = () => {
      rx += (tx - rx) * 0.16;
      ry += (ty - ry) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${rx}px,${ry}px) translate(-50%,-50%)`;
      }
      raf = requestAnimationFrame(lerp);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(lerp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-1.5 w-1.5 rounded-full bg-indi"
        aria-hidden
      />
      <div
        ref={ringRef}
        className="cursor-ring pointer-events-none fixed left-0 top-0 z-[9999] rounded-full"
        aria-hidden
      />
    </>
  );
}
