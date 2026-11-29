import { type Graphics } from "pixi.js";

const drawSheep = (g: Graphics) => {
    g.circle(0, 0, 9).fill(0xf3efe4); // bode
    g.circle(7, -1, 4).fill(0x3a3732); // head
};

export default function Sheep({ index, onGraphic }: {
    index: number;
    onGraphic: (index: number, graphic: Graphics | null) => void;
}) {
    return (
        <pixiGraphics
            draw={drawSheep}
            ref={(g: Graphics | null) => {
                onGraphic(index, g);
            }}
        />
    );
}