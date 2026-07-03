"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { apps } from "@/lib/data";
import { iconMap, IconStar } from "@/components/ui/Icons";

/**
 * Apps — the four custom Shopify apps, presented like App Store listings.
 */
export default function Apps() {
  return (
    <section id="apps" className="relative py-28 md:py-36">
      <div className="container-x">
        <SectionHeading
          eyebrow="Featured Shopify Apps"
          title={
            <>
              Four apps merchants <span className="text-gradient-brand">actually love</span>.
            </>
          }
          lede="Public and custom apps built on Remix, App Bridge and Shopify Functions — from subscriptions to real-time ERP sync."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2">
          {apps.map((app, i) => {
            const Icon = iconMap[app.icon as keyof typeof iconMap];
            return (
              <motion.div
                key={app.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.06 }}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-colors hover:border-shopify/30"
              >
                <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-shopify/10 blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="flex items-start gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-shopify/25 to-violet-deep/25 text-shopify ring-1 ring-white/10">
                    <Icon width={26} height={26} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-lg font-semibold text-white">{app.name}</h3>
                      <span className="flex items-center gap-1 text-xs font-semibold text-white/70">
                        <IconStar width={13} height={13} className="text-shopify" />
                        {app.rating}
                      </span>
                    </div>
                    <div className="text-sm text-shopify/80">{app.tagline}</div>
                    <p className="mt-3 text-sm leading-relaxed text-white/55">{app.description}</p>
                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      <span className="rounded-md bg-white/5 px-2.5 py-1 text-[11px] text-white/50">
                        {app.installs}
                      </span>
                      {app.stack.map((s) => (
                        <span key={s} className="text-[11px] text-white/40">· {s}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
