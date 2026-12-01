import { Vec2 } from "@/lib/boids/types";
import { Graphics } from "pixi.js";

export class AnimalModel {
    private graphic: Graphics | null = null;
    coord: Vec2 = { x: 0, y: 0 };
    angle = 0;
    
    attach = (graphic: Graphics | null) => {
        this.graphic = graphic;
    };

    render() {
        if (!this.graphic) return;

        this.graphic.position.set(this.coord.x, this.coord.y);
        this.graphic.rotation = this.angle;
    }
}