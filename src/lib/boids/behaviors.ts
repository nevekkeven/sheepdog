import { Bounds, MotionState, Vec2} from "./types";

const MARGIN = 40;
const NEIGHBOR_RADIUS = 90;
const SEPARATION_RADIUS = 28;

export function calculateAcceleration(
  sheep: MotionState,
  flock: MotionState[],
  dog: Vec2,
  fleeRadius: number,
  bounds: Bounds,
  rand: () => number,
): Vec2 {
  const acceleration = { x: 0, y: 0 };

  addSeparation(acceleration, sheep, flock);
  addCohesion(acceleration, sheep, flock);
  addDogAvoidance(acceleration, sheep, dog, fleeRadius);
  addRandomWandering(acceleration, rand);
  addMeadowBoundarySteering(acceleration, sheep, bounds);

  return acceleration;
}

function addSeparation(
  acceleration: Vec2,
  sheep: MotionState,
  flock: MotionState[],
): void {
  const SPEED = 0.08;

  let separationX = 0;
  let separationY = 0;

  for (const other of flock) {
    if (other === sheep) continue;

    const dx = other.coord.x - sheep.coord.x;
    const dy = other.coord.y - sheep.coord.y;
    const distanceSquared = dx * dx + dy * dy;

    if (
      distanceSquared === 0 ||
      distanceSquared >= SEPARATION_RADIUS ** 2
    ) continue;

    const distance = Math.sqrt(distanceSquared);
    const push = 1 - distance / SEPARATION_RADIUS;

    separationX -= (dx / distance) * push;
    separationY -= (dy / distance) * push;
  }

  acceleration.x += separationX * SPEED;
  acceleration.y += separationY * SPEED;
}

function addCohesion(
  acceleration: Vec2,
  sheep: MotionState,
  flock: MotionState[],
): void {
  const SPEED = 0.0006;

  let centerX = 0;
  let centerY = 0;
  let neighborCount = 0;

  for (const other of flock) {
    if (other === sheep) continue;

    const dx = other.coord.x - sheep.coord.x;
    const dy = other.coord.y - sheep.coord.y;

    if (dx * dx + dy * dy > NEIGHBOR_RADIUS ** 2) continue;

    centerX += other.coord.x;
    centerY += other.coord.y;
    neighborCount++;
  }

  if (neighborCount === 0) return;

  acceleration.x += (centerX / neighborCount - sheep.coord.x) * SPEED;
  acceleration.y += (centerY / neighborCount - sheep.coord.y) * SPEED;
}

function addDogAvoidance(
  acceleration: Vec2,
  sheep: MotionState,
  dog: Vec2,
  fleeRadius: number,
): void {
  const SPEED = 0.35;

  const dx = sheep.coord.x - dog.x;
  const dy = sheep.coord.y - dog.y;
  const distance = Math.hypot(dx, dy);

  if (distance === 0 || distance >= fleeRadius) return;

  const intensity = (1 - distance / fleeRadius) * SPEED;

  acceleration.x += (dx / distance) * intensity;
  acceleration.y += (dy / distance) * intensity;
}

function addRandomWandering(
  acceleration: Vec2,
  rand: () => number,
): void {
  const SPEED = 0.002;
  acceleration.x += (rand() - 0.5) * SPEED;
  acceleration.y += (rand() - 0.5) * SPEED;
}

function addMeadowBoundarySteering(
  acceleration: Vec2,
  sheep: MotionState,
  { width, height }: Bounds,
): void {
  const SPEED = 0.05;
  if (sheep.coord.x < MARGIN) acceleration.x += SPEED;
  if (sheep.coord.x > width - MARGIN) acceleration.x -= SPEED;
  if (sheep.coord.y < MARGIN) acceleration.y += SPEED;
  if (sheep.coord.y > height - MARGIN) acceleration.y -= SPEED;
}