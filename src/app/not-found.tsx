import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-[1140px] px-6 pb-24 pt-[160px]">
      <span className="eyebrow mb-3.5">~/404 $ not found</span>
      <h1 className="font-display text-[clamp(34px,5vw,56px)] font-bold tracking-[-0.03em]">That page doesn&apos;t exist.</h1>
      <Link href="/" data-hover className="btn-primary font-display mt-8 inline-flex items-center rounded-full px-6 py-3 font-semibold">Back home</Link>
    </div>
  );
}
