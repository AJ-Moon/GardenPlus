"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Pause, Play } from "lucide-react";

type LazyVideoProps = {
  src: string;
  poster: string;
  label: string;
  className?: string;
  /** Muted, looping background-style playback (no controls). */
  ambient?: boolean;
  /** How far outside the viewport to load a manually played video. */
  rootMargin?: string;
};

const motionQuery = "(prefers-reduced-motion: reduce)";

function subscribeToMotion(notify: () => void) {
  const preference = window.matchMedia(motionQuery);
  preference.addEventListener("change", notify);
  return () => preference.removeEventListener("change", notify);
}

/**
 * Video that downloads nothing (not even its poster) until it is near the
 * viewport. Below-the-fold posters and an autoplay MP4 used to compete with the
 * hero's stylesheet, fonts and image on first load, which pushed homepage
 * mobile LCP to 5.7–6.5 s in Lighthouse (21 Nov 2026).
 *
 * Ambient videos wait until visible, pause offscreen, and offer the poster
 * and native controls when reduced motion is enabled.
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
  const [visible, setVisible] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const reducedMotion = useSyncExternalStore(
    subscribeToMotion,
    () => window.matchMedia(motionQuery).matches,
    () => true,
  );

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    function update(inView: boolean) {
      if (inView) setNear(true);
      if (ambient) setVisible(inView);
    }

    if (typeof IntersectionObserver === "undefined") {
      const measure = () => {
        if (!ambient) {
          update(true);
          return;
        }
        const { top, bottom } = el.getBoundingClientRect();
        update(bottom > 0 && top < window.innerHeight);
      };
      const frame = requestAnimationFrame(measure);
      if (ambient) {
        window.addEventListener("scroll", measure, { passive: true });
        window.addEventListener("resize", measure);
      }
      return () => {
        cancelAnimationFrame(frame);
        window.removeEventListener("scroll", measure);
        window.removeEventListener("resize", measure);
      };
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        update(entry.isIntersecting);
        if (entry.isIntersecting && !ambient) observer.disconnect();
      },
      { rootMargin: ambient ? "0px" : rootMargin },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ambient, rootMargin]);

  const autoplay = ambient && !reducedMotion && !userPaused;

  useEffect(() => {
    const video = ref.current;
    if (!near || !ambient || !video) return;

    const syncPlayback = () => {
      if (autoplay && visible && !document.hidden) void video.play().catch(() => {});
      else video.pause();
    };
    syncPlayback();
    document.addEventListener("visibilitychange", syncPlayback);
    return () => document.removeEventListener("visibilitychange", syncPlayback);
  }, [near, ambient, autoplay, visible]);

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
        autoPlay={near && visible && autoplay}
        controls={!ambient || reducedMotion}
        preload={near && autoplay ? "auto" : "none"}
        poster={near ? poster : undefined}
        src={near ? src : undefined}
      />
      {ambient && near && !reducedMotion && (
        <button
          type="button"
          data-gp-js
          data-video-playback
          aria-label={userPaused ? "Play garden video" : "Pause garden video"}
          title={userPaused ? "Play garden video" : "Pause garden video"}
          onClick={() => setUserPaused(!userPaused)}
        >
          {userPaused ? <Play aria-hidden="true" size={16} /> : <Pause aria-hidden="true" size={16} />}
        </button>
      )}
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
