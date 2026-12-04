"use client";

import { MotionConfig } from "framer-motion";
import { useEffect, type ReactNode } from "react";

export function SiteMotion({ children }: { children: ReactNode }) {
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const root = document.documentElement;
    root.dataset.gpMotionReady = "true";
    return () => { delete root.dataset.gpMotionReady; };
  }, []);

  return (
    <MotionConfig reducedMotion="user" isStatic={typeof IntersectionObserver === "undefined"}>
      {children}
    </MotionConfig>
  );
}
