import { SheepState, Vec2 } from "@/lib/boids/types";
import { AnimalModel } from "../animal-model";

export class SheepModel extends AnimalModel implements SheepState {
  velocity: Vec2 = { x: 0, y: 0 };
}