"use client";

import type { PointerEvent } from "react";
import Image from "next/image";

function turnScene(event: PointerEvent<HTMLDivElement>) {
  if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const panel = event.currentTarget;
  const bounds = panel.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width - 0.5;
  const y = (event.clientY - bounds.top) / bounds.height - 0.5;
  panel.style.setProperty("--scene-rotate-x", `${-y * 12}deg`);
  panel.style.setProperty("--scene-rotate-y", `${x * 18}deg`);
}

function centerScene({ currentTarget }: PointerEvent<HTMLDivElement>) {
  currentTarget.style.removeProperty("--scene-rotate-x");
  currentTarget.style.removeProperty("--scene-rotate-y");
}

export function ShopScene() {
  return (
    <figure className="shop-scene">
      <div className="shop-scene-viewport" onPointerMove={turnScene} onPointerLeave={centerScene}>
        <div className="shop-scene-set">
          <div className="gp-arch shop-scene-alcove" aria-hidden="true" />
          <div className="shop-scene-floor-shadow" aria-hidden="true" />
          <div className="shop-scene-plinth" aria-hidden="true" />
          <div className="shop-scene-contact-shadow" aria-hidden="true" />
          <div className="shop-scene-plant">
            <Image
              src="/gardenplus-work/creative/planter-reveal.webp"
              alt="A ribbed sand-coloured planter with an airy olive tree"
              fill
              preload
              sizes="(min-width: 1280px) 395px, (min-width: 768px) 34vw, 62vw"
            />
          </div>
        </div>
      </div>
      <figcaption>Collection concept</figcaption>
    </figure>
  );
}
