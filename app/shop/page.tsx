import type { Metadata } from "next";
import { MessageCircle } from "lucide-react";
import { Footer } from "@/components/footer";
import { Navigation } from "@/components/navigation";
import { ShopCollectionImage } from "@/components/shop-collection";
import { inquiryUrl } from "@/lib/inquiry";
import { createPageMetadata } from "@/lib/seo";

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
      <main id="main" tabIndex={-1} className="bg-[#f7f5ee] pt-20 text-foreground">
        <section
          aria-labelledby="shop-title"
          className="mx-auto grid max-w-7xl items-center gap-9 px-6 py-[clamp(2.5rem,6vw,5.5rem)] md:grid-cols-[minmax(0,0.86fr)_minmax(0,1.14fr)] md:gap-[clamp(2rem,5vw,5rem)] lg:px-8"
        >
          <div>
            <p className="mb-5 inline-block border-b border-primary/35 pb-2 text-xs font-semibold tracking-wide text-primary">
              Online shop coming soon
            </p>
            <h1 id="shop-title" className="font-serif text-[length:clamp(3.5rem,7vw,6rem)] font-semibold leading-[0.89] tracking-tight text-primary">
              Pots &amp;<br /><em>planters.</em>
            </h1>
            <p className="mt-6 max-w-[37ch] text-base leading-relaxed text-muted-foreground lg:text-lg">
              A preview of our upcoming fibreglass pots and planters for gardens, courtyards and terraces,
              pictured in natural beige, soft white, charcoal and warm earthy tones.
            </p>
            <a
              href={inquiryUrl("planters")}
              target="_blank"
              rel="noopener noreferrer"
              data-inquiry-category="planters"
              data-inquiry-entry="shop"
              className="mt-7 inline-flex min-h-12 items-center justify-center gap-2.5 rounded-sm bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              <MessageCircle size={18} aria-hidden="true" /> Ask about planters on WhatsApp
            </a>
          </div>
          <ShopCollectionImage preload sizes="(min-width: 1280px) 655px, (min-width: 768px) 52vw, 94vw" />
        </section>
      </main>
      <Footer />
    </>
  );
}
