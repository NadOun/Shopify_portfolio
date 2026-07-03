"use client";

/**
 * MagneticButton — a CTA that leans toward the cursor and springs back.
 * Renders as a link (href) or button. Two visual variants.
 */

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";

export default function MagneticButton({
  children,
  href,
  onClick,
  variant = "primary",
  className = "",
  ariaLabel,
  type = "button",
}: {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "ghost";
  className?: string;
  ariaLabel?: string;
  type?: "button" | "submit";
}) {
  const ref = useRef<HTMLElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 200, damping: 15 });
  const y = useSpring(my, { stiffness: 200, damping: 15 });
  // Inner content drifts slightly further for a parallax feel.
  const tx = useTransform(x, (v) => v * 1.4);
  const ty = useTransform(y, (v) => v * 1.4);

  function handleMove(e: React.MouseEvent) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    mx.set((e.clientX - (rect.left + rect.width / 2)) * 0.35);
    my.set((e.clientY - (rect.top + rect.height / 2)) * 0.35);
  }
  function reset() {
    mx.set(0);
    my.set(0);
  }

  const base =
    "group relative inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold transition-colors will-change-transform";
  const styles =
    variant === "primary"
      ? "text-ink bg-gradient-to-r from-shopify-bright via-shopify to-shopify-bright shadow-glow hover:shadow-[0_0_80px_-10px_rgba(95,224,142,0.6)]"
      : "text-white/90 glass-strong hover:text-white hover:border-white/20";

  const inner = (
    <motion.span style={{ x: tx, y: ty }} className="relative z-10 inline-flex items-center gap-2">
      {children}
    </motion.span>
  );

  const commonProps = {
    ref: ref as never,
    onMouseMove: handleMove,
    onMouseLeave: reset,
    style: { x, y },
    className: `${base} ${styles} ${className}`,
    "aria-label": ariaLabel,
  };

  if (href) {
    const external = href.startsWith("http");
    return (
      <motion.a
        {...commonProps}
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
      >
        {inner}
      </motion.a>
    );
  }

  return (
    <motion.button {...commonProps} onClick={onClick} type={type}>
      {inner}
    </motion.button>
  );
}
