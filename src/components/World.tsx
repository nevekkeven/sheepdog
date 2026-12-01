"use client";

import { useApplication, useTick } from "@pixi/react";
import { Graphics } from "pixi.js";
import { useEffect, useRef, useState, type RefObject } from "react";
import { SheepState, Vec2 } from "@/lib/boids/types";
import { createFlock, stepFlock } from "@/lib/boids/boids";
import { Sheep } from "./Animals";
import { DogModel, Dog } from "@/components/Animals/Dog";

interface WorldProps {
  count: number;
  fleeRadius: number;
  paused: boolean;
  pointer: RefObject<Vec2>;
}

export default function World({ count, fleeRadius, paused, pointer }: WorldProps) {
  const { app, isInitialised } = useApplication();
  const flock = useRef<SheepState[]>([]);
  const sheepGfx = useRef<(Graphics | null)[]>([]);
  const [dog] = useState(() => new DogModel());

  useEffect(() => {
    if (!isInitialised) return;
    flock.current = createFlock(count, app.screen);
  }, [count, app, isInitialised]);

  useTick((ticker) => {
    if (paused) return;

    dog.moveToward(pointer.current, ticker.deltaTime);
    dog.render();
    stepFlock(flock.current, { x: dog.coord.x, y: dog.coord.y }, { fleeRadius }, app.screen, ticker.deltaTime);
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
      <Dog model={dog} />
    </pixiContainer>
  );
}
