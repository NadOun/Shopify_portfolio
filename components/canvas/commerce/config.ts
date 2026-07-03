/**
 * config.ts — the single place to tune the Commerce Intelligence Network.
 *
 * Everything visual and behavioural is driven from CONFIG + PALETTE so the
 * effect is trivial to re-skin or re-balance without touching engine logic.
 */

export type RGB = readonly [number, number, number];

/**
 * Premium, restrained palette. Dark base, Shopify green lead, cool support
 * tones (emerald / cyan / purple) and a soft white for highlights.
 * Deliberately NO saturated rainbow hues.
 */
export const PALETTE = {
  background: [5, 5, 5] as RGB, // #050505
  shopify: [149, 191, 71] as RGB, // #95BF47
  emerald: [22, 189, 137] as RGB,
  cyan: [72, 196, 240] as RGB,
  purple: [167, 139, 250] as RGB,
  white: [226, 234, 240] as RGB,
} as const;

/**
 * Per-particle colour table. Weighted toward Shopify/emerald/white so the
 * field reads green; cyan/purple are accents. `weight` biases random picks.
 */
export const NODE_COLORS: { rgb: RGB; weight: number }[] = [
  { rgb: PALETTE.shopify, weight: 0.34 },
  { rgb: PALETTE.emerald, weight: 0.26 },
  { rgb: PALETTE.white, weight: 0.18 },
  { rgb: PALETTE.cyan, weight: 0.14 },
  { rgb: PALETTE.purple, weight: 0.08 },
];

/** Order-pulse colours: green = purchase, purple = API, blue = analytics. */
export const PULSE_COLORS: RGB[] = [PALETTE.shopify, PALETTE.purple, PALETTE.cyan];

/** Shopify vocabulary that fades in/out as ambient labels. */
export const LABELS = [
  "Liquid", "Hydrogen", "GraphQL", "Storefront API", "Checkout", "Shopify Plus",
  "Hydrogen React", "Oxygen", "Webhook", "Metafields", "App Bridge", "Functions",
  "Markets", "B2B", "Flow", "Metaobjects", "Cart API", "Fulfillment",
];

