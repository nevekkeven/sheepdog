import { Bounds, SheepState, Vec2 } from "@/lib/boids/types";
import { AnimalModel } from "../animal-model";
import { calculateSheepAcceleration } from "@/lib/boids/behaviors";
import { DogModel } from "../Dog";
import { getSheepVelocity } from "@/lib/boids/movement";

export class SheepModel extends AnimalModel implements SheepState {
  velocity: Vec2 = { x: 0, y: 0 };

  constructor(private flock: SheepModel[], private dog: DogModel, private fleeRadius: number, private bounds: Bounds) {
    super();
  }

  applyTick(dt: number) {
    this.updateVelocity();
    this.moveSheep(dt);
    this.render();
  }

  private updateVelocity() {
    const acceleration = calculateSheepAcceleration(this, this.flock, this.dog.coord, this.fleeRadius, this.bounds, Math.random);
    this.velocity = getSheepVelocity(this, acceleration);
  }

  private moveSheep(dt: number): void {
    this.coord.x += this.velocity.x * dt;
    this.coord.y += this.velocity.y * dt;
    this.angle = Math.atan2(this.velocity.y, this.velocity.x);
  }

}