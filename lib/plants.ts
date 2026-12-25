import { photos } from "@/lib/site-content";

/**
 * Plant catalogue (SEO 2026-12-04).
 *
 * Semrush (Pakistan database, 4 Dec 2026) showed that the largest gardening
 * search demand in Pakistan is for individual plants and plant groups
 * ("snake plant" 8.1K, "money plant" 6.6K, "palm tree" 5.4K, "neem tree"
 * 4.4K, "indoor plants" 4.4K a month), where competitors such as plant.pk,
 * etree.pk and gardener.pk rank with plant pages. GardenPlus supplies plants
 * through its plant supply service, so each page gives Lahore-specific care
 * advice and routes enquiries to WhatsApp. No prices or stock levels are
 * claimed: availability depends on season and size.
 *
 * Source data: seo/exports/semrush/semrush-pk-keywords-2026-12-04.tsv
 */

export type Faq = { question: string; answer: string };

export type PlantCategory = {
  slug: string;
  name: string;
  title: string;
  h1: string;
  metaDescription: string;
  intro: string[];
  image: string;
  imageAlt: string;
  keywords: string[];
  faqs: Faq[];
};

export type Plant = {
  slug: string;
  category: string;
  name: string;
  /** Urdu / local and botanical names people also search for. */
  alsoKnownAs: string;
  /** Name in Urdu script, shown beside the Latin names. */
  urduName?: string;
  title: string;
  metaDescription: string;
  summary: string;
  light: string;
  water: string;
  size: string;
  plantIn: string;
  care: string[];
  inTheGarden: string;
  keywords: string[];
  faqs: Faq[];
};

const supplyAnswer = (name: string) =>
  `It depends on the size and the pot or bag it comes in, and prices move with the season. GardenPlus supplies ${name} through its plant supply service in Lahore: send the size and quantity you want on WhatsApp and we will reply with today's price and delivery.`;

