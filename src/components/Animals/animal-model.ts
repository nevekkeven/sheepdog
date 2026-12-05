import { MotionState, Vec2 } from "@/lib/boids/types";
import { Graphics } from "pixi.js";

export class AnimalModel {
    private graphic: Graphics | null = null;
    motion: MotionState = {
        coord: { x: 0, y: 0 },
        velocity: { x: 0, y: 0 }
    };
    angle = 0;
    
    attach = (graphic: Graphics | null) => {
        this.graphic = graphic;
    };

    render() {
        if (!this.graphic) return;

        this.graphic.position.set(this.motion.coord.x, this.motion.coord.y);
        this.graphic.rotation = this.angle;
    }
}