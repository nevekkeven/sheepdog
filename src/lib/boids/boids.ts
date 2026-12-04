import { calculateSheepAcceleration } from "./behaviors";
import { Bounds, FlockParams, SheepState, Vec2 } from "./types";

export function scatterFlock(
  flock: SheepState[],
  { width, height }: Bounds,
  rand: () => number = Math.random,
): void {
  for (const s of flock) {
    s.coord.x = width * (0.3 + 0.4 * rand());
    s.coord.y = height * (0.3 + 0.4 * rand());
    s.velocity.x = rand() - 0.5;
    s.velocity.y = rand() - 0.5;
  }
}