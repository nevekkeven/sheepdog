import { type Graphics } from "pixi.js";

const drawDog = (g: Graphics) => {
  g.clear();
  g.ellipse(0, 0, 16, 8).fill(0x5a3d26);
  g.circle(14, 0, 6).fill(0x3b2616);
  g.rect(-22, -2, 8, 4).fill(0x5a3d26); // tail
};

interface DogProps {
  onGraphic: (graphic: Graphics | null) => void;
}

export default function Dog({ onGraphic }: DogProps) {
  return (
    <pixiGraphics draw={drawDog} ref={(g: Graphics | null) => {
        onGraphic(g);
      }} />
  );
}

