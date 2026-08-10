"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function Loader() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setDone(true), 1100);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[500] flex flex-col items-center justify-center gap-4 bg-base"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 0.9, 0.28, 1] }}
        >
          <span className="font-mono text-[13px] tracking-[0.18em] text-mute">
            JST://INITIALIZING
          </span>
          <div className="h-[2px] w-40 overflow-hidden rounded-full bg-surface-2">
            <motion.i
              className="grad-line block h-full"
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 1, ease: [0.22, 0.9, 0.28, 1] }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
