import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { CTASection } from "@/components/cta-section";
import { PageBanner } from "@/components/page-banner";
import { absoluteUrl, breadcrumbJsonLd, createPageMetadata } from "@/lib/seo";
import { altForPhoto, photos, siteConfig } from "@/lib/site-content";
import { seoServicePageLinks } from "@/lib/seo-service-pages";

export const metadata: Metadata = createPageMetadata({
  // SEO 2026-11-26: 301 impressions at 0.66% CTR. Most impressions came from
  // "garden renovation cost" (157, position 5.7) and "courtyard renovation
  // cost" (position 1), which the old title and description did not mention.
  title: "Landscaping & Garden Renovation Cost in Lahore",
  description:
    "What sets the cost of a new garden or a garden renovation in Lahore: soil, hardscape, irrigation, plant sizes and upkeep, and how to compare quotes.",
  path: "/landscaping-cost-lahore",
  keywords: [
    "landscaping cost Lahore",
    "garden renovation cost",
    "courtyard renovation cost",
    "garden design cost Pakistan",
    "landscaping price Lahore",
    "lawn installation cost Lahore",
    "irrigation system cost Pakistan",
    "how much does landscaping cost in Pakistan",
  ],
});

/**
 * Deliberately no rate card. Publishing invented per-marla figures would be
 * misleading and would date badly — the honest, and more useful, answer is
 * what moves the number. Real quotes come from a site visit.
 */
const drivers = [
  {
    heading: "Site condition before anything is planted",
    text: "This is the biggest single variable and the one most people underestimate. A plot handed over after construction usually has brick, mortar and compacted sand where topsoil should be. Stripping that out and rebuilding a soil profile can cost more than the planting that goes on top of it — and skipping it is why so many new lawns thin out within a year.",
  },
  {
    heading: "How much hardscape is involved",
    text: "Paving, steps, seating walls, pergolas and gazebos are usually the most expensive square metres in any garden, several times the cost of the same area planted. The ratio of hard surface to planting moves a budget more than almost any other design decision.",
  },
  {
    heading: "Irrigation: manual, semi-automatic or fully zoned",
    text: "A hose point and a hand-watering routine costs nothing up front and costs you the garden later. A zoned drip and sprinkler system on a timer is a real line item, priced on the number of zones, the pump or pressure situation and how much trenching is needed. On anything above a small plot it pays for itself in water and in plants that do not die during a heatwave.",
  },
  {
    heading: "Plant sizes and how fast you want maturity",
    text: "The same planting plan can be delivered at three very different prices depending on stock size. Small stock establishes better and costs far less; semi-mature trees give an immediate result at a significant premium. Most sensible budgets mix the two — larger specimens where the eye lands, smaller stock everywhere else.",
  },
  {
    heading: "Lawn area and grass type",
    text: "Lawn is priced by prepared area, and preparation is most of the cost. Grass type matters for both the supply price and the running cost afterwards, since some varieties need noticeably more water and mowing than others.",
  },
  {
    heading: "Access and site logistics",
    text: "Narrow lanes, no vehicle access to the rear, or a finished house that has to be protected all add labour. On a farmhouse or estate the reverse applies — machinery access lowers the unit cost considerably compared with the same work done by hand.",
  },
  {
    heading: "Water source",
    text: "Mains-fed city plots are straightforward. A borewell site needs pump capacity, mainline sizing and zoning designed around available flow, which is engineering work before it is gardening work, and it sets the ceiling on how much irrigated landscape the site can carry.",
  },
  {
    heading: "Maintenance after handover",
    text: "The build is a one-off; maintenance is the recurring number. A weekly contract costs more than a monthly one, and a formal garden with clipped hedges and rotating seasonal colour needs more visits than a robust, low-input design. This is worth deciding at design stage, because it is cheaper to design for your maintenance budget than to discover it afterwards.",
  },
];

/**
 * Renovation-specific drivers (added 2026-11-26 for "garden renovation cost"
 * and "courtyard renovation cost" searches). Same rule as above: no rates.
 */
