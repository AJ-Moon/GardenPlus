import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { landscapeServices } from "@/lib/services";

const specialties = [
  { slug: "hard-semi-hard-landscaping", image: "/gardenplus-work/creative/hardscape-concept.webp", alt: "Concept illustration of sandstone paving and brick planters", feature: true, concept: true },
  { slug: "landscape-design-planning", image: "/gardenplus-work/design-planning.jpg", alt: "A lawn with layered planting and a raised bed" },
  { slug: "soft-landscaping", image: "/gardenplus-work/flower-beds.jpg", alt: "Dense pink flowering borders along a garden path" },
  { slug: "landscape-maintenance", image: "/gardenplus-work/creative/maintenance-concept.webp", alt: "Concept illustration of a garden border and pruning shears", concept: true },
  { slug: "irrigation-systems", image: "/gardenplus-work/creative/irrigation-concept.webp", alt: "Concept illustration of drip irrigation beside an ornamental planting", concept: true },
];

export function ServicesOverview() {
  return (
    <section className="home-section home-services" aria-labelledby="home-services-title">
      <div className="home-shell">
        <div className="home-editorial-header">
          <div>
            <p className="home-label">From the first idea to ongoing care</p>
            <h2 id="home-services-title" className="home-heading">Our Services</h2>
          </div>
          <div>
            <p>Landscape design, construction, planting and maintenance for homes and businesses across Pakistan.</p>
            <Link href="/services" className="home-action">View all services <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>
        </div>
        <div className="home-specialties">
          {specialties.map((item) => {
            const service = landscapeServices.find(({slug}) => slug === item.slug);
            if (!service) return null;
            return (
              <article className={item.feature ? "home-specialty home-specialty-feature" : "home-specialty"} key={service.slug} id={service.slug}>
                <Link href={service.href} className="home-specialty-link">
                  <div className="home-specialty-photo">
                    <Image fill sizes={item.feature ? "(min-width: 1280px) 550px, (min-width: 900px) 44vw, 92vw" : "(min-width: 1280px) 150px, (min-width: 900px) 13vw, 28vw"} src={item.image} alt={item.alt} />
                    {item.concept && <span className="home-concept">Concept illustration</span>}
                  </div>
                  <div className="home-specialty-copy">
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    {item.concept && !item.feature && <span className="home-inline-concept">Concept illustration</span>}
                  </div>
                  <ArrowUpRight className="home-specialty-arrow" size={19} aria-hidden="true" />
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
