import { SheepState, Vec2 } from "./types";

const MAX_SPEED = 2.6;

export function updateSheepVelocity(
  sheep: SheepState,
  acceleration: Vec2,
  dt: number,
): void {
  const SPEED_DAMPING = 0.98;
  sheep.vx = (sheep.vx + acceleration.x * dt) * SPEED_DAMPING;
  sheep.vy = (sheep.vy + acceleration.y * dt) * SPEED_DAMPING;

  limitSheepSpeed(sheep);
}

function limitSheepSpeed(sheep: SheepState): void {
  const speed = Math.hypot(sheep.vx, sheep.vy);

  if (speed <= MAX_SPEED) return;

  sheep.vx = (sheep.vx / speed) * MAX_SPEED;
  sheep.vy = (sheep.vy / speed) * MAX_SPEED;
}

export function moveSheep(sheep: SheepState, dt: number): void {
  sheep.x += sheep.vx * dt;
  sheep.y += sheep.vy * dt;
}