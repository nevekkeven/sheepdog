import { calculateSheepAcceleration } from "./behaviors";
import { updateSheepVelocity, moveSheep } from "./movement";
import { Bounds, FlockParams, SheepState, Vec2 } from "./types";

// Pure logic: no dependency on React or Pixi, so it is easy to test.
export function createFlock(
  count: number,
  { width, height }: Bounds,
  rand: () => number = Math.random,
): SheepState[] {
  return Array.from({ length: count }, () => ({
    x: randomBetween(width * 0.3, width * 0.7, rand),
    y: randomBetween(height * 0.3, height * 0.7, rand),
    vx: rand() - 0.5,
    vy: rand() - 0.5,
  }));
}

function randomBetween(
  min: number,
  max: number,
  rand: () => number,
): number {
  return min + (max - min) * rand();
}

/** Advances the flock by one step. Mutates `flock` in place. */
export function stepFlock(
  flock: SheepState[],
  dog: Vec2,
  { fleeRadius }: FlockParams,
  bounds: Bounds,
  dt: number,
  rand: () => number = Math.random,
): void {
  for (const sheep of flock) {
    const acceleration = calculateSheepAcceleration(
      sheep, flock, dog, fleeRadius, bounds, rand
    );

    updateSheepVelocity(sheep, acceleration, dt);
    moveSheep(sheep, dt);
  }
}