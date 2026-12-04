export const panorama = {
  src: "/experiences/living-garden.webp",
  alt: "Garden concept with a timber pavilion, a stone waterfall, planted borders, and a bridge over a pond",
  ratio: 3,
};

export const gardenFeatures = [
  { name: "Garden structures", x: .145, y: .43, path: "/services/pergolas-gazebos-lahore", description: "A curved timber pavilion creates a sheltered place to sit, relax and enjoy the garden." },
  { name: "Water features", x: .535, y: .43, path: "/services/water-features-fountains-lahore", description: "A flowing stone waterfall introduces movement, texture and tranquillity to the garden." },
  { name: "Planting", x: .35, y: .72, path: "/services/plant-supply-lahore", description: "Silver palms, layered greenery and seasonal flowers give the landscape colour and character." },
  { name: "Hardscaping", x: .13, y: .84, path: "/services/hardscaping-lahore", description: "Natural stone paving and grass joints create a practical, elegant route through the garden." },
  { name: "Pond & bridge", x: .855, y: .55, path: "/services/water-features-fountains-lahore", description: "A timber bridge and a planted pond add a quiet focal point and connect different garden areas." },
  { name: "Garden care", x: .61, y: .81, path: "/services/lawn-maintenance-lahore", description: "A healthy lawn and well-maintained planting keep the landscape looking its best throughout the seasons." },
  { name: "Landscape lighting", x: .045, y: .92, path: "/services/landscape-lighting-lahore", description: "Low-level path lights and warm uplighting bring out the textures of stone, timber and foliage." },
] as const;

export const initialFeature = 1;
export const waterfall = { x: .4715, y: .312, width: .124, height: .26 };
