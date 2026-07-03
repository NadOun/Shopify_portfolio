"use client";

import SectionHeading from "@/components/ui/SectionHeading";
import TiltCard from "@/components/ui/TiltCard";
import Reveal from "@/components/ui/Reveal";
import { expertise } from "@/lib/data";
import { iconMap } from "@/components/ui/Icons";

/**
 * Expertise — the six pillars of Shopify capability, each a tilting glass card.
 */
export default function Expertise() {
  return (
    <section id="expertise" className="relative py-28 md:py-36">
      {/* Section glow */}
      <div className="pointer-events-none absolute inset-x-0 top-1/4 -z-[1] mx-auto h-72 max-w-3xl rounded-full bg-violet-deep/10 blur-[120px]" />

      <div className="container-x">
        <SectionHeading
          eyebrow="Shopify Expertise"
          title={
            <>
              Everything the Shopify <span className="text-gradient-brand">ecosystem</span> demands.
            </>
          }
          lede="Plus architecture, headless storefronts, custom apps, ERP integrations and the performance engineering that makes it all convert."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {expertise.map((item, i) => {
            const Icon = iconMap[item.icon as keyof typeof iconMap];
            return (
              <Reveal key={item.title} delay={i * 0.05}>
                <TiltCard className="group h-full rounded-2xl">
                  <div className="border-gradient relative h-full overflow-hidden rounded-2xl glass p-7">
                    <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-shopify/20 to-violet-deep/20 text-shopify ring-1 ring-white/10">
                      <Icon width={22} height={22} />
                    </div>
                    <h3 className="font-display text-xl font-semibold text-white">{item.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/55">{item.body}</p>
                    <div className="mt-6 h-px w-full bg-gradient-to-r from-shopify/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  </div>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
