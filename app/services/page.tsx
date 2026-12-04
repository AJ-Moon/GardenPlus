import type { Metadata } from "next";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { PageBanner } from "@/components/page-banner";
import { CTASection } from "@/components/cta-section";
import { ServiceSegments } from "@/components/service-segments";
import Link from "next/link";
import { createPageMetadata, servicesPageJsonLd } from "@/lib/seo";
import { popularServiceLinks } from "@/lib/service-links";
import { seoServicePageLinks } from "@/lib/seo-service-pages";
import "./services-page.css";

// SEO 2026-11-30: /services linked to none of the specialist service pages.
// List every one so the hub passes authority to them.
const allServiceLinks = [
  ...popularServiceLinks,
  ...seoServicePageLinks.filter(
    (page) => !popularServiceLinks.some((item) => item.href === page.href),
  ),
];

export const metadata: Metadata = createPageMetadata({
  title: "Landscaping, Garden Design & Irrigation Services Pakistan",
  description:
    "Landscape design, development, civil works, lighting, soft landscaping, irrigation, water features, BOQs and maintenance across Pakistan.",
  path: "/services",
  keywords: [
    "landscaping services Pakistan",
    "landscape design Pakistan",
    "garden maintenance Pakistan",
    "garden design Lahore",
    "lawn maintenance Lahore",
    "irrigation systems Pakistan",
    "landscape civil works Pakistan",
    "gardening services Lahore",
    "mali service Lahore",
  ],
});

export default function ServicesPage() {
  return (
    <main id="main" tabIndex={-1} className="services-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesPageJsonLd) }}
      />
      <Navigation />

      <PageBanner
        title="Our Services"
        subtitle="What We Do"
        description="Landscape design, development and maintenance for homes, businesses and larger projects across Pakistan."
        backgroundImage="/gardenplus-work/creative/fountain-garden.webp"
        imageAlt="GardenPlus fountain garden with flowering borders and mature planting"
        className="services-banner"
      />

      <ServiceSegments />

      <section className="bg-secondary py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-light text-foreground md:text-4xl">
            All Gardening and Landscaping Services
          </h2>
          <p className="mt-4 max-w-3xl leading-7 text-muted-foreground">
            Every service in detail, from mali visits, lawn grass and irrigation
            to plants, tree plantation and garden supplies in Lahore.
          </p>
          <ul className="mt-8 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-4">
            {allServiceLinks.map((service) => (
              <li key={service.href}>
                <Link
                  href={service.href}
                  className="text-sm text-muted-foreground transition-colors hover:text-primary hover:underline"
                >
                  {service.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTASection />

      <Footer />
    </main>
  );
}
