import type { Graphics } from "pixi.js";
import type { Vec2 } from "../../../lib/boids/types";

export class DogModel {
  coord: Vec2 = { x: 0, y: 0 };
  angle = 0;
  private graphic: Graphics | null = null;

  attach = (graphic: Graphics | null) => {
    this.graphic = graphic;
  };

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

  render() {
    if (!this.graphic) return;

    this.graphic.position.set(this.coord.x, this.coord.y);
    this.graphic.rotation = this.angle;
  }
}