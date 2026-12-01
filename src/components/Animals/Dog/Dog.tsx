import type { Graphics } from "pixi.js";
import type { DogModel } from "@/components/Animals/Dog/dog-model";

const drawDog = (g: Graphics) => {
  g.ellipse(0, 0, 16, 8).fill(0x5a3d26); // body
  g.circle(14, 0, 6).fill(0x3b2616);     // head
  g.rect(-22, -2, 8, 4).fill(0x5a3d26);  // tail
};

export function Dog({ model }: { model: DogModel }) {
  return <pixiGraphics ref={model.attach} draw={drawDog} />;
}