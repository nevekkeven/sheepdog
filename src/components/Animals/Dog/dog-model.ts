import { RefObject } from "react";
import type { Vec2 } from "../../../lib/boids/types";
import { AnimalModel } from "../animal-model";

export class DogModel extends AnimalModel {

  constructor(private pointer: RefObject<Vec2>) {
    super();
  }

  applyTick(deltaTime: number) {
    this.moveToward(this.pointer.current, deltaTime);
    this.render();
  }

  private setToCenter(width: number, height: number) {
    this.motion.coord.x = width / 2;
    this.motion.coord.y = height / 2;
    this.render();
  }

  private moveToward(target: Vec2, deltaTime: number) {
    if (target.x < 0) return;

    const dx = target.x - this.motion.coord.x;
    const dy = target.y - this.motion.coord.y;

    this.motion.coord.x += dx * 0.1 * deltaTime;
    this.motion.coord.y += dy * 0.1 * deltaTime;

    if (Math.hypot(dx, dy) > 4) {
      this.angle = Math.atan2(dy, dx);
    }
  }
}