import type { Vec2 } from "../../../lib/boids/types";
import { AnimalModel } from "../animal-model";

export class DogModel extends AnimalModel {

  setToCenter(width: number, height: number) {
    this.coord.x = width / 2;
    this.coord.y = height / 2;
    this.render();
  }

  moveToward(target: Vec2, deltaTime: number) {
    if (target.x < 0) return;

    const dx = target.x - this.coord.x;
    const dy = target.y - this.coord.y;

    this.coord.x += dx * 0.1 * deltaTime;
    this.coord.y += dy * 0.1 * deltaTime;

    if (Math.hypot(dx, dy) > 4) {
      this.angle = Math.atan2(dy, dx);
    }
  }
}