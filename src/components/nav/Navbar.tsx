"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const lastY = useRef(0);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    setHidden(y > 120 && y > lastY.current && !menuOpen);
    lastY.current = y;
  });

  /* active section highlighting */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    document.querySelectorAll("main section[id]").forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <motion.nav
        aria-label="Primary"
        animate={hidden ? { y: "-130%", opacity: 0 } : { y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 0.9, 0.28, 1] }}
        className="fixed left-1/2 top-4 z-[100] flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full border border-edge px-2 py-1.5 backdrop-blur-xl backdrop-saturate-150"
        style={{ background: "var(--pill)", boxShadow: "0 10px 38px -14px rgba(0,0,0,.6)" }}
      >
        <Link href="/" className="font-display px-3.5 py-1.5 text-[15px] font-bold tracking-tight" data-hover>
          {site.logoMark.lead}
          <span className="text-teal">{site.logoMark.accent}</span>
        </Link>

        <div className="flex gap-0.5 max-lg:hidden">
          {site.navLinks.map((label) => {
            const id = label.toLowerCase();
            return (
              <a
                key={id}
                href={`/#${id}`}
                data-hover
                className={cn(
                  "rounded-full px-3 py-2 text-[13.5px] font-medium text-mute transition hover:text-ink",
                  active === id && "bg-surface-2 text-ink"
                )}
              >
                {label}
              </a>
            );
          })}
        </div>

        <ThemeToggle />

        <a
          href={site.resumeUrl}
          download
          data-hover
          className="btn-primary font-display rounded-full px-4 py-2 text-[13.5px] font-semibold max-lg:hidden"
        >
          Resume
        </a>

        <button
          type="button"
          aria-label="Open menu"
          data-hover
          onClick={() => setMenuOpen(true)}
          className="grid h-9 w-9 place-items-center rounded-full text-mute transition hover:bg-surface-2 hover:text-ink lg:hidden"
        >
          <Menu size={18} />
        </button>
      </motion.nav>

      {/* mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-[300] flex flex-col items-center justify-center gap-2 backdrop-blur-2xl"
            style={{ background: "color-mix(in srgb, var(--base) 75%, transparent)" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 0.9, 0.28, 1] }}
          >
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
              className="absolute right-6 top-6 grid h-10 w-10 place-items-center rounded-full text-mute hover:text-ink"
            >
              <X size={22} />
            </button>
            {site.navLinks.map((label, i) => (
              <motion.a
                key={label}
                href={`#${label.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
                className="font-display rounded-2xl px-5 py-2 text-[26px] font-semibold text-mute hover:text-ink"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.045, duration: 0.5, ease: [0.22, 0.9, 0.28, 1] }}
              >
                {label}
              </motion.a>
            ))}
            <motion.a
              href={site.resumeUrl}
              download
              className="btn-primary font-display mt-4 rounded-full px-6 py-3 text-[15px] font-semibold"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: site.navLinks.length * 0.045, duration: 0.5 }}
            >
              Download Resume
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
