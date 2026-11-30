/**
 * Keyword-anchored links to every service GardenPlus sells, in the words
 * people actually search (Google autocomplete and Search Console, 30 Nov
 * 2026). Rendered on the homepage, /services, /landscaping-lahore, every
 * service page and the footer so each service page has crawlable internal
 * links with descriptive anchor text.
 *
 * Keep the hrefs in step with lib/seo-service-pages.ts and app routes.
 */
export type ServiceLink = { name: string; href: string };

export const popularServiceLinks: ServiceLink[] = [
  { name: "Landscaping in Lahore", href: "/landscaping-lahore" },
  { name: "Landscaping in Pakistan", href: "/landscaping-pakistan" },
  { name: "Garden design", href: "/services/garden-design-lahore" },
  {
    name: "Mali & gardener service",
    href: "/services/mali-gardener-service-lahore",
  },
  {
    name: "Garden maintenance",
    href: "/services/garden-maintenance-contracts-lahore",
  },
  {
    name: "Lawn care & grass cutting",
    href: "/services/lawn-maintenance-lahore",
  },
  {
    name: "Lawn grass installation",
    href: "/services/lawn-grass-installation-lahore",
  },
  {
    name: "Drip & sprinkler irrigation",
    href: "/services/irrigation-systems-pakistan",
  },
  {
    name: "Garden hose pipes & watering",
    href: "/services/garden-hose-pipes-watering-lahore",
  },
  {
    name: "Plant nursery & plant delivery",
    href: "/services/plant-supply-lahore",
  },
  { name: "Tree plantation", href: "/services/tree-plantation-lahore" },
  {
    name: "Pots, planters & garden accessories",
    href: "/services/garden-accessories-lahore",
  },
  { name: "Indoor plants", href: "/services/indoor-plants-office-lahore" },
  { name: "Artificial grass", href: "/services/artificial-grass-pakistan" },
  { name: "Vertical gardens", href: "/services/vertical-gardens-pakistan" },
  { name: "Rooftop gardens", href: "/services/rooftop-garden-lahore" },
  { name: "Kitchen gardens", href: "/services/kitchen-gardening-lahore" },
  {
    name: "Hardscaping & tuff tiles",
    href: "/services/hardscaping-lahore",
  },
  {
    name: "Fountains & water features",
    href: "/services/water-features-fountains-lahore",
  },
  { name: "Tree pruning & cutting", href: "/services/tree-pruning-lahore" },
  {
    name: "Farmhouse landscaping",
    href: "/services/farmhouse-landscaping-lahore",
  },
  {
    name: "Commercial landscaping",
    href: "/services/commercial-landscaping-pakistan",
  },
  { name: "Landscaping cost in Lahore", href: "/landscaping-cost-lahore" },
];
