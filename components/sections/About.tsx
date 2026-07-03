"use client";

import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Marquee from "@/components/ui/Marquee";
import { profile } from "@/lib/data";

const ticker = [
  "Shopify Plus", "Hydrogen", "Oxygen", "Remix", "React", "Next.js", "Node.js",
  "GraphQL", "Liquid", "TypeScript", "AWS", "Docker", "TailwindCSS", "ERP Sync",
  "Performance", "SEO", "Headless Commerce",
];

/**
 * About — positioning statement, a short bio, and an infinite tech marquee.
 */
export default function About() {
  return (
    <section id="about" className="relative py-28 md:py-36">
      <div className="container-x">
        <SectionHeading
          eyebrow="About"
          title={
            <>
              A developer who thinks like a <span className="text-gradient-brand">merchant</span>.
            </>
          }
          lede="I don't just ship features — I ship revenue. Every millisecond, every pixel and every checkout step is a lever, and I know how to pull them."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_1fr]">
          <Reveal>
            <p className="text-lg leading-relaxed text-white/70">
              {profile.intro}
            </p>
            <p className="mt-5 leading-relaxed text-white/55">
              I&apos;ve led headless migrations that cut load times below 1.5 seconds, built ERP
              integrations syncing six-figure SKU catalogs in real time, and shipped custom Shopify
              apps used by thousands of merchants. My work sits at the intersection of clean
              architecture and commercial impact.
            </p>
            <p className="mt-5 leading-relaxed text-white/55">
              Based in {profile.location}, working with founders, agencies and Shopify Plus teams
              across the globe — fully remote, fully invested.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="grid grid-cols-2 gap-4 self-start">
            {[
              { k: "Focus", v: "Shopify Plus & Headless" },
              { k: "Stack", v: "Hydrogen · Remix · Next.js" },
              { k: "Superpower", v: "Performance & CVR" },
              { k: "Timezone", v: "CET · flexible overlap" },
            ].map((c) => (
              <div key={c.k} className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
                <div className="text-xs uppercase tracking-widest text-white/35">{c.k}</div>
                <div className="mt-2 font-display text-lg font-semibold text-white">{c.v}</div>
              </div>
            ))}
          </Reveal>
        </div>
      </div>

      {/* Tech marquee */}
      <div className="mt-16">
        <Marquee items={ticker} />
      </div>
    </section>
  );
}
