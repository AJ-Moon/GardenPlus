"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

type LazyVideoProps = {
  src: string;
  poster: string;
  label: string;
  className?: string;
  /** Muted, looping background-style playback (no controls). */
  ambient?: boolean;
  /** How far outside the viewport to start loading. */
  rootMargin?: string;
};

/**
 * Video that downloads nothing (not even its poster) until it is near the
 * viewport. Below-the-fold posters and an autoplay MP4 used to compete with the
 * hero's stylesheet, fonts and image on first load, which pushed homepage
 * mobile LCP to 5.7–6.5 s in Lighthouse (21 Nov 2026).
 *
 * Ambient videos (2.4 MB on the homepage) should use rootMargin="0px" so a
 * visitor who never scrolls never downloads them.
 *
 * Ambient videos autoplay muted once visible, unless the visitor prefers
 * reduced motion; they then get the poster and native controls instead.
 */
export function LazyVideo({
  src,
  poster,
  label,
  className,
  ambient = false,
  rootMargin = "300px",
}: LazyVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      const frame = requestAnimationFrame(() => setNear(true));
      return () => cancelAnimationFrame(frame);
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          observer.disconnect();
        }
      },
      { rootMargin },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [rootMargin]);

  const autoplay = ambient && reducedMotion === false;

  useEffect(() => {
    if (!near || !ambient) return;
    if (autoplay) ref.current?.play().catch(() => {});
    else ref.current?.pause();
  }, [near, ambient, autoplay]);

  return (
    <>
      <video
        ref={ref}
        data-gp-js
        aria-label={label}
        className={className}
        playsInline
        muted={ambient}
        loop={ambient}
        autoPlay={near && autoplay}
        controls={!autoplay}
        preload={near && autoplay ? "auto" : "none"}
        poster={near ? poster : undefined}
        src={near ? src : undefined}
      />
      <noscript>
        <video
          aria-label={label}
          className={className}
          playsInline
          controls
          preload="none"
          poster={poster}
          src={src}
        />
      </noscript>
    </>
  );
}
