export interface Vec2 {
  x: number;
  y: number;
}

export interface Bounds {
  width: number;
  height: number;
}

export interface SheepState {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

export interface FlockParams {
  fleeRadius: number;
}