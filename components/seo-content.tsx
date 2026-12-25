import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin, Plus, Minus } from "lucide-react";
import { fullAddress, fullOfficeAddress } from "@/lib/site-content";
import { pakistanSeoLocationLinks } from "@/lib/seo-pakistan-locations";
import { popularServiceLinks } from "@/lib/service-links";

const groups = [
  { title: "Design & construction", slugs: ["garden-design-lahore", "hardscaping-lahore", "tuff-tiles-lahore", "farmhouse-landscaping-lahore", "commercial-landscaping-pakistan", "landscaping-cost-lahore"] },
  { title: "Garden care", slugs: ["mali-gardener-service-lahore", "garden-maintenance-contracts-lahore", "lawn-maintenance-lahore", "tree-pruning-lahore", "lawn-grass-installation-lahore"] },
  { title: "Planting & greenery", slugs: ["plant-supply-lahore", "plants", "indoor-plants", "palms", "trees", "fruit-plants", "tree-plantation-lahore", "fertilizer-compost-lahore", "indoor-plants-office-lahore", "artificial-grass-pakistan", "vertical-gardens-pakistan", "rooftop-garden-lahore", "kitchen-gardening-lahore"] },
  { title: "Water & garden features", slugs: ["irrigation-systems-pakistan", "garden-hose-pipes-watering-lahore", "garden-accessories-lahore", "plant-pots-planters-lahore", "water-features-fountains-lahore"] },
];

const assigned = new Set<string>(groups.flatMap(({ slugs }) => slugs));
const slugOf = (path: string) => path.slice(path.lastIndexOf("/") + 1);
const directories = [
  ...groups.map(({ title, slugs }) => ({ title, links: popularServiceLinks.filter(({ href }) => slugs.includes(slugOf(href))) })),
  { title: "Landscaping coverage", links: popularServiceLinks.filter(({ href }) => !assigned.has(slugOf(href))) },
];

export function HomeSeoSection() {
  return (
    <section className="home-market" aria-labelledby="home-lahore-title">
      <div className="home-market-discovery home-section">
        <div className="home-shell home-lahore">
          <div className="home-lahore-copy">
            <h2 id="home-lahore-title" className="home-heading">Gardening and Landscaping Services in Lahore</h2>
            <p>From regular <Link className="underline underline-offset-4" href="/services/mali-gardener-service-lahore">gardening services in Lahore</Link> with a trained mali to a complete garden build: design, planting, grass, irrigation, plants and garden supplies, all from one team.</p>
            <Link className="home-action" href="/services">Explore our services <ArrowUpRight size={16} aria-hidden="true" /></Link>
            <figure>
              <div className="home-lahore-frame">
                <div className="gp-arch home-lahore-photo">
                  <Image fill sizes="(min-width: 1280px) 440px, (min-width: 900px) 38vw, 94vw" src="/gardenplus-work/creative/fountain-garden.webp" alt="A GardenPlus stone fountain surrounded by flower beds and palms" />
                </div>
              </div>
              <figcaption>Stone fountain, palms and seasonal planting</figcaption>
            </figure>
          </div>
          <div className="home-directory" role="group" aria-label="Explore gardening and landscaping services">
            {directories.map((group, index) => (
              <details key={group.title} open={index === 0} name="home-services-directory">
                <summary>
                  <span>{group.title}</span>
                  <Plus className="home-directory-plus" aria-hidden="true" size={20} />
                  <Minus className="home-directory-minus" aria-hidden="true" size={20} />
                </summary>
                <ul>
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href}>{link.name}<ArrowUpRight size={14} aria-hidden="true" /></Link>
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
        </div>
      </div>
      <div className="gp-atmosphere home-coverage">
        <div className="home-shell home-coverage-grid">
          <div>
            <h2 className="home-heading">Landscaping Services in Pakistan</h2>
            <p>Planning a new garden or restoring an existing one? We handle site visits, 3D proposals, construction, planting and ongoing care for projects throughout Pakistan.</p>
            <ul className="home-city-links" aria-label="Landscaping by city">
              {pakistanSeoLocationLinks.slice(0, 6).map((location) => (
                <li key={location.href}>
                  <Link href={location.href}>Landscaping in {location.name}<ArrowUpRight size={15} aria-hidden="true" /></Link>
                </li>
              ))}
            </ul>
            <Link className="home-action" href="/landscaping-pakistan">Landscaping services in Pakistan <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>
          <div className="home-lahore-addresses">
            <h3><MapPin size={21} aria-hidden="true" /> Lahore Addresses</h3>
            <address>
              <p><strong>Gulberg Office</strong>{fullOfficeAddress}</p>
              <p><strong>Mustafa Abad</strong>{fullAddress}</p>
            </address>
            <Link className="home-address-button" href="/contact">Contact Us <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
