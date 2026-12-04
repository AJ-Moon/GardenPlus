import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { whatsappUrl } from "@/lib/site-content";
import { gardenFeatures, panorama } from "./garden";
import { LazyViewer } from "./lazy-viewer";
import styles from "./living-garden.module.css";

export function LivingGarden() {
  return (
    <section className={styles.section} id="living-garden" aria-labelledby="living-garden-title">
      <div className={styles.container}>
        <div className={styles.intro}>
          <div>
            <p className={styles.eyebrow}>The GardenPlus experience</p>
            <h2 id="living-garden-title">Step into a <em>living garden.</em></h2>
          </div>
          <p>Explore how flowing water, stone paths and layered planting bring an outdoor space together. Drag or swipe to look around.</p>
        </div>
        <LazyViewer />
        <noscript>
          <figure className={styles.fallback}>
            <div className={styles.fallbackImage}>
              <Image src={panorama.src} alt={panorama.alt} fill sizes="(max-width: 760px) 100vw, 1192px" />
            </div>
            <figcaption>Explore the services featured in this garden concept</figcaption>
            <ul>{gardenFeatures.map(({ name, path }) => <li key={name}><Link href={path}>{name}</Link></li>)}</ul>
          </figure>
        </noscript>
        <div className={styles.footer}>
          <p>Illustrated landscape concept inspired by the GardenPlus media archive. Evening mode shows a stylized lighting treatment.</p>
          <a
            className={styles.quote}
            href={whatsappUrl("Assalam o Alaikum! I explored the Living Garden on the GardenPlus website and would like to discuss my space.\n\nSource: GardenPlus website / Living Garden")}
            target="_blank"
            rel="noopener noreferrer"
            data-inquiry-category="general"
            data-inquiry-entry="living-garden"
          >
            Discuss your garden <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
