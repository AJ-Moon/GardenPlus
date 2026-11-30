import Link from "next/link";
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";
import { siteConfig } from "@/lib/site-content";
import { landscapeServices } from "@/lib/services";
import { popularServiceLinks } from "@/lib/service-links";
import {
  pakistanSeoLocationLinks,
  seoLocationLinks,
} from "@/lib/seo-locations";

const companyLinks = [
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Landscaping in Pakistan", href: "/landscaping-pakistan" },
  { name: "Landscaping in Lahore", href: "/landscaping-lahore" },
  { name: "Portfolio", href: "/portfolio" },
  { name: "Blog", href: "/blog" },
  { name: "Clients", href: "/clients" },
  { name: "FAQs", href: "/faqs" },
  { name: "Landscaping Costs", href: "/landscaping-cost-lahore" },
  { name: "Contact", href: "/contact" },
];

const socialIcons = {
  Facebook,
  Instagram,
  Twitter,
  LinkedIn: Linkedin,
} as const;

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link
              href="/"
              className="mb-6 inline-flex items-center gap-3 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-background"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-background">
                <span className="font-serif text-lg font-semibold text-foreground">
                  G
                </span>
              </span>
              <span className="font-serif text-2xl font-medium text-background">
                {siteConfig.name}
              </span>
            </Link>
            <p className="mb-8 max-w-md leading-relaxed text-background/70">
              Professional landscaping and gardening services for homes,
              businesses and larger projects across Pakistan.
            </p>

            <address className="space-y-2 text-sm not-italic text-background/70">
              <p className="font-medium text-background">Gulberg Office</p>
              <p>{siteConfig.officeAddress.line1}</p>
              <p>{siteConfig.officeAddress.line2}</p>
              <p className="pt-3 font-medium text-background">
                Mustafa Abad Address
              </p>
              <p>{siteConfig.address.line1}</p>
              <p>{siteConfig.address.line2}</p>
              <p className="pt-2">
                <a
                  href={`tel:${siteConfig.phoneHref}`}
                  className="rounded-sm transition-colors hover:text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background"
                >
                  {siteConfig.phone}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="rounded-sm transition-colors hover:text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background"
                >
                  {siteConfig.email}
                </a>
              </p>
            </address>
          </div>

          {/* Company */}
          <div>
            <h2 className="mb-6 text-sm font-medium uppercase tracking-wider text-background">
              Company
            </h2>
            <ul className="space-y-4">
              {companyLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="rounded-sm text-background/70 transition-colors hover:text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services — deep-linked to the matching section of /services */}
          <div>
            <h2 className="mb-6 text-sm font-medium uppercase tracking-wider text-background">
              Services
            </h2>
            <ul className="space-y-4">
              {landscapeServices.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={service.href}
                    className="rounded-sm text-sm text-background/70 transition-colors hover:text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* SEO 2026-11-30: every service page, linked in searchable words. */}
        <div className="mt-14 border-t border-background/10 pt-8">
          <h2 className="mb-5 text-sm font-medium uppercase tracking-wider text-background">
            Popular Services
          </h2>
          <ul className="flex flex-wrap gap-x-6 gap-y-3">
            {popularServiceLinks.map((service) => (
              <li key={service.href}>
                <Link
                  href={service.href}
                  className="rounded-sm text-sm text-background/70 transition-colors hover:text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background"
                >
                  {service.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Crawlable national and Lahore location links. */}
        <div className="mt-10 border-t border-background/10 pt-8">
          <h2 className="mb-5 text-sm font-medium uppercase tracking-wider text-background">
            Service Area
          </h2>
          <p className="mb-5 max-w-2xl text-sm leading-6 text-background/70">
            GardenPlus undertakes suitable landscaping projects across Pakistan,
            coordinated from Lahore.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-3">
            <li>
              <Link
                href="/landscaping-pakistan"
                className="rounded-sm text-sm font-medium text-background transition-colors hover:text-background/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background"
              >
                Landscaping Services in Pakistan
              </Link>
            </li>
            {pakistanSeoLocationLinks.map((location) => (
              <li key={location.href}>
                <Link
                  href={location.href}
                  className="rounded-sm text-sm text-background/70 transition-colors hover:text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background"
                >
                  {location.name}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mb-4 mt-7 text-xs font-medium uppercase tracking-wider text-background/70">
            Lahore Areas
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-3">
            {seoLocationLinks.map((location) => (
              <li key={location.href}>
                <Link
                  href={location.href}
                  className="rounded-sm text-sm text-background/70 transition-colors hover:text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background"
                >
                  {location.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-6 border-t border-background/10 pt-8 md:flex-row">
          <p className="text-sm text-background/50">
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights
            reserved.
          </p>
          <div className="flex items-center gap-4">
            {siteConfig.social.map((item) => {
              const Icon =
                socialIcons[item.name as keyof typeof socialIcons] ?? Facebook;
              return (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-sm text-background/50 transition-colors hover:text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background"
                  aria-label={`${siteConfig.name} on ${item.name}`}
                >
                  <Icon className="h-5 w-5" />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
}
