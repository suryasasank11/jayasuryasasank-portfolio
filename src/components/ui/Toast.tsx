"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

/** Fire a toast from anywhere: toast("✓ copied") */
export function toast(message: string) {
  window.dispatchEvent(new CustomEvent("app:toast", { detail: message }));
}

export default function Toast() {
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const onToast = (e: Event) => {
      setMessage((e as CustomEvent<string>).detail);
      clearTimeout(timer);
      timer = setTimeout(() => setMessage(null), 2200);
    };
    window.addEventListener("app:toast", onToast);
    return () => {
      window.removeEventListener("app:toast", onToast);
      clearTimeout(timer);
    };
  }, []);

  return (
    <AnimatePresence>
      {message && (
        <motion.div
          role="status"
          className="fixed bottom-7 left-1/2 z-[450] rounded-full border border-edge-hi bg-elev px-5 py-3 font-mono text-sm text-ink"
          style={{ boxShadow: "var(--shadow-soft)" }}
          initial={{ opacity: 0, y: 20, x: "-50%" }}
          animate={{ opacity: 1, y: 0, x: "-50%" }}
          exit={{ opacity: 0, y: 12, x: "-50%" }}
          transition={{ duration: 0.35, ease: [0.22, 0.9, 0.28, 1] }}
        >
          {message}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
