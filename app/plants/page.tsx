import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { CTASection } from "@/components/cta-section";
import { absoluteUrl, createPageMetadata } from "@/lib/seo";
import { siteConfig, whatsappUrl } from "@/lib/site-content";
import { plantCategories, plantPath, plants } from "@/lib/plants";

export const metadata: Metadata = createPageMetadata({
  title: "Plants in Lahore: Indoor, Outdoor, Palms & Trees",
  description:
    "Plants for Lahore homes, gardens and offices: indoor plants, palms, shade and flowering trees, fruit plants, climbers, succulents and herbs, with care advice and delivery from GardenPlus.",
  path: "/plants",
  keywords: [
    "plants",
    "plants in Lahore",
    "plants online Pakistan",
    "buy plants Lahore",
    "plant nursery Lahore",
    "best places to buy plants online",
  ],
});

const faqs = [
  {
    question: "Does GardenPlus deliver plants in Lahore?",
    answer:
      "Yes. Plant supply and delivery is available on its own, without a full design job, with advice on placement and care. Send your list on WhatsApp for availability, sizes and today's prices.",
  },
  {
    question: "Can GardenPlus plant them for me?",
    answer:
      "Yes. Our gardeners can plant trees, palms and shrubs with proper pits, soil and a watering plan, or pot up indoor plants, as part of a planting visit or regular mali service.",
  },
  {
    question: "Why are there no prices on the plant pages?",
    answer:
      "Plant prices change with size, season and quantity, so we confirm them when you order. Send the plant names and sizes on WhatsApp and we reply with current prices.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${siteConfig.url}/plants#page`,
      url: absoluteUrl("/plants"),
      name: "Plants for Lahore homes and gardens",
      isPartOf: { "@id": `${siteConfig.url}/#website` },
      about: { "@id": `${siteConfig.url}/#local-business` },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: plantCategories.map((category, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: category.name,
          url: absoluteUrl(`/plants/${category.slug}`),
        })),
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${siteConfig.url}/plants#faq`,
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
  ],
};

export default function PlantsPage() {
  return (
    <>
      <Navigation />
      <main id="main" tabIndex={-1}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <header className="relative min-h-[60vh] overflow-hidden pt-28 md:pt-32">
          <Image
            src="/gardenplus-work/flower-beds.jpg"
            alt="Flowering beds planted by GardenPlus beside a garden path"
            fill
            sizes="100vw"
            priority
            fetchPriority="high"
            className="object-cover"
          />
          <div className="page-banner-shade absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
          <div className="relative z-10 mx-auto flex min-h-[calc(60vh-7rem)] max-w-7xl items-center px-6 pb-16 lg:px-8">
            <div className="max-w-3xl">
              <p className="mb-4 text-xs font-medium uppercase tracking-[0.24em] text-white/75">
                Plant supply
              </p>
              <h1 className="animate-rise-in-visible font-serif text-5xl font-light leading-tight text-white [animation-delay:160ms] md:text-6xl lg:text-7xl">
                Plants for Lahore Homes and Gardens
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-white/85">
                Indoor plants, palms, shade and flowering trees, fruit plants,
                climbers, succulents and herbs, chosen for Lahore&apos;s heat,
                monsoon and winters, with delivery and planting from GardenPlus.
              </p>
              <a
                href={whatsappUrl(
                  "Hi GardenPlus, I'd like to order plants. Please share availability and prices.",
                )}
                className="mt-8 inline-flex items-center gap-2 bg-white px-8 py-4 text-sm font-medium text-foreground transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Ask for plants on WhatsApp
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </header>

        <section className="bg-background py-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <h2 className="font-serif text-4xl font-light text-foreground">
              Shop by plant type
            </h2>
            <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {plantCategories.map((category) => (
                <li key={category.slug} className="border border-border p-6">
                  <Link
                    href={`/plants/${category.slug}`}
                    className="font-serif text-2xl text-primary hover:underline"
                  >
                    {category.name}
                  </Link>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">
                    {category.intro[0].split(". ")[0]}.
                  </p>
                </li>
              ))}
            </ul>

            <h2 className="mt-20 font-serif text-4xl font-light text-foreground">
              Plant care guides
            </h2>
            <ul className="mt-8 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-4">
              {plants.map((plant) => (
                <li key={plant.slug}>
                  <Link
                    href={plantPath(plant)}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary hover:underline"
                  >
                    {plant.name}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-14 flex flex-wrap gap-x-8 gap-y-3 text-sm font-medium">
              <Link href="/services/plant-supply-lahore" className="text-primary hover:underline">
                Plant nursery &amp; plant delivery in Lahore
              </Link>
              <Link href="/services/plant-pots-planters-lahore" className="text-primary hover:underline">
                Plant pots &amp; planters
              </Link>
              <Link href="/services/fertilizer-compost-lahore" className="text-primary hover:underline">
                Fertiliser, compost &amp; potting soil
              </Link>
              <Link href="/services/tree-plantation-lahore" className="text-primary hover:underline">
                Tree plantation service
              </Link>
            </div>
          </div>
        </section>

        <section className="bg-secondary py-20">
          <div className="mx-auto max-w-4xl px-6 lg:px-8">
            <h2 className="text-center font-serif text-4xl font-light text-foreground">
              Plant supply FAQ
            </h2>
            <div className="mt-10 divide-y divide-border">
              {faqs.map((faq) => (
                <article key={faq.question} className="py-6">
                  <h3 className="font-serif text-2xl text-foreground">
                    {faq.question}
                  </h3>
                  <p className="mt-3 leading-7 text-muted-foreground">
                    {faq.answer}
                  </p>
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
