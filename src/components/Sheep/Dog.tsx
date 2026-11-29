import { type Graphics } from "pixi.js";

const drawDog = (g: Graphics) => {
    g.ellipse(0, 0, 16, 8).fill(0x5a3d26); // body
    g.circle(14, 0, 6).fill(0x3b2616); // head
    g.rect(-22, -2, 8, 4).fill(0x5a3d26); // tail
};

export default function Dog({ onGraphic }: {
    onGraphic: (graphic: Graphics | null) => void;
}) {
    return (
        <pixiGraphics draw={drawDog} ref={(g: Graphics | null) => {
            onGraphic(g);
        }} />
    );
}

