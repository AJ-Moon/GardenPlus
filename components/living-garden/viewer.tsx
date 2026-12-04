"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronLeft, ChevronRight, Maximize, Minimize, Moon, Pause, Play } from "lucide-react";
import { useCallback, useRef, useState, useSyncExternalStore } from "react";
import { gardenFeatures, initialFeature, panorama, pond, waterfall } from "./garden";
import { useExpandedGarden } from "./use-expanded-garden";
import { useGardenPan } from "./use-garden-pan";
import { useWaterfall, WATERFALL_WIDTH, WATERFALL_HEIGHT, POND_WIDTH, POND_HEIGHT } from "./use-waterfall";
import styles from "./living-garden.module.css";

const preference = "(prefers-reduced-motion: reduce)";
function subscribe(onChange: () => void) {
  const media = window.matchMedia(preference);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}
const hasReducedMotion = () => window.matchMedia(preference).matches;
const reducedOnServer = () => true;
const imageSizes = "(max-width: 760px) 1440px, 2000px";

function sceneCrop(rect: typeof waterfall) {
  return { left: `${rect.x * 100}%`, top: `${rect.y * 100}%`, width: `${rect.width * 100}%`, height: `${rect.height * 100}%` };
}

export function GardenViewer({ focusOnMount }: { focusOnMount: boolean }) {
  const [selected, setSelected] = useState(initialFeature);
  const [wantNight, setWantNight] = useState(false);
  const [nightReady, setNightReady] = useState(false);
  const [nightError, setNightError] = useState(false);
  const [motionChoice, setMotionChoice] = useState<boolean | null>(null);
  const [imageReady, setImageReady] = useState(false);
  const image = useRef<HTMLImageElement>(null);
  const nightImage = useRef<HTMLImageElement>(null);
  const dayWater = useRef<HTMLCanvasElement>(null);
  const nightWater = useRef<HTMLCanvasElement>(null);
  const dayPond = useRef<HTMLCanvasElement>(null);
  const nightPond = useRef<HTMLCanvasElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const fullscreenButton = useRef<HTMLButtonElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const slider = useRef<HTMLInputElement>(null);
  const marker = useRef<SVGCircleElement>(null);
  const paintPan = useCallback((offset: number, value: number, width: number) => {
    if (scene.current) {
      const turn = (value - 500) / 500;
      const style = scene.current.style;
      style.transform = `translate3d(${-offset}px, -50%, 0)`;
      style.setProperty("--gaze", `${offset + width / 2}px`);
      style.setProperty("--turn", `${turn * 2.2}deg`);
      viewport.current?.style.setProperty("--shade-shift", `${turn * -9}px`);
    }
    const progress = value / 1000;
    marker.current?.setAttribute("cx", String(9 + 222 * progress));
    marker.current?.setAttribute("cy", String(22 - 56 * progress * (1 - progress)));
    if (slider.current) slider.current.value = String(value);
  }, []);
  const reducedMotion = useSyncExternalStore(subscribe, hasReducedMotion, reducedOnServer);
  const playing = motionChoice ?? !reducedMotion;
  const evening = wantNight && nightReady;
  const feature = gardenFeatures[selected];
  const pan = useGardenPan(viewport, scene, paintPan, reducedMotion, focusOnMount);
  const fullscreen = useExpandedGarden(panel, fullscreenButton);
  useWaterfall(image, dayWater, dayPond, playing && imageReady && !evening);
  useWaterfall(nightImage, nightWater, nightPond, playing && evening);

  function toggleNight() {
    setNightError(false);
    setWantNight(!wantNight);
  }

  function select(index: number) {
    setSelected(index);
    pan.centerOn(gardenFeatures[index].x);
  }

  return (
    <div className={styles.panel} ref={panel} data-expanded={fullscreen.fallback} data-evening={evening}
      role={fullscreen.fallback ? "dialog" : "region"} aria-modal={fullscreen.fallback || undefined} aria-label="Interactive Living Garden concept">
      <div className={styles.toolbar}>
        <span className={styles.label}><span className={styles.dot} data-playing={playing} aria-hidden="true" />Living garden · Concept</span>
        <div className={styles.tools}>
          <button className={styles.tool} type="button" aria-label="Night mode" aria-pressed={wantNight} onClick={toggleNight}>
            <Moon size={15} aria-hidden="true" /><span>Night</span>
          </button>
          <button className={styles.tool} type="button" aria-label={playing ? "Pause waterfall" : "Play waterfall"} onClick={() => setMotionChoice(!playing)}>
            {playing ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}<span>{playing ? "Pause" : "Play"}</span>
          </button>
          <button className={styles.tool} type="button" ref={fullscreenButton} aria-label={fullscreen.expanded ? "Exit fullscreen" : "Enter fullscreen"} onClick={fullscreen.toggle}>
            {fullscreen.expanded ? <Minimize size={16} aria-hidden="true" /> : <Maximize size={16} aria-hidden="true" />}
          </button>
        </div>
      </div>
      <span className={styles.status} role="status">
        {nightError ? "Night view could not load. Select Night to try again." : wantNight && !nightReady ? "Loading night view" : ""}
      </span>
      <div className={styles.viewport} ref={viewport} tabIndex={0} role="group" data-dragging={pan.dragging}
        aria-label="Garden panorama. Use Left and Right to explore, or Home and End to reach either edge." {...pan.viewportHandlers}>
        <div className={styles.scene} ref={scene} style={{ aspectRatio: panorama.ratio }}>
          <div className={styles.landscape}>
            <Image ref={image} src={panorama.src} alt={panorama.alt} className={styles.panorama} fill
              sizes={imageSizes} loading="eager" draggable={false} onLoad={() => setImageReady(true)} />
            <canvas ref={dayWater} className={styles.water} width={WATERFALL_WIDTH} height={WATERFALL_HEIGHT} aria-hidden="true" style={sceneCrop(waterfall)} />
            <canvas ref={dayPond} className={styles.water} width={POND_WIDTH} height={POND_HEIGHT} aria-hidden="true" style={sceneCrop(pond)} />
            {(wantNight || nightReady) && (
              <div className={styles.night} aria-hidden="true">
                <Image ref={nightImage} src={panorama.nightSrc} alt="" className={styles.panorama} fill
                  sizes={imageSizes} loading="eager" draggable={false}
                  onLoad={() => setNightReady(true)}
                  onError={() => { setNightError(true); setNightReady(false); setWantNight(false); }} />
                <canvas ref={nightWater} className={styles.water} width={WATERFALL_WIDTH} height={WATERFALL_HEIGHT} style={sceneCrop(waterfall)} />
                <canvas ref={nightPond} className={styles.water} width={POND_WIDTH} height={POND_HEIGHT} style={sceneCrop(pond)} />
              </div>
            )}
          </div>
        </div>
        <div className={styles.shade} aria-hidden="true" />
        <button type="button" className={`${styles.arrow} ${styles.left}`} aria-label="Look left" disabled={pan.ui.start} onClick={() => pan.step(-1)}><ChevronLeft size={22} aria-hidden="true" /></button>
        <button type="button" className={`${styles.arrow} ${styles.right}`} aria-label="Look right" disabled={pan.ui.end} onClick={() => pan.step(1)}><ChevronRight size={22} aria-hidden="true" /></button>
      </div>
      <div className={styles.controls}>
        <div className={styles.track}>
          <ChevronLeft size={14} aria-hidden="true" />
          <div className={styles.compass}>
            <svg viewBox="0 0 240 31" aria-hidden="true">
              <path d="M9 22 Q120 -6 231 22 M9 18 v8 M64.5 10 v6 M120 4 v8 M175.5 10 v6 M231 18 v8" />
              <circle ref={marker} cx="120" cy="8" r="4.25" />
            </svg>
            <input type="range" ref={slider} min={0} max={1000} defaultValue={500} disabled={pan.ui.start && pan.ui.end}
              aria-label="Garden horizontal position" onChange={(event) => pan.move(Number(event.currentTarget.value) / 1000)} />
          </div>
          <ChevronRight size={14} aria-hidden="true" />
        </div>
      </div>
      <div className={styles.zones} role="group" aria-label="Landscape features">
        {gardenFeatures.map(({ name }, index) => (
          <button key={name} type="button" aria-pressed={selected === index} onClick={() => select(index)}>{name}</button>
        ))}
      </div>
      <div className={styles.detail}>
        <div aria-live="polite" aria-atomic="true">
          <h3>{feature.name}</h3>
          <p>{feature.description}</p>
        </div>
        <Link className={styles.service} href={feature.path} prefetch={false} aria-label={`Explore service: ${feature.name}`}>
          Explore service <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
