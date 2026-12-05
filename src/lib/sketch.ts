/**
 * Tiny helpers for generating hand-drawn-looking SVG paths at build time.
 * All randomness is seeded, so the output is identical on every build.
 */

/** Deterministic PRNG (mulberry32). */
export function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const r1 = (n: number) => Math.round(n * 10) / 10;

/**
 * A thought-cloud outline: a ring of arcs bulging outward around an ellipse.
 * Drawn clockwise in screen space, so sweep-flag 1 bulges outward.
 */
export function cloudPath(w: number, h: number, seed = 1, bumps = 11, pad = 10): string {
  const rand = rng(seed);
  const cx = w / 2;
  const cy = h / 2;
  const rx = w / 2 - pad;
  const ry = h / 2 - pad;
  const start = rand() * Math.PI * 2;
  const pts: [number, number][] = [];
  for (let i = 0; i < bumps; i++) {
    const jitter = (rand() - 0.5) * ((Math.PI * 2) / bumps) * 0.45;
    const a = start + (i / bumps) * Math.PI * 2 + jitter;
    const k = 0.94 + rand() * 0.08;
    pts.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]);
  }
  let d = `M${r1(pts[0][0])} ${r1(pts[0][1])}`;
  for (let i = 1; i <= bumps; i++) {
    const [x0, y0] = pts[i - 1];
    const [x, y] = pts[i % bumps];
    const chord = Math.hypot(x - x0, y - y0);
    const r = chord * (0.52 + rand() * 0.18);
    d += ` A${r1(r)} ${r1(r)} 0 0 1 ${r1(x)} ${r1(y)}`;
  }
  return d + 'Z';
}

/** A slightly wobbly rectangle (for notes, frames and boxes). */
export function wobblyRect(w: number, h: number, seed = 1, wobble = 2.2, inset = 3): string {
  const rand = rng(seed);
  const j = () => (rand() - 0.5) * wobble * 2;
  const x0 = inset, y0 = inset, x1 = w - inset, y1 = h - inset;
  const c = (a: number, b: number) => `${r1(a + j())} ${r1(b + j())}`;
  return [
    `M${c(x0, y0)}`,
    `Q${c((x0 + x1) / 2, y0)} ${c(x1, y0)}`,
    `Q${c(x1, (y0 + y1) / 2)} ${c(x1, y1)}`,
    `Q${c((x0 + x1) / 2, y1)} ${c(x0, y1)}`,
    `Q${c(x0, (y0 + y1) / 2)} ${c(x0, y0 + 1)}`,
  ].join(' ');
}

/**
 * A tangled "ball of thoughts": one continuous pencil line looping around a slowly
 * wandering centre, smoothed with Catmull-Rom curves, with a loose thread trailing out.
 */
export function scribbleBall(cx: number, cy: number, r: number, loops = 8, seed = 1): string {
  const rand = rng(seed);
  const pts: [number, number][] = [];
  const steps = loops * 9;
  let a = rand() * Math.PI * 2;
  let ox = 0;
  let oy = 0;
  const drift = r * 0.22;
  for (let i = 0; i < steps; i++) {
    ox = Math.max(-drift, Math.min(drift, ox + (rand() - 0.5) * r * 0.22));
    oy = Math.max(-drift, Math.min(drift, oy + (rand() - 0.5) * r * 0.22));
    const rr = r * (0.55 + rand() * 0.42);
    pts.push([cx + ox + Math.cos(a) * rr, cy + oy + Math.sin(a) * rr * (0.82 + rand() * 0.18)]);
    a += 0.6 + rand() * 0.28;
  }
  // loose thread leaving the ball
  const [lx, ly] = pts[pts.length - 1];
  pts.push([lx + r * 0.45, ly + r * 0.35], [cx + r * 1.15, cy + r * 0.85], [cx + r * 1.45, cy + r * 1.25]);

  const f = (n: number) => r1(n);
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ` C${f(c1x)} ${f(c1y)} ${f(c2x)} ${f(c2y)} ${f(p2[0])} ${f(p2[1])}`;
  }
  return d;
}

/** Join a path onto the configured base URL (handles GitHub Pages sub-paths). */
export function withBase(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  const clean = path.replace(/^\/+/, '');
  return `${base}/${clean}`;
}
