/**
 * CommerceNetwork — the engine behind the signature "Commerce Intelligence
 * Network" animation.
 *
 * A data-oriented particle system (Typed Arrays, object pooling, zero
 * per-frame allocations in the hot path) that renders a living commerce graph:
 * nodes organise into clusters via a procedural flow field, neighbours wire up
 * into a glowing mesh, and order/API/analytics pulses route through the graph
 * lighting nodes as they pass. The cursor behaves as an optimisation field, the
 * scroll position evolves the network from startup to enterprise scale, and the
 * whole thing assembles itself on load and relaxes when idle.
 *
 * Public API: `new CommerceNetwork(canvas)` → `.start()` → `.destroy()`.
 * All tuning lives in ./config.
 */

import {
  CONFIG,
  NODE_COLORS,
  PULSE_COLORS,
  PALETTE,
  LABELS,
  RGB,
  clamp,
  lerp,
  smoothstep,
  hash,
  resolveParticleCount,
} from "./config";
import { SpatialGrid } from "./SpatialGrid";
import { FlowField } from "./FlowField";
import { FloatingGlyphs } from "./glyphs";

/* --------------------------------------------------------- small helpers -- */

type Surface = { canvas: HTMLCanvasElement | OffscreenCanvas; ctx: CanvasRenderingContext2D };

/** Create an OffscreenCanvas surface when available, else a DOM canvas. */
function createSurface(w: number, h: number): Surface {
  let canvas: HTMLCanvasElement | OffscreenCanvas;
  if (typeof OffscreenCanvas !== "undefined") {
    canvas = new OffscreenCanvas(Math.max(1, w), Math.max(1, h));
  } else {
    canvas = document.createElement("canvas");
    canvas.width = Math.max(1, w);
    canvas.height = Math.max(1, h);
  }
  const ctx = canvas.getContext("2d") as unknown as CanvasRenderingContext2D;
  return { canvas, ctx };
}

/** Pre-render a soft, additive glow sprite tinted `color`. */
function makeGlowSprite(color: RGB, size = 64): HTMLCanvasElement | OffscreenCanvas {
  const { canvas, ctx } = createSurface(size, size);
  const [r, g, b] = color;
  const grd = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grd.addColorStop(0, `rgba(${r},${g},${b},1)`);
  grd.addColorStop(0.35, `rgba(${r},${g},${b},0.45)`);
  grd.addColorStop(1, `rgba(${r},${g},${b},0)`);
  ctx.fillStyle = grd;
  ctx.beginPath();
  ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
  ctx.fill();
  return canvas;
}

/* --------------------------------------------------------------- pools ---- */

interface Pulse {
  active: boolean;
  type: number; // 0 green (order) · 1 purple (API) · 2 blue (analytics)
  from: number;
  to: number;
  progress: number;
}

interface Ripple {
  active: boolean;
  x: number;
  y: number;
  r: number;
  life: number;
}

interface Label {
  active: boolean;
  text: string;
  x: number;
  y: number;
  age: number;
  life: number;
}

/* =========================================================================
 *  Engine
 * ========================================================================= */

export class CommerceNetwork {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;

  // Viewport (CSS px) + device pixel ratio.
  private cssW = 0;
  private cssH = 0;
  private dpr = 1;

  // ---- particle SoA (Structure of Arrays) --------------------------------
  private count = 0;
  private px!: Float32Array;
  private py!: Float32Array;
  private vx!: Float32Array;
  private vy!: Float32Array;
  private size!: Float32Array;
  private activation!: Float32Array; // 0..1 glow when a pulse passes
  private thresh!: Float32Array; // scroll-reveal threshold 0..1
  private layer!: Uint8Array; // 0..4 depth layer
  private colorIdx!: Uint8Array;
  private hubOf!: Uint8Array; // assigned cluster hub
  private active!: Uint8Array; // currently part of the live network

  // ---- clusters (drifting commerce hubs) ---------------------------------
  private hubX = new Float32Array(CONFIG.cluster.count);
  private hubY = new Float32Array(CONFIG.cluster.count);
  private hubPhase = new Float32Array(CONFIG.cluster.count);

  // ---- connection batching buffers ---------------------------------------
  private segX0!: Float32Array;
  private segY0!: Float32Array;
  private segX1!: Float32Array;
  private segY1!: Float32Array;
  private segBucket!: Uint8Array;
  private segCount = 0;
  private connStyles: string[] = [];

  // ---- subsystems --------------------------------------------------------
  private grid: SpatialGrid;
  private field = new FlowField();
  private glyphs = new FloatingGlyphs();

