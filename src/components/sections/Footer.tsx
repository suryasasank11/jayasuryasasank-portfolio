import { site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="relative z-[2] border-t border-edge py-9">
      <div className="mx-auto flex max-w-[1140px] flex-wrap items-center justify-between gap-3.5 px-6">
        <p className="font-mono text-[13px] text-faint">
          <span className="font-medium text-mute">{site.name}</span> · {site.location}
        </p>
        <p className="font-mono text-[13px] text-faint">
          designed &amp; engineered with obsession · {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}