export const CONFIG = {
  /** Five depth layers: 0 = background dust … 4 = foreground glow. */
  layers: 5,

  particle: {
    /** Hard bounds requested by the brief. */
    min: 2000,
    max: 8000,
    /** Screen-area → count divisor (smaller = denser). Tuned per pointer type. */
    areaDivisorFine: 320,
    areaDivisorCoarse: 1500,
    /** Base node radius range (scaled per layer + DPR later). */
    sizeMin: 0.6,
    sizeMax: 2.2,
    /** Velocity damping (per frame @60fps). */
    damping: 0.9,
    /** Max speed clamp keeps motion elegant, never frantic. */
    maxSpeed: 2.6,
  },

  flow: {
    /** Field cell size in CSS px (coarse → cheap to recompute each frame). */
    cellSize: 46,
    /** Spatial frequency of the procedural field. */
    scale: 0.0016,
    /** How fast the field itself evolves over time. */
    speed: 0.06,
    /** Steering force applied toward the local flow direction. */
    strength: 0.05,
  },

  cluster: {
    /** Number of drifting "commerce hubs" particles gravitate toward. */
    count: 7,
    /** Gentle cohesion pulling particles into intelligent clusters. */
    strength: 0.0016,
    /** How fast hubs wander. */
    drift: 0.04,
  },

  connection: {
    /** Base neighbour link distance (CSS px); grows with scroll evolution. */
    distance: 26,
    distanceGrowth: 12, // added at full enterprise scale
    /** Alpha quantisation buckets (batched stroking → few draw calls). */
    levels: 5,
    baseAlpha: 0.5,
    /** Safety cap on segments per frame. */
    maxSegments: 26000,
  },

  cursor: {
    /** Intelligence-field radius (CSS px). */
    radius: 210,
    /** Tangential (re-routing) force — swirl, not shove. */
    swirl: 0.9,
    /** Mild inward pull so paths reorganise around the cursor. */
    pull: 0.18,
    /** Pointer speed (px/frame) above which energy ripples spawn. */
    fastThreshold: 34,
  },

  pulse: {
    poolSize: 90,
    /** Progress per second along an edge. */
    speed: 2.4,
    /** Base spawns/sec at minimum network fill (scaled by fill + energy). */
    spawnRate: 14,
    /** Max hop distance when routing to the next node (CSS px). */
    hop: 60,
    /** How strongly a passing pulse lights a node (0..1). */
    activation: 1,
    /** Node activation decay per frame. */
    decay: 0.94,
    /** Extra radius a fully-activated node gains. */
    expand: 2.4,
  },

  ripple: {
    poolSize: 12,
    speed: 460, // px/sec expansion
    band: 70, // influence thickness
    force: 0.6,
  },

  label: {
    concurrent: 4,
    fadeIn: 0.9,
    hold: 2.2,
    fadeOut: 1.4,
    drift: 10, // px upward over life
  },

  glyph: {
    concurrent: 5,
    maxAlpha: 0.1,
    life: 14, // seconds
  },

  scroll: {
    /** Network fill (fraction of nodes active) at the very top (startup). */
    startFill: 0.16,
    /** Fraction active at full scroll (enterprise). */
    endFill: 1,
    /** Easing of current fill toward target. */
    ease: 0.05,
  },

  intro: {
    /** Seconds for the network to assemble itself on load. */
    duration: 2.6,
  },

  idle: {
    /** Seconds without input before the network relaxes. */
    after: 2.5,
    /** Calm ramp speed. */
    ease: 0.02,
  },

  /** Parallax strength per layer (0 = static dust … strong foreground). */
  parallax: [0.006, 0.018, 0.036, 0.06, 0.09],
  /** Per-layer alpha (depth-of-field: far = dim, near = bright). */
  layerAlpha: [0.34, 0.55, 0.78, 0.95, 1],
  /** Per-layer glow-sprite size multiplier (far = softer/larger bloom). */
  layerGlow: [2.6, 2.2, 1.9, 1.7, 1.6],
} as const;

/* ---------------------------------------------------------------- math ---- */

export const clamp = (v: number, lo: number, hi: number) =>
  v < lo ? lo : v > hi ? hi : v;

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export const smoothstep = (e0: number, e1: number, x: number) => {
  const t = clamp((x - e0) / (e1 - e0), 0, 1);
  return t * t * (3 - 2 * t);
};

/** Deterministic per-index pseudo-random (stable across frames, no state). */
export const hash = (i: number) => {
  const s = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};

export type DeviceTier = "low" | "mid" | "high";

/** Choose a particle budget from screen area + hardware, within brief bounds. */
export function resolveParticleCount(
  cssW: number,
  cssH: number,
): { count: number; tier: DeviceTier } {
  const coarse =
    typeof window !== "undefined" &&
    window.matchMedia("(pointer: coarse)").matches;
  const cores =
    (typeof navigator !== "undefined" && navigator.hardwareConcurrency) || 4;
  const mem =
    (typeof navigator !== "undefined" &&
      (navigator as unknown as { deviceMemory?: number }).deviceMemory) ||
    4;

  const tier: DeviceTier =
    coarse || cores <= 4 || mem <= 3 ? "low" : cores <= 8 ? "mid" : "high";

  const divisor = coarse
    ? CONFIG.particle.areaDivisorCoarse
    : CONFIG.particle.areaDivisorFine;
  const areaCount = Math.round((cssW * cssH) / divisor);

  const ceiling = tier === "high" ? 8000 : tier === "mid" ? 4600 : 2400;
  const floor = coarse ? 1600 : CONFIG.particle.min;

  return { count: clamp(areaCount, floor, ceiling), tier };
}
