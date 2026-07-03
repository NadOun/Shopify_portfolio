/**
 * SpatialGrid — an allocation-free uniform spatial hash for O(n) neighbour
 * queries (connections + pulse routing).
 *
 * Uses the classic head/next linked-list-in-typed-arrays trick:
 *  - `head[cell]`  = index of the first particle in that cell (or -1)
 *  - `next[i]`     = index of the next particle in the same cell (or -1)
 *
 * `rebuild()` resets and repopulates every frame with zero allocations, and
 * `forEachNeighbor()` walks the 3×3 block of cells around a point.
 */
export class SpatialGrid {
  // Public for zero-allocation inlined neighbour walks in the hot loop.
  cols = 0;
  rows = 0;
  cellSize = 1;
  head: Int32Array = new Int32Array(0);
  next: Int32Array;
  private width = 0;
  private height = 0;

  constructor(maxParticles: number) {
    this.next = new Int32Array(maxParticles);
  }

  /** Resize the grid to the viewport + link distance. */
  resize(width: number, height: number, cellSize: number) {
    this.width = width;
    this.height = height;
    this.cellSize = cellSize;
    this.cols = Math.max(1, Math.ceil(width / cellSize));
    this.rows = Math.max(1, Math.ceil(height / cellSize));
    const n = this.cols * this.rows;
    if (this.head.length < n) this.head = new Int32Array(n);
  }

  private cellIndex(x: number, y: number): number {
    let cx = (x / this.cellSize) | 0;
    let cy = (y / this.cellSize) | 0;
    if (cx < 0) cx = 0;
    else if (cx >= this.cols) cx = this.cols - 1;
    if (cy < 0) cy = 0;
    else if (cy >= this.rows) cy = this.rows - 1;
    return cy * this.cols + cx;
  }

  /** Clear + insert `count` particles from packed px/py arrays. */
  rebuild(px: Float32Array, py: Float32Array, active: Uint8Array, count: number) {
    const cells = this.cols * this.rows;
    // Reset heads (fill is a fast typed-array memset, no allocation).
    this.head.fill(-1, 0, cells);
    for (let i = 0; i < count; i++) {
      if (active[i] === 0) continue;
      const c = this.cellIndex(px[i], py[i]);
      this.next[i] = this.head[c];
      this.head[c] = i;
    }
  }

  /**
   * Invoke `cb(j)` for every particle in the 3×3 cell block around (x, y).
   * The callback receives raw indices; distance filtering is the caller's job.
   */
  forEachNeighbor(x: number, y: number, cb: (j: number) => void) {
    const cx = clampCell((x / this.cellSize) | 0, this.cols);
    const cy = clampCell((y / this.cellSize) | 0, this.rows);
    for (let gy = cy - 1; gy <= cy + 1; gy++) {
      if (gy < 0 || gy >= this.rows) continue;
      for (let gx = cx - 1; gx <= cx + 1; gx++) {
        if (gx < 0 || gx >= this.cols) continue;
        let j = this.head[gy * this.cols + gx];
        while (j !== -1) {
          cb(j);
          j = this.next[j];
        }
      }
    }
  }
}

function clampCell(v: number, n: number) {
  return v < 0 ? 0 : v >= n ? n - 1 : v;
}
