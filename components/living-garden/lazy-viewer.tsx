"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import styles from "./living-garden.module.css";

function Placeholder({ activate }: { activate?: () => void }) {
  return (
    <div className={styles.panel} aria-busy={!activate}>
      <div className={styles.toolbar}><span className={styles.label}>Living garden · Concept</span></div>
      <div className={styles.placeholder}>
        {activate ? <button type="button" className={styles.tool} onClick={activate}>Explore the Living Garden</button> : <span role="status">Loading garden…</span>}
      </div>
    </div>
  );
}

const Viewer = dynamic(() => import("./viewer").then((module) => module.GardenViewer), {
  ssr: false,
  loading: () => <Placeholder />,
});

export function LazyViewer() {
  const area = useRef<HTMLDivElement>(null);
  const [requested, setRequested] = useState<"nearby" | "button" | null>(null);

  useEffect(() => {
    const element = area.current;
    if (!element || requested || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setRequested((request) => request ?? "nearby");
    }, { rootMargin: "320px 0px" });
    observer.observe(element);
    return () => observer.disconnect();
  }, [requested]);

  return (
    <div className={styles.viewerSlot} data-gp-js ref={area}>
      {requested ? <Viewer focusOnMount={requested === "button"} /> : <Placeholder activate={() => setRequested("button")} />}
    </div>
  );
}
