"use client";

import { useApplication, useTick } from "@pixi/react";
import { useEffect, useMemo, useState, type RefObject } from "react";
import { Vec2 } from "@/lib/boids/types";
import { scatterFlock } from "@/lib/boids/boids";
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
  const [dog] = useState(() => new DogModel(pointer));
  const sheeps = useMemo(() => {
    if (!isInitialised) return [];

    const flock: SheepModel[] = [];
    for (let i = 0; i < count; i++) {
      flock.push(new SheepModel(flock, dog, fleeRadius, app.screen));
    }
    return flock;
  }, [app, count, dog, fleeRadius, isInitialised]);

  useEffect(() => {
    if (!isInitialised) return;
    scatterFlock(sheeps, app.screen);
  }, [sheeps, app, isInitialised]);

  useTick((ticker) => {
    if (paused) return;
    dog.applyTick(ticker.deltaTime);
    //stepFlock(sheeps, { x: dog.coord.x, y: dog.coord.y }, { fleeRadius }, app.screen, ticker.deltaTime);
    sheeps.forEach((s) => {
      s.applyTick(ticker.deltaTime);

    });
  });

  return (
    <pixiContainer>
      {sheeps.map((model, i) => (
        <Sheep key={i} model={model} />
      ))}
      <Dog model={dog} pointer={pointer} />
    </pixiContainer>
  );
}
