"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "next-themes";
import { useReducedMotion } from "framer-motion";

interface Star {
  x: number; y: number; r: number; s: number; o: number; p: number;
}

export default function Backdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { resolvedTheme } = useTheme();
  const themeRef = useRef(resolvedTheme);
  themeRef.current = resolvedTheme;
  const reduce = useReducedMotion();

  /* twinkling, slowly rising starfield */
  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;

    let stars: Star[] = [];
    let W = 0;
    let H = 0;
    let raf = 0;

    const size = () => {
      W = cv.width = window.innerWidth;
      H = cv.height = window.innerHeight;
      stars = Array.from({ length: Math.min(140, W / 9) }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        r: Math.random() * 1.3 + 0.3,
        s: Math.random() * 0.25 + 0.05,
        o: Math.random() * 0.5 + 0.2,
        p: Math.random() * Math.PI * 2,
      }));
    };
    size();
    window.addEventListener("resize", size);

    const frame = (t: number) => {
      ctx.clearRect(0, 0, W, H);
      const light = themeRef.current === "light";
      for (const st of stars) {
        st.y -= st.s;
        if (st.y < -2) st.y = H + 2;
        const tw = 0.5 + 0.5 * Math.sin(t / 900 + st.p);
        ctx.beginPath();
        ctx.arc(st.x, st.y, st.r, 0, 7);
        ctx.fillStyle = light
          ? `rgba(70,85,200,${st.o * tw * 0.5})`
          : `rgba(200,210,255,${st.o * tw})`;
        ctx.fill();
      }
      if (!reduce) raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", size);
    };
  }, [reduce]);

  /* mouse-follow page spotlight */
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      document.documentElement.style.setProperty("--mx", `${e.clientX}px`);
      document.documentElement.style.setProperty("--my", `${e.clientY}px`);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <>
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="blob blob-3" />
      </div>
      <div className="noise" aria-hidden />
      <div
        className="pointer-events-none fixed inset-0 z-[1]"
        aria-hidden
        style={{
          background:
            "radial-gradient(560px circle at var(--mx,50vw) var(--my,30vh), rgba(120,135,255,.085), transparent 70%)",
        }}
      />
    </>
  );
}