  // ---- pools -------------------------------------------------------------
  private pulses: Pulse[] = [];
  private ripples: Ripple[] = [];
  private labels: Label[] = [];
  private spawnAcc = 0;
  private labelTimer = 1.5;

  // ---- sprites + bloom ---------------------------------------------------
  private nodeSprites: (HTMLCanvasElement | OffscreenCanvas)[] = [];
  private pulseSprites: (HTMLCanvasElement | OffscreenCanvas)[] = [];
  private bloom!: Surface;
  private bloomW = 0;
  private bloomH = 0;

  // ---- input + dynamics state --------------------------------------------
  private pointerX = -9999;
  private pointerY = -9999;
  private pointerActive = false;
  private smoothX = 0; // eased pointer (parallax + spotlight)
  private smoothY = 0;
  private lastPX = -9999;
  private lastPY = -9999;
  private energy = 0; // 0..~2, raised by fast mouse / ripples
  private calm = 0; // 0 active … 1 relaxed (idle)
  private lastInput = 0;
  private fill: number = CONFIG.scroll.startFill; // live network fill
  private fillTarget: number = CONFIG.scroll.startFill;
  private intro = 0; // 0..1 assembly progress
  private time = 0;
  private rippleCooldown = 0;

  // ---- lifecycle ---------------------------------------------------------
  private raf = 0;
  private lastTs = 0;
  private running = false;
  private visible = true;
  private reduceMotion = false;
  private io?: IntersectionObserver;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d", { alpha: true }) as CanvasRenderingContext2D;
    this.grid = new SpatialGrid(CONFIG.particle.max);
    this.reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Object pools — allocated once, reused forever.
    for (let i = 0; i < CONFIG.pulse.poolSize; i++)
      this.pulses.push({ active: false, type: 0, from: 0, to: 0, progress: 0 });
    for (let i = 0; i < CONFIG.ripple.poolSize; i++)
      this.ripples.push({ active: false, x: 0, y: 0, r: 0, life: 0 });
    for (let i = 0; i < CONFIG.label.concurrent; i++)
      this.labels.push({ active: false, text: "", x: 0, y: 0, age: 0, life: 0 });

    // Tinted glow sprites (one per node colour / pulse colour).
    this.nodeSprites = NODE_COLORS.map((c) => makeGlowSprite(c.rgb));
    this.pulseSprites = PULSE_COLORS.map((c) => makeGlowSprite(c, 72));

