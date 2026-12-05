export interface Vec2 {
  x: number;
  y: number;
}

export interface Bounds {
  width: number;
  height: number;
}

export interface MotionState {
  coord: Vec2;
  velocity: Vec2;
}

export interface FlockParams {
  fleeRadius: number;
}