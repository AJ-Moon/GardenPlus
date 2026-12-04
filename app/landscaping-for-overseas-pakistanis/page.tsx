import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { CTASection } from "@/components/cta-section";
import { absoluteUrl, createPageMetadata } from "@/lib/seo";
import { siteConfig, whatsappUrl } from "@/lib/site-content";

// SEO 2026-12-04: Semrush shows almost no overseas search volume for
// Pakistan landscaping (UK "landscaping in lahore" 20/month; UAE ~0), so
// this page is for conversion and trust rather than traffic: overseas owners
// reach GardenPlus through the Lahore pages, WhatsApp and referrals. Only
// claims already made elsewhere on the site are used here (site visits, 3D
// proposals, detailed quotations, one-year design warranty, scheduled mali
// visits). Remote-process details such as video updates and payment methods
// are left out until the owner confirms them.

export const metadata: Metadata = createPageMetadata({
  title: "Landscaping for Overseas Pakistanis",
  description:
    "Living in Dubai, Riyadh, Doha or the UK? GardenPlus designs, builds and maintains gardens for homes and farmhouses in Lahore, starting on WhatsApp, with site visits, 3D designs and detailed quotations.",
  path: "/landscaping-for-overseas-pakistanis",
  keywords: [
    "landscaping services for overseas Pakistanis",
    "landscaping company in Pakistan",
    "landscaping company in Lahore",
    "garden design Lahore",
    "house garden Lahore overseas",
  ],
});

const steps = [
  {
    title: "Start on WhatsApp",
    text: "Send the plot location, house plans or photos to our WhatsApp, with what you want from the garden.",
  },
  {
    title: "Site visit by our team",
    text: "We visit the property to check the space, levels, soil, drainage and water supply.",
  },
  {
    title: "3D design and detailed quotation",
    text: "You receive a 3D landscape proposal and a detailed, line-by-line quotation to review from wherever you are.",
  },
  {
    title: "Build, planting and irrigation",
    text: "Our team carries out the civil works, planting and irrigation. Timed drip and sprinkler irrigation keeps plants watered without someone on site.",
  },
  {
    title: "Maintenance while you are away",
    text: "Scheduled mali visits keep the garden in shape whether the house is empty, rented or waiting for your next visit.",
  },
];

const faqs = [
  {
    question: "Can I hire GardenPlus while I live abroad?",
    answer:
      "Yes. Most of the first steps happen on WhatsApp. Our team visits the property in Lahore, then sends you a 3D design and a detailed quotation to review before any work starts.",
  },
  {
    question: "Can you look after the garden while the house is empty?",
    answer:
      "Yes. Scheduled mali visits (weekly, fortnightly or monthly) cover grass cutting, watering checks, pruning, feeding and seasonal flowers.",
  },
  {
    question: "Do you work outside Lahore?",
    answer:
      "GardenPlus undertakes suitable projects across Pakistan from its Lahore base. Share the location and scope so we can confirm.",
  },
  {
    question: "Is there a warranty?",
    answer:
      "Landscape Design & Planning includes a one-year service warranty/guarantee. Ask for the written coverage with your quotation.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${siteConfig.url}/landscaping-for-overseas-pakistanis#service`,
      name: "Landscaping for overseas Pakistanis",
      serviceType: "Landscaping services",
      provider: { "@id": `${siteConfig.url}/#local-business` },
      areaServed: [{ "@type": "City", name: "Lahore" }, { "@type": "Country", name: "Pakistan" }],
      audience: { "@type": "Audience", audienceType: "Overseas Pakistanis with property in Pakistan" },
      url: absoluteUrl("/landscaping-for-overseas-pakistanis"),
    },
    {
      "@type": "FAQPage",
      "@id": `${siteConfig.url}/landscaping-for-overseas-pakistanis#faq`,
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
  ],
};

export default function OverseasPakistanisPage() {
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
            src="/gardenplus-work/water-bodies.jpg"
            alt="GardenPlus garden with a pond, gazebo and flowering borders"
            fill
            sizes="100vw"
            priority
            fetchPriority="high"
            className="object-cover"
          />
          <div className="page-banner-shade absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
          <div className="relative z-10 mx-auto flex min-h-[calc(60vh-7rem)] max-w-7xl items-center px-6 pb-16 lg:px-8">
            <div className="max-w-3xl">
              <h1 className="animate-rise-in-visible font-serif text-5xl font-light leading-tight text-white [animation-delay:160ms] md:text-6xl lg:text-7xl">
                Landscaping for Overseas Pakistanis
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-white/85">
                Building or finishing a house in Lahore while you live in Dubai,
                Riyadh, Doha or the UK? GardenPlus designs, builds and looks after
                the garden, and you can follow it all from WhatsApp.
              </p>
              <a
                href={whatsappUrl(
                  "Hi GardenPlus, I live abroad and need landscaping for my property in Pakistan.",
                )}
                className="mt-8 inline-flex items-center gap-2 bg-white px-8 py-4 text-sm font-medium text-foreground transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Message us on WhatsApp
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </header>

        <section className="bg-background py-20">
          <div className="mx-auto max-w-5xl px-6 lg:px-8">
            <h2 className="font-serif text-4xl font-light text-foreground">
              How it works from overseas
            </h2>
            <ol className="mt-10 space-y-8">
              {steps.map((step, index) => (
                <li key={step.title} className="flex gap-5">
                  <span className="font-serif text-3xl text-primary">{index + 1}</span>
                  <div>
                    <h3 className="font-serif text-2xl text-foreground">{step.title}</h3>
                    <p className="mt-2 leading-7 text-muted-foreground">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>

            <h2 className="mt-20 font-serif text-4xl font-light text-foreground">
              What we can do for your property
            </h2>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                ["Garden design and 3D proposals", "/services/garden-design-lahore"],
                ["Lawns and grass installation", "/services/lawn-grass-installation-lahore"],
                ["Plants, trees and palms", "/plants"],
                ["Drip and sprinkler irrigation", "/services/irrigation-systems-pakistan"],
                ["Paving, tuff tiles and pergolas", "/services/hardscaping-lahore"],
                ["Farmhouse landscaping", "/services/farmhouse-landscaping-lahore"],
                ["Mali service and maintenance", "/services/mali-gardener-service-lahore"],
                ["Landscaping cost in Lahore", "/landscaping-cost-lahore"],
              ].map(([label, href]) => (
                <li key={href} className="flex items-center gap-3">
                  <Check className="h-4 w-4 text-primary" aria-hidden="true" />
                  <Link href={href} className="text-primary hover:underline">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-10 leading-7 text-muted-foreground">
              See our{" "}
              <Link href="/portfolio" className="text-primary hover:underline">
                completed gardens
              </Link>{" "}
              and{" "}
              <Link href="/clients" className="text-primary hover:underline">
                client projects
              </Link>
              , or read about{" "}
              <Link href="/landscaping-lahore" className="text-primary hover:underline">
                landscaping services in Lahore
              </Link>
              .
            </p>
          </div>
        </section>

        <section className="bg-secondary py-20">
          <div className="mx-auto max-w-4xl px-6 lg:px-8">
            <h2 className="text-center font-serif text-4xl font-light text-foreground">
              Questions from overseas clients
            </h2>
            <div className="mt-10 divide-y divide-border">
              {faqs.map((faq) => (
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
