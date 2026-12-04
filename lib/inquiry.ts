import { whatsappUrl } from "@/lib/site-content";

export const inquiryCategories = {
  general: {
    label: "General inquiry",
    request: "ask about your landscaping services",
    guidance: "Tell us your city or area and what you would like help with. Photos are welcome if they help explain the request.",
  },
  residential: {
    label: "Residential landscaping",
    request: "discuss landscaping for my home",
    guidance: "Share your city or neighbourhood, the approximate garden size, and whether this is a new garden or a renovation. Add a few site photos if available.",
  },
  commercial: {
    label: "Commercial and office landscaping",
    request: "discuss a commercial or office landscaping project",
    guidance: "Share the city, site type, approximate area, work required and any opening or handover date. Add approved photos or plans if available.",
  },
  farmhouse: {
    label: "Farmhouse landscaping",
    request: "discuss farmhouse landscaping",
    guidance: "Share the city or area, plot size in marla or kanal, existing site conditions and which areas to work on first. Add site photos if available.",
  },
  maintenance: {
    label: "Garden maintenance",
    request: "ask about garden maintenance",
    guidance: "Share your area, approximate garden size, whether you need one visit or regular care, and your main concern. A photo can help.",
  },
  irrigation: {
    label: "Irrigation and watering",
    request: "ask about irrigation or watering",
    guidance: "Tell us the location, approximate area, whether the system is new or existing and your water source if known. Photos of affected areas or equipment help.",
  },
  water_features: {
    label: "Fountains and water features",
    request: "ask about a fountain or water feature",
    guidance: "Share your location, the approximate size and whether you need a new installation, repair or ongoing care. Add photos if you have them.",
  },
  other_service: {
    label: "Other landscaping services",
    request: "discuss a specialist landscaping service",
    guidance: "Describe the service, your location, approximate area and requirements. Add photos or a sketch if they help explain the site.",
  },
  planters: {
    label: "Pots and planters",
    request: "ask about garden pots and planters",
    guidance: "Share your city, whether the pots are for indoor or outdoor use, and your preferred sizes and quantities. Add a reference photo if useful.",
  },
} as const;

export type InquiryCategory = keyof typeof inquiryCategories;

const categoryByService: Partial<Record<string, InquiryCategory>> = {
  "garden-design-lahore": "residential",
  "commercial-landscaping-pakistan": "commercial",
  "farmhouse-landscaping-lahore": "farmhouse",
  "lawn-maintenance-lahore": "maintenance",
  "mali-gardener-service-lahore": "maintenance",
  "garden-maintenance-contracts-lahore": "maintenance",
  "tree-pruning-lahore": "maintenance",
  "irrigation-systems-pakistan": "irrigation",
  "garden-hose-pipes-watering-lahore": "irrigation",
  "water-features-fountains-lahore": "water_features",
  "garden-accessories-lahore": "planters",
  "plant-pots-planters-lahore": "planters",
};

export function categoryForPath(pathname: string, section = ""): InquiryCategory {
  if (pathname === "/shop") return "planters";

  if (pathname === "/services") {
    if (section === "#residential") return "residential";
    if (["#commercial", "#corporate", "#large-scale"].includes(section)) return "commercial";
  }

  const match = /^\/services\/([^/]+)\/?$/.exec(pathname);
  return match ? categoryByService[match[1]] ?? "other_service" : "general";
}

export function inquiryMessage(category: InquiryCategory) {
  const { label, request } = inquiryCategories[category];
  return `Hi GardenPlus, I'd like to ${request}.\n\nSource: GardenPlus website / ${label}`;
}

export function inquiryUrl(category: InquiryCategory) {
  return whatsappUrl(inquiryMessage(category));
}
