"use client";

import { useEffect } from "react";
import { toast } from "./Toast";

const CODE = ["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"];

export default function Konami() {
  useEffect(() => {
    let i = 0;
    const onKey = (e: KeyboardEvent) => {
      i = e.key === CODE[i] ? i + 1 : 0;
      if (i === CODE.length) {
        i = 0;
        document.body.style.transition = "filter 1s";
        document.body.style.filter = "hue-rotate(120deg)";
        toast("🎮 pipeline overclocked");
        setTimeout(() => {
          document.body.style.filter = "";
        }, 2600);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  return null;
}
