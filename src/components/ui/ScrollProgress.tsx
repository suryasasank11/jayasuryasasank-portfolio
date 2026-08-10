"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });
  return (
    <motion.div
      className="grad-line fixed left-0 top-0 z-[200] h-[2.5px] w-full origin-left"
      style={{ scaleX, boxShadow: "0 0 12px var(--glow-indi)" }}
    />
  );
}
