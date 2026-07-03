"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import MagneticButton from "@/components/ui/MagneticButton";
import { profile } from "@/lib/data";
import { IconMail, IconGithub, IconLinkedin, IconArrowUpRight } from "@/components/ui/Icons";

/**
 * Contact — the closing CTA. Big invitation, a working (mailto-backed) form,
 * and direct channels. No backend required — the form composes a pre-filled
 * email, so it works on any static/edge deployment.
 */
export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(`New project inquiry from ${form.name || "your site"}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`,
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  const field =
    "w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none transition-colors focus:border-shopify/50 focus:bg-white/[0.05]";

  return (
    <section id="contact" className="relative py-28 md:py-36">
      {/* Glow */}
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-[1] mx-auto h-80 max-w-4xl rounded-full bg-shopify/10 blur-[130px]" />

      <div className="container-x">
        <div className="border-gradient relative overflow-hidden rounded-[2rem] glass-strong p-8 md:p-14">
          <div className="grid gap-12 lg:grid-cols-[1fr_1fr]">
            {/* Invitation */}
            <div>
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="chip"
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-shopify opacity-70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-shopify" />
                </span>
                Available for new projects
              </motion.span>

              <h2 className="mt-6 font-display text-4xl font-semibold leading-[1.05] tracking-tightest text-white md:text-5xl">
                Let&apos;s build something
                <br />
                <span className="text-gradient-brand">worth millions.</span>
              </h2>
              <p className="mt-5 max-w-md text-base leading-relaxed text-white/60">
                Have a Shopify Plus build, a headless migration, or a custom app in mind? I&apos;m
                open to fully remote opportunities worldwide. Tell me what you&apos;re building.
              </p>

              <div className="mt-8 space-y-3">
                {[
                  { icon: IconMail, label: profile.email, href: `mailto:${profile.email}` },
                  { icon: IconGithub, label: profile.githubLabel, href: profile.github },
                  { icon: IconLinkedin, label: profile.linkedinLabel, href: profile.linkedin },
                ].map(({ icon: Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 text-sm text-white/70 transition-colors hover:text-white"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-shopify transition-colors group-hover:border-shopify/40">
                      <Icon width={18} height={18} />
                    </span>
                    {label}
                    <IconArrowUpRight
                      width={14}
                      height={14}
                      className="opacity-0 transition-opacity group-hover:opacity-60"
                    />
                  </a>
                ))}
              </div>

              <div className="mt-8 flex items-center gap-2 text-sm text-white/50">
                <span className="h-1.5 w-1.5 rounded-full bg-shopify" />
                {profile.location} · {profile.availability}
              </div>
            </div>

            {/* Form */}
            <div>
              {sent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex h-full flex-col items-center justify-center rounded-2xl border border-shopify/30 bg-shopify/[0.06] p-10 text-center"
                >
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-shopify/20 text-shopify">
                    <IconMail width={26} height={26} />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-white">Your email is ready</h3>
                  <p className="mt-2 text-sm text-white/60">
                    I&apos;ve opened your mail client with the message pre-filled. Looking forward to
                    hearing from you.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="mt-6 text-sm font-medium text-shopify hover:underline"
                  >
                    Send another
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="name" className="mb-1.5 block text-xs font-medium text-white/50">
                      Name
                    </label>
                    <input
                      id="name"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Jane Merchant"
                      className={field}
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="mb-1.5 block text-xs font-medium text-white/50">
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="jane@brand.com"
                      className={field}
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="mb-1.5 block text-xs font-medium text-white/50">
                      Project details
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="We're a Shopify Plus brand looking to go headless…"
                      className={`${field} resize-none`}
                    />
                  </div>
                  <MagneticButton variant="primary" className="w-full" type="submit">
                    Send message
                    <IconArrowUpRight width={16} height={16} />
                  </MagneticButton>
                  <p className="text-center text-xs text-white/30">
                    Opens your mail client · replies within 24h
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
