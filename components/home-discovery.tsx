import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const journeys = [
  {
    title: "Residential gardens",
    description: "Design, planting and outdoor living for your home.",
    href: "/services/garden-design-lahore",
    image: "/gardenplus-work/creative/residential-garden.webp",
    alt: "A real GardenPlus garden with stepping stones and timber seating",
    position: "50% 51%",
  },
  {
    title: "Commercial landscapes",
    description: "Welcoming outdoor spaces for offices and businesses.",
    href: "/services/commercial-landscaping-pakistan",
    image: "/gardenplus-work/creative/commercial-concept.webp",
    alt: "Concept illustration of a landscaped office courtyard",
    concept: true,
    position: "50% 58%",
  },
  {
    title: "Farmhouse landscaping",
    description: "Water, planting and paths for larger grounds.",
    href: "/services/farmhouse-landscaping-lahore",
    image: "/gardenplus-work/water-bodies.jpg",
    alt: "An existing GardenPlus landscape with a pond, bridge and planted banks",
    position: "48% 46%",
  },
];

export function HomeDiscovery() {
  return (
    <>
      <ul className="home-credentials" aria-label="About GardenPlus">
        <li><strong>Since 1990</strong><span>Lahore-based landscaping company</span></li>
        <li><strong>Design · Build · Care</strong><span>One team for the whole landscape</span></li>
        <li><strong>Across Pakistan</strong><span>Homes, farmhouses and businesses</span></li>
      </ul>
      <section className="home-discovery home-section" aria-labelledby="home-discovery-title">
        <div className="home-shell">
          <div className="home-editorial-header">
            <h2 id="home-discovery-title" className="home-heading">Every space has<br /><em>green potential.</em></h2>
            <p>From a private garden to a commercial development, find the landscaping service that suits your space.</p>
          </div>
          <div className="home-journeys">
            {journeys.map((journey) => (
              <Link className="home-journey" key={journey.href} href={journey.href}>
                <Image
                  fill
                  sizes="(min-width: 1280px) 390px, (min-width: 760px) 31vw, (min-width: 640px) 47vw, 94vw"
                  src={journey.image}
                  alt={journey.alt}
                  style={{ objectPosition: journey.position }}
                />
                {journey.concept && <span className="home-concept">Concept illustration</span>}
                <div className="home-journey-copy">
                  <div><h3>{journey.title}</h3><p>{journey.description}</p></div>
                  <span className="home-round-arrow"><ArrowUpRight size={19} aria-hidden="true" /></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
