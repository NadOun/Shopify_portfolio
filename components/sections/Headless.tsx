"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

/**
 * Headless — a dedicated pitch for headless commerce with an animated
 * architecture flow (Storefront → Hydrogen → Oxygen edge → Shopify).
 */

const layers = [
  { name: "Storefront", sub: "React Server Components", tone: "shopify" },
  { name: "Hydrogen", sub: "Framework + data layer", tone: "shopify" },
  { name: "Oxygen", sub: "Global edge hosting", tone: "violet" },
  { name: "Shopify APIs", sub: "Storefront · Admin · GraphQL", tone: "violet" },
];

const benefits = [
  { k: "Sub-1.5s LCP", v: "Edge-rendered pages that load before the eye can blink." },
  { k: "Zero CLS", v: "Rock-stable layouts engineered for perfect Core Web Vitals." },
  { k: "Composable", v: "Best-of-breed search, CMS and PIM wired into one storefront." },
  { k: "SEO-safe", v: "Server rendering + structured data — no ranking regressions." },
];

export default function Headless() {
  return (
    <section id="headless" className="relative py-28 md:py-36">
      {/* Backdrop grid */}
      <div
        className="pointer-events-none absolute inset-0 -z-[1] opacity-[0.4]"
        style={{
          backgroundImage:
            "radial-gradient(circle at center, rgba(163,133,255,0.06), transparent 60%)",
        }}
      />
      <div className="container-x">
        <div className="grid gap-14 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Headless Commerce"
              title={
                <>
                  Commerce at the <span className="text-gradient-brand">edge</span>.
                </>
              }
              lede="When milliseconds mean revenue, headless is the answer. I architect Hydrogen storefronts on Oxygen that feel native-app fast, anywhere in the world."
            />

            <div className="mt-10 grid grid-cols-2 gap-4">
              {benefits.map((b, i) => (
                <Reveal key={b.k} delay={i * 0.05}>
                  <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
                    <div className="font-display text-lg font-semibold text-shopify">{b.k}</div>
                    <p className="mt-1.5 text-sm leading-relaxed text-white/55">{b.v}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Architecture flow */}
          <Reveal direction="left">
            <div className="relative rounded-3xl border border-white/10 bg-ink-soft/60 p-6 md:p-8">
              <div className="mb-6 flex items-center justify-between">
                <span className="text-xs uppercase tracking-widest text-white/40">Architecture</span>
                <span className="flex items-center gap-1.5 text-xs text-shopify">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-shopify" />
                  live
                </span>
              </div>

              <div className="space-y-3">
                {layers.map((l, i) => (
                  <div key={l.name}>
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.12, duration: 0.5 }}
                      className={`flex items-center justify-between rounded-xl border p-4 ${
                        l.tone === "shopify"
                          ? "border-shopify/20 bg-shopify/[0.06]"
                          : "border-violet-glow/20 bg-violet-glow/[0.06]"
                      }`}
                    >
                      <div>
                        <div className="font-display font-semibold text-white">{l.name}</div>
                        <div className="text-xs text-white/45">{l.sub}</div>
                      </div>
                      <div
                        className={`h-8 w-8 rounded-lg ${
                          l.tone === "shopify" ? "bg-shopify/20" : "bg-violet-glow/20"
                        }`}
                      />
                    </motion.div>
                    {i < layers.length - 1 && (
                      <div className="flex justify-center py-1">
                        <motion.div
                          initial={{ scaleY: 0 }}
                          whileInView={{ scaleY: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: i * 0.12 + 0.1 }}
                          className="h-4 w-px origin-top bg-gradient-to-b from-white/40 to-white/10"
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-6 flex items-center justify-between rounded-xl bg-white/[0.03] px-4 py-3 text-xs">
                <span className="text-white/50">Global response time</span>
                <span className="font-mono font-semibold text-shopify">~40ms edge · 1.3s LCP</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
