import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { landscapeServices } from "@/lib/services";

const refinedMedia: Partial<Record<string, { file: string; alt?: string }>> = {
  "landscape-design-planning": { file: "design-planning" },
  "landscape-development": { file: "development" },
  "landscape-civil-works": { file: "civil-works" },
  "landscape-lighting": { file: "lighting", alt: "GardenPlus garden at dusk with uplighting around trees and planted borders" },
  "hard-semi-hard-landscaping": { file: "hardscape" },
  "soft-landscaping": { file: "soft-landscaping" },
  "water-bodies-water-play": { file: "water-bodies" },
  "irrigation-systems": { file: "irrigation" },
  "garden-structures-special-effects": { file: "garden-structures" },
  "bill-of-quantities": { file: "boq" },
  "landscape-maintenance": { file: "maintenance", alt: "Maintained GardenPlus flowering borders beside a paved garden path" },
};

export function ServiceCards({ preview = false, refined = false }: { preview?: boolean; refined?: boolean }) {
  const services = preview
    ? landscapeServices.filter((service) =>
        [
          "landscape-design-planning",
          "soft-landscaping",
          "irrigation-systems",
          "landscape-maintenance",
        ].includes(service.slug),
      )
    : landscapeServices;

  return (
    <div
      className={`grid gap-6 sm:grid-cols-2 ${preview ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}
    >
      {services.map((service, index) => {
        const media = refined ? refinedMedia[service.slug] : undefined;
        const card = (
          <article
            key={service.slug}
            id={service.slug}
            className={`flex min-w-0 scroll-mt-28 flex-col overflow-hidden rounded-lg border border-border bg-card${refined ? " service-card h-full" : ""}`}
          >
            <Link
              href={service.href}
              className="group relative block aspect-[4/3] overflow-hidden focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
              aria-label={service.title}
            >
              <Image
                src={media ? `/gardenplus-work/service-cards/${media.file}.webp` : service.image}
                alt={media?.alt ?? service.imageAlt}
                fill
                sizes={
                  preview
                    ? "(min-width: 1280px) 286px, (min-width: 1024px) calc((100vw - 8.5rem) / 4), (min-width: 640px) calc((100vw - 4.5rem) / 2), calc(100vw - 3rem)"
                    : "(min-width: 1280px) 390px, (min-width: 1024px) calc((100vw - 7rem) / 3), (min-width: 640px) calc((100vw - 4.5rem) / 2), calc(100vw - 3rem)"
                }
                style={{ objectPosition: service.imagePosition }}
                className={refined ? "object-cover" : "object-cover transition-transform duration-500 group-hover:scale-105"}
              />
            </Link>
            <div className="service-card-body flex flex-1 flex-col p-6">
              <h3 className="font-serif text-2xl leading-tight text-foreground">
                <Link
                  href={service.href}
                  className="hover:text-primary focus-visible:outline-2 focus-visible:outline-primary"
                >
                  {service.title}
                </Link>
              </h3>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">
                {service.description}
              </p>
              <Link
                href={service.href}
                className={refined
                  ? "service-card-action mt-auto inline-flex items-center gap-2 self-start text-sm font-semibold text-primary"
                  : "mt-auto inline-flex items-center gap-2 self-start pt-6 text-sm font-medium text-primary hover:underline"}
              >
                View service{" "}
                <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
                <span className="sr-only">: {service.title}</span>
              </Link>
            </div>
          </article>
        );
        return refined ? (
          <Reveal key={service.slug} className="service-card-reveal min-w-0" delay={(index % 3) * 0.075} duration={0.5}>
            {card}
          </Reveal>
        ) : card;
      })}
    </div>
  );
}
