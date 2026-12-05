import { calculateAcceleration } from "./behaviors";
import { addAcceleration } from "./movement";
import { Bounds, MotionState, Vec2 } from "./types";

export function getVelocity(
    sheep: MotionState,
    flock: MotionState[],
    dog: Vec2,
    fleeRadius: number,
    bounds: Bounds) : Vec2 {
    const acceleration = calculateAcceleration(sheep, flock, dog, fleeRadius, bounds, Math.random);
    return addAcceleration(sheep, acceleration);
}