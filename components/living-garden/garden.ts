const width = 2912;
const height = 724;
const originalWidth = 2172;
const originalStart = 369;
const inPanorama = (x: number) => (originalStart + x * originalWidth) / width;

export const panorama = {
  src: "/experiences/living-garden-wide.webp",
  nightSrc: "/experiences/living-garden-night.webp",
  stillSrc: "/experiences/living-garden.webp",
  alt: "Garden concept with a timber pavilion, a stone waterfall, planted borders, and a bridge over a pond",
  ratio: width / height,
};

export const gardenFeatures = [
  { name: "Garden structures", x: inPanorama(.145), path: "/services/pergolas-gazebos-lahore", description: "A curved timber pavilion creates a sheltered place to sit, relax and enjoy the garden." },
  { name: "Water features", x: inPanorama(.535), path: "/services/water-features-fountains-lahore", description: "A flowing stone waterfall introduces movement, texture and tranquillity to the garden." },
  { name: "Planting", x: inPanorama(.35), path: "/services/plant-supply-lahore", description: "Silver palms, layered greenery and seasonal flowers give the landscape colour and character." },
  { name: "Hardscaping", x: inPanorama(.13), path: "/services/hardscaping-lahore", description: "Natural stone paving and grass joints create a practical, elegant route through the garden." },
  { name: "Pond & bridge", x: inPanorama(.855), path: "/services/water-features-fountains-lahore", description: "A timber bridge and a planted pond add a quiet focal point and connect different garden areas." },
  { name: "Garden care", x: inPanorama(.61), path: "/services/lawn-maintenance-lahore", description: "A healthy lawn and well-maintained planting keep the landscape looking its best throughout the seasons." },
  { name: "Landscape lighting", x: inPanorama(.045), path: "/services/landscape-lighting-lahore", description: "Low-level path lights and warm uplighting bring out the textures of stone, timber and foliage." },
] as const;

export const initialFeature = 1;
export const waterfall = { x: inPanorama(.4715), y: .312, width: .124 * originalWidth / width, height: .293 };
export const pond = { x: inPanorama(.91), y: .668, width: .067 * originalWidth / width, height: .218 };