const renovationDrivers = [
  {
    heading: "What can be kept",
    text: "Healthy trees, sound paving, working irrigation lines and established hedges are the cheapest part of any renovation, because they are already paid for. A careful survey of what is worth keeping is the first saving, and it often changes the design.",
  },
  {
    heading: "Removal and disposal",
    text: "Old turf, tired shrubs, broken paving and buried construction debris all have to come out and leave the site. On a courtyard or a rear garden with no vehicle access, everything is carried by hand through the house or a side passage, which adds labour that a new plot does not have.",
  },
  {
    heading: "Fixing the ground underneath",
    text: "Many renovations exist because the original garden was planted into poor fill or never drained properly. If the soil or drainage is the reason the old garden failed, correcting it is part of the job; otherwise the new planting goes the same way.",
  },
  {
    heading: "Retrofitting services",
    text: "Adding irrigation, lighting cables or drainage to a finished garden means cutting through paving and lawn that already exist. It is still worth doing, but it costs more than laying the same services on an empty plot.",
  },
  {
    heading: "Courtyards and small spaces",
    text: "A small courtyard can cost more per square metre than a large lawn. Most of its area is usually hard surface, planters or water features, the finish is seen up close, and access for materials is tight.",
  },
];

/**
 * Search Console (25 Dec 2026) shows separate searches for courtyard, garden,
 * patio, walkway, driveway and pergola renovation cost. Same rule: no rates.
 */
const renovationTypes = [
  {
    heading: "Courtyard renovation cost",
    text: "Driven by the paving finish, drainage and how materials get in. Most of a courtyard is hard surface seen up close, so the floor is usually the largest line. Keeping a sound base and changing only the surface, planters and lighting is the main way to save.",
  },
  {
    heading: "Garden renovation cost",
    text: "Driven by how much soil has to be rebuilt and how much planting is replaced. Reusing healthy trees and hedges, and correcting soil and drainage before new grass goes down, keeps the total under control.",
  },
  {
    heading: "Patio renovation cost",
    text: "Driven by area, tile or stone choice and the state of the base underneath. A patio that has sunk or holds water needs its base relaid. New tiles on a failing base will move again.",
  },
  {
    heading: "Walkway renovation cost",
    text: "Driven by length, width, edging and levels. Resetting existing tuff tiles or stone on a corrected base costs less than replacing them, provided enough of the originals are unbroken.",
  },
  {
    heading: "Driveway renovation cost",
    text: "Driven by vehicle load. A driveway needs a deeper compacted base than a path, so excavation and base material are a bigger share of the price than the tiles.",
  },
  {
    heading: "Pergola renovation cost",
    text: "Driven by the material and whether the posts are sound. Repainting or new shade on a solid frame is a small job. Rotten or rusted posts mean new footings, which is close to building a new one.",
  },
];

const quoteContents = [
  "A measured site plan, not an estimate from photographs",
  "Soil and drainage findings, and what needs correcting before planting",
  "A plant schedule listing species, sizes and quantities",
  "Irrigation scope: number of zones, controller, and what is trenched",
  "Hardscape areas, materials and finishes with square metres stated",
  "Who removes debris and construction waste, and whether it is included",
  "The establishment period: watering, feeding and replacement of failures",
  "Whether ongoing maintenance is included, and on what visit cycle",
];

const comparisonTraps = [
  {
    heading: "A quote with no soil preparation line",
    text: "If two quotes are far apart, this is usually where the gap is. The cheaper one is often planting straight into builder's fill, which shows up as a failing lawn one or two seasons later.",
  },
  {
    heading: "Plant sizes left unstated",
    text: "'50 shrubs' can mean five very different prices. Without pot sizes or heights on the schedule, two quotes are not comparable at all.",
  },
  {
    heading: "Irrigation described as a lump sum",
    text: "Ask for the number of zones and whether a controller is included. Irrigation is the easiest scope to quietly reduce while keeping the headline price attractive.",
  },
  {
    heading: "No establishment period",
    text: "New planting has a failure rate. A quote that says nothing about who replaces losses in the first season is leaving a cost with you.",
  },
  {
    heading: "Maintenance priced separately and vaguely",
    text: "Get the visit frequency and scope in writing. 'Maintenance included' with no cycle attached tends to mean whatever is convenient later.",
  },
];

