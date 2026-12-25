import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-content";
import { posts } from "@/lib/blog";
import { seoServicePages } from "@/lib/seo-service-pages";
import { seoLocations } from "@/lib/seo-locations";
import { landscapeServices } from "@/lib/services";
import { plantCategories, plantPath, plants } from "@/lib/plants";

export default function sitemap(): MetadataRoute.Sitemap {
  const contentUpdated = new Date("2026-09-15");

  const staticRoutes = [
    { path: "", priority: 1, changeFrequency: "monthly" as const },
    {
      path: "/landscaping-lahore",
      priority: 0.95,
      changeFrequency: "monthly" as const,
    },
    {
      path: "/landscaping-pakistan",
      priority: 0.95,
      changeFrequency: "monthly" as const,
    },
    { path: "/services", priority: 0.9, changeFrequency: "monthly" as const },
    {
      path: "/landscaping-cost-lahore",
      priority: 0.85,
      changeFrequency: "monthly" as const,
    },
    { path: "/faqs", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/portfolio", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/contact", priority: 0.8, changeFrequency: "yearly" as const },
    { path: "/about", priority: 0.7, changeFrequency: "yearly" as const },
    { path: "/clients", priority: 0.6, changeFrequency: "monthly" as const },
    { path: "/blog", priority: 0.6, changeFrequency: "weekly" as const },
    { path: "/plants", priority: 0.85, changeFrequency: "monthly" as const },
    {
      path: "/landscaping-for-overseas-pakistanis",
      priority: 0.7,
      changeFrequency: "monthly" as const,
    },
    // SEO 2026-11-26: /llms.txt and /llms-full.txt are no longer listed here.
    // They are plain-text files for AI crawlers (still served and still
    // allowed in robots.txt), not pages for Google's index; Search Console
    // reported them "Crawled - currently not indexed" on 2026-11-24.
  ];

  // Pages whose content or titles changed after the site-wide date above.
  const serviceKeywordUpdate = new Date("2026-11-30");
  // SEO 2026-12-25: long-tail update (titles, descriptions, new answers).
  const longTailUpdate = new Date("2026-12-25");
  const updatedOn: Record<string, Date> = {
    "": longTailUpdate,
    "/services": new Date("2026-12-04"),
    "/landscaping-lahore": serviceKeywordUpdate,
    "/landscaping-pakistan": serviceKeywordUpdate,
    "/landscaping-cost-lahore": longTailUpdate,
    "/services/lawn-maintenance-lahore": new Date("2026-11-26"),
    "/services/artificial-grass-pakistan": new Date("2026-11-26"),
    // SEO 2026-11-30: new service pages and service-keyword updates.
    "/services/mali-gardener-service-lahore": longTailUpdate,
    "/services/garden-maintenance-contracts-lahore": longTailUpdate,
    "/services/tree-plantation-lahore": serviceKeywordUpdate,
    "/services/garden-hose-pipes-watering-lahore": serviceKeywordUpdate,
    "/services/plant-supply-lahore": serviceKeywordUpdate,
    "/services/irrigation-systems-pakistan": new Date("2026-12-04"),
    "/services/lawn-grass-installation-lahore": serviceKeywordUpdate,
    "/services/hardscaping-lahore": serviceKeywordUpdate,
    "/plants": longTailUpdate,
    "/landscaping-for-overseas-pakistanis": new Date("2026-12-04"),
    "/services/tuff-tiles-lahore": new Date("2026-12-04"),
    "/services/plant-pots-planters-lahore": new Date("2026-12-04"),
    "/services/fertilizer-compost-lahore": new Date("2026-12-04"),
    "/services/garden-accessories-lahore": new Date("2026-12-04"),
    "/services/tree-pruning-lahore": new Date("2026-12-04"),
    "/services/water-features-fountains-lahore": new Date("2026-12-04"),
  };

  return [
    ...staticRoutes.map((route) => ({
      url: `${siteConfig.url}${route.path}`,
      lastModified: updatedOn[route.path] ?? contentUpdated,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...seoServicePages.map((page) => {
      const service = landscapeServices.find(
        (item) => item.href === `/services/${page.slug}`,
      );
      const images = [
        page.image,
        ...(service?.gallery.map((image) => image.src) ?? []),
      ]
        .filter((image) => image.startsWith("/"))
        .map((image) => new URL(image, siteConfig.url).toString());

      return {
        url: `${siteConfig.url}/services/${page.slug}`,
        lastModified: updatedOn[`/services/${page.slug}`] ?? contentUpdated,
        images: images.length > 0 ? [...new Set(images)] : undefined,
        changeFrequency: "monthly" as const,
        priority: 0.85,
      };
    }),
    // SEO 2026-12-04: plant catalogue (categories and plant guides).
    ...plantCategories.map((category) => ({
      url: `${siteConfig.url}/plants/${category.slug}`,
      lastModified: longTailUpdate,
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
    ...plants.map((plant) => ({
      url: `${siteConfig.url}${plantPath(plant)}`,
      lastModified: longTailUpdate,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...seoLocations.map((location) => ({
      url: `${siteConfig.url}/landscaping/${location.slug}`,
      // SEO 2026-11-30: all location pages changed (breadcrumb, hub link);
      // city pages were also retitled "Landscaping in <City>".
      lastModified: serviceKeywordUpdate,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...posts.map((post) => ({
      url: `${siteConfig.url}/blog/${post.slug}`,
      lastModified: new Date(post.updated ?? post.date),
      images: post.image.startsWith("/")
        ? [new URL(post.image, siteConfig.url).toString()]
        : undefined,
      changeFrequency: "yearly" as const,
      priority: 0.5,
    })),
  ];
}
