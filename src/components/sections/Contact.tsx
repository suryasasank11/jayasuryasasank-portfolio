"use client";

import { useState, type FormEvent } from "react";
import { Github, Linkedin, Mail, MapPin, Phone, Send } from "lucide-react";
import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import SpotlightCard from "@/components/ui/SpotlightCard";
import Magnetic from "@/components/ui/Magnetic";
import { toast } from "@/components/ui/Toast";
import { site } from "@/data/site";

export default function Contact() {
  const [sending, setSending] = useState(false);

  function copyEmail() {
    navigator.clipboard.writeText(site.email).then(() => toast("✓ email copied to clipboard"));
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const message = String(data.get("message") ?? "");

    setSending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      if (!res.ok) throw new Error("request failed");
      toast("✓ message sent — I'll get back to you soon");
      form.reset();
    } catch {
      toast("✗ couldn't send — email me directly instead");
    } finally {
      setSending(false);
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
      sub="Open to Data Engineering, AI/ML, and Software Engineering internship conversations."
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
              <label htmlFor="cf-name" className="-mb-2 font-mono text-[12.5px] text-faint">
                NAME
              </label>
              <input
                id="cf-name"
                name="name"
                type="text"
                required
                placeholder="Your name"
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
                placeholder="you@example.com"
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
                placeholder="Your message"
                className="resize-y rounded-xl border border-edge bg-surface px-4 py-[13px] text-[14.5px] text-ink outline-none transition placeholder:text-faint focus:border-indi"
              />
              <Magnetic className="mt-1">
                <button
                  type="submit"
                  data-hover
                  disabled={sending}
                  className="btn-primary font-display inline-flex w-full items-center justify-center gap-2 rounded-full px-[26px] py-[13px] text-[15px] font-semibold disabled:opacity-60"
                >
                  {sending ? "Sending…" : "Send message"} <Send size={17} />
                </button>
              </Magnetic>
            </form>
          </SpotlightCard>
        </Reveal>
      </div>
    </Section>
  );
}
