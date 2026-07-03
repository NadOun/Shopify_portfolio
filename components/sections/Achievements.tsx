"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { achievements } from "@/lib/data";

/**
 * Count-up number that animates once when scrolled into view.
 * Parses the numeric part of values like "+18%", "1.4s", "100" and preserves
 * the surrounding prefix/suffix.
 */
function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [display, setDisplay] = useState(value.replace(/[\d.]+/, "0"));

  useEffect(() => {
    if (!inView) return;
    const match = value.match(/[\d.]+/);
    if (!match) {
      setDisplay(value);
      return;
    }
    const target = parseFloat(match[0]);
    const decimals = (match[0].split(".")[1] || "").length;
    const prefix = value.slice(0, match.index);
    const suffix = value.slice((match.index ?? 0) + match[0].length);
    const duration = 1200;
    let raf = 0;
    let start = 0;

    const tick = (ts: number) => {
      if (!start) start = ts;
      const t = Math.min((ts - start) / duration, 1);
      // easeOutExpo
      const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
      const current = (target * eased).toFixed(decimals);
      setDisplay(`${prefix}${current}${suffix}`);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return <span ref={ref}>{display}</span>;
}

/**
 * Achievements — headline metrics as glowing, count-up stat cards.
 */
export default function Achievements() {
  return (
    <section id="results" className="relative py-28 md:py-36">
      <div className="container-x">
        <SectionHeading
          eyebrow="Performance Achievements"
          title={
            <>
              Numbers that made <span className="text-gradient-brand">CFOs smile</span>.
            </>
          }
          lede="Real outcomes from real Shopify Plus builds — conversion, speed and scale that translate directly into revenue."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {achievements.map((a, i) => (
            <motion.div
              key={a.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.06 }}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-7 transition-transform duration-300 hover:-translate-y-1"
            >
              <div
                className={`pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full blur-2xl transition-opacity duration-500 group-hover:opacity-100 opacity-40 ${
                  a.accent === "shopify" ? "bg-shopify/20" : "bg-violet-glow/20"
                }`}
              />
              <div
                className={`font-display text-5xl font-bold tracking-tight md:text-6xl ${
                  a.accent === "shopify" ? "text-shopify" : "text-violet-glow"
                }`}
              >
                <CountUp value={a.value} />
              </div>
              <div className="mt-3 text-base font-semibold text-white">{a.label}</div>
              <p className="mt-2 text-sm leading-relaxed text-white/50">{a.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
