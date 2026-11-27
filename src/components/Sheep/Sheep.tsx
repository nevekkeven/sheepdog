import { type Graphics } from "pixi.js";

const drawSheep = (g: Graphics) => {
  g.clear();
  g.circle(0, 0, 9).fill(0xf3efe4);
  g.circle(7, -1, 4).fill(0x3a3732); // head, facing +x
};

interface SheepProps {
  index: number;
  onGraphic: (index: number, graphic: Graphics | null) => void;
}

export default function Sheep({ index, onGraphic }: SheepProps) {
  return (
    <pixiGraphics
      draw={drawSheep}
      ref={(g: Graphics | null) => {
        onGraphic(index, g);
      }}
    />
  );
}