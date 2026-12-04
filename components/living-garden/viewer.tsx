"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronLeft, ChevronRight, Maximize, Minimize, Moon, MoveHorizontal, Pause, Play, Plus } from "lucide-react";
import { useCallback, useRef, useState, useSyncExternalStore } from "react";
import { gardenFeatures, initialFeature, panorama, waterfall } from "./garden";
import { useExpandedGarden } from "./use-expanded-garden";
import { useGardenPan } from "./use-garden-pan";
import { useWaterfall, WATERFALL_WIDTH, WATERFALL_HEIGHT } from "./use-waterfall";
import styles from "./living-garden.module.css";

const preference = "(prefers-reduced-motion: reduce)";
function subscribe(onChange: () => void) {
  const media = window.matchMedia(preference);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}
const hasReducedMotion = () => window.matchMedia(preference).matches;
const reducedOnServer = () => true;

export function GardenViewer({ focusOnMount }: { focusOnMount: boolean }) {
  const [selected, setSelected] = useState(initialFeature);
  const [evening, setEvening] = useState(false);
  const [motionChoice, setMotionChoice] = useState<boolean | null>(null);
  const [imageReady, setImageReady] = useState(false);
  const image = useRef<HTMLImageElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const fullscreenButton = useRef<HTMLButtonElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const slider = useRef<HTMLInputElement>(null);
  const paintPan = useCallback((offset: number, value: number) => {
    if (scene.current) scene.current.style.transform = `translate3d(${-offset}px, -50%, 0)`;
    if (slider.current) slider.current.value = String(value);
  }, []);
  const reducedMotion = useSyncExternalStore(subscribe, hasReducedMotion, reducedOnServer);
  const playing = motionChoice ?? !reducedMotion;
  const feature = gardenFeatures[selected];
  const pan = useGardenPan(viewport, scene, paintPan, reducedMotion, focusOnMount);
  const fullscreen = useExpandedGarden(panel, fullscreenButton);
  useWaterfall(image, canvas, playing && imageReady);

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
          <button className={styles.tool} type="button" aria-label="Evening mode" aria-pressed={evening} onClick={() => setEvening(!evening)}>
            <Moon size={15} aria-hidden="true" /><span>Evening</span>
          </button>
          <button className={styles.tool} type="button" aria-label={playing ? "Pause waterfall" : "Play waterfall"} onClick={() => setMotionChoice(!playing)}>
            {playing ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}<span>{playing ? "Pause" : "Play"}</span>
          </button>
          <button className={styles.tool} type="button" ref={fullscreenButton} aria-label={fullscreen.expanded ? "Exit fullscreen" : "Enter fullscreen"} onClick={fullscreen.toggle}>
            {fullscreen.expanded ? <Minimize size={16} aria-hidden="true" /> : <Maximize size={16} aria-hidden="true" />}
          </button>
        </div>
      </div>
      <div className={styles.viewport} ref={viewport} tabIndex={0} role="group" data-dragging={pan.dragging}
        aria-label="Garden panorama. Use Left and Right to explore, or Home and End to reach either edge." {...pan.viewportHandlers}>
        <div className={styles.scene} ref={scene}>
          <Image ref={image} src={panorama.src} alt={panorama.alt} className={styles.panorama} fill
            sizes="(max-width: 760px) 1320px, 1680px" loading="eager" draggable={false} onLoad={() => setImageReady(true)} />
          <canvas ref={canvas} className={styles.water} width={WATERFALL_WIDTH} height={WATERFALL_HEIGHT} aria-hidden="true"
            style={{ left: `${waterfall.x * 100}%`, top: `${waterfall.y * 100}%`, width: `${waterfall.width * 100}%`, height: `${waterfall.height * 100}%` }} />
          <div className={styles.lampGlow} aria-hidden="true" />
          {gardenFeatures.map(({ name, x, y }, index) => (
            <button key={name} className={styles.hotspot} type="button" aria-label={`Explore ${name}`}
              aria-hidden={!(pan.ui.mask & (1 << index)) || undefined} tabIndex={pan.ui.mask & (1 << index) ? 0 : -1}
              aria-pressed={selected === index} style={{ left: `${x * 100}%`, top: `${y * 100}%` }} onClick={() => select(index)}>
              <Plus size={20} aria-hidden="true" /><span aria-hidden="true">{name}</span>
            </button>
          ))}
        </div>
        <div className={styles.shade} aria-hidden="true" />
        <button type="button" className={`${styles.arrow} ${styles.left}`} aria-label="Look left" disabled={pan.ui.start} onClick={() => pan.step(-1)}><ChevronLeft size={22} aria-hidden="true" /></button>
        <button type="button" className={`${styles.arrow} ${styles.right}`} aria-label="Look right" disabled={pan.ui.end} onClick={() => pan.step(1)}><ChevronRight size={22} aria-hidden="true" /></button>
        {!pan.used && <span className={styles.hint} aria-hidden="true"><MoveHorizontal size={15} /> Drag or swipe to explore</span>}
      </div>
      <div className={styles.controls}>
        <span className={styles.controlHint}>Explore at your own pace.</span>
        <div className={styles.track}><span aria-hidden="true">Left</span>
          <input type="range" ref={slider} min={0} max={1000} defaultValue={500} disabled={pan.ui.start && pan.ui.end}
            aria-label="Garden horizontal position" onChange={(event) => pan.move(Number(event.currentTarget.value) / 1000)} />
          <span aria-hidden="true">Right</span>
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
