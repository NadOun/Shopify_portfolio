/**
 * FlowField — a procedural, time-evolving vector field that gives particles
 * organic, non-random motion (routing paths, swirls, laminar flow).
 *
 * The field is sampled on a coarse cell grid (≈1 vector per `cellSize` px) and
 * recomputed each frame into typed arrays, so per-particle sampling is a cheap
 * array read instead of trig. The direction comes from a curl-like sum of sines
 * (fast, smooth, seamless) rather than expensive full Perlin noise.
 */
import { CONFIG } from "./config";

export class FlowField {
  cols = 0;
  rows = 0;
  cellSize = CONFIG.flow.cellSize;
  /** Unit direction vectors per cell. */
  cos: Float32Array = new Float32Array(0);
  sin: Float32Array = new Float32Array(0);

  resize(width: number, height: number) {
    this.cols = Math.max(1, Math.ceil(width / this.cellSize) + 1);
    this.rows = Math.max(1, Math.ceil(height / this.cellSize) + 1);
    const n = this.cols * this.rows;
    if (this.cos.length < n) {
      this.cos = new Float32Array(n);
      this.sin = new Float32Array(n);
    }
  }

  /**
   * Recompute the field.
   * @param t          elapsed seconds
   * @param evolution  0..1 network-scale factor (more scale = more turbulence)
   */
  update(t: number, evolution: number) {
    const { scale, speed } = CONFIG.flow;
    const time = t * speed;
    const turb = 0.6 + evolution * 0.9; // enterprise scale = busier field
    for (let r = 0; r < this.rows; r++) {
      const wy = r * this.cellSize;
      for (let c = 0; c < this.cols; c++) {
        const wx = c * this.cellSize;
        // Curl-ish angle: layered sines at different frequencies + time.
        const a =
          Math.sin(wx * scale + time) +
          Math.cos(wy * scale - time * 0.8) +
          Math.sin((wx + wy) * scale * 0.7 + time * 0.5) * turb;
        const angle = a * Math.PI;
        const i = r * this.cols + c;
        this.cos[i] = Math.cos(angle);
        this.sin[i] = Math.sin(angle);
      }
    }
  }

  /** Nearest-cell index for a world position (clamped). */
  indexAt(x: number, y: number): number {
    let c = (x / this.cellSize) | 0;
    let r = (y / this.cellSize) | 0;
    if (c < 0) c = 0;
    else if (c >= this.cols) c = this.cols - 1;
    if (r < 0) r = 0;
    else if (r >= this.rows) r = this.rows - 1;
    return r * this.cols + c;
  }
}