export const plantCategories: PlantCategory[] = [
  {
    slug: "indoor-plants",
    name: "Indoor Plants",
    title: "Indoor Plants in Pakistan: Best Picks for Lahore",
    h1: "Indoor Plants for Lahore Homes and Offices",
    metaDescription:
      "Indoor plants that cope with Lahore homes and offices: snake plant, money plant, ZZ plant, peace lily and more, with care tips and delivery.",
    intro: [
      "Indoor plants in Lahore have to cope with very dry, air-conditioned summers, dim winter rooms and the occasional week when nobody remembers to water. The plants below are the ones that survive those conditions in real homes and offices, not just in catalogue photos.",
      "As a rule, give indoor plants bright light without direct midday sun, water only when the top few centimetres of soil are dry, and use a pot with a drainage hole. Overwatering kills far more indoor plants than neglect.",
    ],
    image: photos.pottedPlants,
    imageAlt: "Indoor plants in decorative pots beside a window",
    keywords: [
      "indoor plants",
      "indoor plants in Pakistan",
      "indoor plants Lahore",
      "best indoor plants for air quality",
      "low maintenance indoor plants",
    ],
    faqs: [
      {
        question: "Which indoor plants are easiest to keep alive in Lahore?",
        answer:
          "Snake plant, ZZ plant and money plant are the most forgiving: they tolerate low light, dry air-conditioned rooms and missed waterings. Peace lily and spider plant are almost as easy but need a little more light and regular water.",
      },
      {
        question: "Do indoor plants clean the air?",
        answer:
          "Plants add greenery and a little humidity, but the effect of a few pots on a whole room's air is small. Ventilation and filtration matter far more. Choose indoor plants for how they look and how easy they are to keep, not as air purifiers.",
      },
      {
        question: "Can GardenPlus supply indoor plants for an office?",
        answer:
          "Yes. Indoor plants for offices, with planters and ongoing care, are covered by our office plant service; single plants for homes are available through plant supply on WhatsApp.",
      },
    ],
  },
  {
    slug: "outdoor-plants",
    name: "Outdoor Plants",
    title: "Outdoor Plants in Pakistan for Lahore Gardens",
    h1: "Outdoor Plants for Lahore Gardens",
    metaDescription:
      "Outdoor plants that handle Lahore's heat, monsoon and winter: palms, trees, flowering shrubs, climbers and herbs, with planting seasons and delivery.",
    intro: [
      "An outdoor plant in Lahore has to survive 45°C June afternoons, waterlogged monsoon beds and the odd frosty January night. The safest choices are native and well-adapted species; the rest need the right spot and some protection.",
      "Use the groups below to find plants for each job: palms for entrances, trees for shade and avenues, flowering plants and climbers for colour, and succulents and herbs for pots and rooftops.",
    ],
    image: "/gardenplus-work/flower-beds.jpg",
    imageAlt: "Flowering beds planted by GardenPlus beside a garden path",
    keywords: [
      "outdoor plants",
      "outdoor plants in Pakistan",
      "garden plants",
      "outdoor plants Lahore",
      "plants for garden",
    ],
    faqs: [
      {
        question: "Which outdoor plants survive Lahore's summer heat?",
        answer:
          "Bougainvillea, neem, amaltas, date and bottle palms, aloe vera, hibiscus and marigold all cope with full Lahore sun once established. Most plants still need deep, regular watering through May and June.",
      },
      {
        question: "When is the best time to plant outdoor plants in Lahore?",
        answer:
          "Spring (February to March) and the monsoon (July to August) suit trees, shrubs and palms. Winter flowers go in from October to November, and summer flowers from February to March.",
      },
      {
        question: "Do mosquito repellent plants work in Pakistan?",
        answer:
          "Not on their own. Lemongrass, tulsi and marigold are sold as mosquito repellent plants, but a plant sitting in a pot does very little. Emptying standing water from trays, coolers, blocked drains and rooftops every few days does far more.",
      },
      {
        question: "Which plants grow in shade?",
        answer:
          "For shaded verandahs and corners use areca palm, money plant, snake plant, peace lily and spider plant, and bring the tender ones in on frosty nights. Most flowering plants and lawn grasses need more sun.",
      },
    ],
  },
  {
    slug: "palms",
    name: "Palms",
    title: "Palm Trees in Pakistan: Types for Lahore Homes",
    h1: "Palm Trees for Lahore Homes and Driveways",
    metaDescription:
      "Types of palm trees for Pakistan: areca, bottle, foxtail and date palms compared for sun, size, frost and where each one works, with supply in Lahore.",
    intro: [
      "Palms give a Lahore garden instant structure: lines of foxtail palms along a drive, a pair of bottle palms at the gate, areca palms screening a wall or filling a corner indoors.",
      "Most palms sold in Pakistan come from warmer climates, so young plants need protection on frosty January nights. Date palms are the hardiest; areca and bottle palms are the most tender.",
    ],
    image: photos.resortPoolPalms,
    imageAlt: "Swimming pool framed by tall palm trees",
    keywords: [
      "palm tree",
      "palm trees in Pakistan",
      "palm tree price in Pakistan",
      "palm plant",
      "types of palm trees",
    ],
    faqs: [
      {
        question: "Which palm is best for a Lahore driveway?",
        answer:
          "Foxtail and date palms suit driveways and avenues because they grow upright in full sun. Bottle palms are better as a feature pair at a gate or entrance, since they stay short.",
      },
      {
        question: "Do palm trees survive Lahore winters?",
        answer:
          "Established date palms do. Areca, bottle and young foxtail palms can be damaged by frost, so plant them in spring, keep them in a sheltered spot and cover young plants on the coldest nights.",
      },
      {
        question: "Which types of palm trees grow in Pakistan?",
        answer:
          "The date palm (khajoor) is the hardiest and grows across the country. Areca, bottle and foxtail palms are the popular ornamental types in Lahore. Areca suits screens, pots and indoor corners, bottle palms suit gates and entrances, and foxtail palms suit driveways.",
      },
    ],
  },
  {
    slug: "trees",
    name: "Shade and Flowering Trees",
    title: "Trees in Pakistan: Shade, Flowering, Fast-Growing",
    h1: "Shade and Flowering Trees for Lahore",
    metaDescription:
      "Trees for Lahore and Pakistan: fast-growing, shade and flowering trees such as neem, amaltas, kachnar and moringa, with size, spacing and planting time.",
    intro: [
      "Native and long-established trees such as neem, arjun, amaltas and kachnar handle Lahore's heat and monsoon far better than most imports, and they are what make the city's older avenues so green.",
      "Before choosing, check the space: large trees like peepal and arjun need distance from walls, sewer lines and cables, while kachnar and cassia nodosa fit smaller gardens. Plant in spring or the monsoon.",
    ],
    image: "/gardenplus-work/development.jpg",
    imageAlt:
      "Completed GardenPlus lawn with mature trees and landscape planting",
    keywords: [
      "trees for Lahore",
      "shade trees Pakistan",
      "flowering trees Pakistan",
      "native trees Pakistan",
      "tree plants",
    ],
    faqs: [
      {
        question: "Which trees give the best shade in Lahore?",
        answer:
          "Neem, arjun and peepal give the deepest shade, but they become large trees. For a house garden, neem or a flowering tree such as amaltas or kachnar is usually a better fit.",
      },
      {
        question: "Which trees flower in Lahore?",
        answer:
          "Kachnar and jacaranda flower in spring, cassia nodosa and amaltas from April to June, and gulmohar in early summer, so a mix gives colour from February to July.",
      },
      {
        question: "Which are the fastest growing trees in Pakistan?",
        answer:
          "Moringa (sohanjna) is the fastest of the trees listed here. Neem is also fast-growing and, unlike many quick growers, long-lived, which makes it the better choice for permanent shade. Every young tree grows faster with deep weekly watering through its first summer.",
      },
      {
        question: "Which shade tree is best for a front yard or near the house?",
        answer:
          "Choose by the fully grown size, not the sapling. Kachnar (6–10 m) and cassia nodosa suit most house gardens. Neem needs at least 5–6 m from the house and boundary walls. Keep peepal and arjun for parks, farmhouses and wide avenues.",
      },
      {
        question: "When is the best time to plant trees in Pakistan?",
        answer:
          "In Punjab, February to March and the monsoon months of July and August. Warm, moist soil helps roots establish. Avoid May and June unless you can water very regularly.",
      },
    ],
  },
  {
    slug: "fruit-plants",
    name: "Fruit Plants",
    title: "Fruit Plants in Pakistan for Lahore Gardens",
    h1: "Fruit Plants and Trees for Lahore Gardens",
    metaDescription:
      "Fruit plants that grow in Lahore: mango, loquat, fig (anjeer), lychee and dragon fruit, with advice on sun, space, frost, watering and poor fruiting.",
    intro: [
      "A fruit tree in a Lahore garden is entirely realistic: loquat, fig and mango are grown across Punjab. The keys are full sun, deep soil, protection for young plants in their first winters and patience: grafted trees usually start fruiting after a few years.",
      "Grafted plants from a reliable nursery fruit sooner and true to variety, so they are worth the extra cost over seedlings.",
    ],
    image: photos.lushGardenTrees,
    imageAlt: "Green garden with mature trees and dense underplanting",
    keywords: [
      "fruit plants",
      "fruit plants in Pakistan",
      "fruit plants Lahore",
      "fruit trees for home garden",
    ],
    faqs: [
      {
        question: "Which fruit trees grow best in Lahore?",
        answer:
          "Loquat, fig (anjeer), mango, guava and citrus are the most reliable. Lychee and dragon fruit can be grown but need more care with water and summer shade.",
      },
      {
        question: "Can fruit trees be grown in pots on a roof?",
        answer:
          "Fig, citrus and dragon fruit do well in large containers. Mango and loquat need deep soil and are better in the ground.",
      },
      {
        question: "Why is my lemon tree not giving fruit?",
        answer:
          "The usual reasons are too little sun, a tree that is still young or grown from seed, and irregular watering. Citrus also drops flowers and small fruit in hot, dry, windy weather, more so when it is short of water or nitrogen. Some spring fruit drop is natural. Water deeply and evenly, and give the tree at least six hours of sun.",
      },
      {
        question: "Why are the leaves on my lemon tree curling?",
        answer:
          "Leaves rolled up like a cigar usually mean the tree is short of water. Curled, sticky new leaves point to aphids, and silvery tunnels in twisted new leaves are the citrus leafminer. Leafminer looks bad but rarely harms an established tree.",
      },
    ],
  },
  {
    slug: "flowering-plants",
    name: "Flowering Plants",
    title: "Flowering Plants in Pakistan: Seasonal Flowers",
    h1: "Flowering Plants and Seasonal Flowers for Lahore",
    metaDescription:
      "Winter and summer flowers in Pakistan with names and planting months, plus roses, marigold and hibiscus for Lahore gardens, supplied by GardenPlus.",
    intro: [
      "Lahore has two flower seasons. Winter annuals such as petunia, pansy, calendula, dianthus, alyssum, snapdragon, marigold and verbena are planted from October to November and flower from December to March. Summer flowers such as zinnia, portulaca, sunflower, cosmos and vinca (sadabahar) go in from February to March.",
      "Shrubs such as roses and hibiscus give longer-lasting colour, with the main rose flush in February and March.",
    ],
    image: "/gardenplus-work/flower-beds.jpg",
    imageAlt: "Flowering beds planted by GardenPlus beside a garden path",
    keywords: [
      "flowering plants",
      "winter flowers in Pakistan",
      "summer flowers in Pakistan",
      "seasonal flowers Lahore",
      "flower plants in Pakistan",
    ],
    faqs: [
      {
        question: "Which winter flowers grow in Pakistan?",
        answer:
          "Petunia, pansy, calendula, dianthus, alyssum, snapdragon, marigold, verbena and stock are the reliable winter flowers in Lahore and the Punjab plains. Plant from October to November for colour from December to March.",
      },
      {
        question: "Which summer flowers grow in Pakistan?",
        answer:
          "Zinnia, portulaca, cosmos, sunflower, gomphrena and vinca (sadabahar) handle the heat. Sow or plant from February to March.",
      },
      {
        question: "What are common flower names in Urdu and English?",
        answer:
          "Gulab is rose, genda is marigold, motia is Arabian jasmine, chambeli is jasmine, gudhal is hibiscus, sadabahar is vinca or periwinkle, raat ki rani is night-blooming jasmine, suraj mukhi is sunflower, nargis is narcissus and gul-e-daudi is chrysanthemum.",
      },
    ],
  },
  {
    slug: "climbers",
    name: "Climbers and Creepers",
    title: "Climbers & Creepers for Lahore Walls and Pergolas",
    h1: "Climbers and Creepers for Lahore Gardens",
    metaDescription:
      "Climbing plants for Lahore: bougainvillea, raat ki rani, motia (jasmine), rangoon creeper and money plant, for boundary walls, pergolas, arches and balconies.",
    intro: [
      "Climbers soften boundary walls, shade pergolas and add fragrance with very little ground space, which makes them ideal for Lahore's compact gardens and rooftops.",
      "Give them a sturdy support from the start: wires, a trellis or a pergola. Most need full sun to flower well.",
    ],
    image: photos.roseGardenPath,
    imageAlt:
      "Garden path lined with flowering rose bushes and clipped hedging",
    keywords: [
      "climbing plants",
      "creepers Pakistan",
      "wall climbing plants",
      "bel plants",
    ],
    faqs: [
      {
        question: "Which climber is best for a boundary wall in Lahore?",
        answer:
          "Bougainvillea is the toughest choice for a sunny wall: drought-tolerant, colourful for months and thorny enough to deter climbers. For fragrance, add motia or raat ki rani near seating areas.",
      },
      {
        question: "Which creeper plants (bel) grow well in Pakistan?",
        answer:
          "Bougainvillea for full sun and long colour, rangoon creeper for fast cover and scent, and motia trained as a light climber. In shade, money plant climbs a wall or moss pole but needs protection from frost.",
      },
    ],
  },
  {
    slug: "succulents-cactus",
    name: "Succulents and Cactus",
    title: "Succulents & Cactus Plants in Pakistan",
    h1: "Succulents and Cactus for Lahore",
    metaDescription:
      "Succulent and cactus plants for Lahore homes and rooftops: jade plant, aloe vera and more, with the drainage and monsoon care they need to survive.",
    intro: [
      "Succulents love Lahore's dry heat but hate its monsoon. The rule is simple: very free-draining soil, a pot with a hole, and no water sitting around the roots in July and August.",
      "They suit sunny rooftops, balconies and low-maintenance pots, and need little watering for most of the year.",
    ],
    image: photos.succulents,
    imageAlt: "Mixed succulent planting in a drought-tolerant scheme",
    keywords: [
      "succulents",
      "cactus plants",
      "succulent plants Pakistan",
      "cactus plants price in Pakistan",
    ],
    faqs: [
      {
        question: "How often should succulents be watered in Lahore?",
        answer:
          "Roughly every 10 to 14 days in summer, less in winter, and only when the soil is completely dry. In the monsoon, move pots out of the rain if they cannot drain quickly.",
      },
    ],
  },
  {
    slug: "herbs",
    name: "Herbs",
    title: "Herb Plants: Rosemary, Lavender & Stevia",
    h1: "Herb Plants for Lahore Kitchens and Gardens",
    metaDescription:
      "Herb plants that can be grown in Lahore: rosemary, lavender, stevia, mint and basil, with honest advice on which ones struggle in Lahore's heat and monsoon.",
    intro: [
      "Herbs suit pots on a sunny balcony or a corner of a kitchen garden. Mint, basil (niazbo) and coriander are easy in Lahore; Mediterranean herbs such as rosemary and lavender need very sharp drainage and protection from the monsoon.",
      "Grow herbs in pots of gritty mix where you can move them into light shade in June and out of the rain in July and August.",
    ],
    image: photos.lavender,
    imageAlt: "Rows of lavender in flower across a field",
    keywords: [
      "herb plants",
      "herbs in Pakistan",
      "rosemary plant in Pakistan",
      "lavender plant in Pakistan",
    ],
    faqs: [
      {
        question: "Can rosemary and lavender grow in Lahore?",
        answer:
          "Rosemary can, in a pot of gritty, free-draining mix with afternoon shade in summer. Lavender is harder: it does best as a winter-to-spring pot plant and often struggles through the humid monsoon.",
      },
    ],
  },
];

