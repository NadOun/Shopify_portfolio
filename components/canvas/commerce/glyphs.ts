/**
 * glyphs.ts — abstract commerce iconography that drifts through the far
 * background. Shapes are intentionally minimal outlines (shopping bag, cart,
 * package, barcode, checkout arrow) rendered at very low alpha so they read as
 * texture / environment, never as literal UI.
 */
import { CONFIG, hash } from "./config";

type GlyphKind = 0 | 1 | 2 | 3 | 4; // bag, cart, package, barcode, arrow

/** Draw a single abstract glyph as a faint stroke at (x, y). */
export function drawGlyph(
  ctx: CanvasRenderingContext2D,
  kind: GlyphKind,
  x: number,
  y: number,
  s: number,
  alpha: number,
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = "rgba(180, 210, 200, 1)";
  ctx.lineWidth = 1;
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  ctx.beginPath();

  switch (kind) {
    case 0: {
      // Shopping bag: trapezoid body + handle arc.
      const w = s,
        h = s * 1.15;
      ctx.moveTo(-w * 0.4, -h * 0.3);
      ctx.lineTo(w * 0.4, -h * 0.3);
      ctx.lineTo(w * 0.5, h * 0.5);
      ctx.lineTo(-w * 0.5, h * 0.5);
      ctx.closePath();
      ctx.moveTo(-w * 0.22, -h * 0.3);
      ctx.arc(0, -h * 0.3, w * 0.22, Math.PI, 0);
      break;
    }
    case 1: {
      // Cart: basket + two wheels + handle.
      ctx.moveTo(-s * 0.5, -s * 0.4);
      ctx.lineTo(-s * 0.32, -s * 0.4);
      ctx.lineTo(-s * 0.16, s * 0.22);
      ctx.lineTo(s * 0.42, s * 0.22);
      ctx.lineTo(s * 0.54, -s * 0.16);
      ctx.lineTo(-s * 0.24, -s * 0.16);
      ctx.moveTo(-s * 0.05, s * 0.42);
      ctx.arc(-s * 0.08, s * 0.42, s * 0.06, 0, Math.PI * 2);
      ctx.moveTo(s * 0.36, s * 0.42);
      ctx.arc(s * 0.33, s * 0.42, s * 0.06, 0, Math.PI * 2);
      break;
    }
    case 2: {
      // Package: box with lid seam + tape line.
      const d = s * 0.5;
      ctx.moveTo(-d, -d * 0.6);
      ctx.lineTo(0, -d);
      ctx.lineTo(d, -d * 0.6);
      ctx.lineTo(d, d * 0.6);
      ctx.lineTo(0, d);
      ctx.lineTo(-d, d * 0.6);
      ctx.closePath();
      ctx.moveTo(-d, -d * 0.6);
      ctx.lineTo(0, 0);
      ctx.lineTo(d, -d * 0.6);
      ctx.moveTo(0, 0);
      ctx.lineTo(0, d);
      break;
    }
    case 3: {
      // Barcode fragment: uneven vertical bars.
      const n = 6;
      for (let i = 0; i < n; i++) {
        const bx = -s * 0.5 + (i / (n - 1)) * s;
        const bh = s * (0.4 + hash(i * 3.3) * 0.5);
        ctx.moveTo(bx, -bh * 0.5);
        ctx.lineTo(bx, bh * 0.5);
      }
      break;
    }
    default: {
      // Checkout arrow: chevron pointing right within a rounded track.
      ctx.moveTo(-s * 0.4, 0);
      ctx.lineTo(s * 0.2, 0);
      ctx.moveTo(s * 0.0, -s * 0.25);
      ctx.lineTo(s * 0.28, 0);
      ctx.lineTo(s * 0.0, s * 0.25);
      break;
    }
  }
  ctx.stroke();
  ctx.restore();
}

interface FloatingGlyph {
  kind: GlyphKind;
  x: number;
  y: number;
  size: number;
  vx: number;
  vy: number;
  age: number;
  life: number;
  seed: number;
}

/**
 * FloatingGlyphs — a small pool of drifting background glyphs that fade in and
 * out. Pooled (no per-frame allocation); positions respawn when a glyph dies.
 */
export class FloatingGlyphs {
  private pool: FloatingGlyph[] = [];
  private w = 0;
  private h = 0;

  constructor() {
    for (let i = 0; i < CONFIG.glyph.concurrent; i++) {
      this.pool.push({
        kind: 0, x: 0, y: 0, size: 0, vx: 0, vy: 0,
        age: 0, life: 1, seed: i,
      });
    }
  }

  resize(w: number, h: number) {
    this.w = w;
    this.h = h;
    for (let i = 0; i < this.pool.length; i++) this.respawn(this.pool[i], true);
  }

  private respawn(g: FloatingGlyph, initial = false) {
    g.kind = (Math.floor(hash(g.seed + performanceNow()) * 5) % 5) as GlyphKind;
    g.x = hash(g.seed * 7.1 + 1) * this.w;
    g.y = hash(g.seed * 3.7 + 2) * this.h;
    g.size = 22 + hash(g.seed * 5.5) * 30;
    const ang = hash(g.seed * 9.2) * Math.PI * 2;
    const sp = 3 + hash(g.seed * 2.4) * 5;
    g.vx = Math.cos(ang) * sp;
    g.vy = Math.sin(ang) * sp;
    g.life = CONFIG.glyph.life * (0.7 + hash(g.seed * 1.9) * 0.6);
    g.age = initial ? hash(g.seed) * g.life : 0;
    g.seed += 13.37;
  }

  update(dt: number) {
    for (let i = 0; i < this.pool.length; i++) {
      const g = this.pool[i];
      g.age += dt;
      g.x += g.vx * dt;
      g.y += g.vy * dt;
      if (g.age >= g.life) this.respawn(g);
    }
  }

  /** Draw all glyphs with a parallax offset (far layer). */
  draw(ctx: CanvasRenderingContext2D, offX: number, offY: number) {
    const { maxAlpha } = CONFIG.glyph;
    for (let i = 0; i < this.pool.length; i++) {
      const g = this.pool[i];
      // Triangular fade over life.
      const t = g.age / g.life;
      const fade = t < 0.2 ? t / 0.2 : t > 0.8 ? (1 - t) / 0.2 : 1;
      drawGlyph(ctx, g.kind, g.x + offX, g.y + offY, g.size, maxAlpha * fade);
    }
  }
}

/** Monotonic-ish time source usable for seeding (avoids Date.now bans). */
function performanceNow() {
  return typeof performance !== "undefined" ? performance.now() * 0.001 : 0;
}
