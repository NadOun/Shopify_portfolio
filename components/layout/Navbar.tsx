"use client";

/**
 * Navbar — glass floating nav with a scroll-progress bar and active-section
 * highlighting via IntersectionObserver. Collapses to a menu on mobile.
 */

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { navLinks, profile } from "@/lib/data";
import { IconGithub, IconLinkedin } from "@/components/ui/Icons";

export default function Navbar() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the nav item for whichever section is centered.
  useEffect(() => {
    const ids = navLinks.map((l) => l.href.slice(1));
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`transition-all duration-500 ${
          scrolled ? "py-2" : "py-4"
        }`}
      >
        <nav className="container-x">
          <div
            className={`flex items-center justify-between rounded-full px-3 py-2 transition-all duration-500 ${
              scrolled ? "glass-strong shadow-glow-violet" : "border border-transparent"
            }`}
          >
            {/* Brand */}
            <a href="#top" className="group flex items-center gap-2.5 pl-2" aria-label="Nad Oun — home">
              <span className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-shopify to-violet-deep text-sm font-bold text-ink">
                N
                <span className="absolute inset-0 rounded-lg bg-shopify/40 blur-md transition-opacity duration-300 group-hover:opacity-100 opacity-0" />
              </span>
              <span className="font-display text-sm font-semibold tracking-tight text-white">
                Nad Oun
              </span>
            </a>

            {/* Desktop links */}
            <ul className="hidden items-center gap-1 md:flex">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`relative rounded-full px-3.5 py-1.5 text-sm transition-colors ${
                      active === link.href.slice(1)
                        ? "text-white"
                        : "text-white/55 hover:text-white"
                    }`}
                  >
                    {active === link.href.slice(1) && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 -z-10 rounded-full bg-white/10"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            {/* Right cluster */}
            <div className="flex items-center gap-1.5 pr-1">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="hidden h-9 w-9 items-center justify-center rounded-full text-white/60 transition-colors hover:bg-white/10 hover:text-white sm:flex"
              >
                <IconGithub width={18} height={18} />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="hidden h-9 w-9 items-center justify-center rounded-full text-white/60 transition-colors hover:bg-white/10 hover:text-white sm:flex"
              >
                <IconLinkedin width={18} height={18} />
              </a>
              <a
                href="#contact"
                className="ml-1 hidden rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink transition-transform hover:scale-[1.03] active:scale-95 sm:inline-block"
              >
                Let&apos;s talk
              </a>
              {/* Mobile toggle */}
              <button
                onClick={() => setOpen((v) => !v)}
                aria-label="Toggle menu"
                aria-expanded={open}
                className="flex h-9 w-9 items-center justify-center rounded-full text-white md:hidden"
              >
                <div className="space-y-1">
                  <span
                    className={`block h-0.5 w-5 bg-white transition-transform ${open ? "translate-y-1.5 rotate-45" : ""}`}
                  />
                  <span className={`block h-0.5 w-5 bg-white transition-opacity ${open ? "opacity-0" : ""}`} />
                  <span
                    className={`block h-0.5 w-5 bg-white transition-transform ${open ? "-translate-y-1.5 -rotate-45" : ""}`}
                  />
                </div>
              </button>
            </div>
          </div>

          {/* Mobile menu */}
          {open && (
            <motion.ul
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-strong mt-2 space-y-1 rounded-2xl p-3 md:hidden"
            >
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-xl px-4 py-2.5 text-sm text-white/70 hover:bg-white/5 hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="mt-1 block rounded-xl bg-shopify px-4 py-2.5 text-center text-sm font-semibold text-ink"
                >
                  Let&apos;s talk
                </a>
              </li>
            </motion.ul>
          )}
        </nav>
      </div>

      {/* Scroll progress bar */}
      <motion.div
        style={{ scaleX: progress }}
        className="h-px origin-left bg-gradient-to-r from-shopify via-violet-glow to-shopify"
      />
    </header>
  );
}
