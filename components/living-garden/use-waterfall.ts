import { useEffect, type RefObject } from "react";
import { waterfall } from "./garden";

export const WATERFALL_WIDTH = 280;
export const WATERFALL_HEIGHT = 184;
const WIDTH = WATERFALL_WIDTH;
const HEIGHT = WATERFALL_HEIGHT;

function surface(width: number, height: number) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  return canvas;
}

function animateWaterfall(photo: HTMLImageElement, canvas: HTMLCanvasElement, context: CanvasRenderingContext2D) {
  const texture = surface(WIDTH, HEIGHT);
  const textureContext = texture.getContext("2d");
  const mask = surface(WIDTH, HEIGHT);
  const maskContext = mask.getContext("2d");
  const streak = surface(3, 34);
  const streakContext = streak.getContext("2d");
  if (!textureContext || !maskContext || !streakContext) return;

  textureContext.drawImage(photo, photo.naturalWidth * waterfall.x, photo.naturalHeight * waterfall.y,
    photo.naturalWidth * waterfall.width, photo.naturalHeight * waterfall.height, 0, 0, WIDTH, HEIGHT);
  const fallMask = maskContext.createLinearGradient(0, 0, 0, HEIGHT);
  fallMask.addColorStop(0, "transparent");
  fallMask.addColorStop(.14, "#fff");
  fallMask.addColorStop(.83, "#fff");
  fallMask.addColorStop(1, "transparent");
  maskContext.fillStyle = fallMask;
  maskContext.fillRect(0, 0, WIDTH, HEIGHT);
  maskContext.globalCompositeOperation = "destination-in";
  const sideMask = maskContext.createLinearGradient(0, 0, WIDTH, 0);
  sideMask.addColorStop(0, "transparent");
  sideMask.addColorStop(.055, "#fff");
  sideMask.addColorStop(.945, "#fff");
  sideMask.addColorStop(1, "transparent");
  maskContext.fillStyle = sideMask;
  maskContext.fillRect(0, 0, WIDTH, HEIGHT);

  const shine = streakContext.createLinearGradient(0, 0, 0, streak.height);
  shine.addColorStop(0, "transparent");
  shine.addColorStop(.65, "#f5f8ed");
  shine.addColorStop(1, "transparent");
  streakContext.fillStyle = shine;
  streakContext.fillRect(1, 0, 1, streak.height);

  const touch = window.matchMedia("(pointer: coarse)").matches;
  const budget = 1000 / (touch ? 24 : 30);
  const strands = Array.from({ length: touch ? 27 : 42 }, (_, index) => ({
    x: 8 + (index * 67.23) % (WIDTH - 16),
    speed: 69 + (index * 27) % 85,
    phase: (index * 43.31) % HEIGHT,
    length: 12 + (index * 17) % 21,
  }));

  let frame = 0;
  let last = 0;
  let visible = typeof IntersectionObserver === "undefined";

  function draw(now: number) {
    frame = 0;
    if (!visible || document.hidden) return;
    if (now - last >= budget - 1) {
      last = now;
      const time = now / 1000;
      context.clearRect(0, 0, WIDTH, HEIGHT);
      context.drawImage(texture, 0, 0);
      // Layer small downward travelling offsets over the source. The mask leaves
      // the surrounding stone and the lip of the waterfall entirely untouched.
      context.globalAlpha = .62;
      for (let y = 5; y < HEIGHT - 7; y += 4) {
        const drift = Math.sin(y * .11 - time * 11) * 2.8 + Math.sin(y * .034 - time * 5) * 1.4;
        context.drawImage(texture, 1, y + drift, WIDTH - 2, 4, 1, y, WIDTH - 2, 4);
      }
      for (const strand of strands) {
        const y = (time * strand.speed + strand.phase) % (HEIGHT + 30) - 25;
        context.globalAlpha = .08 + (y / HEIGHT) * .1;
        context.drawImage(streak, strand.x, y, 3, strand.length);
      }
      // Faint, spreading glints at the foot of the fall.
      for (let index = 0; index < 14; index++) {
        const phase = (time * .9 + index * .137) % 1;
        const x = WIDTH / 2 + (index - 6.5) * (13 + phase * 4);
        context.globalAlpha = (1 - phase) * .19;
        context.fillStyle = "#dfece2";
        context.fillRect(x, HEIGHT * .915 + phase * 8, 3 + phase * 7, 1);
      }
      context.globalAlpha = 1;
      context.globalCompositeOperation = "destination-in";
      context.drawImage(mask, 0, 0);
      context.globalCompositeOperation = "source-over";
    }
    frame = requestAnimationFrame(draw);
  }

  function sync() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    if (visible && !document.hidden) frame = requestAnimationFrame(draw);
    else context.clearRect(0, 0, WIDTH, HEIGHT);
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
    context.clearRect(0, 0, WIDTH, HEIGHT);
  };
}

export function useWaterfall(
  image: RefObject<HTMLImageElement | null>,
  overlay: RefObject<HTMLCanvasElement | null>,
  playing: boolean,
) {
  useEffect(() => {
    const photo = image.current;
    const canvas = overlay.current;
    const context = canvas?.getContext("2d");
    if (!playing || !photo?.currentSrc || !canvas || !context) return;

    // A responsive img reports density-corrected dimensions. Decode the same
    // cached URL without srcset so Canvas crops in actual bitmap pixels.
    const bitmap = new window.Image();
    bitmap.src = photo.currentSrc;
    let stopped = false;
    let dispose: (() => void) | undefined;
    void bitmap.decode().then(() => {
      if (!stopped) dispose = animateWaterfall(bitmap, canvas, context);
    }).catch(() => undefined);

    return () => {
      stopped = true;
      dispose?.();
    };
  }, [image, overlay, playing]);
}
