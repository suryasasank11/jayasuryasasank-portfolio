"use client";

import { ArrowUpRight, FileText, Github, Linkedin, Mail, MapPin } from "lucide-react";
import Image from "next/image";
import { site } from "@/data/site";
import Reveal from "@/components/ui/Reveal";
import Magnetic from "@/components/ui/Magnetic";
import Counter from "@/components/ui/Counter";
import TypingText from "@/components/ui/TypingText";

export default function Hero() {
  return (
    <section id="home" className="flex min-h-svh items-center pb-20 pt-[140px]">
      <div className="mx-auto grid w-full max-w-[1140px] grid-cols-[1.25fr_.75fr] items-center gap-[60px] px-6 max-lg:grid-cols-1 max-lg:gap-8">
        <div>
          <Reveal>
            <span className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-teal/25 bg-teal/5 px-4 py-[7px] font-mono text-[12.5px] text-teal">
              <i className="pulse-dot h-[7px] w-[7px] rounded-full bg-teal" />
              {site.availability}
            </span>
          </Reveal>

          <Reveal delay={0.07}>
            <h1 className="font-display mb-4 text-[clamp(40px,6.4vw,72px)] font-bold leading-[1.04] tracking-[-0.03em]">
              Jaya Surya
              <br />
              <span className="grad-text">Sasank Tumuluri</span>
            </h1>
          </Reveal>

          <Reveal delay={0.14}>
            <p className="mb-5 min-h-[1.7em] font-mono text-[clamp(14px,1.8vw,17px)] text-mute">
              {site.headline} · <TypingText words={site.typedRoles} />
            </p>
          </Reveal>

          <Reveal delay={0.21}>
            <p className="mb-8 max-w-[540px] text-[17.5px] text-mute">{site.subheading}</p>
          </Reveal>

          <Reveal delay={0.28}>
            <div className="mb-9 flex flex-wrap gap-2.5">
              <span className="chip">
                <MapPin size={13} /> {site.location}
              </span>
              <a className="chip" data-hover href={`mailto:${site.email}`}>
                <Mail size={13} /> {site.email}
              </a>
              <a className="chip" data-hover href={site.github} target="_blank" rel="noopener noreferrer">
                <Github size={13} /> GitHub
              </a>
              <a className="chip" data-hover href={site.linkedin} target="_blank" rel="noopener noreferrer">
                <Linkedin size={13} /> LinkedIn
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.35}>
            <div className="mb-14 flex flex-wrap gap-3.5 max-sm:flex-col">
              <Magnetic>
                <a
                  href="#projects"
                  data-hover
                  className="btn-primary font-display inline-flex items-center gap-2 rounded-full px-[26px] py-[13px] text-[15px] font-semibold max-sm:w-full max-sm:justify-center"
                >
                  <ArrowUpRight size={17} /> Explore my work
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href="#resumes"
                  data-hover
                  className="font-display inline-flex items-center gap-2 rounded-full border border-edge-hi bg-surface px-[26px] py-[13px] text-[15px] font-semibold transition hover:bg-surface-2 max-sm:w-full max-sm:justify-center"
                >
                  <FileText size={17} /> View resumes
                </a>
              </Magnetic>
            </div>
          </Reveal>

          <Reveal delay={0.42}>
            <div className="grid grid-cols-4 gap-[clamp(20px,4vw,52px)] max-lg:grid-cols-2 max-lg:gap-6">
              {site.stats.map((s) => (
                <div key={s.label}>
                  <Counter
                    value={s.value}
                    decimals={s.decimals}
                    suffix={s.suffix}
                    className="grad-text font-display block text-[clamp(24px,3vw,34px)] font-bold tracking-[-0.02em]"
                  />
                  <span className="mt-0.5 block font-mono text-[12.5px] text-faint">{s.label}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* visual */}
        <Reveal delay={0.2} className="max-lg:order-first max-lg:scale-[.85]">
          <div className="relative grid min-h-[380px] place-items-center max-sm:min-h-[300px]">
            <div className="relative grid h-[300px] w-[300px] place-items-center">
              <div className="ring ring-1" />
              <div className="ring ring-2" />
              <div className="ring ring-3" />
              <div
                className="relative z-[2] h-[168px] w-[168px] overflow-hidden rounded-full border border-edge-hi"
                style={{
                  background:
                    "linear-gradient(140deg, rgba(95,109,255,.18), rgba(45,212,191,.12))",
                  boxShadow:
                    "0 0 70px -12px var(--glow-indi), inset 0 0 40px -18px var(--glow-teal)",
                }}
              >
                <Image
                  src={site.portrait}
                  alt="Portrait of Jaya Surya Sasank Tumuluri"
                  width={168}
                  height={168}
                  priority
                  sizes="168px"
                  className="h-full w-full rounded-full object-cover object-top"
                />
              </div>
            </div>
            {site.floatingBadges.map((b) => (
              <span
                key={b.label}
                className="floaty absolute z-[3] whitespace-nowrap rounded-full border border-edge px-3.5 py-[7px] font-mono text-xs text-ink backdrop-blur-md max-sm:hidden"
                style={{
                  ...b.style,
                  background: "var(--pill)",
                  boxShadow: "var(--shadow-soft)",
                  animationDelay: `${b.delay}s`,
                }}
              >
                {b.label}
              </span>
            ))}
          </div>
        </Reveal>
      </div>

      <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 font-mono text-[11px] tracking-[0.15em] text-faint">
        SCROLL
        <i className="dropline block h-9 w-px bg-gradient-to-b from-faint to-transparent" />
      </div>
    </section>
  );
}
