import { useEffect, type RefObject } from "react";
import { pond, waterfall } from "./garden";

export const WATERFALL_WIDTH = 280;
export const WATERFALL_HEIGHT = 208;
export const POND_WIDTH = 128;
export const POND_HEIGHT = 136;
const WIDTH = WATERFALL_WIDTH;
const HEIGHT = WATERFALL_HEIGHT;

function surface(width: number, height: number) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  return canvas;
}

function animateCrop(canvas: HTMLCanvasElement, context: CanvasRenderingContext2D, draw: (time: number) => void) {
  const frameBudget = 1000 / (window.matchMedia("(pointer: coarse)").matches ? 24 : 30);
  let frame = 0;
  let last = 0;
  let visible = typeof IntersectionObserver === "undefined";

  function tick(now: number) {
    frame = 0;
    if (!visible || document.hidden) return;
    if (now - last >= frameBudget - 1) {
      last = now;
      context.clearRect(0, 0, canvas.width, canvas.height);
      draw(now / 1000);
    }
    frame = requestAnimationFrame(tick);
  }

  function sync() {
    cancelAnimationFrame(frame);
    frame = visible && !document.hidden ? requestAnimationFrame(tick) : 0;
    if (!frame) context.clearRect(0, 0, canvas.width, canvas.height);
  }

  const observer = typeof IntersectionObserver !== "undefined" ? new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }, { threshold: .04 }) : null;
  observer?.observe(canvas);
  document.addEventListener("visibilitychange", sync);
  sync();
  return () => {
    observer?.disconnect();
    cancelAnimationFrame(frame);
    document.removeEventListener("visibilitychange", sync);
    context.clearRect(0, 0, canvas.width, canvas.height);
  };
}

function buildCrop(photo: HTMLImageElement, crop: typeof pond, width: number, height: number) {
  const canvas = surface(width, height);
  canvas.getContext("2d")?.drawImage(photo, photo.naturalWidth * crop.x, photo.naturalHeight * crop.y,
    photo.naturalWidth * crop.width, photo.naturalHeight * crop.height, 0, 0, width, height);
  return canvas;
}

function featheredMask(width: number, height: number, top: number, bottom: number, side: number) {
  const canvas = surface(width, height);
  const context = canvas.getContext("2d");
  if (!context) return canvas;
  const vertical = context.createLinearGradient(0, 0, 0, height);
  vertical.addColorStop(0, "transparent");
  vertical.addColorStop(top, "#fff");
  vertical.addColorStop(bottom, "#fff");
  vertical.addColorStop(1, "transparent");
  context.fillStyle = vertical;
  context.fillRect(0, 0, width, height);
  context.globalCompositeOperation = "destination-in";
  const horizontal = context.createLinearGradient(0, 0, width, 0);
  horizontal.addColorStop(0, "transparent");
  horizontal.addColorStop(side, "#fff");
  horizontal.addColorStop(1 - side, "#fff");
  horizontal.addColorStop(1, "transparent");
  context.fillStyle = horizontal;
  context.fillRect(0, 0, width, height);
  return canvas;
}

function maskFrame(context: CanvasRenderingContext2D, mask: HTMLCanvasElement) {
  context.globalAlpha = 1;
  context.globalCompositeOperation = "destination-in";
  context.drawImage(mask, 0, 0);
  context.globalCompositeOperation = "source-over";
}

