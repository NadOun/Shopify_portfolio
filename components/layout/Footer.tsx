"use client";

import { navLinks, profile } from "@/lib/data";
import { IconGithub, IconLinkedin, IconMail } from "@/components/ui/Icons";

/**
 * Footer — oversized wordmark, quick links and contact rail.
 */
export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 pt-20">
      <div className="container-x">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="mb-4 flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-shopify to-violet-deep text-sm font-bold text-ink">
                N
              </span>
              <span className="font-display text-lg font-semibold text-white">Nad Oun</span>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-white/50">
              Senior Shopify Full-Stack Developer building high-conversion, headless commerce for
              ambitious brands. Based in {profile.location.split(",")[0]} — available worldwide.
            </p>
            <div className="mt-6 flex gap-3">
              {[
                { icon: IconGithub, href: profile.github, label: "GitHub" },
                { icon: IconLinkedin, href: profile.linkedin, label: "LinkedIn" },
                { icon: IconMail, href: `mailto:${profile.email}`, label: "Email" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/60 transition-all hover:border-shopify/50 hover:text-shopify"
                >
                  <Icon width={18} height={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-white/40">
              Navigate
            </h3>
            <ul className="space-y-2.5">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-sm text-white/60 transition-colors hover:text-white">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-white/40">
              Contact
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href={`mailto:${profile.email}`} className="text-white/60 transition-colors hover:text-white">
                  {profile.email}
                </a>
              </li>
              <li className="text-white/60">{profile.location}</li>
              <li className="inline-flex items-center gap-2 text-shopify">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-shopify opacity-70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-shopify" />
                </span>
                Available for work
              </li>
            </ul>
          </div>
        </div>

        {/* Giant wordmark */}
        <div className="mask-fade-b pointer-events-none mt-16 select-none">
          <div className="text-center font-display text-[18vw] font-bold leading-none tracking-tightest text-white/[0.04]">
            NAD OUN
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-8 text-xs text-white/40 sm:flex-row">
          <p>© {new Date().getFullYear()} Nad Oun. Crafted with Next.js, Canvas & obsessive attention to detail.</p>
          <p>Cannes, France · Remote worldwide</p>
        </div>
      </div>
    </footer>
  );
}
