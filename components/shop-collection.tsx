import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function ShopCollectionPreview() {
  return (
    <section aria-labelledby="home-shop-title" className="home-collection">
      <div className="gp-atmosphere home-shell home-collection-card">
        <div className="home-collection-copy">
          <p className="home-collection-status">Online shop coming soon</p>
          <h2 id="home-shop-title" className="home-collection-title">
            The GardenPlus <em>Collection</em>
          </h2>
          <p className="home-collection-description">
            Contemporary fibreglass pots and planters for gardens, courtyards and terraces.
          </p>
          <Link href="/shop" className="home-action home-collection-link">
            Preview the collection <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>
        <figure className="home-collection-figure">
          <div className="gp-arch home-collection-frame">
            <Image
              src="/gardenplus-work/creative/planter-collection-concept.webp"
              alt="Matte beige, white, charcoal and clay-coloured planters on a landscaped stone terrace"
              fill
              sizes="(min-width: 1280px) 440px, (min-width: 768px) 35vw, 80vw"
            />
          </div>
          <figcaption>
            Collection inspiration · Concept image
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
