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
  getPlantCategory,
  plantCategories,
  plantPath,
  plantsInCategory,
} from "@/lib/plants";
import { guidesForPlant } from "@/lib/related-reading";
import { RelatedGuides } from "@/components/related-guides";

type Params = { params: Promise<{ category: string }> };

export function generateStaticParams() {
  return plantCategories.map((category) => ({ category: category.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { category: slug } = await params;
  const category = getPlantCategory(slug);
  if (!category) return {};
  return createPageMetadata({
    title: category.title,
    description: category.metaDescription,
    path: `/plants/${category.slug}`,
    keywords: category.keywords,
  });
}

export default async function PlantCategoryPage({ params }: Params) {
  const { category: slug } = await params;
  const category = getPlantCategory(slug);
  if (!category) notFound();

  const items = plantsInCategory(category.slug);
  const otherCategories = plantCategories.filter((c) => c.slug !== category.slug);
  const path = `/plants/${category.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${siteConfig.url}${path}#page`,
        url: absoluteUrl(path),
        name: category.h1,
        description: category.metaDescription,
        mainEntity: {
          "@type": "ItemList",
          itemListElement: items.map((plant, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: plant.name,
            url: absoluteUrl(plantPath(plant)),
          })),
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${siteConfig.url}${path}#faq`,
        mainEntity: category.faqs.map((faq) => ({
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
          { "@type": "ListItem", position: 3, name: category.name, item: absoluteUrl(path) },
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

        <header className="relative min-h-[56vh] overflow-hidden pt-28 md:pt-32">
          <Image
            src={category.image}
            alt={category.imageAlt}
            fill
            sizes="100vw"
            priority
            fetchPriority="high"
            className="object-cover"
          />
          <div className="page-banner-shade absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
          <div className="relative z-10 mx-auto flex min-h-[calc(56vh-7rem)] max-w-7xl items-center px-6 pb-16 lg:px-8">
            <div className="max-w-3xl">
              <nav aria-label="Breadcrumb" className="mb-5">
                <ol className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.2em] text-white/70">
                  <li><Link href="/" className="hover:text-white">Home</Link></li>
                  <li aria-hidden="true">/</li>
                  <li><Link href="/plants" className="hover:text-white">Plants</Link></li>
                  <li aria-hidden="true">/</li>
                  <li className="text-white/90">{category.name}</li>
                </ol>
              </nav>
              <h1 className="animate-rise-in-visible font-serif text-5xl font-light leading-tight text-white [animation-delay:160ms] md:text-6xl lg:text-7xl">
                {category.h1}
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-white/85">
                {category.metaDescription}
              </p>
            </div>
          </div>
        </header>

        <section className="bg-background py-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="max-w-3xl space-y-5">
              {category.intro.map((paragraph) => (
                <p key={paragraph} className="leading-8 text-muted-foreground">
                  {paragraph}
                </p>
              ))}
            </div>

            <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((plant) => (
                <li key={plant.slug} className="border border-border p-6">
                  <Link
                    href={plantPath(plant)}
                    className="font-serif text-2xl text-primary hover:underline"
                  >
                    {plant.name}
                  </Link>
                  <p className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">
                    {plant.alsoKnownAs}
                  </p>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">
                    {plant.summary}
                  </p>
                  <p className="mt-3 text-xs text-muted-foreground">
                    <span className="font-medium text-foreground">Light:</span>{" "}
                    {plant.light}
                  </p>
                </li>
              ))}
            </ul>

            <a
              href={whatsappUrl(
                `Hi GardenPlus, I'm interested in ${category.name.toLowerCase()}. Please share availability and prices.`,
              )}
              className="mt-12 inline-flex items-center gap-2 bg-primary px-7 py-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Ask about {category.name.toLowerCase()} on WhatsApp
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <h2 className="mt-20 font-serif text-3xl text-foreground">
              More plant types
            </h2>
            <ul className="mt-6 flex flex-wrap gap-3">
              {otherCategories.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/plants/${c.slug}`}
                    className="inline-block rounded-sm border border-border px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
            <RelatedGuides guides={guidesForPlant(category.slug)} />
            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm font-medium">
              <Link href="/services/plant-supply-lahore" className="text-primary hover:underline">
                Plant nursery &amp; plant delivery in Lahore
              </Link>
              <Link href="/services/plant-pots-planters-lahore" className="text-primary hover:underline">
                Plant pots &amp; planters
              </Link>
              <Link href="/services/fertilizer-compost-lahore" className="text-primary hover:underline">
                Fertiliser &amp; compost
              </Link>
            </div>
          </div>
        </section>

        <section className="bg-secondary py-20">
          <div className="mx-auto max-w-4xl px-6 lg:px-8">
            <h2 className="text-center font-serif text-4xl font-light text-foreground">
              {category.name} FAQ
            </h2>
            <div className="mt-10 divide-y divide-border">
              {category.faqs.map((faq) => (
                <article key={faq.question} className="py-6">
                  <h3 className="font-serif text-2xl text-foreground">{faq.question}</h3>
                  <p className="mt-3 leading-7 text-muted-foreground">{faq.answer}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
    </>
  );
}
