import { useCallback, useLayoutEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type RefObject } from "react";
import { gardenFeatures, initialFeature, panorama } from "./garden";

const clamp = (position: number) => Math.max(0, Math.min(1, position));
const STEP = .22;
const EDGE = .001;

export function useGardenPan(
  viewport: RefObject<HTMLDivElement | null>,
  scene: RefObject<HTMLDivElement | null>,
  paintPan: (offset: number, value: number) => void,
  reducedMotion: boolean,
  focusOnMount: boolean,
) {
  const position = useRef(.5);
  const size = useRef({ width: 0, sceneWidth: 0, travel: 0 });
  const transition = useRef(0);
  const pointerFrame = useRef(0);
  const drag = useRef<{ id: number; x: number; y: number; start: number; next: number; active: boolean } | null>(null);
  const [used, setUsed] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [ui, setUi] = useState({ mask: 0, start: false, end: false });
  const uiRef = useRef(ui);

  const render = useCallback((next: number) => {
    const { width, sceneWidth, travel } = size.current;
    const value = clamp(next);
    position.current = value;
    const offset = value * travel;
    paintPan(offset, Math.round(value * 1000));
    const mask = gardenFeatures.reduce((visible, feature, index) => {
      const x = feature.x * sceneWidth - offset;
      return x >= 20 && x <= width - 20 ? visible | (1 << index) : visible;
    }, 0);
    const start = !travel || value <= EDGE;
    const end = !travel || value >= 1 - EDGE;
    if (mask !== uiRef.current.mask || start !== uiRef.current.start || end !== uiRef.current.end) {
      const nextUi = { mask, start, end };
      uiRef.current = nextUi;
      setUi(nextUi);
    }
  }, [paintPan]);

  const stop = useCallback(() => {
    cancelAnimationFrame(transition.current);
    transition.current = 0;
  }, []);

  useLayoutEffect(() => {
    const element = viewport.current;
    const layer = scene.current;
    if (!element || !layer) return;
    function measure() {
      if (!element || !layer) return;
      const width = element.clientWidth;
      const sceneWidth = Math.max(width, element.clientHeight * panorama.ratio);
      const travel = sceneWidth - width;
      const previous = size.current.sceneWidth || !travel
        ? position.current
        : (gardenFeatures[initialFeature].x * sceneWidth - width / 2) / travel;
      size.current = { width, sceneWidth, travel };
      layer.style.setProperty("width", `${sceneWidth}px`);
      render(previous);
    }
    measure();
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    if (observer) observer.observe(element);
    else window.addEventListener("resize", measure);
    if (focusOnMount) element.focus({ preventScroll: true });
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", measure);
      cancelAnimationFrame(pointerFrame.current);
      stop();
    };
  }, [focusOnMount, render, scene, stop, viewport]);

  function move(next: number, animate = false) {
    stop();
    setUsed(true);
    const target = clamp(next);
    const from = position.current;
    if (!animate || reducedMotion || target === from) {
      render(target);
      return;
    }
    const start = performance.now();
    function tick(now: number) {
      const time = Math.min((now - start) / 480, 1);
      const eased = 1 - (1 - time) ** 3;
      render(from + (target - from) * eased);
      transition.current = time < 1 ? requestAnimationFrame(tick) : 0;
    }
    transition.current = requestAnimationFrame(tick);
  }

  function centerOn(x: number) {
    const { width, sceneWidth, travel } = size.current;
    if (travel) move((x * sceneWidth - width / 2) / travel, true);
  }

  function step(direction: -1 | 1) {
    move(position.current + direction * STEP, true);
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.target !== event.currentTarget) return;
    switch (event.key) {
      case "Home": event.preventDefault(); move(0, true); break;
      case "End": event.preventDefault(); move(1, true); break;
      case "ArrowLeft": event.preventDefault(); step(-1); break;
      case "ArrowRight": event.preventDefault(); step(1); break;
    }
  }

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0 || (event.target instanceof Element && event.target.closest("button"))) return;
    stop();
    drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY, start: position.current, next: position.current, active: false };
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    const gesture = drag.current;
    if (!gesture || gesture.id !== event.pointerId || !size.current.travel) return;
    const dx = event.clientX - gesture.x;
    const dy = event.clientY - gesture.y;
    if (!gesture.active) {
      if (Math.abs(dx) < 7 || Math.abs(dx) < Math.abs(dy)) return;
      gesture.active = true;
      event.currentTarget.setPointerCapture(event.pointerId);
      setDragging(true);
      setUsed(true);
    }
    gesture.next = gesture.start - dx / size.current.travel;
    if (!pointerFrame.current) pointerFrame.current = requestAnimationFrame(() => {
      pointerFrame.current = 0;
      if (drag.current === gesture) render(gesture.next);
    });
  }

  function endPointer(event: PointerEvent<HTMLDivElement>) {
    const gesture = drag.current;
    if (!gesture || event.pointerId !== gesture.id) return;
    if (gesture.active) render(gesture.next);
    drag.current = null;
    cancelAnimationFrame(pointerFrame.current);
    pointerFrame.current = 0;
    setDragging(false);
  }

  return {
    used, dragging, ui, centerOn, step, move,
    viewportHandlers: { onKeyDown, onPointerDown, onPointerMove, onPointerUp: endPointer, onPointerCancel: endPointer, onLostPointerCapture: endPointer },
  };
}
