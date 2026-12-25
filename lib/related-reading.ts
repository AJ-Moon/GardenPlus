import { getPost } from "@/lib/blog";
import { plantPath, plants } from "@/lib/plants";

/**
 * Hand-picked links between articles and plant pages (SEO 2026-12-25).
 *
 * The 25 Dec 2026 crawl found most articles had only 2-4 internal links
 * pointing at them (previous/next plus the blog index). These maps link pages
 * that answer the next question a reader has. Unknown slugs are skipped, so
 * removing a post never leaves a broken link.
 */
export type Guide = { name: string; href: string };

const LAWN_YELLOW = "why-is-my-lawn-grass-turning-yellow";
const PESTS = "white-insects-termites-on-plants-pakistan";
const HEDGES = "hedge-boundary-wall-plants-pakistan";

const relatedPosts: Record<string, string[]> = {
  [LAWN_YELLOW]: ["winter-lawn-care-lahore", "best-grass-for-lawns-in-lahore", "designing-a-lawn-that-stays-green-all-year"],
  [PESTS]: ["best-indoor-plants-for-pakistani-homes-and-offices", "winter-pruning-lahore", "starting-a-kitchen-garden-in-pakistan"],
  [HEDGES]: ["trees-for-lahore-homes-by-plot-size", "outdoor-plants-for-lahore-homes", "small-garden-design-lahore-homes"],
  "winter-lawn-care-lahore": [LAWN_YELLOW, "best-grass-for-lawns-in-lahore", "winter-pruning-lahore"],
  "winter-pruning-lahore": ["lahore-gardening-calendar-month-by-month", "trees-for-lahore-homes-by-plot-size", HEDGES],
  "best-grass-for-lawns-in-lahore": [LAWN_YELLOW, "new-lawn-soil-preparation-lahore", "artificial-grass-vs-natural-grass-pakistan"],
  "designing-a-lawn-that-stays-green-all-year": [LAWN_YELLOW, "best-grass-for-lawns-in-lahore", "drip-vs-sprinkler-irrigation-pakistan-gardens"],
  "new-lawn-soil-preparation-lahore": ["best-grass-for-lawns-in-lahore", "soil-preparation-new-garden-pakistan", LAWN_YELLOW],
  "soil-preparation-new-garden-pakistan": ["new-lawn-soil-preparation-lahore", "garden-drainage-lahore-monsoon", "starting-a-kitchen-garden-in-pakistan"],
  "artificial-grass-vs-natural-grass-pakistan": ["best-grass-for-lawns-in-lahore", "rooftop-garden-waterproofing-checklist-lahore"],
  "lawn-ready-for-wedding-at-home-lahore": ["winter-lawn-care-lahore", "landscape-lighting-lahore-planning-guide", LAWN_YELLOW],
  "lahore-gardening-calendar-month-by-month": ["winter-pruning-lahore", "seasonal-flowers-for-year-round-colour", "winter-lawn-care-lahore", "starting-a-kitchen-garden-in-pakistan"],
  "seasonal-flowers-for-year-round-colour": ["lahore-gardening-calendar-month-by-month", "outdoor-plants-for-lahore-homes", "winter-pruning-lahore"],
  "outdoor-plants-for-lahore-homes": [HEDGES, "trees-for-lahore-homes-by-plot-size", "seasonal-flowers-for-year-round-colour", PESTS],
  "trees-for-lahore-homes-by-plot-size": [HEDGES, "winter-pruning-lahore", "outdoor-plants-for-lahore-homes"],
  "best-indoor-plants-for-pakistani-homes-and-offices": [PESTS, "do-plants-clean-smog-lahore"],
  "do-plants-clean-smog-lahore": ["best-indoor-plants-for-pakistani-homes-and-offices", HEDGES],
  "starting-a-kitchen-garden-in-pakistan": [PESTS, "soil-preparation-new-garden-pakistan", "lahore-gardening-calendar-month-by-month"],
  "starting-a-rooftop-garden-in-lahore": ["rooftop-garden-waterproofing-checklist-lahore", "starting-a-kitchen-garden-in-pakistan", "drip-vs-sprinkler-irrigation-pakistan-gardens"],
  "rooftop-garden-waterproofing-checklist-lahore": ["starting-a-rooftop-garden-in-lahore", "starting-a-kitchen-garden-in-pakistan"],
  "landscaping-cost-by-plot-size-marla-kanal": ["landscape-boq-pakistan-quotation-checklist", "small-garden-design-lahore-homes", "landscape-site-visit-lahore-checklist"],
  "landscape-boq-pakistan-quotation-checklist": ["landscaping-cost-by-plot-size-marla-kanal", "landscape-site-visit-lahore-checklist", "what-a-full-landscape-build-involves"],
  "landscape-site-visit-lahore-checklist": ["what-a-full-landscape-build-involves", "landscaping-cost-by-plot-size-marla-kanal"],
  "what-a-full-landscape-build-involves": ["landscaping-cost-by-plot-size-marla-kanal", "landscape-site-visit-lahore-checklist", "design-elements-that-elevate-any-garden"],
  "small-garden-design-lahore-homes": ["design-elements-that-elevate-any-garden", HEDGES, "landscaping-cost-by-plot-size-marla-kanal"],
  "design-elements-that-elevate-any-garden": ["small-garden-design-lahore-homes", "landscape-lighting-lahore-planning-guide", "pergola-gazebo-lahore-garden-planning"],
  "pergola-gazebo-lahore-garden-planning": ["landscape-lighting-lahore-planning-guide", "garden-water-features-pakistan-planning-maintenance"],
  "garden-water-features-pakistan-planning-maintenance": ["pergola-gazebo-lahore-garden-planning", "landscape-lighting-lahore-planning-guide"],
  "landscape-lighting-lahore-planning-guide": ["pergola-gazebo-lahore-garden-planning", "garden-water-features-pakistan-planning-maintenance"],
  "drip-vs-sprinkler-irrigation-pakistan-gardens": ["irrigation-system-cost-drivers-pakistan", "smart-irrigation-save-water"],
  "irrigation-system-cost-drivers-pakistan": ["drip-vs-sprinkler-irrigation-pakistan-gardens", "smart-irrigation-save-water"],
  "smart-irrigation-save-water": ["drip-vs-sprinkler-irrigation-pakistan-gardens", "irrigation-system-cost-drivers-pakistan"],
  "garden-drainage-lahore-monsoon": ["soil-preparation-new-garden-pakistan", LAWN_YELLOW],
  "commercial-landscape-maintenance-checklist": ["commercial-landscape-handover-pakistan", "landscape-boq-pakistan-quotation-checklist"],
  "commercial-landscape-handover-pakistan": ["commercial-landscape-maintenance-checklist", "landscape-boq-pakistan-quotation-checklist"],
};

