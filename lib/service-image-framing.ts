import type { LandscapeService } from "@/lib/services";

const refinedByOriginal: Partial<Record<string, string>> = {
  "/gardenplus-work/design-planning.jpg": "mediterranean_villa_garden_in_soft_daylight.webp",
  "/gardenplus-work/development.jpg": "serene_garden_bench_under_woven_nests.webp",
  "/gardenplus-work/civil-works.jpg": "symmetrical_courtyard_with_yellow_blooms.webp",
  "/gardenplus-work/hardscape.jpg": "elegant_pool_pavilion_garden.webp",
  "/gardenplus-work/soft-landscaping.jpg": "garden_path_through_lush_lawn.webp",
  "/gardenplus-work/water-bodies.jpg": "serene_gazebo_pond_garden.webp",
  "/gardenplus-work/irrigation.jpg": "mediterranean_terrace_with_silver_fan_palms.webp",
  "/gardenplus-work/garden-structures.jpg": "serene_tropical_garden_gazebo_lounge.webp",
  "/gardenplus-work/maintenance.jpg": "golden_marigold_garden_walkway.webp",
  "/gardenplus-work/flower-beds.jpg": "coral_flowering_hedge_along_garden_path.webp",
};

type ServicePhoto = LandscapeService["gallery"][number];

const duskGarden: ServicePhoto = {
  src: "/gardenplus-work/maintenance.jpg",
  alt: "GardenPlus garden at dusk with uplighting around trees and planted borders",
};
const maintainedBorders: ServicePhoto = {
  src: "/gardenplus-work/flower-beds.jpg",
  alt: "Maintained GardenPlus flowering borders beside a paved garden path",
};

// These cards already use photos that differ from their original service hero.
const leadOverrides: Partial<Record<string, ServicePhoto>> = {
  "landscape-lighting": duskGarden,
  "landscape-maintenance": maintainedBorders,
};

export function getRefinedServiceImage(src: string) {
  const filename = refinedByOriginal[src];
  return filename ? `/gardenplus-work/service-cards/refined/${filename}` : undefined;
}

export function getRefinedServiceLead(service: LandscapeService) {
  const photo = leadOverrides[service.slug] ?? { src: service.image, alt: service.imageAlt };
  const src = getRefinedServiceImage(photo.src);
  return src ? { ...photo, src } : undefined;
}

export function getRefinedServiceGallery(service: LandscapeService) {
  return service.gallery.map((image) => {
    // Retain the dusk scene in maintenance media after the flower beds become its lead.
    const photo = service.slug === "landscape-maintenance" && image.src === maintainedBorders.src
      ? duskGarden
      : image;
    return { ...photo, src: getRefinedServiceImage(photo.src) ?? photo.src };
  });
}
