"use client";

/**
 * Marquee — infinite, edge-faded horizontal scroller for the tech ticker.
 * Pauses on hover. Pure CSS animation (no JS per frame).
 */
export default function Marquee({ items }: { items: string[] }) {
  return (
    <div className="mask-fade-x group relative overflow-hidden py-2">
      <div className="flex w-max animate-marquee gap-4 group-hover:[animation-play-state:paused]">
        {[...items, ...items].map((item, i) => (
          <span
            key={i}
            className="whitespace-nowrap rounded-full border border-white/10 bg-white/[0.03] px-5 py-2 text-sm font-medium text-white/60"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