function animateWaterfall(photo: HTMLImageElement, canvas: HTMLCanvasElement, context: CanvasRenderingContext2D) {
  const texture = buildCrop(photo, waterfall, WIDTH, HEIGHT);
  const mask = featheredMask(WIDTH, HEIGHT, .12, .92, .065);
  const streak = surface(3, 34);
  const streakContext = streak.getContext("2d");
  if (!streakContext) return;

  const shine = streakContext.createLinearGradient(0, 0, 0, streak.height);
  shine.addColorStop(0, "transparent");
  shine.addColorStop(.65, "#f5f8ed");
  shine.addColorStop(1, "transparent");
  streakContext.fillStyle = shine;
  streakContext.fillRect(1, 0, 1, streak.height);

  const touch = window.matchMedia("(pointer: coarse)").matches;
  const landing = HEIGHT * .895;
  const strands = Array.from({ length: touch ? 27 : 42 }, (_, index) => ({
    x: 8 + (index * 67.23) % (WIDTH - 16),
    speed: .67 + (index * 27 % 55) / 100,
    phase: (index * .618) % 1,
    length: 11 + (index * 17) % 19,
  }));

  return animateCrop(canvas, context, (time) => {
    context.drawImage(texture, 0, 0);
    context.globalAlpha = .63;
    for (let y = 5; y < landing - 3; y += 4) {
      const drift = Math.sin(y * .11 - time * 13) * 2.5 + Math.sin(y * .041 - time * 7) * 1.8;
      context.drawImage(texture, 1, y + drift, WIDTH - 2, 4, 1, y, WIDTH - 2, 4);
    }
    for (const strand of strands) {
      const phase = (time * strand.speed + strand.phase) % 1;
      const y = phase ** 1.5 * landing;
      const length = Math.min(strand.length, landing - y);
      context.globalAlpha = Math.sin(Math.PI * phase) * .16;
      context.drawImage(streak, strand.x + Math.sin(y * .022 + time * 2) * .85, y, 3, length);
    }
    // Surface highlights travel out from the impact line, where the real
    // photograph already shows turbulence rather than a second white curtain.
    context.fillStyle = "#dce8dc";
    for (let i = 0; i < 19; i++) {
      const phase = (time * .91 + i * .137) % 1;
      const x = 16 + ((i * 53) % (WIDTH - 32)) + phase * (i % 2 ? 5 : -5);
      context.globalAlpha = Math.sin(Math.PI * phase) * .17;
      context.fillRect(x, landing + phase * 16, 3 + phase * 9, .8);
    }
    maskFrame(context, mask);
  });
}

function animatePond(photo: HTMLImageElement, canvas: HTMLCanvasElement, context: CanvasRenderingContext2D) {
  const texture = buildCrop(photo, pond, POND_WIDTH, POND_HEIGHT);
  const mask = featheredMask(POND_WIDTH, POND_HEIGHT, .2, .72, .2);
  return animateCrop(canvas, context, (time) => {
    context.drawImage(texture, 0, 0);
    context.globalAlpha = .56;
    for (let y = 2; y < POND_HEIGHT - 4; y += 3) {
      const drift = Math.sin(y * .14 - time * 3) * 1.8 + Math.sin(y * .07 + time * 2) * .6;
      context.drawImage(texture, 3 + drift, y, POND_WIDTH - 6, 3, 3, y, POND_WIDTH - 6, 3);
    }
    maskFrame(context, mask);
  });
}

export function useWaterfall(
  image: RefObject<HTMLImageElement | null>,
  overlay: RefObject<HTMLCanvasElement | null>,
  reflection: RefObject<HTMLCanvasElement | null>,
  playing: boolean,
) {
  useEffect(() => {
    const photo = image.current;
    const canvas = overlay.current;
    const context = canvas?.getContext("2d");
    const pondCanvas = reflection.current;
    const pondContext = pondCanvas?.getContext("2d");
    if (!playing || !photo?.currentSrc || !canvas || !context) return;

    // A responsive img reports density-corrected dimensions. Decode the same
    // cached URL without srcset so Canvas crops in actual bitmap pixels.
    const bitmap = new window.Image();
    bitmap.src = photo.currentSrc;
    let stopped = false;
    let disposeWaterfall: (() => void) | undefined;
    let disposePond: (() => void) | undefined;
    void bitmap.decode().then(() => {
      if (stopped) return;
      disposeWaterfall = animateWaterfall(bitmap, canvas, context);
      if (pondCanvas && pondContext) disposePond = animatePond(bitmap, pondCanvas, pondContext);
    }).catch(() => undefined);

    return () => {
      stopped = true;
      disposeWaterfall?.();
      disposePond?.();
    };
  }, [image, overlay, playing, reflection]);
}
