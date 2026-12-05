import { MotionState, Vec2 } from "./types";

const MAX_SPEED = 2.6;
const SPEED_DAMPING = 0.98;

export function addAcceleration(
  sheep: MotionState,
  acceleration: Vec2
): Vec2 {
  
  const v = {
    x: (sheep.velocity.x + acceleration.x) * SPEED_DAMPING,
    y: (sheep.velocity.y + acceleration.y) * SPEED_DAMPING
  };

  return limitSpeed(v);
}

function limitSpeed(v: Vec2): Vec2 {
  const speed = Math.hypot(v.x, v.y);

  if (speed <= MAX_SPEED) 
    return v;

  return {
    x: (v.x / speed) * MAX_SPEED, 
    y: (v.y / speed) * MAX_SPEED
  };
}