"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { experience } from "@/lib/data";

/**
 * Experience — a vertical timeline with an animated progress spine.
 */
export default function Experience() {
  return (
    <section id="experience" className="relative py-28 md:py-36">
      <div className="container-x">
        <SectionHeading
          eyebrow="Experience"
          title={
            <>
              Seven years shipping <span className="text-gradient-brand">commerce</span>.
            </>
          }
          lede="From React frontends to lead architect on headless Shopify Plus builds — a track record of turning technical craft into measurable growth."
        />

        <div className="relative mt-16">
          {/* Spine */}
          <div className="absolute left-3 top-2 bottom-2 w-px bg-white/10 md:left-1/2" />
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.4, ease: "easeOut" }}
            className="absolute left-3 top-2 bottom-2 w-px origin-top bg-gradient-to-b from-shopify via-violet-glow to-transparent md:left-1/2"
          />

          <div className="space-y-12">
            {experience.map((job, i) => {
              const left = i % 2 === 0;
              return (
                <motion.div
                  key={job.role + job.period}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  className={`relative pl-10 md:w-1/2 md:pl-0 ${
                    left ? "md:pr-12 md:text-right" : "md:ml-auto md:pl-12"
                  }`}
                >
                  {/* Node */}
                  <span
                    className={`absolute left-[7px] top-6 h-3.5 w-3.5 -translate-x-1/2 rounded-full border-2 border-ink bg-shopify shadow-glow md:left-auto ${
                      left ? "md:-right-[7px] md:translate-x-1/2" : "md:-left-[7px] md:-translate-x-1/2"
                    }`}
                  />

                  <div className="group rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-colors hover:border-shopify/30 hover:bg-white/[0.04]">
                    <div className={`flex items-center gap-3 ${left ? "md:justify-end" : ""}`}>
                      <span className="rounded-full bg-white/5 px-3 py-1 text-xs font-medium text-shopify">
                        {job.period}
                      </span>
                      <span className="text-xs text-white/40">{job.location}</span>
                    </div>
                    <h3 className="mt-3 font-display text-xl font-semibold text-white">{job.role}</h3>
                    <div className="text-sm text-white/50">{job.company}</div>
                    <p className="mt-3 text-sm leading-relaxed text-white/60">{job.summary}</p>
                    <ul className={`mt-4 space-y-2 ${left ? "md:text-right" : ""}`}>
                      {job.points.map((pt) => (
                        <li
                          key={pt}
                          className={`flex gap-2 text-sm text-white/55 ${left ? "md:flex-row-reverse" : ""}`}
                        >
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-shopify" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                    <div className={`mt-4 flex flex-wrap gap-2 ${left ? "md:justify-end" : ""}`}>
                      {job.tags.map((t) => (
                        <span key={t} className="chip">{t}</span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
