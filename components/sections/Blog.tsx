"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { posts } from "@/lib/data";
import { IconArrowUpRight } from "@/components/ui/Icons";

/**
 * Blog — writing/insights teaser. Placeholder posts wired to link out later.
 */
export default function Blog() {
  return (
    <section id="blog" className="relative py-28 md:py-36">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Writing"
            title={
              <>
                Notes on <span className="text-gradient-brand">building fast</span>.
              </>
            }
            lede="Field notes on headless commerce, Shopify performance and the craft of high-converting storefronts."
          />
          <button
            type="button"
            className="hidden items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-white/80 transition-colors hover:border-shopify/40 hover:text-white sm:inline-flex"
          >
            All articles
            <IconArrowUpRight width={15} height={15} />
          </button>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {posts.map((post, i) => (
            <motion.article
              key={post.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] transition-colors hover:border-white/20"
            >
              {/* Cover */}
              <div
                className={`relative aspect-[16/10] overflow-hidden ${
                  i % 2 === 0
                    ? "bg-gradient-to-br from-shopify-deep/30 to-ink"
                    : "bg-gradient-to-br from-violet-deep/30 to-ink"
                }`}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-display text-6xl font-bold text-white/[0.06]">{post.tag}</span>
                </div>
                <span className="absolute left-4 top-4 rounded-full bg-black/40 px-3 py-1 text-[11px] font-medium text-white/80 backdrop-blur">
                  {post.tag}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="mb-3 flex items-center gap-3 text-xs text-white/40">
                  <span>{post.date}</span>
                  <span className="h-1 w-1 rounded-full bg-white/20" />
                  <span>{post.read}</span>
                </div>
                <h3 className="font-display text-lg font-semibold leading-snug text-white transition-colors group-hover:text-shopify">
                  {post.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-white/50">{post.excerpt}</p>
                <div className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-white/70 transition-colors group-hover:text-shopify">
                  Read article
                  <IconArrowUpRight
                    width={14}
                    height={14}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
        <p className="mt-8 text-center text-xs text-white/30">
          Placeholder articles — full blog coming soon.
        </p>
      </div>
    </section>
  );
}
