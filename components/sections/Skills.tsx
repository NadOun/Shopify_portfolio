"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { skillGroups } from "@/lib/data";

/**
 * Skills — grouped capability grid with staggered chip reveals.
 */
export default function Skills() {
  return (
    <section id="skills" className="relative py-28 md:py-36">
      <div className="container-x">
        <SectionHeading
          eyebrow="Skills"
          title={
            <>
              A full-stack toolkit, <span className="text-gradient-brand">Shopify-first</span>.
            </>
          }
          lede="Deep in the Shopify ecosystem, fluent across the modern web stack, and serious about the platform and performance work that ties it all together."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, gi) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: gi * 0.06 }}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-colors hover:border-white/20"
            >
              <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-shopify/10 blur-2xl transition-opacity duration-500 group-hover:opacity-100 opacity-0" />
              <div className="mb-4 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-shopify shadow-glow" />
                <h3 className="font-display text-lg font-semibold text-white">{group.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((s, si) => (
                  <motion.span
                    key={s}
                    initial={{ opacity: 0, scale: 0.85 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: gi * 0.06 + si * 0.03 }}
                    className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-sm text-white/70 transition-colors hover:border-shopify/40 hover:text-white"
                  >
                    {s}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