export const plants: Plant[] = [
  // Indoor
  {
    slug: "snake-plant",
    category: "indoor-plants",
    name: "Snake Plant",
    alsoKnownAs: "Sansevieria, Dracaena trifasciata, mother-in-law's tongue",
    title: "Snake Plant Care: Watering & Drooping Leaves",
    metaDescription:
      "Snake plant care for Lahore homes: light, watering every 2–3 weeks, pots and winter care, plus how to order a snake plant through GardenPlus plant supply.",
    summary:
      "The snake plant is the most forgiving indoor plant for Pakistani homes: upright, sword-shaped leaves that tolerate low light, dry air-conditioned rooms and missed waterings.",
    light: "Low to bright indirect light; tolerates dim rooms",
    water: "Every 2–3 weeks in summer, about monthly in winter",
    size: "30–90 cm tall depending on variety",
    plantIn: "Any time indoors; repot in spring",
    care: [
      "Let the soil dry out completely between waterings. Soft, yellow or mushy leaves almost always mean too much water.",
      "Use a heavy pot with a drainage hole and a free-draining mix with some sand or coco peat.",
      "It can sit outdoors in shade from March to October, but keep it out of monsoon downpours and bring it in before frosty nights.",
      "Wipe dust off the leaves every few weeks so they keep their colour.",
    ],
    inTheGarden:
      "Works in office lobbies, bedroom corners, shaded verandahs and as a row in planters along a wall.",
    keywords: [
      "snake plant",
      "snake plant price in Pakistan",
      "snake plant care",
      "snake plant indoor",
      "snake plant in urdu",
    ],
    faqs: [
      {
        question: "What is the price of a snake plant in Pakistan?",
        answer: supplyAnswer("snake plants"),
      },
      {
        question: "Is the snake plant safe for pets?",
        answer:
          "It is mildly toxic if chewed by cats or dogs, causing stomach upset, so keep it out of reach of pets that nibble plants.",
      },
      {
        question: "How often should I water a snake plant?",
        answer:
          "Every two to three weeks in a Lahore summer and about once a month in winter, always waiting until the soil is completely dry.",
      },
      {
        question: "Why are my snake plant leaves drooping, soft or yellow?",
        answer:
          "Soft, yellow or drooping leaves almost always mean the roots have stayed wet. Stop watering, take the plant out, remove any mushy roots or leaves and repot in dry, gritty mix in a pot with a drainage hole. Then water only when the soil is completely dry. Firm but wrinkled leaves are the opposite problem: the plant is thirsty.",
      },
    ],
  },
  {
    slug: "money-plant",
    category: "indoor-plants",
    name: "Money Plant",
    alsoKnownAs: "Pothos, Epipremnum aureum",
    urduName: "منی پلانٹ",
    title: "Money Plant Care: Yellow Leaves, Water & Light",
    metaDescription:
      "Money plant care in Pakistan: light, watering, growing in water, why leaves turn yellow or brown, and how to order one through GardenPlus.",
    summary:
      "The money plant is Pakistan's favourite trailing houseplant: heart-shaped green or variegated leaves that grow in soil or a jar of water and climb or trail wherever you train them.",
    light: "Bright indirect light; tolerates shade but loses variegation",
    water: "When the top 2–3 cm of soil is dry, about weekly in summer",
    size: "Vines of 1–3 m indoors",
    plantIn: "Any time indoors; cuttings root easily in water",
    care: [
      "Keep it out of direct afternoon sun, which scorches the leaves.",
      "Cuttings with a node root in water within two weeks and can stay in water or move to soil.",
      "Pinch the tips to make it bushier, or give it a moss stick to climb for larger leaves.",
      "Yellow leaves usually mean overwatering; pale, small leaves mean too little light.",
    ],
    inTheGarden:
      "Trails from shelves and hanging pots, climbs moss poles and walls, and works in shaded verandahs from spring to autumn.",
    keywords: [
      "money plant",
      "money plant price in Pakistan",
      "money plant indoor",
      "money plant in urdu",
      "pothos",
    ],
    faqs: [
      {
        question: "What is the price of a money plant in Pakistan?",
        answer: supplyAnswer("money plants"),
      },
      {
        question: "Can a money plant grow in water?",
        answer:
          "Yes. Change the water every week or two and add a few drops of liquid feed once a month in summer; it can live in water for years.",
      },
      {
        question: "Is the money plant toxic to pets?",
        answer:
          "Yes, it can irritate the mouth and stomach of cats and dogs if chewed, so hang it out of their reach.",
      },
      {
        question: "Why are my money plant leaves turning yellow, brown or black?",
        answer:
          "Too much water is the usual reason. Push a finger 2–3 cm into the soil: if it is still damp, stop watering and check that the pot drains. Dark, soft leaves and a sour smell point to rotting roots, so take the plant out, cut off the brown mushy roots and repot in fresh, free-draining mix. Pale leaves with long gaps between them mean too little light. One old leaf yellowing near the base now and then is normal.",
      },
    ],
  },
  {
    slug: "spider-plant",
    category: "indoor-plants",
    name: "Spider Plant",
    alsoKnownAs: "Chlorophytum comosum",
    title: "Spider Plant Care in Lahore & Where to Buy",
    metaDescription:
      "Spider plant care for Lahore homes: light, watering, brown leaf tips and growing new plants from its babies, plus supply through GardenPlus.",
    summary:
      "The spider plant is an easy, fast-growing houseplant with arching green-and-white leaves that sends out baby plants on long stems, ideal for hanging pots and shelves.",
    light: "Bright indirect light",
    water: "When the top of the soil is dry, about weekly in summer",
    size: "30–60 cm across",
    plantIn: "Any time indoors; divide or pot up babies in spring",
    care: [
      "Brown leaf tips are common in dry air or with salty tap water; trim them and water a little more evenly.",
      "Pot the baby plantlets in small pots while still attached; they root in a week or two.",
      "It handles a shaded verandah outdoors in the warm months.",
    ],
    inTheGarden:
      "Best in hanging baskets, on shelves and as an edging in shaded planters.",
    keywords: [
      "spider plant",
      "spider plant price in Pakistan",
      "spider plant care",
    ],
    faqs: [
      {
        question: "What is the price of a spider plant in Pakistan?",
        answer: supplyAnswer("spider plants"),
      },
      {
        question: "Is the spider plant safe for pets?",
        answer:
          "Yes, spider plants are generally considered non-toxic to cats and dogs, although cats like to chew the leaves.",
      },
    ],
  },
  {
    slug: "peace-lily",
    category: "indoor-plants",
    name: "Peace Lily",
    alsoKnownAs: "Spathiphyllum",
    title: "Peace Lily Care in Lahore & Where to Buy",
    metaDescription:
      "Peace lily care for Lahore homes: low-light tolerance, watering, getting it to flower and keeping it away from pets, plus supply through GardenPlus.",
    summary:
      "The peace lily has glossy dark leaves and white flowers that appear several times a year, and it tells you when it needs water by drooping.",
    light: "Low to medium indirect light",
    water: "When the top of the soil is dry; it droops when thirsty",
    size: "40–70 cm tall",
    plantIn: "Any time indoors",
    care: [
      "Water as soon as the leaves start to droop; it recovers within hours.",
      "More light means more flowers, but direct sun burns the leaves.",
      "Feed lightly in spring and summer and keep it away from cold draughts in winter.",
    ],
    inTheGarden:
      "Suits low-light rooms, bathrooms with a window and office desks.",
    keywords: ["peace lily", "peace lily price in Pakistan", "peace lily indoor"],
    faqs: [
      {
        question: "What is the price of a peace lily in Pakistan?",
        answer: supplyAnswer("peace lilies"),
      },
      {
        question: "Why is my peace lily not flowering?",
        answer:
          "Usually too little light. Move it to a brighter spot out of direct sun and feed it in spring and summer.",
      },
      {
        question: "Is the peace lily toxic to pets?",
        answer:
          "Yes. It is not a true lily, but chewing it irritates the mouth and stomach of cats and dogs.",
      },
    ],
  },
  {
    slug: "zz-plant",
    category: "indoor-plants",
    name: "ZZ Plant",
    alsoKnownAs: "Zamioculcas zamiifolia",
    title: "ZZ Plant Care in Lahore & Where to Buy",
    metaDescription:
      "ZZ plant care for Lahore homes and offices: very low watering, low light, potting and common problems, plus supply through GardenPlus.",
    summary:
      "The ZZ plant stores water in thick underground rhizomes, so it shrugs off low light and weeks without water: one of the best plants for offices.",
    light: "Low to bright indirect light",
    water: "Every 2–4 weeks; less in winter",
    size: "40–90 cm tall",
    plantIn: "Any time indoors",
    care: [
      "Wait until the soil is completely dry before watering; rot from overwatering is the main way to kill it.",
      "It grows slowly; repot only when the rhizomes crowd the pot.",
      "Keep it out of strong direct sun.",
    ],
    inTheGarden: "Ideal for offices, reception areas and dim corners.",
    keywords: ["zz plant", "zz plant price in Pakistan", "zz plant care"],
    faqs: [
      {
        question: "What is the price of a ZZ plant in Pakistan?",
        answer: supplyAnswer("ZZ plants"),
      },
      {
        question: "Is the ZZ plant poisonous?",
        answer:
          "It is toxic if eaten, so keep it away from children and pets that chew plants. Touching it is harmless.",
      },
    ],
  },
  {
    slug: "rubber-plant",
    category: "indoor-plants",
    name: "Rubber Plant",
    alsoKnownAs: "Ficus elastica",
    title: "Rubber Plant Care in Lahore & Where to Buy",
    metaDescription:
      "Rubber plant (Ficus elastica) care for Lahore: light, watering, keeping it bushy and leaf drop, plus supply through GardenPlus.",
    summary:
      "The rubber plant has large, glossy, dark green or burgundy leaves and grows into a striking indoor tree with bright light and a little pruning.",
    light: "Bright indirect light",
    water: "When the top 3–5 cm of soil is dry",
    size: "1–2.5 m indoors",
    plantIn: "Any time indoors; repot in spring",
    care: [
      "Sudden leaf drop usually follows a move, a cold draught or overwatering.",
      "Cut the top in spring to make it branch; the white sap can irritate skin, so wear gloves.",
      "Wipe the leaves to keep them glossy.",
    ],
    inTheGarden:
      "A statement plant for living rooms and office entrances in a large pot.",
    keywords: ["rubber plant", "rubber plant price in Pakistan", "ficus elastica"],
    faqs: [
      {
        question: "What is the price of a rubber plant in Pakistan?",
        answer: supplyAnswer("rubber plants"),
      },
      {
        question: "Can a rubber plant grow outdoors in Lahore?",
        answer:
          "In the ground it can become a large tree in frost-free spots, but it suffers in full summer sun and frost. As a pot plant it is best indoors or in bright shade.",
      },
    ],
  },
  // Succulents
  {
    slug: "jade-plant",
    category: "succulents-cactus",
    name: "Jade Plant",
    alsoKnownAs: "Crassula ovata, money tree",
    title: "Jade Plant Care in Lahore & Where to Buy",
    metaDescription:
      "Jade plant care for Lahore: sun, very light watering, monsoon protection and pots, plus supply through GardenPlus plant supply.",
    summary:
      "The jade plant is a slow-growing succulent with thick, glossy, coin-like leaves that becomes a little tree in a pot and lives for decades.",
    light: "Bright light with some direct morning sun",
    water: "Only when the soil is completely dry, roughly every 2–3 weeks",
    size: "30–100 cm in a pot",
    plantIn: "Spring; avoid repotting in the monsoon",
    care: [
      "Use a gritty, fast-draining mix and a pot with a hole.",
      "Keep it out of monsoon rain; waterlogged roots rot quickly.",
      "Wrinkled leaves mean it needs water; soft, dropping leaves mean too much.",
      "Leaf or stem cuttings root easily after drying for a few days.",
    ],
    inTheGarden:
      "Suits sunny windowsills, balconies and rooftop succulent pots.",
    keywords: ["jade plant", "jade plant price in Pakistan", "jade plant care"],
    faqs: [
      {
        question: "What is the price of a jade plant in Pakistan?",
        answer: supplyAnswer("jade plants"),
      },
      {
        question: "Can a jade plant stay outdoors in Lahore?",
        answer:
          "Yes, in bright light from spring to autumn, with shade from the harshest June afternoons and shelter from monsoon downpours and frost.",
      },
    ],
  },
  {
    slug: "aloe-vera",
    category: "succulents-cactus",
    name: "Aloe Vera",
    alsoKnownAs: "Ghee kunwar, kanwar gandal",
    urduName: "گھیکوار",
    title: "Aloe Vera Plant Care in Lahore & Where to Buy",
    metaDescription:
      "Aloe vera plant care for Lahore: full sun, sparse watering, monsoon drainage and pups, plus supply through GardenPlus plant supply.",
    summary:
      "Aloe vera (ghee kunwar) is a tough succulent with thick, gel-filled leaves that thrives on a sunny Lahore rooftop with very little water.",
    light: "Full sun to bright light",
    water: "Every 2–3 weeks in summer, rarely in winter",
    size: "30–60 cm",
    plantIn: "February to April",
    care: [
      "Plant in sandy, free-draining soil; it rots in waterlogged monsoon beds.",
      "New pups grow around the base and can be separated and potted.",
      "Leaves turning brown or red usually mean too much harsh sun or too little water.",
    ],
    inTheGarden:
      "Good in rooftop pots, rockeries and dry borders with other succulents.",
    keywords: [
      "aloe vera plant",
      "aloe vera plant price in Pakistan",
      "ghee kunwar plant",
    ],
    faqs: [
      {
        question: "What is the price of an aloe vera plant in Pakistan?",
        answer: supplyAnswer("aloe vera plants"),
      },
      {
        question: "How often should aloe vera be watered in summer?",
        answer:
          "Deeply about every two to three weeks, letting the soil dry out completely in between.",
      },
    ],
  },
  // Palms
  {
    slug: "areca-palm",
    category: "palms",
    name: "Areca Palm",
    alsoKnownAs: "Golden palm, butterfly palm, Dypsis lutescens",
    title: "Areca Palm (Golden Palm) Care in Lahore",
    metaDescription:
      "Areca palm (golden palm) care for Lahore: indoor and outdoor use, light, watering, frost protection and supply through GardenPlus.",
    summary:
      "The areca palm, sold in Pakistan as the golden palm, is a clumping palm with feathery, arching fronds used indoors in large pots and outdoors as a soft screen.",
    light: "Bright indirect light indoors; partial shade outdoors",
    water: "Keep evenly moist, never waterlogged",
    size: "1.5–3 m in pots, taller in the ground",
    plantIn: "Spring (February to April)",
    care: [
      "Outdoors, shade it from the harshest afternoon sun, which yellows the fronds.",
      "It is frost-tender: plant in a sheltered spot and cover young plants on frosty nights.",
      "Brown tips indoors usually mean dry air or salty water.",
    ],
    inTheGarden:
      "Screens walls, softens corners and fills large indoor planters in lobbies.",
    keywords: [
      "areca palm",
      "areca palm price in Pakistan",
      "golden palm",
      "areca palm plant",
    ],
    faqs: [
      {
        question: "What is the price of an areca palm in Pakistan?",
        answer: supplyAnswer("areca palms"),
      },
      {
        question: "Can an areca palm be kept indoors?",
        answer:
          "Yes, in bright indirect light near a window, watered when the top of the soil is dry.",
      },
    ],
  },
  {
    slug: "bottle-palm",
    category: "palms",
    name: "Bottle Palm",
    alsoKnownAs: "Hyophorbe lagenicaulis",
    title: "Bottle Palm for Lahore Gates and Entrances",
    metaDescription:
      "Bottle palm for Lahore homes: where to plant it, sun, watering, frost protection and supply and planting through GardenPlus.",
    summary:
      "The bottle palm has a swollen, bottle-shaped trunk and a small crown of arching fronds, a popular feature palm at Lahore gates and entrances.",
    light: "Full sun",
    water: "Deep watering weekly in summer; less in winter",
    size: "Usually 2–4 m",
    plantIn: "March to April, after the risk of frost",
    care: [
      "It is one of the most frost-sensitive palms: plant in spring and protect young palms in their first winters.",
      "Plant in free-draining soil; waterlogging at the base causes rot.",
      "Feed with a palm or balanced fertiliser in spring and summer.",
    ],
    inTheGarden:
      "Use as a matching pair at a gate, in a driveway roundabout or as a single feature in a lawn.",
    keywords: ["bottle palm", "bottle palm price in Pakistan", "bottle palm tree"],
    faqs: [
      {
        question: "What is the price of a bottle palm in Pakistan?",
        answer: supplyAnswer("bottle palms"),
      },
      {
        question: "How tall does a bottle palm grow?",
        answer:
          "Slowly to about 2–4 m in Pakistan, which is why it suits entrances where a tall palm would be out of scale.",
      },
    ],
  },
  {
    slug: "foxtail-palm",
    category: "palms",
    name: "Foxtail Palm",
    alsoKnownAs: "Wodyetia bifurcata",
    title: "Foxtail Palm for Lahore Driveways and Avenues",
    metaDescription:
      "Foxtail palm for Lahore driveways and avenues: sun, spacing, watering and winter care, with supply and planting by GardenPlus.",
    summary:
      "The foxtail palm has a smooth grey trunk and full, bushy fronds like a fox's tail, and it is a favourite for lining driveways and society roads.",
    light: "Full sun",
    water: "Deep watering weekly in summer",
    size: "6–10 m when mature",
    plantIn: "Spring or the monsoon",
    care: [
      "Space palms in an avenue roughly 3–5 m apart so the crowns read as a line.",
      "Young palms can be marked by frost; established palms cope better.",
      "Yellowing older fronds usually point to a nutrient shortage; feed with palm fertiliser in spring and summer.",
    ],
    inTheGarden:
      "Lines drives, boundaries and society roads, and frames pools and entrances.",
    keywords: ["foxtail palm", "foxtail palm price in Pakistan"],
    faqs: [
      {
        question: "What is the price of a foxtail palm in Pakistan?",
        answer: supplyAnswer("foxtail palms"),
      },
      {
        question: "How far apart should foxtail palms be planted?",
        answer:
          "About 3–5 m apart along a drive, closer for a dense screen and wider for single specimens.",
      },
    ],
  },
  {
    slug: "date-palm",
    category: "palms",
    name: "Date Palm",
    alsoKnownAs: "Khajoor, Phoenix dactylifera",
    urduName: "کھجور",
    title: "Date Palm (Khajoor) Trees for Lahore",
    metaDescription:
      "Date palm (khajoor) trees for Lahore gardens and farmhouses: heat and drought tolerance, size, fruiting and planting with GardenPlus.",
    summary:
      "The date palm (khajoor) is the hardiest palm for Lahore: it handles extreme heat, drought and winter cold, and gives a farmhouse or large garden a bold, formal look.",
    light: "Full sun",
    water: "Deep watering every 1–2 weeks once established",
    size: "10–20 m over many years",
    plantIn: "Spring to monsoon",
    care: [
      "It needs space: the spiny fronds spread wide, so keep it away from paths.",
      "Fruiting needs female trees and pollination, so most garden date palms are planted for looks rather than dates.",
      "Remove dead lower fronds carefully; the spines are sharp.",
    ],
    inTheGarden:
      "Suits farmhouse driveways, large lawns and formal entrances.",
    keywords: ["date palm tree", "khajoor tree", "date palm price in Pakistan"],
    faqs: [
      {
        question: "Will a date palm give fruit in Lahore?",
        answer:
          "Only female trees fruit, and they need pollination and a long hot season. Many date palms in Lahore gardens are grown for their shape rather than fruit.",
      },
    ],
  },
  // Trees
  {
    slug: "neem-tree",
    category: "trees",
    name: "Neem Tree",
    alsoKnownAs: "Neem, Azadirachta indica",
    urduName: "نیم",
    title: "Neem Tree for Lahore Gardens: Planting & Care",
    metaDescription:
      "Neem tree for Lahore: heat and drought tolerance, size, spacing from buildings and planting season, with supply and planting by GardenPlus.",
    summary:
      "Neem is one of the toughest shade trees in Pakistan: evergreen, fast-growing, extremely heat- and drought-tolerant and long-lived.",
    light: "Full sun",
    water: "Regular water for the first two summers; drought-tolerant after",
    size: "12–18 m with a broad crown",
    plantIn: "February to March or July to August",
    care: [
      "Plant at least 5–6 m from the house and boundary walls to give the roots and crown room.",
      "Water deeply every week in the first summer, then reduce.",
      "Formative pruning in the first years gives a clean trunk and a well-shaped crown.",
    ],
    inTheGarden:
      "Shade for lawns, car parks, farmhouses and roadsides; a reliable choice for plantation drives.",
    keywords: ["neem tree", "neem plant", "neem tree in Pakistan"],
    faqs: [
      {
        question: "How far from the house should a neem tree be planted?",
        answer:
          "At least 5–6 m from the house and boundary walls, more for a single tree that you want to grow to full size.",
      },
      {
        question: "Can GardenPlus plant neem trees for a society or farmhouse?",
        answer:
          "Yes. Neem is one of the species we plant in boundary and avenue plantations; see our tree plantation service.",
      },
    ],
  },
  {
    slug: "arjun-tree",
    category: "trees",
    name: "Arjun Tree",
    alsoKnownAs: "Arjun, Terminalia arjuna",
    urduName: "ارجن",
    title: "Arjun Tree for Lahore: Size, Shade & Planting",
    metaDescription:
      "Arjun tree for Lahore parks, avenues and farmhouses: size, shade, water needs and planting season, with supply and planting by GardenPlus.",
    summary:
      "The arjun is a large native tree with a smooth, pale trunk and a wide, shady crown, common along canals and avenues in Punjab.",
    light: "Full sun",
    water: "Regular water when young; likes moist soil",
    size: "15–25 m",
    plantIn: "February to March or the monsoon",
    care: [
      "It becomes very large: plant it in parks, farmhouses and wide avenues, well away from buildings.",
      "It tolerates periodic waterlogging better than many trees, which suits low-lying sites.",
    ],
    inTheGarden:
      "Avenue and park planting, farmhouse boundaries and canal-side sites.",
    keywords: ["arjun tree", "arjun tree in Pakistan"],
    faqs: [
      {
        question: "Is the arjun tree suitable for a house garden?",
        answer:
          "Only a large one. In a typical house garden a neem or a flowering tree such as kachnar is a better fit.",
      },
    ],
  },
  {
    slug: "peepal-tree",
    category: "trees",
    name: "Peepal Tree",
    alsoKnownAs: "Pipal, sacred fig, Ficus religiosa",
    urduName: "پیپل",
    title: "Peepal Tree: Planting Distance & Care in Lahore",
    metaDescription:
      "Peepal tree for Lahore: why it needs space, root spread, shade and planting advice, with supply and planting by GardenPlus.",
    summary:
      "The peepal is a huge, long-lived fig with heart-shaped leaves that rustle in the slightest breeze. It gives deep shade but has powerful roots.",
    light: "Full sun",
    water: "Regular water when young; very tough once established",
    size: "20 m or more",
    plantIn: "February to March or the monsoon",
    care: [
      "Keep it far from buildings, walls, pipes and septic tanks; the roots crack masonry.",
      "Seedlings that sprout in walls and roofs should be removed early.",
    ],
    inTheGarden:
      "Parks, large farmhouses and open grounds, never close to structures.",
    keywords: ["peepal tree", "pipal tree"],
    faqs: [
      {
        question: "Can a peepal tree damage my house?",
        answer:
          "Yes. Its roots can crack foundations, walls and pipes, so plant it only in open ground well away from structures.",
      },
    ],
  },
  {
    slug: "cassia-nodosa",
    category: "trees",
    name: "Cassia Nodosa",
    alsoKnownAs: "Pink cassia, pink shower tree",
    title: "Cassia Nodosa (Pink Cassia) Trees for Lahore",
    metaDescription:
      "Cassia nodosa (pink cassia) for Lahore avenues and gardens: flowering season, size, care and planting, with supply by GardenPlus.",
    summary:
      "Cassia nodosa covers itself in pink and white blossom in late spring and early summer, and is one of the trees behind Lahore's pink avenues.",
    light: "Full sun",
    water: "Regular water when young",
    size: "8–12 m with a spreading crown",
    plantIn: "February to March or the monsoon",
    care: [
      "Flowering is best in full sun.",
      "Formative pruning when young keeps the canopy above head height for roads and lawns.",
      "Protect young trees from frost in their first winters.",
    ],
    inTheGarden:
      "Avenues, society parks, lawns and farmhouse driveways, especially mixed with amaltas for pink and yellow together.",
    keywords: ["cassia nodosa plant", "cassia nodosa tree", "pink cassia"],
    faqs: [
      {
        question: "When does cassia nodosa flower in Lahore?",
        answer:
          "Mainly from April to June, often alongside amaltas, which flowers yellow at the same time.",
      },
    ],
  },
  {
    slug: "gulmohar",
    category: "trees",
    name: "Gulmohar",
    alsoKnownAs: "Gul mohar, flame tree, Delonix regia",
    urduName: "گل مہر",
    title: "Gulmohar Tree (Flame Tree) for Lahore",
    metaDescription:
      "Gulmohar (flame tree) for Lahore: red summer flowers, spreading canopy, frost care and planting distance, with supply by GardenPlus.",
    summary:
      "Gulmohar is the flame tree: a wide, umbrella-shaped canopy covered in scarlet-orange flowers in early summer.",
    light: "Full sun",
    water: "Regular water when young; tolerant later",
    size: "8–12 m, often wider than tall",
    plantIn: "Spring or the monsoon",
    care: [
      "Young trees are frost-sensitive; plant in spring and shelter them in their first winters.",
      "Give it room to spread and keep it clear of paving, which its surface roots can lift.",
    ],
    inTheGarden:
      "A feature tree for large lawns, parks and farmhouses.",
    keywords: ["gulmohar tree", "gulmohar plant", "gul mohar"],
    faqs: [
      {
        question: "When does gulmohar flower in Lahore?",
        answer: "From May to June, at the start of the hot season.",
      },
      {
        question: "What is the price of a gulmohar plant in Pakistan?",
        answer:
          supplyAnswer("gulmohar trees"),
      },
    ],
  },
  {
    slug: "amaltas",
    category: "trees",
    name: "Amaltas",
    alsoKnownAs: "Golden shower, Cassia fistula",
    urduName: "املتاس",
    title: "Amaltas Tree (Golden Shower) for Lahore",
    metaDescription:
      "Amaltas (golden shower) for Lahore gardens and avenues: yellow summer flowers, size, drought tolerance and planting with GardenPlus.",
    summary:
      "Amaltas hangs with long chains of bright yellow flowers from April to June. It is a hardy native tree that handles Lahore's heat with little care.",
    light: "Full sun",
    water: "Regular water when young; drought-tolerant later",
    size: "8–12 m",
    plantIn: "February to March or the monsoon",
    care: [
      "It is tough and adaptable; the main need is full sun.",
      "Long seed pods hang through winter; remove them if you prefer a tidier look.",
    ],
    inTheGarden:
      "Avenues, lawns and parks, especially paired with cassia nodosa or jacaranda.",
    keywords: ["amaltas tree", "amaltas plant", "golden shower tree"],
    faqs: [
      {
        question: "When does amaltas flower?",
        answer: "From April to June in Lahore.",
      },
    ],
  },
  {
    slug: "jacaranda",
    category: "trees",
    name: "Jacaranda",
    alsoKnownAs: "Jacaranda mimosifolia",
    title: "Jacaranda Tree for Lahore Gardens",
    metaDescription:
      "Jacaranda tree for Lahore: purple spring flowers, size, sun and soil, and planting advice, with supply by GardenPlus.",
    summary:
      "Jacaranda carpets the ground with purple-blue flowers in spring and has fine, fern-like leaves that give light, dappled shade.",
    light: "Full sun",
    water: "Regular water when young",
    size: "10–15 m",
    plantIn: "February to March",
    care: [
      "Flowering is best after a dry spell and in full sun.",
      "Young trees need a stake and protection from strong wind.",
    ],
    inTheGarden:
      "A feature tree for lawns, avenues and courtyards with space overhead.",
    keywords: ["jacaranda tree", "jacaranda plant"],
    faqs: [
      {
        question: "When does jacaranda flower in Lahore?",
        answer: "In spring, mainly March to April.",
      },
    ],
  },
  {
    slug: "kachnar",
    category: "trees",
    name: "Kachnar",
    alsoKnownAs: "Orchid tree, Bauhinia variegata",
    urduName: "کچنار",
    title: "Kachnar Tree (Orchid Tree) for Lahore Gardens",
    metaDescription:
      "Kachnar (orchid tree) for Lahore: pink and white spring flowers, compact size for house gardens, care and planting with GardenPlus.",
    summary:
      "Kachnar is a small, graceful tree with orchid-like pink, purple or white flowers in early spring; its flower buds are cooked as a vegetable in Pakistan.",
    light: "Full sun",
    water: "Regular water when young",
    size: "6–10 m",
    plantIn: "February to March or the monsoon",
    care: [
      "Its moderate size makes it one of the best flowering trees for house gardens.",
      "Prune lightly after flowering to keep a neat shape.",
    ],
    inTheGarden:
      "House gardens, courtyards, avenues in societies and school grounds.",
    keywords: ["kachnar tree", "kachnar plant", "orchid tree"],
    faqs: [
      {
        question: "Is kachnar good for a small garden?",
        answer:
          "Yes. It stays smaller than most shade trees and flowers well, making it one of the best trees for a house garden in Lahore.",
      },
      {
        question: "When is the kachnar season in Pakistan?",
        answer:
          "The buds, which are cooked as a vegetable, come at the end of winter, and the tree flowers in early spring. In Lahore that is roughly February to March, and it shifts a little with the weather each year.",
      },
    ],
  },
  {
    slug: "moringa",
    category: "trees",
    name: "Moringa",
    alsoKnownAs: "Sohanjna, drumstick tree, Moringa oleifera",
    urduName: "سوہانجنا",
    title: "Moringa (Sohanjna) Tree: Growing & Care",
    metaDescription:
      "Moringa (sohanjna) for Lahore: fast growth, drought tolerance, pruning for leaves and pods, and supply through GardenPlus.",
    summary:
      "Moringa (sohanjna) grows extremely fast, tolerates heat and drought, and its leaves and pods are eaten across Pakistan.",
    light: "Full sun",
    water: "Moderate; avoid waterlogging",
    size: "6–10 m unless pruned",
    plantIn: "February to April",
    care: [
      "Prune hard each year to keep it low enough to harvest leaves and pods.",
      "The wood is brittle; plant it away from where falling branches could cause harm.",
      "It dislikes waterlogged soil and frost.",
    ],
    inTheGarden:
      "Kitchen gardens, farmhouses and corners where a fast, light-canopy tree is wanted.",
    keywords: ["moringa tree", "moringa plant price in Pakistan", "sohanjna tree"],
    faqs: [
      {
        question: "What is the price of a moringa plant in Pakistan?",
        answer: supplyAnswer("moringa plants"),
      },
      {
        question: "What is the sohanjna tree called in English?",
        answer:
          "Sohanjna is called moringa or the drumstick tree in English. The botanical name is Moringa oleifera.",
      },
    ],
  },
  // Fruit
  {
    slug: "loquat",
    category: "fruit-plants",
    name: "Loquat",
    alsoKnownAs: "Lokaat, Eriobotrya japonica",
    urduName: "لوکاٹ",
    title: "Loquat (Lokaat) Tree in Pakistan: Care & Fruit",
    metaDescription:
      "Loquat (lokaat) tree for Lahore: winter flowering, spring fruit, sun and water needs and planting with GardenPlus.",
    summary:
      "Loquat (lokaat) is an evergreen fruit tree with large leathery leaves. It flowers in winter and ripens sweet orange fruit in spring, and grows well in Lahore.",
    light: "Full sun",
    water: "Regular water, especially while fruit develops",
    size: "5–8 m",
    plantIn: "February to March or the monsoon",
    care: [
      "Grafted plants fruit sooner and true to variety.",
      "Water regularly from flowering to harvest; dry spells shrink the fruit.",
      "It is also an attractive evergreen screen.",
    ],
    inTheGarden:
      "House gardens, kitchen gardens and farmhouse orchards.",
    keywords: ["loquat tree", "loquat plant", "lokaat tree"],
    faqs: [
      {
        question: "When does loquat fruit in Lahore?",
        answer: "Fruit ripens in spring, usually from March to April.",
      },
      {
        question: "What is lokaat called in English?",
        answer:
          "Lokaat is called loquat in English. The botanical name is Eriobotrya japonica.",
      },
    ],
  },
  {
    slug: "mango",
    category: "fruit-plants",
    name: "Mango",
    alsoKnownAs: "Aam, Mangifera indica",
    urduName: "آم",
    title: "Mango Plants for Lahore Gardens: Grafted Trees",
    metaDescription:
      "Mango plants for Lahore gardens: grafted varieties, sun, space, frost protection for young trees and planting with GardenPlus.",
    summary:
      "A mango tree is the fruit tree most Pakistani homeowners want. Grafted plants of Punjab varieties grow well in Lahore with full sun, deep soil and winter protection while young.",
    light: "Full sun",
    water: "Regular deep watering; reduce before flowering",
    size: "8–12 m; smaller if pruned",
    plantIn: "February to March or the monsoon",
    care: [
      "Choose grafted plants; seedlings take many years and may not fruit true.",
      "Protect young trees from frost in their first winters with a cover on cold nights.",
      "Grafted trees usually begin fruiting after three to five years.",
    ],
    inTheGarden:
      "Large house gardens and farmhouse orchards with room for a spreading tree.",
    keywords: ["mango plant", "mango tree for home garden", "alphonso mango plant"],
    faqs: [
      {
        question: "Which mango variety should I plant in Lahore?",
        answer:
          "Grafted plants of the varieties grown in Punjab, such as Chaunsa, Anwar Ratol, Sindhri and Langra, are the safest choices. Ask on WhatsApp for what is available this season.",
      },
      {
        question: "Why is my mango tree not fruiting?",
        answer:
          "The common reasons are age, shade and care before flowering. Grafted trees usually start after three to five years, and trees grown from seed take much longer. A mango needs full sun. Heavy watering or nitrogen feeding just before flowering pushes leaves instead of flowers. Many varieties also crop heavily one year and lightly the next.",
      },
    ],
  },
  {
    slug: "fig-anjeer",
    category: "fruit-plants",
    name: "Fig (Anjeer)",
    alsoKnownAs: "Anjeer, Ficus carica",
    urduName: "انجیر",
    title: "Fig (Anjeer) Plant for Lahore Gardens & Pots",
    metaDescription:
      "Fig (anjeer) plant in Pakistan: when to plant, sun, watering, growing in pots, pruning and fruiting, with supply in Lahore through GardenPlus.",
    summary:
      "The fig (anjeer) is a small, deciduous fruit tree that loves Lahore's dry heat, fruits in summer and grows happily in a large pot on a roof.",
    light: "Full sun",
    water: "Regular in summer; tolerant of dry spells",
    size: "3–6 m; smaller in pots",
    plantIn: "February to March",
    care: [
      "It drops its leaves in winter, which is normal.",
      "Prune in late winter to keep it compact.",
      "Pots need a large container and regular watering in summer.",
    ],
    inTheGarden: "Courtyards, rooftops and kitchen gardens.",
    keywords: ["anjeer tree", "anjeer plant", "fig tree"],
    faqs: [
      {
        question: "Can anjeer be grown in a pot?",
        answer:
          "Yes. A large pot of at least 50 litres in full sun, with regular summer watering, is enough for a productive fig.",
      },
      {
        question: "When should fig (anjeer) trees be planted in Pakistan?",
        answer:
          "February to March, before or just as the new leaves appear. The plant then has spring to root before the summer heat. A fig in a pot can be moved at other times if you keep its root ball intact and water it regularly.",
      },
      {
        question: "What is the price of an anjeer plant (anjeer ka poda) in Pakistan?",
        answer:
          supplyAnswer("fig (anjeer) plants"),
      },
    ],
  },
  {
    slug: "lychee",
    category: "fruit-plants",
    name: "Lychee",
    alsoKnownAs: "Litchi, Litchi chinensis",
    urduName: "لیچی",
    title: "Lychee Plant in Lahore: Can It Fruit?",
    metaDescription:
      "Lychee plant in Lahore: honest advice on heat, frost and water, and how to give it the best chance, with supply through GardenPlus.",
    summary:
      "Lychee is a beautiful evergreen fruit tree, but Lahore's dry heat and winter frost make fruiting uncertain. It can be grown with care.",
    light: "Full sun, with shelter from hot dry winds",
    water: "Consistently moist soil; never let it dry out",
    size: "6–10 m",
    plantIn: "February to March",
    care: [
      "Shelter it from hot westerly winds and frost; a courtyard or a spot near other trees helps.",
      "Mulch heavily and water regularly through summer.",
      "Even healthy trees may fruit irregularly in Lahore's climate.",
    ],
    inTheGarden:
      "A sheltered spot in a large garden or farmhouse, as an ornamental that may also fruit.",
    keywords: ["lychee tree", "litchi plant", "lychee plant"],
    faqs: [
      {
        question: "Will a lychee tree fruit in Lahore?",
        answer:
          "Sometimes, but not reliably. It needs humidity, steady water and protection from frost and hot winds. Treat fruit as a bonus.",
      },
    ],
  },
  {
    slug: "dragon-fruit",
    category: "fruit-plants",
    name: "Dragon Fruit",
    alsoKnownAs: "Pitaya, Hylocereus",
    title: "Dragon Fruit Plant: Growing It in Lahore",
    metaDescription:
      "Dragon fruit plant in Lahore: support posts, summer shade, watering and fruiting season, with supply through GardenPlus.",
    summary:
      "Dragon fruit is a climbing cactus that is increasingly grown in Punjab. On a sturdy post with some summer shade, it fruits from summer into autumn.",
    light: "Full sun with light shade in peak summer",
    water: "Moderate; let the soil dry slightly between waterings",
    size: "Climbs 2–3 m on a post",
    plantIn: "March to April",
    care: [
      "Grow it up a strong post or frame with a ring at the top for the stems to hang over.",
      "Shade cloth during the June heat prevents sunburn on the stems.",
      "Protect it from frost and avoid waterlogged soil.",
    ],
    inTheGarden:
      "Rooftops in large containers, kitchen gardens and farmhouses.",
    keywords: ["dragon fruit plant", "dragon fruit plant price in Pakistan"],
    faqs: [
      {
        question: "What is the price of a dragon fruit plant in Pakistan?",
        answer: supplyAnswer("dragon fruit plants"),
      },
      {
        question: "When does dragon fruit fruit in Lahore?",
        answer:
          "Flowers open at night from early summer, with fruit from summer into autumn on established plants.",
      },
    ],
  },
  // Flowering
  {
    slug: "rose",
    category: "flowering-plants",
    name: "Rose",
    alsoKnownAs: "Gulab, Rosa",
    urduName: "گلاب",
    title: "Rose Plants in Lahore: Planting, Pruning & Care",
    metaDescription:
      "Rose plants for Lahore: when to plant and prune, watering, feeding, pests and what to do when a rose is not flowering, with supply by GardenPlus.",
    summary:
      "Roses (gulab) grow beautifully in Lahore. Pruned after the monsoon, they give their main flush of flowers in February and March and repeat into spring.",
    light: "At least 6 hours of direct sun",
    water: "Deep watering 2–3 times a week in summer",
    size: "Bushes 0.6–1.5 m; climbers 2–4 m",
    plantIn: "October to February",
    care: [
      "Prune in October, after the monsoon, for the main flowering in February and March.",
      "Feed with compost and a balanced rose fertiliser after pruning and again in late winter.",
      "Watch for aphids in spring and black spot in humid weather; good air flow helps.",
      "So-called black roses are very dark red varieties.",
    ],
    inTheGarden:
      "Formal rose beds, borders, climbing roses on arches and pergolas, and pots on sunny terraces.",
    keywords: [
      "rose plant",
      "rose plants in Pakistan",
      "climbing roses",
      "black rose price in Pakistan",
      "gulab plant",
    ],
    faqs: [
      {
        question: "When should roses be pruned in Lahore?",
        answer:
          "In October, after the monsoon. That timing gives the main flush of flowers in February and March.",
      },
      {
        question: "What is the price of rose plants in Pakistan?",
        answer: supplyAnswer("rose plants"),
      },
      {
        question: "Why is my rose plant not flowering?",
        answer:
          "Check four things in order: sun, pruning, feeding and old flowers. Roses need at least 6 hours of direct sun. A bush that was not pruned in October has fewer strong new shoots to flower on in February and March. Too much nitrogen fertiliser gives leaves instead of buds. Faded flowers left on the plant slow the next flush, so cut them off.",
      },
    ],
  },
  {
    slug: "marigold",
    category: "flowering-plants",
    name: "Marigold",
    alsoKnownAs: "Genda, Tagetes",
    urduName: "گیندا",
    title: "Marigold (Genda) Flowers: Growing in Lahore",
    metaDescription:
      "Marigold (genda) for Lahore gardens: winter and summer sowing, care, and using it in borders, with seasonal flower supply from GardenPlus.",
    summary:
      "Marigold (genda) is the easiest bright flower in Pakistan: orange and yellow blooms for months, planted in both winter and summer seasons.",
    light: "Full sun",
    water: "Regular; let the surface dry between waterings",
    size: "20–90 cm depending on type",
    plantIn: "October to November for winter; February to March for summer",
    care: [
      "Remove faded flowers to keep new ones coming.",
      "Taller African marigolds need staking in windy spots.",
      "Avoid wetting the foliage late in the day to prevent fungal problems.",
    ],
    inTheGarden:
      "Borders, seasonal beds, pots and kitchen-garden edges.",
    keywords: ["marigold", "genda flower", "marigold flower"],
    faqs: [
      {
        question: "When should marigold be planted in Lahore?",
        answer:
          "From October to November for winter flowers, and from February to March for a summer display.",
      },
      {
        question: "Gende ke phool ko English mein kya kehte hain?",
        answer:
          "Genda ka phool is called marigold in English. The botanical name is Tagetes.",
      },
    ],
  },
  {
    slug: "hibiscus",
    category: "flowering-plants",
    name: "Hibiscus",
    alsoKnownAs: "Gudhal, China rose, Hibiscus rosa-sinensis",
    urduName: "گڑھل",
    title: "Hibiscus (Gudhal) Plant Care in Lahore",
    metaDescription:
      "Hibiscus (gudhal / China rose) for Lahore: sun, watering, frost care and pests, with supply through GardenPlus plant supply.",
    summary:
      "Hibiscus (gudhal) produces large red, pink, yellow or orange flowers through the warm months and makes a colourful shrub or hedge.",
    light: "Full sun to light shade",
    water: "Regular; keep evenly moist in summer",
    size: "1–2.5 m",
    plantIn: "February to April",
    care: [
      "Protect from frost in December and January; young plants can be killed back.",
      "Check for mealybugs and aphids on new growth.",
      "Prune in late winter to shape and encourage flowering.",
    ],
    inTheGarden:
      "Flowering hedges, borders and large pots on terraces.",
    keywords: ["hibiscus plant", "gudhal plant", "china rose plant"],
    faqs: [
      {
        question: "What is the price of a hibiscus plant in Pakistan?",
        answer: supplyAnswer("hibiscus plants"),
      },
    ],
  },
  // Climbers
  {
    slug: "bougainvillea",
    category: "climbers",
    name: "Bougainvillea",
    alsoKnownAs: "Bougainvillea glabra and hybrids",
    title: "Bougainvillea Plants for Lahore Walls & Arches",
    metaDescription:
      "Bougainvillea for Lahore: full sun, light watering for more flowers, pruning and training on walls and arches, with supply and planting by GardenPlus.",
    summary:
      "Bougainvillea is the toughest flowering climber for Lahore: drought-tolerant, colourful for months in full sun and ideal for boundary walls and arches.",
    light: "Full sun",
    water: "Sparingly once established; slight dryness boosts flowering",
    size: "Climbs 3–6 m; can be kept as a shrub",
    plantIn: "February to April",
    care: [
      "Too much water and fertiliser give leaves instead of flowers.",
      "Prune after each flush to shape and encourage new flowering shoots.",
      "Tie it to wires or a trellis; it does not cling on its own.",
      "Wear gloves: the stems are thorny.",
    ],
    inTheGarden:
      "Boundary walls, gates, arches, pergolas and large pots on rooftops.",
    keywords: ["bougainvillea", "bougainvillea plant", "bougainvillea price in Pakistan"],
    faqs: [
      {
        question: "Why is my bougainvillea not flowering?",
        answer:
          "Usually too much water, too much nitrogen fertiliser or too little sun. Water less, stop feeding for a while and make sure it gets full sun.",
      },
      {
        question: "What is the price of bougainvillea in Pakistan?",
        answer: supplyAnswer("bougainvillea plants"),
      },
    ],
  },
  {
    slug: "raat-ki-rani",
    category: "climbers",
    name: "Raat Ki Rani",
    alsoKnownAs: "Night-blooming jasmine, Cestrum nocturnum",
    urduName: "رات کی رانی",
    title: "Raat Ki Rani Plant: Care & Placement in Lahore",
    metaDescription:
      "Raat ki rani (night-blooming jasmine) for Lahore: fragrance, where to plant it, pruning and safety, with supply through GardenPlus.",
    summary:
      "Raat ki rani fills summer nights with an intense sweet fragrance from small greenish-white flowers. It is a vigorous shrub that can be trained against a wall.",
    light: "Full sun to light shade",
    water: "Regular in summer",
    size: "2–3 m",
    plantIn: "February to April or the monsoon",
    care: [
      "Prune after flowering to keep it compact; it grows fast.",
      "The scent is very strong; some people find it overpowering near bedrooms.",
      "The berries are poisonous, so keep it away from where children play.",
    ],
    inTheGarden:
      "Near a terrace or path where the evening fragrance can be enjoyed.",
    keywords: ["raat ki rani plant", "raat ki rani flower", "night blooming jasmine"],
    faqs: [
      {
        question: "Is raat ki rani poisonous?",
        answer:
          "Its berries and leaves are toxic if eaten, so plant it away from children's play areas and pets.",
      },
    ],
  },
  {
    slug: "motia-jasmine",
    category: "climbers",
    name: "Motia (Jasmine)",
    alsoKnownAs: "Motia, Arabian jasmine, Jasminum sambac",
    urduName: "موتیا",
    title: "Motia (Jasmine) Plant: When to Plant & Care",
    metaDescription:
      "Motia (Arabian jasmine) in Pakistan: when to plant it, sun, watering, pruning and pots, and how to get more flowers, with supply from GardenPlus.",
    summary:
      "Motia is the fragrant white jasmine used in garlands across Pakistan. It flowers through the hot months and grows as a shrub or a light climber.",
    light: "Full sun",
    water: "Regular; keep moist in summer",
    size: "1–2 m",
    plantIn: "February to April",
    care: [
      "Prune lightly after flowering to encourage new flowering shoots.",
      "Feed in spring and summer for more flowers.",
      "Protect from frost in exposed spots.",
    ],
    inTheGarden:
      "Near entrances and seating areas, in pots on terraces and along fences.",
    keywords: ["motia flower", "motia plant", "jasmine plant"],
    faqs: [
      {
        question: "When does motia flower?",
        answer: "From spring through summer, with the heaviest flowering in the hot months.",
      },
      {
        question: "Motiya ka phool in English: what is motia called?",
        answer:
          "Motia, or motiya, is called Arabian jasmine in English. The botanical name is Jasminum sambac. Chambeli is a different jasmine.",
      },
      {
        question: "When should jasmine (motia) be planted in Pakistan?",
        answer:
          "February to April in Lahore and the Punjab plains, once the frost has passed, so the plant roots before the hot months when it flowers most.",
      },
    ],
  },
  // Herbs
  {
    slug: "rosemary",
    category: "herbs",
    name: "Rosemary",
    alsoKnownAs: "Salvia rosmarinus",
    title: "Rosemary Plant in Pakistan: Growing in Lahore",
    metaDescription:
      "Rosemary plant in Pakistan: how to grow it in Lahore's heat and monsoon, soil, pots and watering, with supply through GardenPlus.",
    summary:
      "Rosemary is a fragrant Mediterranean herb that can be grown in Lahore in a pot of sharp, gritty mix, with afternoon shade in summer and shelter from monsoon rain.",
    light: "Full sun in winter and spring; afternoon shade in summer",
    water: "Only when the top of the soil is dry",
    size: "30–90 cm",
    plantIn: "October to February",
    care: [
      "Waterlogged roots are the main killer, especially in July and August.",
      "Use a terracotta pot with a gritty mix of soil and coarse sand.",
      "Harvest sprigs regularly to keep it bushy.",
    ],
    inTheGarden: "Pots on sunny balconies, kitchen gardens and herb beds.",
    keywords: ["rosemary plant", "rosemary plant in Pakistan", "rosemary"],
    faqs: [
      {
        question: "Can rosemary grow in Lahore?",
        answer:
          "Yes, in a pot of free-draining mix with afternoon shade in summer and protection from heavy monsoon rain.",
      },
    ],
  },
  {
    slug: "lavender",
    category: "herbs",
    name: "Lavender",
    alsoKnownAs: "Lavandula",
    title: "Lavender Plant in Pakistan: Honest Lahore Guide",
    metaDescription:
      "Lavender plant in Pakistan: why it struggles in Lahore's monsoon and how to grow it as a winter pot plant, with supply through GardenPlus.",
    summary:
      "Lavender loves cool, dry climates, so Lahore is a challenge. It does best as a winter-to-spring pot plant in full sun and very free-draining mix.",
    light: "Full sun",
    water: "Sparingly; let the mix dry out",
    size: "30–60 cm",
    plantIn: "October to November",
    care: [
      "Humidity and waterlogging in the monsoon often kill it; keep it in a pot you can move under cover.",
      "Use a gritty, alkaline mix and never let it sit in water.",
      "Expect it to perform best from winter into spring.",
    ],
    inTheGarden: "Sunny terrace pots and dry herb beds.",
    keywords: [
      "lavender plant",
      "lavender plant in Pakistan",
      "lavender plant price in Pakistan",
      "lavender plant in urdu",
    ],
    faqs: [
      {
        question: "Does lavender grow in Lahore?",
        answer:
          "It can, but it often struggles through the summer heat and monsoon. Treat it as a winter-to-spring pot plant for the best results.",
      },
      {
        question: "What is the price of a lavender plant in Pakistan?",
        answer: supplyAnswer("lavender plants"),
      },
    ],
  },
  {
    slug: "stevia",
    category: "herbs",
    name: "Stevia",
    alsoKnownAs: "Sweet leaf, Stevia rebaudiana",
    title: "Stevia Plant in Pakistan: Growing Sweet Leaf",
    metaDescription:
      "Stevia (sweet leaf) plant in Pakistan: sun, watering, harvesting leaves and winter care in Lahore, with supply through GardenPlus.",
    summary:
      "Stevia is a small herb whose leaves are intensely sweet. It grows well in pots in Lahore with morning sun and regular water.",
    light: "Morning sun, afternoon shade in summer",
    water: "Keep evenly moist, not soggy",
    size: "30–60 cm",
    plantIn: "February to April",
    care: [
      "Pinch the tips to keep it bushy and harvest leaves before it flowers for the best sweetness.",
      "Protect it from frost; it may die back in winter and regrow in spring.",
    ],
    inTheGarden: "Kitchen gardens and herb pots on balconies.",
    keywords: ["stevia plant", "stevia plant price in Pakistan"],
    faqs: [
      {
        question: "What is the price of a stevia plant in Pakistan?",
        answer: supplyAnswer("stevia plants"),
      },
    ],
  },
];

export const getPlantCategory = (slug: string) =>
  plantCategories.find((category) => category.slug === slug);

export const getPlant = (category: string, slug: string) =>
  plants.find((plant) => plant.category === category && plant.slug === slug);

export const plantsInCategory = (category: string) =>
  category === "outdoor-plants"
    ? plants.filter((plant) =>
        ["palms", "trees", "flowering-plants", "climbers"].includes(
          plant.category,
        ),
      )
    : plants.filter((plant) => plant.category === category);

export const plantPath = (plant: Plant) =>
  `/plants/${plant.category}/${plant.slug}`;
