import { type Graphics } from "pixi.js";
import { SheepModel } from "./sheep-model";

const drawSheep = (g: Graphics) => {
    g.circle(0, 0, 9).fill(0xf3efe4); // bode
    g.circle(7, -1, 4).fill(0x3a3732); // head
};

export function Sheep({ model }: { model: SheepModel }) {
  return <pixiGraphics ref={model.attach} draw={drawSheep} />;
}