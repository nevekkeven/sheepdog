"use client";

import { useApplication, useTick } from "@pixi/react";
import { Graphics } from "pixi.js";
import { useEffect, useRef, type RefObject } from "react";
import { SheepState, Vec2 } from "@/lib/boids/types";
import { createFlock, stepFlock } from "@/lib/boids/boids";
import { Dog, Sheep } from "./Animals";

interface WorldProps {
  count: number;
  fleeRadius: number;
  paused: boolean;
  pointer: RefObject<Vec2>;
}

interface DogState extends Vec2 {
  angle: number;
  ready: boolean;
}

function setToCenter(dog: DogState, width: number, height: number) {
  dog.x = width / 2;
  dog.y = height / 2;
}

function moveTowardsPointer(dog: DogState, target: Vec2, deltaTime: number) {
  if (target.x < 0) return;
  const dx = target.x - dog.x, dy = target.y - dog.y;
  dog.x += dx * 0.1 * deltaTime;
  dog.y += dy * 0.1 * deltaTime;
  if (Math.hypot(dx, dy) > 4) dog.angle = Math.atan2(dy, dx);
}



export default function World({ count, fleeRadius, paused, pointer }: WorldProps) {
  const { app, isInitialised } = useApplication();
  const flock = useRef<SheepState[]>([]);
  const sheepGfx = useRef<(Graphics | null)[]>([]);
  const dogGfx = useRef<Graphics | null>(null);
  const dog = useRef<DogState>({ x: 0, y: 0, angle: 0, ready: false });

  useEffect(() => {
    if (!isInitialised) return;
    flock.current = createFlock(count, app.screen);
  }, [count, app, isInitialised]);

  useTick((ticker) => {
    if (paused) return;
    const { width, height } = app.screen;
    const d = dog.current;
    if (!d.ready) {
      setToCenter(d, width, height);
      d.ready = true;
    }

    moveTowardsPointer(d, pointer.current, ticker.deltaTime);
    if (dogGfx.current) {
      dogGfx.current.position.set(d.x, d.y);
      dogGfx.current.rotation = d.angle;
    }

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
        <Sheep key={i} index={i} onGraphic={(index: number, graphic: Graphics | null) => {
          sheepGfx.current[index] = graphic;
        }} />
      ))}
      <Dog onGraphic={(graphic: Graphics | null) => {
        dogGfx.current = graphic;
      }} />
    </pixiContainer>
  );
}