const plantGuides: Record<string, string[]> = {
  "indoor-plants": ["best-indoor-plants-for-pakistani-homes-and-offices", PESTS],
  "succulents-cactus": ["best-indoor-plants-for-pakistani-homes-and-offices", PESTS],
  "outdoor-plants": ["outdoor-plants-for-lahore-homes", HEDGES, "lahore-gardening-calendar-month-by-month"],
  palms: ["outdoor-plants-for-lahore-homes", HEDGES],
  trees: ["trees-for-lahore-homes-by-plot-size", "winter-pruning-lahore", PESTS],
  "fruit-plants": ["winter-pruning-lahore", PESTS, "starting-a-kitchen-garden-in-pakistan"],
  "flowering-plants": ["seasonal-flowers-for-year-round-colour", "winter-pruning-lahore", PESTS],
  climbers: [HEDGES, "winter-pruning-lahore"],
  herbs: ["starting-a-kitchen-garden-in-pakistan", "starting-a-rooftop-garden-in-lahore"],
};

/** Plant pages an article talks about, linked under it. */
const postPlants: Record<string, string[]> = {
  [PESTS]: ["hibiscus", "money-plant", "rose"],
  [HEDGES]: ["hibiscus", "bougainvillea", "raat-ki-rani", "motia-jasmine"],
  "best-indoor-plants-for-pakistani-homes-and-offices": ["snake-plant", "money-plant", "zz-plant", "peace-lily", "spider-plant", "rubber-plant", "jade-plant", "aloe-vera"],
  "do-plants-clean-smog-lahore": ["snake-plant", "spider-plant", "areca-palm", "peace-lily"],
  "outdoor-plants-for-lahore-homes": ["bougainvillea", "motia-jasmine", "date-palm", "foxtail-palm", "aloe-vera"],
  "trees-for-lahore-homes-by-plot-size": ["neem-tree", "kachnar", "amaltas", "mango", "loquat", "bottle-palm"],
  "winter-pruning-lahore": ["rose", "fig-anjeer", "loquat", "hibiscus", "bougainvillea", "raat-ki-rani"],
  "seasonal-flowers-for-year-round-colour": ["marigold", "rose", "hibiscus"],
  "starting-a-kitchen-garden-in-pakistan": ["rosemary", "stevia", "lavender", "fig-anjeer"],
  "starting-a-rooftop-garden-in-lahore": ["rosemary", "lavender", "stevia", "dragon-fruit", "aloe-vera", "jade-plant"],
};

const toPlants = (slugs: string[] = []): Guide[] =>
  slugs.flatMap((slug) => {
    const plant = plants.find((item) => item.slug === slug);
    return plant ? [{ name: plant.name, href: plantPath(plant) }] : [];
  });

const toGuides = (slugs: string[] = []): Guide[] =>
  slugs.flatMap((slug) => {
    const post = getPost(slug);
    return post ? [{ name: post.title, href: `/blog/${slug}` }] : [];
  });

export const guidesForPost = (slug: string) => toGuides(relatedPosts[slug]);
export const guidesForPlant = (category: string) => toGuides(plantGuides[category]);
export const plantsForPost = (slug: string) => toPlants(postPlants[slug]);