// The same questions render on the page and in FAQPage structured data
// (2026-11-26: they were previously in the schema only, which Google's FAQ
// guidelines don't allow).
const faqs = [
  {
    question: "How much does landscaping cost in Lahore?",
    answer:
      "There is no single rate, because the cost is driven mostly by site condition, the amount of hardscape, irrigation scope and plant sizes rather than by area alone. Two gardens of identical size can differ several times over in price. GardenPlus quotes after a site visit, with a measured plan and an itemised schedule.",
  },
  {
    question: "Why do landscaping quotes vary so much for the same garden?",
    answer:
      "The usual gap is soil preparation, plant sizes and irrigation scope. A quote that plants straight into construction fill, uses small stock and omits a zoned irrigation system will always look cheaper than one that corrects the ground first. Comparing quotes fairly means comparing those line items, not the totals.",
  },
  {
    question: "Is a free quote available for landscaping in Lahore?",
    answer: `Yes. GardenPlus provides a free site visit and quotation across Lahore. Call ${siteConfig.phone} or send the plot details through the contact form.`,
  },
  {
    question: "What is the most expensive part of a landscaping project?",
    answer:
      "Hardscape is the highest cost per square metre — paving, steps, seating walls, pergolas and gazebos. On plots handed over after construction, ground preparation can rival it, because the soil profile has to be rebuilt before anything is planted.",
  },
  {
    question: "What does a garden or courtyard renovation cost?",
    answer:
      "It depends on what can be kept, how much has to be removed and carried out, whether the soil or drainage needs correcting, and whether irrigation or lighting has to be retrofitted under existing paving and lawn. Small courtyards are often dearer per square metre than open lawns because most of their area is hard surface and access is tight. GardenPlus prices renovations after a site visit.",
  },
  {
    question: "Can a landscaping project be delivered in phases to spread cost?",
    answer:
      "Yes, and on larger sites it is usually the sensible route. Services, levels, irrigation infrastructure and tree planting go in first because they are disruptive to retrofit and trees need the longest to mature. Lawns, beds and detail areas follow as budget allows.",
  },
  {
    question: "How do I get affordable landscaping services for a backyard?",
    answer:
      "Affordable landscaping comes from planning, not from cutting corners. For a backyard, keep hard surfaces to the areas you will really use, choose small planting stock and hardy local plants, and phase the work so the essentials go in first. GardenPlus offers complete garden solutions, from design and planting to irrigation, lighting and maintenance, and can scope a smaller first phase to fit your budget after a site visit.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${siteConfig.url}/landscaping-cost-lahore#webpage`,
      url: absoluteUrl("/landscaping-cost-lahore"),
      name: "Landscaping and Garden Renovation Cost in Lahore",
      description:
        "A guide to what determines landscaping, garden design and garden renovation costs in Lahore, what a complete quote should contain, and how to compare quotes fairly.",
      about: { "@id": `${siteConfig.url}/#landscaping-service` },
      publisher: { "@id": `${siteConfig.url}/#organization` },
    },
    {
      "@type": "FAQPage",
      "@id": `${siteConfig.url}/landscaping-cost-lahore#faq`,
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Landscaping Cost in Lahore", path: "/landscaping-cost-lahore" },
    ]),
  ],
};

