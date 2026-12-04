import { useEffect, useState, type RefObject } from "react";

export function useExpandedGarden(
  panel: RefObject<HTMLDivElement | null>,
  control: RefObject<HTMLButtonElement | null>,
) {
  const [native, setNative] = useState(false);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    function onFullscreenChange() {
      const active = document.fullscreenElement === panel.current;
      setNative(active);
      if (!active && panel.current?.contains(document.activeElement)) control.current?.focus({ preventScroll: true });
    }
    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", onFullscreenChange);
  }, [control, panel]);

  useEffect(() => {
    if (!fallback) return;
    const element = panel.current;
    const trigger = control.current;
    if (!element) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    trigger?.focus({ preventScroll: true });

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        setFallback(false);
      }
      if (event.key === "Tab") {
        const stops = element?.querySelectorAll<HTMLElement>('button:not([disabled]):not([tabindex="-1"]), input:not([disabled]), a[href], [tabindex="0"]');
        const first = stops?.[0];
        const last = stops?.[stops.length - 1];
        if (!first || !last) return;
        if (event.shiftKey && (document.activeElement === first || !element?.contains(document.activeElement))) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && (document.activeElement === last || !element?.contains(document.activeElement))) {
          event.preventDefault();
          first.focus();
        }
      }
    }
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = originalOverflow;
      trigger?.focus({ preventScroll: true });
    };
  }, [control, fallback, panel]);

  async function toggle() {
    if (fallback) {
      setFallback(false);
      return;
    }
    if (native) {
      await document.exitFullscreen().catch(() => undefined);
      return;
    }
    if (panel.current?.requestFullscreen) {
      try {
        await panel.current.requestFullscreen();
        return;
      } catch {
        // Embedded browsers can expose the API while denying this request.
      }
    }
    setFallback(true);
  }

  return { fallback, expanded: native || fallback, toggle };
}
