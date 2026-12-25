import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { CTASection } from "@/components/cta-section";
import { absoluteUrl, createPageMetadata } from "@/lib/seo";
import { siteConfig, whatsappUrl } from "@/lib/site-content";
import {
  getPlant,
  getPlantCategory,
  plantPath,
  plants,
  plantsInCategory,
} from "@/lib/plants";
import { guidesForPlant } from "@/lib/related-reading";
import { RelatedGuides } from "@/components/related-guides";

type Params = { params: Promise<{ category: string; plant: string }> };

export function generateStaticParams() {
  return plants.map((plant) => ({ category: plant.category, plant: plant.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { category, plant: slug } = await params;
  const plant = getPlant(category, slug);
  if (!plant) return {};
  return createPageMetadata({
    title: plant.title,
    description: plant.metaDescription,
    path: plantPath(plant),
    keywords: plant.keywords,
  });
}

export default async function PlantPage({ params }: Params) {
  const { category: categorySlug, plant: slug } = await params;
  const plant = getPlant(categorySlug, slug);
  const category = getPlantCategory(categorySlug);
  if (!plant || !category) notFound();

  const path = plantPath(plant);
  const related = plantsInCategory(category.slug).filter((p) => p.slug !== plant.slug);
  const facts = [
    { label: "Light", value: plant.light },
    { label: "Water", value: plant.water },
    { label: "Size", value: plant.size },
    { label: "Plant in Lahore", value: plant.plantIn },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${siteConfig.url}${path}#page`,
        url: absoluteUrl(path),
        name: plant.title,
        description: plant.metaDescription,
        about: { "@type": "Thing", name: plant.name, alternateName: [...plant.alsoKnownAs.split(", "), ...(plant.urduName ? [plant.urduName] : [])] },
        isPartOf: { "@id": `${siteConfig.url}/#website` },
      },
      {
        "@type": "FAQPage",
        "@id": `${siteConfig.url}${path}#faq`,
        mainEntity: plant.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${siteConfig.url}${path}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
          { "@type": "ListItem", position: 2, name: "Plants", item: absoluteUrl("/plants") },
          { "@type": "ListItem", position: 3, name: category.name, item: absoluteUrl(`/plants/${category.slug}`) },
          { "@type": "ListItem", position: 4, name: plant.name, item: absoluteUrl(path) },
        ],
      },
    ],
  };

  return (
    <>
      <Navigation />
      <main id="main" tabIndex={-1}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <header className="relative min-h-[50vh] overflow-hidden pt-28 md:pt-32">
          <Image
            src={category.image}
            alt={category.imageAlt}
            fill
            sizes="100vw"
            priority
            fetchPriority="high"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/55 to-black/80" />
          <div className="relative z-10 mx-auto flex min-h-[calc(50vh-7rem)] max-w-7xl items-center px-6 pb-14 lg:px-8">
            <div className="max-w-3xl">
              <nav aria-label="Breadcrumb" className="mb-5">
                <ol className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.2em] text-white/70">
                  <li><Link href="/" className="hover:text-white">Home</Link></li>
                  <li aria-hidden="true">/</li>
                  <li><Link href="/plants" className="hover:text-white">Plants</Link></li>
                  <li aria-hidden="true">/</li>
                  <li><Link href={`/plants/${category.slug}`} className="hover:text-white">{category.name}</Link></li>
                </ol>
              </nav>
              <h1 className="animate-rise-in-visible font-serif text-5xl font-light leading-tight text-white [animation-delay:160ms] md:text-6xl lg:text-7xl">
                {plant.name}
              </h1>
              <p className="mt-3 text-sm uppercase tracking-wider text-white/70">
                {plant.alsoKnownAs}
                {plant.urduName && (
                  <span lang="ur" dir="rtl" className="ml-3 inline-block text-lg normal-case tracking-normal text-white/85">
                    {plant.urduName}
                  </span>
                )}
              </p>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-white/85">
                {plant.summary}
              </p>
            </div>
          </div>
        </header>

        <section className="bg-background py-16 md:py-20">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[1fr_340px] lg:px-8">
            <div>
              <h2 className="font-serif text-3xl text-foreground md:text-4xl">
                Growing {plant.name.toLowerCase()} in Lahore
              </h2>
              <ul className="mt-6 space-y-4">
                {plant.care.map((tip) => (
                  <li key={tip} className="leading-7 text-muted-foreground">
                    {tip}
                  </li>
                ))}
              </ul>
              <h2 className="mt-12 font-serif text-3xl text-foreground">
                Where it works in a garden
              </h2>
              <p className="mt-4 leading-7 text-muted-foreground">{plant.inTheGarden}</p>
            </div>

            <aside className="h-fit border border-border p-6">
              <h2 className="font-serif text-2xl text-foreground">At a glance</h2>
              <dl className="mt-5 space-y-4">
                {facts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      {fact.label}
                    </dt>
                    <dd className="mt-1 text-sm text-foreground">{fact.value}</dd>
                  </div>
                ))}
              </dl>
              <a
                href={whatsappUrl(
                  `Hi GardenPlus, I'd like to order ${plant.name}. Please share sizes, availability and price.`,
                )}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Order on WhatsApp
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <p className="mt-3 text-xs leading-5 text-muted-foreground">
                Supplied through GardenPlus plant supply in Lahore. Availability
                and price depend on size and season.
              </p>
            </aside>
          </div>
        </section>

        <section className="bg-secondary py-16 md:py-20">
          <div className="mx-auto max-w-4xl px-6 lg:px-8">
            <h2 className="text-center font-serif text-4xl font-light text-foreground">
              {plant.name} FAQ
            </h2>
            <div className="mt-10 divide-y divide-border">
              {plant.faqs.map((faq) => (
                <article key={faq.question} className="py-6">
                  <h3 className="font-serif text-2xl text-foreground">{faq.question}</h3>
                  <p className="mt-3 leading-7 text-muted-foreground">{faq.answer}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-background py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <h2 className="font-serif text-3xl text-foreground">
              More {category.name.toLowerCase()}
            </h2>
            <ul className="mt-6 flex flex-wrap gap-3">
              {related.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={plantPath(p)}
                    className="inline-block rounded-sm border border-border px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
                  >
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
            <RelatedGuides guides={guidesForPlant(category.slug)} />
            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm font-medium">
              <Link href={`/plants/${category.slug}`} className="text-primary hover:underline">
                All {category.name.toLowerCase()}
              </Link>
              <Link href="/plants" className="text-primary hover:underline">
                All plants
              </Link>
              <Link href="/services/plant-supply-lahore" className="text-primary hover:underline">
                Plant nursery &amp; delivery in Lahore
              </Link>
              <Link href="/services/plant-pots-planters-lahore" className="text-primary hover:underline">
                Pots &amp; planters
              </Link>
              <Link href="/services/fertilizer-compost-lahore" className="text-primary hover:underline">
                Fertiliser &amp; compost
              </Link>
            </div>
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
    </>
  );
}
