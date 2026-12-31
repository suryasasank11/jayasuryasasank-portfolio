"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { site } from "@/data/site";
import { toast } from "@/components/ui/Toast";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

interface Action {
  label: string;
  k: string;
  run: () => void;
}

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [sel, setSel] = useState(0);
  const { resolvedTheme, setTheme } = useTheme();

  const actions = useMemo<Action[]>(
    () => [
      ...site.navLinks.map((n) => ({
        label: `Go to ${n}`,
        k: "§",
        run: () => {
          window.location.href = `/#${n.toLowerCase()}`;
        },
      })),
      {
        label: "Copy email",
        k: "⌘C",
        run: () =>
          navigator.clipboard.writeText(site.email).then(() => toast("✓ email copied to clipboard")),
      },
      { label: "Open GitHub", k: "↗", run: () => window.open(site.github, "_blank") },
      { label: "Open LinkedIn", k: "↗", run: () => window.open(site.linkedin, "_blank") },
      {
        label: "Download resume",
        k: "⌘D",
        run: () => {
          const a = document.createElement("a");
          a.href = site.resumeUrl;
          a.download = "";
          a.click();
        },
      },
      {
        label: "Toggle theme",
        k: "⌘T",
        run: () => setTheme(resolvedTheme === "dark" ? "light" : "dark"),
      },
      {
        label: "konami… try ↑↑↓↓←→←→BA",
        k: "?",
        run: () => toast("the pipeline knows you're curious 👀"),
      },
    ],
    [resolvedTheme, setTheme]
  );

  const filtered = useMemo(
    () => actions.filter((a) => a.label.toLowerCase().includes(query.toLowerCase())),
    [actions, query]
  );

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
        setQuery("");
        setSel(0);
      }
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close]);

  useEffect(() => {
    const onOpen = () => {
      setOpen(true);
      setQuery("");
      setSel(0);
    };
    window.addEventListener("app:cmdk", onOpen);
    return () => window.removeEventListener("app:cmdk", onOpen);
  }, []);

  const onListKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSel((s) => Math.min(s + 1, filtered.length - 1));
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      setSel((s) => Math.max(s - 1, 0));
    }
    if (e.key === "Enter" && filtered[sel]) {
      filtered[sel].run();
      close();
    }
  };

  return (
    <>
      <button
        type="button"
        data-hover
        onClick={() => window.dispatchEvent(new Event("app:cmdk"))}
        className="fixed bottom-5 right-5 z-[90] flex items-center gap-2 rounded-full border border-edge px-3.5 py-2 font-mono text-[11.5px] text-faint backdrop-blur-md transition hover:border-edge-hi hover:text-ink max-lg:hidden"
        style={{ background: "var(--pill)" }}
      >
        <kbd className="rounded-md border border-edge px-1.5 text-[10.5px]">⌘</kbd>
        <kbd className="rounded-md border border-edge px-1.5 text-[10.5px]">K</kbd>
        command palette
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="Command palette"
            className="fixed inset-0 z-[400] grid place-items-start justify-items-center bg-black/55 pt-[14vh] backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.target === e.currentTarget && close()}
            onKeyDown={onListKey}
          >
            <motion.div
              className="w-[min(560px,92vw)] overflow-hidden rounded-[18px] border border-edge-hi bg-elev"
              style={{ boxShadow: "0 40px 100px -20px rgba(0,0,0,.8)" }}
              initial={{ y: 10, scale: 0.98 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: 10, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.22, 0.9, 0.28, 1] }}
            >
              <input
                autoFocus
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSel(0);
                }}
                placeholder="Type a command or search…"
                className="w-full border-b border-edge bg-transparent px-5 py-[18px] text-base text-ink outline-none placeholder:text-faint"
              />
              <div className="max-h-80 overflow-y-auto p-2">
                {filtered.map((a, i) => (
                  <button
                    key={a.label}
                    type="button"
                    onClick={() => {
                      a.run();
                      close();
                    }}
                    onMouseEnter={() => setSel(i)}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-xl px-3.5 py-3 text-left text-[14.5px] text-mute transition",
                      i === sel && "bg-surface-2 text-ink"
                    )}
                  >
                    <span>{a.label}</span>
                    <span className="ml-auto rounded-md border border-edge px-1.5 py-0.5 font-mono text-[11px] text-faint">
                      {a.k}
                    </span>
                  </button>
                ))}
              </div>
              <div className="flex gap-4 border-t border-edge px-4 py-2.5 font-mono text-[11px] text-faint">
                <span>↑↓ navigate</span>
                <span>↵ select</span>
                <span>esc close</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
