"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { testimonials } from "@/lib/data";
import { IconQuote } from "@/components/ui/Icons";

/**
 * Testimonials — social proof cards. Placeholder attributions (roles, not
 * names) ready to be swapped for real client quotes.
 */
export default function Testimonials() {
  return (
    <section id="testimonials" className="relative py-28 md:py-36">
      <div className="container-x">
        <SectionHeading
          eyebrow="Testimonials"
          title={
            <>
              Trusted by founders <span className="text-gradient-brand">& Plus teams</span>.
            </>
          }
          lede="What clients say after the launch — when the metrics are in and the storefront is flying."
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="border-gradient group relative flex flex-col rounded-2xl glass p-7"
            >
              <IconQuote
                width={34}
                height={34}
                className="mb-4 text-shopify/40 transition-colors group-hover:text-shopify/70"
              />
              <blockquote className="flex-1 text-[15px] leading-relaxed text-white/75">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-white/10 pt-5">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-shopify/30 to-violet-deep/30 text-sm font-bold text-white ring-1 ring-white/10">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">{t.name}</div>
                  <div className="text-xs text-white/45">{t.role}</div>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-white/30">
          Placeholder testimonials — real client quotes available on request.
        </p>
      </div>
    </section>
  );
}
