"use client";

import { useApplication, useTick } from "@pixi/react";
import { useEffect, useMemo, useState, type RefObject } from "react";
import { Vec2 } from "@/lib/boids/types";
import { scatterFlock, stepFlock } from "@/lib/boids/boids";
import { DogModel, Dog } from "@/components/Animals/Dog";
import { SheepModel, Sheep } from "@/components/Animals/Sheep";

interface WorldProps {
  count: number;
  fleeRadius: number;
  paused: boolean;
  pointer: RefObject<Vec2>;
}

export default function World({ count, fleeRadius, paused, pointer }: WorldProps) {
  const { app, isInitialised } = useApplication();
  const sheeps = useMemo(
    () => Array.from({ length: count }, () => new SheepModel()),
    [count],
  );
  const [dog] = useState(() => new DogModel());

  useEffect(() => {
    if (!isInitialised) return;
    scatterFlock(sheeps, app.screen);
  }, [sheeps, app, isInitialised]);

  useTick((ticker) => {
    if (paused) return;

    dog.moveToward(pointer.current, ticker.deltaTime);
    dog.render();
    stepFlock(sheeps, { x: dog.coord.x, y: dog.coord.y }, { fleeRadius }, app.screen, ticker.deltaTime);
    sheeps.forEach((s) => {
      s.angle = Math.atan2(s.velocity.y, s.velocity.x);
      s.render();
    });
  });

  return (
    <pixiContainer>
      {sheeps.map((model, i) => (
        <Sheep key={i} model={model} />
      ))}
      <Dog model={dog} />
    </pixiContainer>
  );
}