    this.buildConnectionStyles();
  }

  /* --------------------------------------------------------- public API -- */

  start() {
    this.resize();
    this.bindEvents();
    this.lastInput = this.time;
    this.running = true;
    this.lastTs = performance.now();
    this.raf = requestAnimationFrame(this.loop);
  }

  destroy() {
    this.running = false;
    cancelAnimationFrame(this.raf);
    this.unbindEvents();
    this.io?.disconnect();
  }

  /* ------------------------------------------------------------- setup --- */

  private buildConnectionStyles() {
    // Two colour families (cool mesh / hot near-cursor) × alpha levels.
    const levels = CONFIG.connection.levels;
    const cool = PALETTE.emerald;
    const hot = PALETTE.shopify;
    this.connStyles = [];
    for (let hotFlag = 0; hotFlag < 2; hotFlag++) {
      const [r, g, b] = hotFlag ? hot : cool;
      for (let l = 0; l < levels; l++) {
        const a = CONFIG.connection.baseAlpha * ((l + 1) / levels) * (hotFlag ? 1 : 0.55);
        this.connStyles.push(`rgba(${r},${g},${b},${a.toFixed(3)})`);
      }
    }
  }

  private allocateParticles(count: number) {
    this.count = count;
    this.px = new Float32Array(count);
    this.py = new Float32Array(count);
    this.vx = new Float32Array(count);
    this.vy = new Float32Array(count);
    this.size = new Float32Array(count);
    this.activation = new Float32Array(count);
    this.thresh = new Float32Array(count);
    this.layer = new Uint8Array(count);
    this.colorIdx = new Uint8Array(count);
    this.hubOf = new Uint8Array(count);
    this.active = new Uint8Array(count);

    // Layer distribution (dust → foreground) and colour weights.
    const layerCdf = buildCdf([0.28, 0.26, 0.22, 0.16, 0.08]);
    const colorCdf = buildCdf(NODE_COLORS.map((c) => c.weight));

    for (let i = 0; i < count; i++) {
      this.px[i] = Math.random() * this.cssW;
      this.py[i] = Math.random() * this.cssH;
      this.vx[i] = 0;
      this.vy[i] = 0;
      const ly = pick(layerCdf, Math.random());
      this.layer[i] = ly;
      this.colorIdx[i] = pick(colorCdf, Math.random());
      this.hubOf[i] = Math.floor(Math.random() * CONFIG.cluster.count);
      const s = CONFIG.particle.sizeMin + Math.random() * (CONFIG.particle.sizeMax - CONFIG.particle.sizeMin);
      this.size[i] = s * (0.7 + ly * 0.12); // nearer layers slightly larger
      this.thresh[i] = Math.random(); // scroll reveal order
      this.activation[i] = 0;
    }

    // Connection buffers sized to the safety cap.
    const maxSeg = CONFIG.connection.maxSegments;
    this.segX0 = new Float32Array(maxSeg);
    this.segY0 = new Float32Array(maxSeg);
    this.segX1 = new Float32Array(maxSeg);
    this.segY1 = new Float32Array(maxSeg);
    this.segBucket = new Uint8Array(maxSeg);
  }

  private seedHubs() {
    for (let i = 0; i < CONFIG.cluster.count; i++) {
      this.hubX[i] = (0.15 + 0.7 * Math.random()) * this.cssW;
      this.hubY[i] = (0.15 + 0.7 * Math.random()) * this.cssH;
      this.hubPhase[i] = Math.random() * Math.PI * 2;
    }
  }

  private resize() {
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.cssW = window.innerWidth;
    this.cssH = window.innerHeight;

    this.canvas.width = Math.floor(this.cssW * this.dpr);
    this.canvas.height = Math.floor(this.cssH * this.dpr);
    this.canvas.style.width = this.cssW + "px";
    this.canvas.style.height = this.cssH + "px";
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);

    this.field.resize(this.cssW, this.cssH);
    this.grid.resize(
      this.cssW,
      this.cssH,
      CONFIG.connection.distance + CONFIG.connection.distanceGrowth,
    );
    this.glyphs.resize(this.cssW, this.cssH);

    // Half-resolution bloom buffer (OffscreenCanvas when available).
    this.bloomW = Math.max(1, Math.floor(this.cssW * 0.5));
    this.bloomH = Math.max(1, Math.floor(this.cssH * 0.5));
    this.bloom = createSurface(this.bloomW, this.bloomH);
    this.bloom.ctx.setTransform(0.5, 0, 0, 0.5, 0, 0);

    // (Re)build the particle set for the new viewport.
    const { count } = resolveParticleCount(this.cssW, this.cssH);
    this.allocateParticles(count);
    this.seedHubs();
    this.smoothX = this.cssW / 2;
    this.smoothY = this.cssH / 2;
  }

  /* ------------------------------------------------------------- events -- */

  private bindEvents() {
    window.addEventListener("resize", this.onResize);
    window.addEventListener("mousemove", this.onMove, { passive: true });
    window.addEventListener("touchmove", this.onTouch, { passive: true });
    window.addEventListener("mouseleave", this.onLeave);
    window.addEventListener("click", this.onClick);
    window.addEventListener("scroll", this.onScroll, { passive: true });
    document.addEventListener("visibilitychange", this.onVisibility);

    this.io = new IntersectionObserver(([e]) => (this.visible = e.isIntersecting), {
      threshold: 0,
    });
    this.io.observe(this.canvas);
    this.onScroll();
  }

  private unbindEvents() {
    window.removeEventListener("resize", this.onResize);
    window.removeEventListener("mousemove", this.onMove);
    window.removeEventListener("touchmove", this.onTouch);
    window.removeEventListener("mouseleave", this.onLeave);
    window.removeEventListener("click", this.onClick);
    window.removeEventListener("scroll", this.onScroll);
    document.removeEventListener("visibilitychange", this.onVisibility);
  }

  private onResize = () => this.resize();
  private onMove = (e: MouseEvent) => {
    this.pointerX = e.clientX;
    this.pointerY = e.clientY;
    this.pointerActive = true;
    this.lastInput = this.time;
  };
  private onTouch = (e: TouchEvent) => {
    if (e.touches[0]) {
      this.pointerX = e.touches[0].clientX;
      this.pointerY = e.touches[0].clientY;
      this.pointerActive = true;
      this.lastInput = this.time;
    }
  };
  private onLeave = () => (this.pointerActive = false);
  private onClick = (e: MouseEvent) => {
    this.spawnRipple(e.clientX, e.clientY, 1);
    this.energy = Math.min(2, this.energy + 0.5);
    this.lastInput = this.time;
  };
  private onScroll = () => {
    const doc = document.documentElement;
    const max = (doc.scrollHeight || 1) - window.innerHeight;
    const p = max > 0 ? clamp(window.scrollY / max, 0, 1) : 0;
    this.fillTarget = lerp(CONFIG.scroll.startFill, CONFIG.scroll.endFill, p);
    this.lastInput = this.time;
  };
  private onVisibility = () => (this.visible = document.visibilityState === "visible");

  /* --------------------------------------------------------- pool spawn -- */

  private spawnRipple(x: number, y: number, strength: number) {
    for (let i = 0; i < this.ripples.length; i++) {
      const r = this.ripples[i];
      if (!r.active) {
        r.active = true;
        r.x = x;
        r.y = y;
        r.r = 0;
        r.life = strength;
        return;
      }
    }
  }

  /** Reservoir-pick a live neighbour within hop distance to route a pulse. */
  private routeNext(from: number): number {
    const hop2 = CONFIG.pulse.hop * CONFIG.pulse.hop;
    const fx = this.px[from];
    const fy = this.py[from];
    let chosen = -1;
    let seen = 0;
    this.grid.forEachNeighbor(fx, fy, (j) => {
      if (j === from || this.active[j] === 0) return;
      const dx = this.px[j] - fx;
      const dy = this.py[j] - fy;
      if (dx * dx + dy * dy > hop2) return;
      seen++;
      if (Math.random() < 1 / seen) chosen = j;
    });
    return chosen;
  }

  private spawnPulse() {
    // Find a random live start node (a few tries).
    let start = -1;
    for (let t = 0; t < 6; t++) {
      const i = (Math.random() * this.count) | 0;
      if (this.active[i]) {
        start = i;
        break;
      }
    }
    if (start < 0) return;
    const to = this.routeNext(start);
    if (to < 0) return;
    for (let i = 0; i < this.pulses.length; i++) {
      const p = this.pulses[i];
      if (!p.active) {
        p.active = true;
        // Weighted type: mostly green orders, some purple API, few blue.
        const r = Math.random();
        p.type = r < 0.6 ? 0 : r < 0.85 ? 1 : 2;
        p.from = start;
        p.to = to;
        p.progress = 0;
        return;
      }
    }
  }

  private spawnLabel() {
    for (let i = 0; i < this.labels.length; i++) {
      const l = this.labels[i];
      if (!l.active) {
        l.active = true;
        l.text = LABELS[(Math.random() * LABELS.length) | 0];
        l.x = (0.12 + 0.76 * Math.random()) * this.cssW;
        l.y = (0.16 + 0.62 * Math.random()) * this.cssH;
        l.age = 0;
        l.life = CONFIG.label.fadeIn + CONFIG.label.hold + CONFIG.label.fadeOut;
        return;
      }
    }
  }

  /* =====================================================================
   *  Main loop
   * ===================================================================== */

  private loop = (ts: number) => {
    this.raf = requestAnimationFrame(this.loop);
    if (!this.running) return;

    let dt = (ts - this.lastTs) / 1000;
    this.lastTs = ts;
    if (!this.visible) return; // paused (tab hidden / off-screen)
    if (dt > 0.05) dt = 0.05; // clamp huge gaps (tab refocus)
    if (dt <= 0) return;

    this.time += dt;
    this.update(dt);
    this.render();
  };

  /* ------------------------------------------------------------ update --- */

  private update(dt: number) {
    // Intro assembly progress.
    if (this.intro < 1) this.intro = clamp(this.intro + dt / CONFIG.intro.duration, 0, 1);

    // Ease network fill (scroll evolution) and update flow field.
    this.fill += (this.fillTarget - this.fill) * CONFIG.scroll.ease;
    this.field.update(this.time, this.fill);

    // Idle → calm ramp.
    const idleFor = this.time - this.lastInput;
    const calmTarget = smoothstep(CONFIG.idle.after, CONFIG.idle.after + 2.5, idleFor);
    this.calm += (calmTarget - this.calm) * (this.reduceMotion ? 0.1 : 0.05);

    // Pointer easing + speed → energy / fast-move ripples.
    if (this.pointerActive) {
      this.smoothX += (this.pointerX - this.smoothX) * 0.15;
      this.smoothY += (this.pointerY - this.smoothY) * 0.15;
      const pdx = this.pointerX - this.lastPX;
      const pdy = this.pointerY - this.lastPY;
      const speed = Math.hypot(pdx, pdy);
      if (this.lastPX > -9000 && speed > CONFIG.cursor.fastThreshold) {
        this.energy = Math.min(2, this.energy + speed * 0.004);
        this.rippleCooldown -= dt;
        if (this.rippleCooldown <= 0) {
          this.spawnRipple(this.pointerX, this.pointerY, 0.7);
          this.rippleCooldown = 0.12;
        }
      }
    }
    this.lastPX = this.pointerX;
    this.lastPY = this.pointerY;
    this.energy *= 0.94;

    this.updateHubs(dt);
    this.updateParticles(dt);
    this.grid.rebuild(this.px, this.py, this.active, this.count);
    this.updatePulses(dt);
    this.updateRipples(dt);
    this.updateLabels(dt);
    this.glyphs.update(dt);
  }

  private updateHubs(dt: number) {
    const { drift } = CONFIG.cluster;
    for (let i = 0; i < CONFIG.cluster.count; i++) {
      this.hubPhase[i] += dt * drift * (0.6 + hash(i) * 0.8);
      // Lissajous-ish wander keeps hubs elegantly in-frame.
      this.hubX[i] = (0.5 + 0.32 * Math.sin(this.hubPhase[i] * 1.3 + i)) * this.cssW;
      this.hubY[i] = (0.5 + 0.3 * Math.cos(this.hubPhase[i] + i * 1.7)) * this.cssH;
    }
  }

  private updateParticles(dt: number) {
    const cs = this.field.cellSize;
    const cols = this.field.cols;
    const fcos = this.field.cos;
    const fsin = this.field.sin;
    const flowK = CONFIG.flow.strength * 60 * dt;
    const cohesion = CONFIG.cluster.strength * 60 * dt;
    const damp = Math.pow(CONFIG.particle.damping, dt * 60) * (1 - this.calm * 0.15);
    const speedScale = (1 + this.energy * 0.9) * (1 - this.calm * 0.5) * (this.reduceMotion ? 0.2 : 1);
    const maxSp = CONFIG.particle.maxSpeed * (1 + this.energy * 0.5);
    const maxSp2 = maxSp * maxSp;

    const R = CONFIG.cursor.radius;
    const R2 = R * R;
    const swirl = CONFIG.cursor.swirl;
    const pull = CONFIG.cursor.pull;
    const usePointer = this.pointerActive && !this.reduceMotion;

    // Scroll reveal: node is live if its threshold is below current fill.
    const fill = this.fill;

    for (let i = 0; i < this.count; i++) {
      this.active[i] = this.thresh[i] <= fill ? 1 : 0;
      if (this.active[i] === 0) continue;

      let x = this.px[i];
      let y = this.py[i];
      let vX = this.vx[i];
      let vY = this.vy[i];

      // --- procedural flow field (organic routing) ---
      let c = (x / cs) | 0;
      let r = (y / cs) | 0;
      if (c < 0) c = 0;
      else if (c >= cols) c = cols - 1;
      if (r < 0) r = 0;
      else if (r >= this.field.rows) r = this.field.rows - 1;
      const fi = r * cols + c;
      vX += fcos[fi] * flowK * speedScale;
      vY += fsin[fi] * flowK * speedScale;

      // --- cluster cohesion (intelligent grouping) ---
      const hub = this.hubOf[i];
      vX += (this.hubX[hub] - x) * cohesion;
      vY += (this.hubY[hub] - y) * cohesion;

      // --- cursor intelligence field (re-route, don't shove) ---
      if (usePointer) {
        const dx = x - this.pointerX;
        const dy = y - this.pointerY;
        const d2 = dx * dx + dy * dy;
        if (d2 < R2) {
          const d = Math.sqrt(d2) || 1;
          const inv = 1 / d;
          const w = (1 - d / R) * speedScale;
          // Tangential swirl (perpendicular) = recalculating routes.
          vX += -dy * inv * swirl * w;
          vY += dx * inv * swirl * w;
          // Gentle inward pull creates temporary commerce paths.
          vX += -dx * inv * pull * w * 6;
          vY += -dy * inv * pull * w * 6;
        }
      }

      // --- energy ripples (expanding reorganisation waves) ---
      for (let k = 0; k < this.ripples.length; k++) {
        const rp = this.ripples[k];
        if (!rp.active) continue;
        const dx = x - rp.x;
        const dy = y - rp.y;
        const d = Math.sqrt(dx * dx + dy * dy) || 1;
        const band = Math.abs(d - rp.r);
        if (band < CONFIG.ripple.band) {
          const f = ((CONFIG.ripple.band - band) / CONFIG.ripple.band) * rp.life * CONFIG.ripple.force;
          vX += (dx / d) * f;
          vY += (dy / d) * f;
        }
      }

      // Integrate + damp + clamp speed.
      vX *= damp;
      vY *= damp;
      const sp2 = vX * vX + vY * vY;
      if (sp2 > maxSp2) {
        const s = maxSp / Math.sqrt(sp2);
        vX *= s;
        vY *= s;
      }
      x += vX;
      y += vY;

      // Soft-wrap around the viewport so the field never depletes.
      if (x < -30) x = this.cssW + 30;
      else if (x > this.cssW + 30) x = -30;
      if (y < -30) y = this.cssH + 30;
      else if (y > this.cssH + 30) y = -30;

      this.px[i] = x;
      this.py[i] = y;
      this.vx[i] = vX;
      this.vy[i] = vY;
      // Activation decays toward rest.
      if (this.activation[i] > 0) this.activation[i] *= CONFIG.pulse.decay;
    }
  }

  private updatePulses(dt: number) {
    // Spawn budget scales with network fill + energy, dampened when calm.
    if (this.intro > 0.55) {
      this.spawnAcc +=
        dt *
        CONFIG.pulse.spawnRate *
        (0.3 + this.fill) *
        (1 + this.energy * 0.8) *
        (1 - this.calm * 0.55) *
        (this.reduceMotion ? 0.25 : 1);
      while (this.spawnAcc >= 1) {
        this.spawnAcc -= 1;
        this.spawnPulse();
      }
    }

    const step = CONFIG.pulse.speed * dt * (1 + this.energy * 0.6);
    for (let i = 0; i < this.pulses.length; i++) {
      const p = this.pulses[i];
      if (!p.active) continue;
      p.progress += step;
      // Light the node being approached as the pulse nears it.
      if (p.progress >= 1) {
        this.activation[p.to] = CONFIG.pulse.activation;
        const next = this.routeNext(p.to);
        if (next < 0 || this.active[p.to] === 0) {
          p.active = false;
          continue;
        }
        p.from = p.to;
        p.to = next;
        p.progress -= 1;
      }
    }
  }

  private updateRipples(dt: number) {
    for (let i = 0; i < this.ripples.length; i++) {
      const r = this.ripples[i];
      if (!r.active) continue;
      r.r += CONFIG.ripple.speed * dt;
      r.life -= dt * 0.9;
      if (r.life <= 0 || r.r > Math.max(this.cssW, this.cssH) * 1.1) r.active = false;
    }
  }

  private updateLabels(dt: number) {
    this.labelTimer -= dt;
    if (this.labelTimer <= 0) {
      this.spawnLabel();
      this.labelTimer = 1.6 + Math.random() * 2.4;
    }
    for (let i = 0; i < this.labels.length; i++) {
      const l = this.labels[i];
      if (!l.active) continue;
      l.age += dt;
      l.y -= (CONFIG.label.drift / l.life) * dt;
      if (l.age >= l.life) l.active = false;
    }
  }

  /* ------------------------------------------------------------ render --- */

  private render() {
    const ctx = this.ctx;
    const intro = smoothstep(0, 1, this.intro);

    // Motion-blur clear (translucent fill = trails / soft persistence).
    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = "rgba(5,5,5,0.24)";
    ctx.fillRect(0, 0, this.cssW, this.cssH);

    // Per-layer parallax offsets from the eased pointer.
    const relX = (this.smoothX - this.cssW / 2);
    const relY = (this.smoothY - this.cssH / 2);

    // Background abstract commerce glyphs (far parallax).
    this.glyphs.draw(ctx, -relX * CONFIG.parallax[1], -relY * CONFIG.parallax[1]);

    // Reset bloom accumulation buffer.
    const bctx = this.bloom.ctx;
    bctx.setTransform(1, 0, 0, 1, 0, 0);
    bctx.clearRect(0, 0, this.bloomW, this.bloomH);
    bctx.setTransform(0.5, 0, 0, 0.5, 0, 0);
    bctx.globalCompositeOperation = "lighter";

    ctx.globalCompositeOperation = "lighter";

    this.renderConnections(intro, relX, relY);
    this.renderNodes(intro, relX, relY, bctx);
    this.renderPulses(intro, relX, relY, bctx);

    // Composite the soft bloom halo back over the scene.
    ctx.globalAlpha = 0.7 * intro;
    ctx.drawImage(this.bloom.canvas, 0, 0, this.bloomW, this.bloomH, 0, 0, this.cssW, this.cssH);
    ctx.globalAlpha = 1;

    this.renderLabels(intro, relX, relY);
    this.renderCursorGlow(intro);

    ctx.globalCompositeOperation = "source-over";
  }

  private renderConnections(intro: number, relX: number, relY: number) {
    const ctx = this.ctx;
    const levels = CONFIG.connection.levels;
    const connDist = CONFIG.connection.distance + CONFIG.connection.distanceGrowth * this.fill;
    const connDist2 = connDist * connDist;
    const grid = this.grid;
    const head = grid.head;
    const next = grid.next;
    const cols = grid.cols;
    const rows = grid.rows;
    const cs = grid.cellSize;
    const px = this.px;
    const py = this.py;
    const maxSeg = CONFIG.connection.maxSegments;
    const hotR2 = CONFIG.cursor.radius * CONFIG.cursor.radius;
    const usePointer = this.pointerActive;

    // Apply a single mid-layer parallax to the whole mesh for cohesion.
    const ox = -relX * CONFIG.parallax[2];
    const oy = -relY * CONFIG.parallax[2];

    let n = 0;
    for (let i = 0; i < this.count; i++) {
      if (this.active[i] === 0) continue;
      const xi = px[i];
      const yi = py[i];
      let cx = (xi / cs) | 0;
      let cy = (yi / cs) | 0;
      if (cx < 0) cx = 0;
      else if (cx >= cols) cx = cols - 1;
      if (cy < 0) cy = 0;
      else if (cy >= rows) cy = rows - 1;

      for (let gy = cy - 1; gy <= cy + 1; gy++) {
        if (gy < 0 || gy >= rows) continue;
        for (let gx = cx - 1; gx <= cx + 1; gx++) {
          if (gx < 0 || gx >= cols) continue;
          let j = head[gy * cols + gx];
          while (j !== -1) {
            if (j > i) {
              const dx = xi - px[j];
              const dy = yi - py[j];
              const d2 = dx * dx + dy * dy;
              if (d2 < connDist2) {
                const factor = 1 - Math.sqrt(d2) / connDist;
                let lvl = (factor * levels) | 0;
                if (lvl >= levels) lvl = levels - 1;
                let hot = 0;
                if (usePointer) {
                  const mx = (xi + px[j]) * 0.5 - this.pointerX;
                  const my = (yi + py[j]) * 0.5 - this.pointerY;
                  if (mx * mx + my * my < hotR2) hot = 1;
                }
                if (n < maxSeg) {
                  this.segX0[n] = xi + ox;
                  this.segY0[n] = yi + oy;
                  this.segX1[n] = px[j] + ox;
                  this.segY1[n] = py[j] + oy;
                  this.segBucket[n] = hot * levels + lvl;
                  n++;
                }
              }
            }
            j = next[j];
          }
        }
      }
      if (n >= maxSeg) break;
    }
    this.segCount = n;

    // Batched stroking: one path + one stroke per (colour, level) bucket.
    ctx.lineWidth = 1;
    ctx.globalAlpha = intro * intro; // connections "emerge" during assembly
    const buckets = levels * 2;
    for (let b = 0; b < buckets; b++) {
      let opened = false;
      for (let s = 0; s < n; s++) {
        if (this.segBucket[s] !== b) continue;
        if (!opened) {
          ctx.strokeStyle = this.connStyles[b];
          ctx.beginPath();
          opened = true;
        }
        ctx.moveTo(this.segX0[s], this.segY0[s]);
        ctx.lineTo(this.segX1[s], this.segY1[s]);
      }
      if (opened) ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  private renderNodes(
    intro: number,
    relX: number,
    relY: number,
    bctx: CanvasRenderingContext2D,
  ) {
    const ctx = this.ctx;
    const parallax = CONFIG.parallax;
    const layerAlpha = CONFIG.layerAlpha;
    const layerGlow = CONFIG.layerGlow;
    const fill = this.fill;

    for (let i = 0; i < this.count; i++) {
      if (this.active[i] === 0) continue;
      const ly = this.layer[i];
      // Fade newly-revealed nodes in smoothly (assembly / scroll growth).
      const reveal = clamp((fill - this.thresh[i]) / 0.06, 0, 1);
      if (reveal <= 0.01) continue;

      const ox = -relX * parallax[ly];
      const oy = -relY * parallax[ly];
      const x = this.px[i] + ox;
      const y = this.py[i] + oy;

      const act = this.activation[i];
      const base = this.size[i] * (0.55 + 0.45 * intro);
      const d = base * layerGlow[ly] * (1 + act * 1.4);
      const alpha = layerAlpha[ly] * reveal * intro * (0.4 + act * 0.6 + 0.25);

      ctx.globalAlpha = alpha > 1 ? 1 : alpha;
      const sprite = this.nodeSprites[this.colorIdx[i]];
      ctx.drawImage(sprite, x - d, y - d, d * 2, d * 2);

      // Strongly-activated near/foreground nodes feed the bloom buffer.
      if (act > 0.25 && ly >= 2) {
        bctx.globalAlpha = act * 0.6;
        const bd = d * 2.4;
        bctx.drawImage(sprite, x - bd, y - bd, bd * 2, bd * 2);
      }
    }
    ctx.globalAlpha = 1;
    bctx.globalAlpha = 1;
  }

  private renderPulses(
    intro: number,
    relX: number,
    relY: number,
    bctx: CanvasRenderingContext2D,
  ) {
    const ctx = this.ctx;
    const ox = -relX * CONFIG.parallax[3];
    const oy = -relY * CONFIG.parallax[3];
    for (let i = 0; i < this.pulses.length; i++) {
      const p = this.pulses[i];
      if (!p.active) continue;
      // Eased position along the current edge.
      const t = p.progress;
      const e = t * t * (3 - 2 * t);
      const x = lerp(this.px[p.from], this.px[p.to], e) + ox;
      const y = lerp(this.py[p.from], this.py[p.to], e) + oy;
      const sprite = this.pulseSprites[p.type];

      const d = 7 + Math.sin(this.time * 12 + i) * 1.5;
      ctx.globalAlpha = intro;
      ctx.drawImage(sprite, x - d, y - d, d * 2, d * 2);

      // Feed the bloom buffer for a cinematic halo.
      bctx.globalAlpha = 0.75 * intro;
      const bd = d * 2.6;
      bctx.drawImage(sprite, x - bd, y - bd, bd * 2, bd * 2);
    }
    ctx.globalAlpha = 1;
    bctx.globalAlpha = 1;
  }

  private renderLabels(intro: number, relX: number, relY: number) {
    const ctx = this.ctx;
    const ox = -relX * CONFIG.parallax[3];
    const oy = -relY * CONFIG.parallax[3];
    ctx.font = "500 13px ui-monospace, 'JetBrains Mono', monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    for (let i = 0; i < this.labels.length; i++) {
      const l = this.labels[i];
      if (!l.active) continue;
      const { fadeIn, hold } = CONFIG.label;
      let fade: number;
      if (l.age < fadeIn) fade = l.age / fadeIn;
      else if (l.age < fadeIn + hold) fade = 1;
      else fade = clamp(1 - (l.age - fadeIn - hold) / CONFIG.label.fadeOut, 0, 1);
      const a = fade * 0.5 * intro;
      if (a <= 0.01) continue;
      const x = l.x + ox;
      const y = l.y + oy;
      ctx.shadowColor = "rgba(149,191,71,0.8)";
      ctx.shadowBlur = 12;
      ctx.fillStyle = `rgba(210,225,220,${a})`;
      ctx.fillText(l.text, x, y);
    }
    ctx.shadowBlur = 0;
  }

  private renderCursorGlow(intro: number) {
    if (!this.pointerActive) return;
    const ctx = this.ctx;
    const R = CONFIG.cursor.radius;
    const grd = ctx.createRadialGradient(this.smoothX, this.smoothY, 0, this.smoothX, this.smoothY, R);
    grd.addColorStop(0, `rgba(149,191,71,${0.1 * intro})`);
    grd.addColorStop(0.5, `rgba(72,196,240,${0.05 * intro})`);
    grd.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = grd;
    ctx.fillRect(this.smoothX - R, this.smoothY - R, R * 2, R * 2);
  }
}

/* --------------------------------------------------------- distributions - */

/** Build a cumulative distribution from weights (for weighted picks). */
function buildCdf(weights: number[]): Float32Array {
  const cdf = new Float32Array(weights.length);
  let sum = 0;
  for (let i = 0; i < weights.length; i++) sum += weights[i];
  let acc = 0;
  for (let i = 0; i < weights.length; i++) {
    acc += weights[i] / sum;
    cdf[i] = acc;
  }
  return cdf;
}

/** Pick an index from a CDF given a uniform random `r` in [0,1). */
function pick(cdf: Float32Array, r: number): number {
  for (let i = 0; i < cdf.length; i++) if (r <= cdf[i]) return i;
  return cdf.length - 1;
}
