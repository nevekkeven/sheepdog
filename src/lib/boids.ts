// Pure logic: no dependency on React or Pixi, so it is easy to test.

export interface Vec2 { x: number; y: number }
export interface Bounds { width: number; height: number }
export interface SheepState { x: number; y: number; vx: number; vy: number }
export interface FlockParams { fleeRadius: number }

const NEIGHBOR_RADIUS = 90;
const SEPARATION_RADIUS = 28;
const MAX_SPEED = 2.6;
const MARGIN = 40;

export function createFlock(
  count: number,
  { width, height }: Bounds,
  rand: () => number = Math.random,
): SheepState[] {
  return Array.from({ length: count }, () => ({
    x: width * (0.3 + 0.4 * rand()),
    y: height * (0.3 + 0.4 * rand()),
    vx: rand() - 0.5,
    vy: rand() - 0.5,
  }));
}

/** Advances the flock by one step. Mutates `flock` in place (no per-frame allocation). */
export function stepFlock(
  flock: SheepState[],
  dog: Vec2,
  { fleeRadius }: FlockParams,
  { width, height }: Bounds,
  dt: number,
  rand: () => number = Math.random,
): void {
  for (const s of flock) {
    let cx = 0, cy = 0, n = 0, sx = 0, sy = 0;

    for (const o of flock) {
      if (o === s) continue;
      const dx = o.x - s.x, dy = o.y - s.y;
      const d2 = dx * dx + dy * dy;
      if (d2 > NEIGHBOR_RADIUS ** 2) continue;
      cx += o.x; cy += o.y; n++;
      if (d2 > 0 && d2 < SEPARATION_RADIUS ** 2) {
        const d = Math.sqrt(d2);
        const push = 1 - d / SEPARATION_RADIUS;
        sx -= (dx / d) * push;
        sy -= (dy / d) * push;
      }
    }

    let ax = sx * 0.08, ay = sy * 0.08;                 // separation
    if (n > 0) {                                        // cohesion
      ax += (cx / n - s.x) * 0.0006;
      ay += (cy / n - s.y) * 0.0006;
    }

    const fx = s.x - dog.x, fy = s.y - dog.y;           // flee from the dog
    const fd = Math.hypot(fx, fy);
    if (fd > 0 && fd < fleeRadius) {
      const k = (1 - fd / fleeRadius) * 0.35;
      ax += (fx / fd) * k;
      ay += (fy / fd) * k;
    }

    ax += (rand() - 0.5) * 0.02;                        // slight wandering
    ay += (rand() - 0.5) * 0.02;

    if (s.x < MARGIN) ax += 0.05;                       // stay inside the meadow
    if (s.x > width - MARGIN) ax -= 0.05;
    if (s.y < MARGIN) ay += 0.05;
    if (s.y > height - MARGIN) ay -= 0.05;

    s.vx = (s.vx + ax * dt) * 0.98;
    s.vy = (s.vy + ay * dt) * 0.98;
    const speed = Math.hypot(s.vx, s.vy);
    if (speed > MAX_SPEED) {
      s.vx = (s.vx / speed) * MAX_SPEED;
      s.vy = (s.vy / speed) * MAX_SPEED;
    }
    s.x += s.vx * dt;
    s.y += s.vy * dt;
  }
}
