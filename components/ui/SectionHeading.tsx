"use client";

import Reveal from "./Reveal";

/**
 * SectionHeading — consistent eyebrow + huge title + optional lede.
 */
export default function SectionHeading({
  eyebrow,
  title,
  lede,
  align = "left",
}: {
  eyebrow: string;
  title: React.ReactNode;
  lede?: string;
  align?: "left" | "center";
}) {
  const alignment = align === "center" ? "items-center text-center mx-auto" : "items-start text-left";
  return (
    <div className={`flex max-w-2xl flex-col gap-4 ${alignment}`}>
      <Reveal>
        <span className="chip">
          <span className="h-1.5 w-1.5 rounded-full bg-shopify shadow-glow" />
          {eyebrow}
        </span>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 className="text-balance font-display text-4xl font-semibold leading-[1.05] tracking-tightest text-gradient sm:text-5xl md:text-6xl">
          {title}
        </h2>
      </Reveal>
      {lede && (
        <Reveal delay={0.1}>
          <p className="text-balance text-base leading-relaxed text-white/55 md:text-lg">{lede}</p>
        </Reveal>
      )}
    </div>
  );
}
