"use client";

import { Application, extend, useApplication, useTick } from "@pixi/react";
import { Container, Graphics } from "pixi.js";
import { useEffect, useRef, type RefObject } from "react";
import { createFlock, stepFlock, type Sheep, type Vec2 } from "@/lib/boids";

// Registers Pixi classes for JSX use: <pixiContainer>, <pixiGraphics>…
extend({ Container, Graphics });

// Placeholder shapes drawn in code. Swap them for sprites whenever you like.
const drawSheep = (g: Graphics) => {
  g.clear();
  g.circle(0, 0, 9).fill(0xf3efe4);
  g.circle(7, -1, 4).fill(0x3a3732); // head, facing +x
};

const drawDog = (g: Graphics) => {
  g.clear();
  g.ellipse(0, 0, 16, 8).fill(0x5a3d26);
  g.circle(14, 0, 6).fill(0x3b2616);
  g.rect(-22, -2, 8, 4).fill(0x5a3d26); // tail
};

interface WorldProps {
  count: number;
  fleeRadius: number;
  paused: boolean;
  pointer: RefObject<Vec2>;
}

function World({ count, fleeRadius, paused, pointer }: WorldProps) {
  const { app, isInitialised } = useApplication();
  // "Fast" state lives in refs: no React re-render on every frame.
  const flock = useRef<Sheep[]>([]);
  const sheepGfx = useRef<(Graphics | null)[]>([]);
  const dogGfx = useRef<Graphics | null>(null);
  const dog = useRef({ x: 0, y: 0, angle: 0, ready: false });

  useEffect(() => {
    if (!isInitialised) return;
    flock.current = createFlock(count, app.screen);
  }, [count, app, isInitialised]);

  useTick((ticker) => {
    if (paused) return;
    const { width, height } = app.screen;
    const d = dog.current;
    if (!d.ready) {
      d.x = width / 2;
      d.y = height / 2;
      d.ready = true;
    }

    const target = pointer.current;
    if (target.x >= 0) {
      const dx = target.x - d.x, dy = target.y - d.y;
      d.x += dx * 0.1 * ticker.deltaTime;
      d.y += dy * 0.1 * ticker.deltaTime;
      if (Math.hypot(dx, dy) > 4) d.angle = Math.atan2(dy, dx);
    }
    dogGfx.current?.position.set(d.x, d.y);
    if (dogGfx.current) dogGfx.current.rotation = d.angle;

    stepFlock(flock.current, d, { fleeRadius }, app.screen, ticker.deltaTime);
    flock.current.forEach((s, i) => {
      const g = sheepGfx.current[i];
      if (!g) return;
      g.position.set(s.x, s.y);
      g.rotation = Math.atan2(s.vy, s.vx);
    });
  });

  return (
    <pixiContainer>
      {Array.from({ length: count }, (_, i) => (
        <pixiGraphics
          key={i}
          draw={drawSheep}
          ref={(g: Graphics | null) => {
            sheepGfx.current[i] = g;
          }}
        />
      ))}
      <pixiGraphics draw={drawDog} ref={dogGfx} />
    </pixiContainer>
  );
}

export interface SceneProps {
  sheepCount: number;
  fleeRadius: number;
  paused: boolean;
}

export default function Scene({ sheepCount, fleeRadius, paused }: SceneProps) {
  const container = useRef<HTMLDivElement>(null);
  const pointer = useRef<Vec2>({ x: -1, y: -1 });

  const track = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    pointer.current = { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  return (
    <div
      ref={container}
      className="scene"
      role="img"
      aria-label="A sheepdog gathers a flock of sheep. Move the pointer to guide the dog."
      onPointerMove={track}
      onPointerDown={track}
    >
      <Application resizeTo={container} background="#86a460" antialias>
        <World
          count={sheepCount}
          fleeRadius={fleeRadius}
          paused={paused}
          pointer={pointer}
        />
      </Application>
    </div>
  );
}