export default function LandscapingCostPage() {
  return (
    <main id="main" tabIndex={-1}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navigation />

      <PageBanner
        subtitle="Budgeting"
        title="What Landscaping Costs in Lahore"
        description="No two gardens price the same. Here is what actually moves the number, what a complete quote should contain, and how to compare two quotes that look far apart."
        backgroundImage={photos.gardenerAtWork}
        imageAlt={altForPhoto(photos.gardenerAtWork)}
      />

      <section className="bg-background py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
          <div>
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.24em] text-muted-foreground">
              Straight answer
            </p>
            <h2 className="font-serif text-4xl font-light leading-tight text-foreground md:text-5xl">
              Why nobody can quote a garden over the phone
            </h2>
          </div>
          <div className="space-y-5 leading-8 text-muted-foreground">
            <p>
              You will find websites advertising a per-marla landscaping rate.
              Treat them carefully. Two plots of exactly the same size, on the
              same street, can differ several times over in cost depending on
              what is under the surface and how much hard construction the
              design involves.
            </p>
            <p>
              We would rather explain the variables honestly than publish a
              number that turns out to be wrong the moment somebody digs. Below
              is what a landscaper is actually pricing when they walk your site,
              in roughly the order the money goes.
            </p>
            <p>
              GardenPlus has been doing this in Lahore since{" "}
              {siteConfig.founded}, and quotes after a free site visit with a
              measured plan and an itemised schedule.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-secondary py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.24em] text-muted-foreground">
            Cost drivers
          </p>
          <h2 className="font-serif text-4xl font-light text-foreground md:text-5xl">
            The eight things that move a landscaping budget
          </h2>
          <div className="mt-12 grid gap-x-10 gap-y-10 md:grid-cols-2">
            {drivers.map((driver, index) => (
              <article key={driver.heading} className="border-t border-border pt-6">
                <p className="mb-3 text-xs font-medium tracking-[0.2em] text-primary">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="font-serif text-2xl text-foreground">
                  {driver.heading}
                </h3>
                <p className="mt-4 text-sm leading-7 text-muted-foreground">
                  {driver.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.24em] text-muted-foreground">
            Renovations
          </p>
          <h2 className="font-serif text-4xl font-light text-foreground md:text-5xl">
            Renovating an existing garden or courtyard
          </h2>
          <p className="mt-6 max-w-3xl leading-8 text-muted-foreground">
            Redoing a garden that already exists is priced differently from
            landscaping an empty plot. Some costs disappear because good
            elements can stay; others appear because the old garden has to come
            out first.
          </p>
          <div className="mt-12 grid gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {renovationDrivers.map((driver) => (
              <article key={driver.heading} className="border-t border-border pt-6">
                <h3 className="font-serif text-2xl text-foreground">
                  {driver.heading}
                </h3>
                <p className="mt-4 text-sm leading-7 text-muted-foreground">
                  {driver.text}
                </p>
              </article>
            ))}
          </div>

          <h2 className="mt-20 font-serif text-3xl font-light text-foreground md:text-4xl">
            Renovation cost by part of the garden
          </h2>
          <p className="mt-5 max-w-3xl leading-8 text-muted-foreground">
            Every site is quoted after measuring, so there are no fixed rates
            here. This is what moves the price for each part, and where you can
            save.
          </p>
          <div className="mt-10 grid gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {renovationTypes.map((type) => (
              <article key={type.heading} className="border-t border-border pt-6">
                <h3 className="font-serif text-2xl text-foreground">
                  {type.heading}
                </h3>
                <p className="mt-4 text-sm leading-7 text-muted-foreground">
                  {type.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-secondary py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="mb-4 text-xs font-medium uppercase tracking-[0.24em] text-muted-foreground">
                Checklist
              </p>
              <h2 className="font-serif text-4xl font-light leading-tight text-foreground md:text-5xl">
                What a complete quote should contain
              </h2>
              <p className="mt-6 leading-8 text-muted-foreground">
                If any of these are missing, the number in front of you is an
                estimate rather than a quote — and the gap will surface during
                the work.
              </p>
            </div>
            <ul className="grid gap-4">
              {quoteContents.map((item, index) => (
                <li
                  key={item}
                  className="flex items-start gap-4 border-b border-border pb-4"
                >
                  <span className="text-xs font-medium tracking-[0.2em] text-primary">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-sm leading-6 text-muted-foreground">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-background py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.24em] text-muted-foreground">
            Comparing quotes
          </p>
          <h2 className="font-serif text-4xl font-light text-foreground md:text-5xl">
            Where the cheap quote is usually hiding the cost
          </h2>
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {comparisonTraps.map((trap) => (
              <article key={trap.heading} className="border-t border-border pt-6">
                <h3 className="font-serif text-2xl text-foreground">
                  {trap.heading}
                </h3>
                <p className="mt-4 text-sm leading-7 text-muted-foreground">
                  {trap.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-secondary py-20 md:py-24">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <p className="mb-4 text-center text-xs font-medium uppercase tracking-[0.24em] text-muted-foreground">
            Questions
          </p>
          <h2 className="text-center font-serif text-4xl font-light text-foreground md:text-5xl">
            Landscaping cost FAQ
          </h2>
          <div className="mt-12 divide-y divide-border">
            {faqs.map((faq) => (
              <article key={faq.question} className="py-7">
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

      <section className="bg-background py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-light text-foreground md:text-4xl">
            Get a price for your own site
          </h2>
          <p className="mt-5 max-w-2xl leading-8 text-muted-foreground">
            Site visits and quotations are free across Lahore. Pick the service
            you need, or call{" "}
            <a
              href={`tel:${siteConfig.phoneHref}`}
              className="text-primary underline underline-offset-4"
            >
              {siteConfig.phone}
            </a>{" "}
            and describe the plot.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {seoServicePageLinks.map((page) => (
              <Link
                key={page.href}
                href={page.href}
                className="rounded-sm border border-border px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                {page.name}
              </Link>
            ))}
          </div>
          <Link
            href="/faqs"
            className="mt-10 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
          >
            More questions answered
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <CTASection />
      <Footer />
    </main>
  );
}
