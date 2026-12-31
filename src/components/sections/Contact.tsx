"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Github, Linkedin, Loader2, Mail, MapPin, Phone, Send } from "lucide-react";
import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import SpotlightCard from "@/components/ui/SpotlightCard";
import Magnetic from "@/components/ui/Magnetic";
import { toast } from "@/components/ui/Toast";
import { site } from "@/data/site";

export default function Contact() {
  function copyEmail() {
    navigator.clipboard.writeText(site.email).then(() => toast("✓ email copied to clipboard"));
  }

  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const form = e.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: String(data.get("name") ?? ""),
          email: String(data.get("email") ?? ""),
          message: String(data.get("message") ?? ""),
          company: String(data.get("company") ?? ""), // honeypot
        }),
      });
      const json: { ok?: boolean; error?: string } = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) {
        throw new Error(json.error ?? "Something went wrong.");
      }
      setStatus("sent");
      form.reset();
      toast("✓ message sent — I'll get back to you soon");
      setTimeout(() => setStatus("idle"), 4000);
    } catch (err) {
      setStatus("idle");
      toast(err instanceof Error ? `✗ ${err.message}` : "✗ something went wrong");
    }
  }

  const rows = [
    { icon: Mail, label: "EMAIL", value: site.email, copy: true },
    { icon: Phone, label: "PHONE", value: site.phone },
    { icon: MapPin, label: "LOCATION", value: site.location },
  ];

  return (
    <Section
      id="contact"
      eyebrow="~/contact $ ping jaya"
      title={
        <>
          Let&apos;s build <span className="grad-text">something together</span>
        </>
      }
      sub="Open to full-time Software, AI and Data Engineering roles across the U.S. Email is the quickest way to reach me."
    >
      <div className="grid grid-cols-2 items-stretch gap-[18px] max-lg:grid-cols-1">
        <Reveal>
          <SpotlightCard className="flex h-full flex-col p-[34px]">
            {rows.map((row) => (
              <div
                key={row.label}
                className="flex items-center gap-[15px] border-b border-edge py-[13px] last-of-type:border-b-0"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[11px] border border-edge bg-surface-2 text-indi">
                  <row.icon size={17} />
                </span>
                <div>
                  <div className="font-mono text-xs text-faint">{row.label}</div>
                  <div className="text-[15px] font-medium">{row.value}</div>
                </div>
                {row.copy && (
                  <button
                    type="button"
                    data-hover
                    onClick={copyEmail}
                    className="ml-auto rounded-lg border border-edge px-3 py-1.5 font-mono text-[11.5px] text-mute transition hover:border-teal hover:text-teal"
                  >
                    copy
                  </button>
                )}
              </div>
            ))}
            <div className="mt-[22px] flex gap-[11px]">
              {[
                { href: site.github, icon: Github, label: "GitHub" },
                { href: site.linkedin, icon: Linkedin, label: "LinkedIn" },
                { href: `mailto:${site.email}`, icon: Mail, label: "Email" },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  data-hover
                  className="grid h-11 w-11 place-items-center rounded-[13px] border border-edge bg-surface text-mute transition hover:-translate-y-1 hover:border-indi hover:text-ink"
                >
                  <social.icon size={19} />
                </a>
              ))}
            </div>
          </SpotlightCard>
        </Reveal>

        <Reveal delay={0.1}>
          <SpotlightCard className="h-full">
            <form onSubmit={onSubmit} className="flex h-full flex-col gap-[15px] p-[34px]">
              {/* honeypot — hidden from humans, catches naive bots */}
              <input
                type="text"
                name="company"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="absolute -left-[9999px] h-0 w-0 opacity-0"
              />
              <label htmlFor="cf-name" className="-mb-2 font-mono text-[12.5px] text-faint">
                NAME
              </label>
              <input
                id="cf-name"
                name="name"
                type="text"
                required
                placeholder="Your Name"
                className="rounded-xl border border-edge bg-surface px-4 py-[13px] text-[14.5px] text-ink outline-none transition placeholder:text-faint focus:border-indi"
              />
              <label htmlFor="cf-email" className="-mb-2 font-mono text-[12.5px] text-faint">
                EMAIL
              </label>
              <input
                id="cf-email"
                name="email"
                type="email"
                required
                placeholder="your-email@domain.com"
                className="rounded-xl border border-edge bg-surface px-4 py-[13px] text-[14.5px] text-ink outline-none transition placeholder:text-faint focus:border-indi"
              />
              <label htmlFor="cf-msg" className="-mb-2 font-mono text-[12.5px] text-faint">
                MESSAGE
              </label>
              <textarea
                id="cf-msg"
                name="message"
                rows={5}
                required
                placeholder="Tell me about the role or the problem you're solving…"
                className="resize-y rounded-xl border border-edge bg-surface px-4 py-[13px] text-[14.5px] text-ink outline-none transition placeholder:text-faint focus:border-indi"
              />
              <Magnetic className="mt-1">
                <button
                  type="submit"
                  data-hover
                  disabled={status === "sending"}
                  className="btn-primary font-display inline-flex w-full items-center justify-center gap-2 rounded-full px-[26px] py-[13px] text-[15px] font-semibold disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {status === "sending" && (
                    <>
                      Sending… <Loader2 size={17} className="animate-spin" />
                    </>
                  )}
                  {status === "sent" && (
                    <>
                      Sent <CheckCircle2 size={17} />
                    </>
                  )}
                  {status === "idle" && (
                    <>
                      Send message <Send size={17} />
                    </>
                  )}
                </button>
              </Magnetic>
            </form>
          </SpotlightCard>
        </Reveal>
      </div>
    </Section>
  );
}