import type { Metadata } from "next";
import { Navigation } from "@/components/navigation";
import { ShopScene } from "@/components/shop-scene";
import { createPageMetadata } from "@/lib/seo";
import "./shop-reveal.css";

export const metadata: Metadata = {
  ...createPageMetadata({
    title: "Pots & Planters Coming Soon",
    description: "Preview the upcoming GardenPlus collection of contemporary fibreglass pots and planters for gardens, courtyards and terraces.",
    path: "/shop",
    keywords: ["fibreglass pots", "garden planters", "GardenPlus collection"],
  }),
  robots: { index: false, follow: true },
};

export default function ShopPage() {
  return (
    <>
      <Navigation solid />
      <main id="main" tabIndex={-1} className="gp-atmosphere shop-reveal">
        <section aria-labelledby="shop-title" className="shop-reveal-layout">
          <div className="shop-reveal-copy">
            <p className="shop-reveal-label">The GardenPlus Collection</p>
            <h1 id="shop-title">Coming <em>soon.</em></h1>
            <p className="shop-reveal-description">Contemporary fibreglass pots and planters.</p>
          </div>
          <ShopScene />
        </section>
      </main>
    </>
  );
}
