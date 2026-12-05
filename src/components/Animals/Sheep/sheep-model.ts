import { Bounds, MotionState, Vec2 } from "@/lib/boids/types";
import { AnimalModel } from "../animal-model";
import { DogModel } from "../Dog";
import { getVelocity } from "@/lib/boids/boids";

export class SheepModel extends AnimalModel {

  constructor(private flock: SheepModel[], private dog: DogModel, private fleeRadius: number, private bounds: Bounds) {
    super();
    this.initRandom();
  }

  applyTick(dt: number) {
    this.updateVelocity();
    this.updateCoord(dt);
    this.render();
  }

  private initRandom() {
    this.motion.coord.x = this.bounds.width * (0.3 + 0.4 * Math.random());
    this.motion.coord.y = this.bounds.height * (0.3 + 0.4 * Math.random());
    this.motion.velocity.x = Math.random() - 0.5;
    this.motion.velocity.y = Math.random() - 0.5;
  }

  private updateVelocity() {
    this.motion.velocity = getVelocity(this.motion, this.flock.map(x => x.motion), this.dog.motion.coord, this.fleeRadius, this.bounds);
  }

  private updateCoord(dt: number): void {
    this.motion.coord.x += this.motion.velocity.x * dt;
    this.motion.coord.y += this.motion.velocity.y * dt;
    this.angle = Math.atan2(this.motion.velocity.y, this.motion.velocity.x);
  }

}