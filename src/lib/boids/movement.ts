import { SheepState, Vec2 } from "./types";

const MAX_SPEED = 2.6;

export function updateSheepVelocity(
  sheep: SheepState,
  acceleration: Vec2,
  dt: number,
): void {
  const SPEED_DAMPING = 0.98;
  sheep.velocity.x = (sheep.velocity.x + acceleration.x * dt) * SPEED_DAMPING;
  sheep.velocity.y = (sheep.velocity.y + acceleration.y * dt) * SPEED_DAMPING;

  limitSheepSpeed(sheep);
}

function limitSheepSpeed(sheep: SheepState): void {
  const speed = Math.hypot(sheep.velocity.x, sheep.velocity.y );

  if (speed <= MAX_SPEED) return;

  sheep.velocity.x = (sheep.velocity.x / speed) * MAX_SPEED;
  sheep.velocity.y = (sheep.velocity.y / speed) * MAX_SPEED;
}

export function moveSheep(sheep: SheepState, dt: number): void {
  sheep.coord.x += sheep.velocity.x * dt;
  sheep.coord.y += sheep.velocity.y * dt;
}