import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function ShopCollectionImage({
  sizes,
  preload = false,
  wide = false,
}: {
  sizes: string;
  preload?: boolean;
  wide?: boolean;
}) {
  return (
    <figure>
      <div className={`relative aspect-[3/2] overflow-hidden bg-secondary ${wide ? "md:aspect-[17/10]" : ""}`}>
        <Image
          src="/gardenplus-work/creative/planter-collection-concept.webp"
          alt="Matte beige, white, charcoal and clay-coloured planters on a landscaped stone terrace"
          fill
          sizes={sizes}
          preload={preload}
          className="object-cover"
        />
      </div>
      <figcaption className="mt-2 text-xs leading-5 text-muted-foreground">
        Collection inspiration · Concept image
      </figcaption>
    </figure>
  );
}

export function ShopCollectionPreview() {
  return (
    <section aria-labelledby="home-shop-title" className="bg-[#e9ecdf] py-10 text-foreground md:py-14">
      <div className="home-shell grid items-center gap-6 md:grid-cols-[1.08fr_1fr] md:gap-12 lg:gap-[clamp(3rem,7vw,6.5rem)]">
        <div className="md:col-start-2 md:row-start-1">
          <p className="mb-3 text-xs font-semibold tracking-wide text-primary">Online shop coming soon</p>
          <h2 id="home-shop-title" className="font-serif text-[length:clamp(2.4rem,4vw,3.4rem)] font-semibold leading-none tracking-tight text-primary">
            The GardenPlus <em className="text-[#416448]">Collection</em>
          </h2>
          <p className="mt-4 max-w-[37ch] leading-relaxed text-muted-foreground">
            Contemporary fibreglass pots and planters for gardens, courtyards and terraces.
          </p>
          <Link href="/shop" className="home-action mt-4 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
            Preview the collection <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>
        <div className="md:col-start-1 md:row-start-1">
          <ShopCollectionImage wide sizes="(min-width: 1280px) 565px, (min-width: 768px) 44vw, 94vw" />
        </div>
      </div>
    </section>
  );
}
