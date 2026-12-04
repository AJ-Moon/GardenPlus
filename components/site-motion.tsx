"use client";

import { MotionConfig } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, type ReactNode } from "react";

export function SiteMotion({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const root = document.documentElement;
    root.dataset.gpMotionReady = "true";
    return () => { delete root.dataset.gpMotionReady; };
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const sections = [...document.querySelectorAll<HTMLElement>("[data-gp-reveal]:not([data-gp-reveal-state])")];
    const reveal = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting, boundingClientRect } of entries) {
        if (!(target instanceof HTMLElement)) continue;
        if (isIntersecting) {
          target.dataset.gpRevealState = target.dataset.gpRevealState === "waiting" ? "shown" : "visible";
          reveal.unobserve(target);
        } else if (boundingClientRect.top >= window.innerHeight) {
          target.dataset.gpRevealState = "waiting";
        }
      }
    }, { rootMargin: "-100px 0px" });

    for (const section of sections) reveal.observe(section);

    const marquee = document.querySelector<HTMLElement>("[data-gp-marquee]");
    let marqueeInView = false;
    const updateMarquee = () => marquee?.toggleAttribute("data-gp-marquee-playing", marqueeInView && !document.hidden);
    const marqueeObserver = marquee ? new IntersectionObserver(([entry]) => {
      marqueeInView = entry.isIntersecting;
      updateMarquee();
    }) : undefined;
    if (marquee && marqueeObserver) {
      marqueeObserver.observe(marquee);
      document.addEventListener("visibilitychange", updateMarquee);
    }

    return () => {
      reveal.disconnect();
      marqueeObserver?.disconnect();
      document.removeEventListener("visibilitychange", updateMarquee);
      marquee?.removeAttribute("data-gp-marquee-playing");
      for (const section of sections) {
        if (section.dataset.gpRevealState === "waiting") delete section.dataset.gpRevealState;
      }
    };
  }, [pathname]);

  return (
    <MotionConfig reducedMotion="user" isStatic={typeof IntersectionObserver === "undefined"}>
      {children}
    </MotionConfig>
  );
}
