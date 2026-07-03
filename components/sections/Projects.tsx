"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import TiltCard from "@/components/ui/TiltCard";
import { Mockup } from "@/components/mockups/Mockups";
import { projects } from "@/lib/data";
import { IconArrowUpRight } from "@/components/ui/Icons";

/**
 * Projects — alternating, large-format case studies with live mockups,
 * tilt-on-hover previews and outcome metrics.
 */
export default function Projects() {
  return (
    <section id="work" className="relative py-28 md:py-36">
      <div className="container-x">
        <SectionHeading
          eyebrow="Selected Work"
          title={
            <>
              Builds that moved <span className="text-gradient-brand">the numbers</span>.
            </>
          }
          lede="A selection of Shopify Plus and headless commerce projects — each one shipped to production and measured by revenue, not vanity metrics."
        />

        <div className="mt-16 space-y-20 md:space-y-28">
          {projects.map((p, i) => {
            const flip = i % 2 === 1;
            return (
              <motion.article
                key={p.name}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14"
              >
                {/* Mockup */}
                <div className={`group ${flip ? "lg:order-2" : ""}`}>
                  <TiltCard intensity={6} className="rounded-2xl">
                    <div
                      className={`relative rounded-2xl border border-white/10 p-4 shadow-2xl ${
                        p.accent === "shopify"
                          ? "bg-gradient-to-br from-shopify-deep/20 to-ink"
                          : "bg-gradient-to-br from-violet-deep/20 to-ink"
                      }`}
                    >
                      <div className="aspect-[4/3]">
                        <Mockup kind={p.mockup} />
                      </div>
                      <div
                        className={`pointer-events-none absolute -inset-2 -z-10 rounded-3xl opacity-40 blur-2xl ${
                          p.accent === "shopify" ? "bg-shopify/20" : "bg-violet-glow/20"
                        }`}
                      />
                    </div>
                  </TiltCard>
                </div>

                {/* Copy */}
                <div className={flip ? "lg:order-1" : ""}>
                  <div className="flex items-center gap-3 text-xs">
                    <span
                      className={`rounded-full px-3 py-1 font-medium ${
                        p.accent === "shopify"
                          ? "bg-shopify/15 text-shopify"
                          : "bg-violet-glow/15 text-violet-glow"
                      }`}
                    >
                      {p.category}
                    </span>
                    <span className="text-white/40">{p.year}</span>
                  </div>
                  <h3 className="mt-4 font-display text-3xl font-semibold text-white md:text-4xl">
                    {p.name}
                  </h3>
                  <p className="mt-4 max-w-lg text-base leading-relaxed text-white/60">{p.blurb}</p>

                  {/* Metrics */}
                  <div className="mt-7 grid grid-cols-3 gap-3">
                    {p.metrics.map((m) => (
                      <div key={m.label} className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
                        <div className="font-display text-2xl font-bold text-white">{m.value}</div>
                        <div className="mt-1 text-[11px] text-white/45">{m.label}</div>
                      </div>
                    ))}
                  </div>

                  {/* Stack */}
                  <div className="mt-6 flex flex-wrap gap-2">
                    {p.stack.map((s) => (
                      <span key={s} className="chip">{s}</span>
                    ))}
                  </div>

                  <button
                    type="button"
                    className="group/btn mt-7 inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-shopify"
                  >
                    View case study
                    <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 transition-all group-hover/btn:border-shopify group-hover/btn:bg-shopify/10">
                      <IconArrowUpRight width={14} height={14} />
                    </span>
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
