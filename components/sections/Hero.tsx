"use client";

/**
 * Hero — the 15-second impression. Huge kinetic headline, animated code
 * snippets drifting behind glass, portrait placeholder with orbiting badge,
 * live-status chip, magnetic CTAs and a stat strip.
 * The NeuralCanvas lives behind everything (rendered in the page shell).
 */

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import MagneticButton from "@/components/ui/MagneticButton";
import { profile, stats } from "@/lib/data";
import { IconArrow, IconArrowUpRight } from "@/components/ui/Icons";

// Floating code fragments — the "digital commerce" texture.
const snippets = [
  { code: "await storefront.query(PRODUCT)", top: "18%", left: "6%", delay: 0 },
  { code: "export default function Hydrogen()", top: "30%", right: "4%", delay: 0.6 },
  { code: "shopify.functions.discount()", top: "66%", left: "3%", delay: 1.2 },
  { code: "LCP 1.3s · CLS 0 · 100/100", top: "74%", right: "7%", delay: 0.9 },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 26, filter: "blur(8px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      ref={ref}
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden pb-16 pt-32"
    >
      {/* Ambient gradient orbs */}
      <div className="pointer-events-none absolute inset-0 -z-[5]">
        <div className="absolute left-1/4 top-1/4 h-[38rem] w-[38rem] -translate-x-1/2 rounded-full bg-shopify/10 blur-[130px]" />
        <div className="absolute right-1/4 top-1/3 h-[34rem] w-[34rem] translate-x-1/2 rounded-full bg-violet-deep/20 blur-[130px]" />
      </div>

      {/* Floating code snippets */}
      {snippets.map((s, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 + s.delay, duration: 1 }}
          style={{ top: s.top, left: s.left, right: s.right }}
          className="pointer-events-none absolute hidden lg:block"
        >
          <motion.div
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 6 + i, repeat: Infinity, ease: "easeInOut", delay: s.delay }}
            className="glass rounded-lg px-3 py-2 font-mono text-[11px] text-shopify/80 shadow-lg"
          >
            <span className="text-white/30">{"</>"}</span> {s.code}
          </motion.div>
        </motion.div>
      ))}

      <motion.div style={{ y, opacity }} className="container-x relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Copy column */}
          <motion.div variants={container} initial="hidden" animate="show">
            <motion.div variants={item}>
              <span className="chip">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-shopify opacity-70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-shopify" />
                </span>
                Available for Shopify Plus work · Remote worldwide
              </span>
            </motion.div>

            <motion.h1
              variants={item}
              className="mt-6 font-display text-5xl font-semibold leading-[0.98] tracking-tightest text-white sm:text-6xl md:text-7xl"
            >
              I build Shopify
              <br />
              experiences that
              <br />
              <span className="text-gradient-brand">generate millions.</span>
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-6 max-w-xl text-balance text-base leading-relaxed text-white/60 md:text-lg"
            >
              {profile.name} — {profile.title}. {profile.intro}
            </motion.p>

            <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-4">
              <MagneticButton href="#work" variant="primary">
                View selected work
                <IconArrow width={18} height={18} className="transition-transform group-hover:translate-x-1" />
              </MagneticButton>
              <MagneticButton href="#contact" variant="ghost">
                Start a project
                <IconArrowUpRight width={16} height={16} />
              </MagneticButton>
            </motion.div>

            {/* Tech line */}
            <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-white/35">
              {["Shopify Plus", "Hydrogen", "Remix", "Next.js", "TypeScript", "GraphQL"].map((t) => (
                <span key={t} className="flex items-center gap-1.5">
                  <span className="h-1 w-1 rounded-full bg-shopify" />
                  {t}
                </span>
              ))}
            </motion.div>
          </motion.div>

          {/* Portrait column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative mx-auto w-full max-w-sm"
          >
            <div className="border-gradient group relative aspect-[4/5] overflow-hidden rounded-3xl glass-strong">
              {/* Portrait placeholder — swap for a real photo */}
              <div className="absolute inset-0 bg-gradient-to-br from-violet-deep/30 via-ink to-shopify-deep/25" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative">
                  <div className="absolute inset-0 rounded-full bg-shopify/20 blur-3xl" />
                  <span className="relative font-display text-[7rem] font-bold text-white/90">NO</span>
                </div>
              </div>
              {/* subtle scanlines */}
              <div
                className="absolute inset-0 opacity-[0.06]"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(0deg, #fff 0, #fff 1px, transparent 1px, transparent 4px)",
                }}
              />
              {/* Bottom info bar */}
              <div className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-2xl glass px-4 py-3">
                <div>
                  <div className="text-sm font-semibold text-white">{profile.name}</div>
                  <div className="text-[11px] text-white/50">{profile.location}</div>
                </div>
                <div className="rounded-full bg-shopify/15 px-2.5 py-1 text-[10px] font-semibold text-shopify">
                  5+ yrs Plus
                </div>
              </div>
            </div>

            {/* Orbiting badge */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -left-6 top-10 hidden rounded-2xl glass-strong px-4 py-3 shadow-glow sm:block"
            >
              <div className="text-2xl font-bold text-shopify">100</div>
              <div className="text-[10px] text-white/50">Lighthouse</div>
            </motion.div>
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -right-5 bottom-24 hidden rounded-2xl glass-strong px-4 py-3 shadow-glow-violet sm:block"
            >
              <div className="text-2xl font-bold text-violet-glow">1.3s</div>
              <div className="text-[10px] text-white/50">LCP</div>
            </motion.div>
          </motion.div>
        </div>

        {/* Stat strip */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 md:grid-cols-4"
        >
          {stats.map((s) => (
            <div key={s.label} className="bg-white/[0.02] px-6 py-6 text-center">
              <div className="font-display text-3xl font-bold text-white md:text-4xl">{s.value}</div>
              <div className="mt-1 text-xs text-white/45">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/30 md:flex"
      >
        <span className="text-[10px] uppercase tracking-widest">Scroll</span>
        <div className="flex h-9 w-5 items-start justify-center rounded-full border border-white/20 p-1">
          <motion.span
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.6, repeat: Infinity }}
            className="h-1.5 w-1.5 rounded-full bg-shopify"
          />
        </div>
      </motion.div>
    </section>
  );
}
