import type { SeoLocation } from "@/lib/seo-locations";

// SEO 2026-11-30: city pages were titled "Landscaping Services <City>", the
// same leading phrase as the two hubs, and Search Console (1–28 Nov, PK)
// showed the Karachi, Rawalpindi, Multan and Islamabad pages taking
// impressions for the generic query "landscaping services" at positions
// 10–46, splitting it with /landscaping-lahore (24) while /landscaping-pakistan
// barely appeared. Only the hubs now say "Landscaping Services"; each city
// page leads with "Landscaping in <City>" and links up to /landscaping-pakistan.
export const pakistanSeoLocations: SeoLocation[] = [
  {
    slug: "islamabad",
    name: "Islamabad",
    scope: "pakistan",
    region: "Islamabad Capital Territory",
    title: "Landscaping in Islamabad: Garden Design & Build",
    h1: "Landscaping in Islamabad",
    metaDescription:
      "Landscape design, development, planting, irrigation, water features and maintenance for homes, offices and larger projects in Islamabad.",
    primaryKeyword: "landscaping Islamabad",
    keywords: [
      "landscaping Islamabad",
      "landscaping services Islamabad",
      "garden design Islamabad",
      "landscape designer Islamabad",
      "lawn maintenance Islamabad",
      "irrigation systems Islamabad",
    ],
    image: "/gardenplus-work/homepage-hero.jpg",
    intro: [
      "Islamabad landscapes range from compact residential gardens to large institutional and commercial grounds. A successful plan needs to connect planting, levels, drainage, irrigation, pathways and outdoor structures from the beginning instead of treating them as separate jobs.",
      "The city's slopes and seasonal rainfall make surface-water movement especially important. Contours, retaining elements, lawn falls and planting beds should direct water safely while keeping useful moisture in the soil for trees and shrubs.",
      "GardenPlus undertakes suitable landscaping projects across Pakistan from its Lahore base. For an Islamabad project, share the site location, drawings and required scope so the team can confirm scheduling, arrange a site visit and prepare a detailed quotation.",
    ],
    popular: [
      "Site visits and 3D landscape design proposals",
      "Residential garden design and development",
      "Commercial and institutional landscaping",
      "Soft landscaping and lawn establishment",
      "Automated sprinkler and drip irrigation",
      "Landscape maintenance planning",
    ],
    considerations: [
      {
        heading: "Slopes and stormwater",
        text: "Levels, pathways, retaining features and planting areas need to work together so intense rain does not wash soil onto paving or leave water trapped beside buildings.",
      },
      {
        heading: "Seasonal temperature change",
        text: "Plant selection should account for both summer heat and cooler winter conditions, with irrigation adjusted by season rather than left on one fixed programme all year.",
      },
      {
        heading: "Mature landscape character",
        text: "Existing trees and the wider green setting are valuable design assets. New layouts should protect useful vegetation and connect new planting to the established landscape.",
      },
    ],
    nearby: [
      "Islamabad Capital Territory",
      "Rawalpindi",
      "DHA Islamabad",
      "Bahria Town Islamabad",
    ],
    faqs: [
      {
        question:
          "Does GardenPlus undertake landscaping projects in Islamabad?",
        answer:
          "GardenPlus undertakes suitable projects across Pakistan. Send the Islamabad site location, approximate area and required services so the team can confirm availability and plan the next step.",
      },
      {
        question:
          "Can design, irrigation and construction be handled together?",
        answer:
          "Yes. The service scope includes landscape design and planning, development, civil works, soft landscaping, irrigation systems, lighting, water features and related garden structures.",
      },
      {
        question: "How is an Islamabad landscaping quotation prepared?",
        answer:
          "The team reviews the site, drawings, access, levels, water source and desired finish before preparing an execution plan and detailed quotation. A BOQ can also be prepared when required.",
      },
    ],
  },
  {
    slug: "rawalpindi",
    name: "Rawalpindi",
    scope: "pakistan",
    region: "Punjab",
    title: "Landscaping in Rawalpindi: Garden Design & Build",
    h1: "Landscaping in Rawalpindi",
    metaDescription:
      "Garden design, landscape development, lawns, planting, irrigation and maintenance planning for residential and commercial projects in Rawalpindi.",
    primaryKeyword: "landscaping Rawalpindi",
    keywords: [
      "landscaping Rawalpindi",
      "landscaping services Rawalpindi",
      "garden design Rawalpindi",
      "landscape company Rawalpindi",
      "lawn maintenance Rawalpindi",
      "irrigation system Rawalpindi",
    ],
    image: "/gardenplus-work/development.jpg",
    intro: [
      "Rawalpindi projects can involve established homes, new housing developments, offices and larger institutional sites. Each needs a landscape plan that matches the available space, water supply, access and the amount of ongoing care the client can support.",
      "Variable ground levels and heavy monsoon rainfall make drainage a first-stage decision. Surface falls, soil preparation, retaining work and irrigation lines should be resolved before lawn or planting is installed.",
      "GardenPlus coordinates landscaping projects across Pakistan from Lahore. Share the Rawalpindi site location and project brief to discuss design, execution, planting, irrigation or maintenance requirements.",
    ],
    popular: [
      "Home and villa garden planning",
      "Landscape levels, drainage and civil works",
      "Lawn installation and soft landscaping",
      "Pergolas, pathways and garden structures",
      "Sprinkler and drip irrigation systems",
      "Commercial grounds development",
    ],
    considerations: [
      {
        heading: "Changing site levels",
        text: "A measured level plan helps avoid steep lawn edges, inaccessible beds and runoff entering buildings or neighbouring properties.",
      },
      {
        heading: "Monsoon drainage",
        text: "Soil profiles, paving falls and drainage routes must be planned for short periods of heavy rain while still retaining enough moisture for planting afterward.",
      },
      {
        heading: "Water pressure and zoning",
        text: "Larger gardens work better when irrigation is divided into manageable zones matched to water pressure and the different needs of lawns, shrubs and trees.",
      },
    ],
    nearby: [
      "Rawalpindi",
      "Islamabad",
      "DHA Islamabad",
      "Bahria Town Rawalpindi",
    ],
    faqs: [
      {
        question: "Can GardenPlus quote a project in Rawalpindi?",
        answer:
          "Yes, subject to the project scope and schedule. Send the site location, approximate size, photographs or drawings and the services required for an initial review.",
      },
      {
        question: "Do you plan drainage before installing the lawn?",
        answer:
          "Yes. Landscape development covers levels, contouring, filling materials and drainage mediums, which should be resolved before lawn and planting work begins.",
      },
      {
        question: "Can GardenPlus prepare a BOQ for a Rawalpindi project?",
        answer:
          "Yes. GardenPlus prepares detailed landscaping BOQs to support accurate project quantities and cost estimates.",
      },
    ],
  },
  {
    slug: "karachi",
    name: "Karachi",
    scope: "pakistan",
    region: "Sindh",
    title: "Landscaping in Karachi: Garden Design & Build",
    h1: "Landscaping in Karachi",
    metaDescription:
      "Landscape design, planting, hardscaping, irrigation, water features and maintenance planning for homes and businesses in Karachi.",
    primaryKeyword: "landscaping Karachi",
    keywords: [
      "landscaping Karachi",
      "landscaping services Karachi",
      "garden design Karachi",
      "landscape designer Karachi",
      "lawn maintenance Karachi",
      "irrigation systems Karachi",
    ],
    image: "/gardenplus-work/soft-landscaping.jpg",
    intro: [
      "Karachi gardens need an especially practical relationship between planting and water. Heat, wind, coastal exposure in parts of the city and variable water quality can quickly expose a design that was selected only for appearance.",
      "Plant palettes, soil conditioning, shade and irrigation should be planned as one system. Drip irrigation can target trees and planting beds, while lawn areas need zoning that reflects sun exposure, water pressure and the intended level of maintenance.",
      "GardenPlus undertakes suitable landscape projects across Pakistan from its Lahore base. Karachi clients can share site details and drawings for design, BOQ, development, irrigation and execution planning.",
    ],
    popular: [
      "Residential and commercial landscape design",
      "Heat-aware soft landscaping and soil conditioning",
      "Water-efficient drip and sprinkler irrigation",
      "Hardscape, pathways and outdoor sitting areas",
      "Water features with circulation and filtration",
      "Landscape maintenance programmes",
    ],
    considerations: [
      {
        heading: "Water efficiency",
        text: "Planting zones, pipe sizes, valves and controls should be designed to use the available supply efficiently and avoid watering paved areas or losing water to runoff.",
      },
      {
        heading: "Heat and wind exposure",
        text: "New planting needs species selection, staking, mulching and establishment care matched to exposed conditions, especially on rooftops and open plots.",
      },
      {
        heading: "Soil and water quality",
        text: "A site review should identify poor drainage, low-organic soil and water-quality constraints before plant quantities are finalised.",
      },
    ],
    nearby: ["Karachi", "DHA Karachi", "Clifton", "Malir"],
    faqs: [
      {
        question: "Does GardenPlus take landscaping projects in Karachi?",
        answer:
          "GardenPlus considers suitable projects across Pakistan. Share the Karachi site location, drawings, area and required services so the team can review logistics and scheduling.",
      },
      {
        question: "Can irrigation be designed for lower water use?",
        answer:
          "Yes. GardenPlus plans sprinkler and drip-irrigation systems with pipelines, valves, controls, pumps, motors and electrical accessories matched to the site.",
      },
      {
        question: "Do you provide landscape design before execution?",
        answer:
          "Yes. Landscape Design & Planning includes site visits, 3D proposals, execution planning and detailed quotations, with the stated one-year service warranty/guarantee.",
      },
    ],
  },
  {
    slug: "faisalabad",
    name: "Faisalabad",
    scope: "pakistan",
    region: "Punjab",
    title: "Landscaping in Faisalabad: Garden Design & Build",
    h1: "Landscaping in Faisalabad",
    metaDescription:
      "Residential, factory and commercial landscaping in Faisalabad, including design, development, planting, irrigation and maintenance planning.",
    primaryKeyword: "landscaping Faisalabad",
    keywords: [
      "landscaping Faisalabad",
      "landscaping services Faisalabad",
      "garden design Faisalabad",
      "commercial landscaping Faisalabad",
      "factory landscaping Faisalabad",
      "lawn maintenance Faisalabad",
    ],
    image: "/gardenplus-work/services-hero.jpg",
    intro: [
      "Faisalabad landscaping often has to work at two scales: private residential gardens and larger factory, office or institutional grounds. Larger sites need clear BOQs, phased execution, irrigation zoning and maintenance access as much as they need an attractive planting plan.",
      "Hot summers, dust and large exposed areas put the emphasis on durable tree structure, correctly prepared soil and efficient watering. Early shade-tree planning can make entrances, parking edges, staff areas and lawns more usable over time.",
      "GardenPlus's supplied completed-project list includes Beacon Impex / Masood Textile Mills in Faisalabad. The company undertakes suitable projects across Pakistan and can review residential, commercial and industrial briefs for the city.",
    ],
    popular: [
      "Factory and commercial grounds landscaping",
      "Residential garden design and execution",
      "Tree planting and large lawn development",
      "Landscape BOQs and phased quotations",
      "Irrigation systems for larger sites",
      "Ongoing landscape maintenance planning",
    ],
    considerations: [
      {
        heading: "Large exposed grounds",
        text: "Shade trees, wind buffering and robust ground-cover choices should establish the landscape structure before high-detail planting is added.",
      },
      {
        heading: "Dust and industrial settings",
        text: "Planting near roads and factories needs accessible wash-down, pruning and replacement routes, with species selected for resilience and manageable upkeep.",
      },
      {
        heading: "Irrigation at scale",
        text: "Large lawns and tree belts need separate zones, correctly sized pipelines and controls so water reaches the full site without uneven pressure.",
      },
    ],
    nearby: ["Faisalabad", "Faisalabad District", "Jaranwala", "Samundri"],
    faqs: [
      {
        question: "Has GardenPlus completed work in Faisalabad?",
        answer:
          "The GardenPlus completed-project list includes Beacon Impex / Masood Textile Mills in Faisalabad. See the portfolio page for the owner-supplied project list.",
      },
      {
        question: "Can factory landscaping be delivered in phases?",
        answer:
          "Yes. Development, services, tree planting, lawns and detail planting can be sequenced around site access, construction activity and budget.",
      },
      {
        question: "Does GardenPlus prepare detailed project quantities?",
        answer:
          "Yes. The Bill of Quantities service provides detailed landscaping quantities to support project and cost estimates.",
      },
    ],
  },
  {
    slug: "multan",
    name: "Multan",
    scope: "pakistan",
    region: "Punjab",
    title: "Landscaping in Multan: Garden Design & Build",
    h1: "Landscaping in Multan",
    metaDescription:
      "Garden design and landscaping in Multan, with heat-aware planting, shade, irrigation, hardscape, water features and maintenance planning.",
    primaryKeyword: "landscaping Multan",
    keywords: [
      "landscaping Multan",
      "landscaping services Multan",
      "garden design Multan",
      "landscape company Multan",
      "irrigation system Multan",
      "lawn maintenance Multan",
    ],
    image: "/gardenplus-work/irrigation.jpg",
    intro: [
      "Multan's long, hot summers make shade and water planning central to landscape design. Trees, shelters, pergolas and irrigation should be positioned early so the garden becomes more comfortable as it matures rather than remaining an exposed decorative lawn.",
      "Soil preparation, organic matter and mulching help planting establish while reducing evaporation. Separate irrigation zones for lawns, shrubs and trees allow each part of the landscape to receive the amount of water it actually needs.",
      "GardenPlus undertakes suitable landscape projects across Pakistan from Lahore. Send the Multan project location, site size and requirements to discuss design, development, planting, irrigation and execution planning.",
    ],
    popular: [
      "Heat-aware garden and landscape design",
      "Shade trees, pergolas and sitting areas",
      "Soil conditioning and soft landscaping",
      "Drip and sprinkler irrigation systems",
      "Pathways, walls and landscape civil works",
      "Water features and landscape lighting",
    ],
    considerations: [
      {
        heading: "Extreme summer heat",
        text: "Plant selection and placement should protect sensitive areas from afternoon sun while building a durable canopy of suitable trees and shrubs.",
      },
      {
        heading: "Evaporation and irrigation",
        text: "Mulch, drip zones and correctly timed irrigation reduce losses and support deeper roots better than frequent light watering.",
      },
      {
        heading: "Usable outdoor shade",
        text: "Pergolas, gazebos and tree shade should be placed around the times and directions from which the outdoor space will actually be used.",
      },
    ],
    nearby: ["Multan", "Multan District", "Shujabad", "Jalalpur Pirwala"],
    faqs: [
      {
        question: "Does GardenPlus provide landscaping services in Multan?",
        answer:
          "GardenPlus considers suitable projects across Pakistan. Share the Multan site details and required scope so availability, logistics and a site visit can be discussed.",
      },
      {
        question: "How can a Multan garden use less water?",
        answer:
          "Start with soil conditioning, suitable plant selection, shade and separate irrigation zones. Drip irrigation is useful for trees and beds, while lawn sprinklers should be limited to the lawn area.",
      },
      {
        question: "Can GardenPlus design pergolas and garden structures?",
        answer:
          "Yes. The service catalogue includes shelters, gazebos, trellises, fencing, railings, pergolas and other garden structures.",
      },
    ],
  },
  {
    slug: "peshawar",
    name: "Peshawar",
    scope: "pakistan",
    region: "Khyber Pakhtunkhwa",
    title: "Landscaping in Peshawar: Garden Design & Build",
    h1: "Landscaping in Peshawar",
    metaDescription:
      "Landscape and garden design in Peshawar, including development, civil works, planting, irrigation, lighting and maintenance planning.",
    primaryKeyword: "landscaping Peshawar",
    keywords: [
      "landscaping Peshawar",
      "landscaping services Peshawar",
      "garden design Peshawar",
      "landscape designer Peshawar",
      "irrigation Peshawar",
      "lawn maintenance Peshawar",
    ],
    image: "/gardenplus-work/garden-structures.jpg",
    intro: [
      "Peshawar gardens have to remain useful through hot summers and cooler winter periods. A balanced landscape combines shade, durable planting, efficient irrigation and hardscape that makes courtyards, entrances and larger grounds comfortable to use.",
      "Trees and major shrubs form the long-term structure, while lawns and seasonal planting require more intensive watering and maintenance. Dividing the site into different care zones keeps the landscape practical after handover.",
      "GardenPlus undertakes suitable projects across Pakistan, coordinated from Lahore. Share the Peshawar site location, drawings and service requirements for an initial project review.",
    ],
    popular: [
      "Home, courtyard and farmhouse landscape design",
      "Tree, lawn and soft-landscape development",
      "Pathways, steps and retaining structures",
      "Pergolas, shelters and outdoor sitting areas",
      "Drip and sprinkler irrigation planning",
      "Landscape maintenance programmes",
    ],
    considerations: [
      {
        heading: "Seasonal extremes",
        text: "Planting should be selected for both hot summer periods and cooler winter weather, with maintenance and irrigation adjusted across the year.",
      },
      {
        heading: "Shade and courtyards",
        text: "Built shade, tree canopies and planting layers can turn exposed paved areas into usable outdoor rooms without blocking movement or drainage.",
      },
      {
        heading: "Long-term maintenance",
        text: "The design should separate high-care lawns and display beds from lower-input tree and shrub areas so upkeep remains realistic.",
      },
    ],
    nearby: [
      "Peshawar",
      "Peshawar District",
      "Hayatabad",
      "University Town Peshawar",
    ],
    faqs: [
      {
        question: "Can GardenPlus plan a landscape project in Peshawar?",
        answer:
          "Yes, subject to project scope and scheduling. Share the location, site size, photographs or drawings and desired services for review.",
      },
      {
        question: "Do you provide both hard and soft landscaping?",
        answer:
          "Yes. GardenPlus handles hard and semi-hard landscaping, civil works, lawns, shrubs, trees, ground covers, soil conditioning and related planting work.",
      },
      {
        question: "Can irrigation be included in the original design?",
        answer:
          "Yes. Planning irrigation before pathways and planting are installed helps coordinate pipelines, valves, controls, pumps and electrical accessories cleanly.",
      },
    ],
  },
  {
    slug: "quetta",
    name: "Quetta",
    scope: "pakistan",
    region: "Balochistan",
    title: "Landscaping in Quetta: Garden Design & Build",
    h1: "Landscaping in Quetta",
    metaDescription:
      "Landscape design and planning for Quetta projects, including water-efficient planting, irrigation, hardscape, lighting and garden structures.",
    primaryKeyword: "landscaping Quetta",
    keywords: [
      "landscaping Quetta",
      "landscaping services Quetta",
      "garden design Quetta",
      "landscape designer Quetta",
      "irrigation systems Quetta",
      "water efficient landscaping Pakistan",
    ],
    image: "/gardenplus-work/hardscape.jpg",
    intro: [
      "Quetta landscape planning needs to start with water, seasonal temperatures and the level of care available after installation. A smaller, well-irrigated planted area can be more successful than a large high-input lawn that cannot be maintained consistently.",
      "Hardscape, shade structures, trees, shrubs and ground covers can be balanced to create useful outdoor space while controlling irrigation demand. Plant selection should account for dry conditions as well as colder winter periods.",
      "GardenPlus considers suitable projects throughout Pakistan from its Lahore base. For work in Quetta, provide the site location, drawings, water source and project scope so feasibility and delivery planning can be reviewed.",
    ],
    popular: [
      "Water-conscious landscape master planning",
      "Drip-irrigated tree and shrub planting",
      "Hardscape, pathways and sitting areas",
      "Pergolas, shelters and garden structures",
      "Landscape lighting and civil works",
      "Detailed landscaping BOQs",
    ],
    considerations: [
      {
        heading: "Water availability",
        text: "The available source, storage, pressure and operating schedule should be confirmed before lawn area or plant quantities are fixed.",
      },
      {
        heading: "Cold and dry conditions",
        text: "Plants and materials should be selected for dry air, strong sun and colder winter periods rather than copied from a milder city palette.",
      },
      {
        heading: "Right-sized planting",
        text: "Concentrating higher-care planting near entrances and sitting areas creates impact while allowing the wider site to use lower-input landscape treatments.",
      },
    ],
    nearby: ["Quetta", "Quetta District", "Quetta Cantonment", "Hanna Valley"],
    faqs: [
      {
        question: "Does GardenPlus consider projects in Quetta?",
        answer:
          "Yes, suitable Pakistan-wide projects can be discussed. Send the site details, water information and required scope so logistics and feasibility can be reviewed.",
      },
      {
        question: "Can a landscape be designed around limited water?",
        answer:
          "Yes. The planted area, soil preparation, mulch, shade, species mix and irrigation zones can all be planned around the available supply.",
      },
      {
        question:
          "Can GardenPlus provide design and BOQ without full execution?",
        answer:
          "The service catalogue includes landscape design and planning as well as detailed BOQ preparation. Contact the team to define the required deliverables.",
      },
    ],
  },
  {
    slug: "sialkot",
    name: "Sialkot",
    scope: "pakistan",
    region: "Punjab",
    title: "Landscaping in Sialkot: Garden Design & Build",
    h1: "Landscaping in Sialkot",
    metaDescription:
      "Home, factory and commercial landscaping in Sialkot, including design, development, civil works, planting, irrigation and maintenance.",
    primaryKeyword: "landscaping Sialkot",
    keywords: [
      "landscaping Sialkot",
      "landscaping services Sialkot",
      "garden design Sialkot",
      "factory landscaping Sialkot",
      "commercial landscaping Sialkot",
      "lawn maintenance Sialkot",
    ],
    image: "/gardenplus-work/fountain-garden.jpg",
    intro: [
      "Sialkot projects include private homes as well as factories, offices and commercial premises. The landscape needs clear circulation, drainage, durable entrance planting and an irrigation plan that can be maintained by the site team.",
      "Seasonal rain makes level planning and drainage important, particularly around large lawns, paved approaches and boundary planting. Soil preparation should be completed before planting so water can move through the root zone instead of sitting at the surface.",
      "GardenPlus's owner-supplied completed-project list includes Blue Horizon Factory Residence of Mr. Abid Qureshi & Ahsan Q. in Sialkot. New project enquiries can cover design, development, construction, planting, irrigation and maintenance planning.",
    ],
    popular: [
      "Factory entrances and commercial grounds",
      "Residential garden design and development",
      "Drainage, levels and landscape civil works",
      "Lawn, trees and soft landscaping",
      "Automated irrigation systems",
      "Scheduled landscape maintenance",
    ],
    considerations: [
      {
        heading: "Rainfall and drainage",
        text: "Lawns, paths and planted edges need deliberate falls and outlets so water does not collect beside buildings or damage finished surfaces.",
      },
      {
        heading: "Commercial presentation",
        text: "Factory and office landscapes work best when entrances and visitor routes receive the highest-detail planting while service areas remain durable and simple to maintain.",
      },
      {
        heading: "Maintenance access",
        text: "Mowing routes, irrigation valves, pruning access and replacement planting should remain reachable after the landscape matures.",
      },
    ],
    nearby: ["Sialkot", "Sialkot District", "Daska", "Sambrial"],
    faqs: [
      {
        question: "Has GardenPlus completed landscaping work in Sialkot?",
        answer:
          "The completed-project list includes Blue Horizon Factory Residence of Mr. Abid Qureshi & Ahsan Q. in Sialkot. The portfolio page contains the full owner-supplied list.",
      },
      {
        question:
          "Can GardenPlus handle factory grounds and a residence together?",
        answer:
          "The service scope covers homes, businesses and larger sites. Each area can be planned to its own level of finish, access and maintenance need within one coordinated scheme.",
      },
      {
        question: "Is ongoing landscape maintenance available?",
        answer:
          "Landscape Maintenance is part of the GardenPlus service catalogue. Visit frequency and availability depend on the location, project size and required scope.",
      },
    ],
  },
  {
    slug: "gujranwala",
    name: "Gujranwala",
    scope: "pakistan",
    region: "Punjab",
    title: "Landscaping in Gujranwala: Garden Design & Build",
    h1: "Landscaping in Gujranwala",
    metaDescription:
      "Garden and commercial landscaping in Gujranwala, including design, development, civil works, lawns, planting, irrigation and maintenance planning.",
    primaryKeyword: "landscaping Gujranwala",
    keywords: [
      "landscaping Gujranwala",
      "landscaping services Gujranwala",
      "garden design Gujranwala",
      "commercial landscaping Gujranwala",
      "irrigation systems Gujranwala",
      "lawn maintenance Gujranwala",
    ],
    image: "/gardenplus-work/garden-seating.jpg",
    intro: [
      "Gujranwala landscapes may serve homes, factories, offices and commercial sites, each with different circulation and maintenance needs. A coordinated plan sets the levels, hardscape, irrigation and tree structure before the visual detail is added.",
      "Heat, dust and monsoon rain all affect performance. Durable boundary planting, shade trees, well-prepared lawn soil and accessible irrigation zones help the landscape remain presentable without creating an unrealistic maintenance burden.",
      "GardenPlus undertakes suitable projects across Pakistan from Lahore. Share the Gujranwala location, site size and required services for an initial design or execution discussion.",
    ],
    popular: [
      "Residential gardens and outdoor sitting areas",
      "Factory and office entrance landscaping",
      "Landscape development and civil works",
      "Lawn, tree and shrub installation",
      "Drip and sprinkler irrigation",
      "Landscape BOQ and maintenance planning",
    ],
    considerations: [
      {
        heading: "Heat and dust",
        text: "Tree canopy, resilient planting and practical maintenance access help protect entrances and outdoor areas in exposed urban and industrial settings.",
      },
      {
        heading: "Monsoon water movement",
        text: "Paving, steps, lawns and planting beds should be graded together so heavy rain can leave the site without eroding soil or flooding entrances.",
      },
      {
        heading: "Mixed-use sites",
        text: "Visitor areas can carry higher-detail planting while service edges use robust trees, shrubs and ground covers that tolerate regular activity.",
      },
    ],
    nearby: ["Gujranwala", "Gujranwala District", "Wazirabad", "Kamoke"],
    faqs: [
      {
        question: "Can GardenPlus quote landscaping in Gujranwala?",
        answer:
          "Yes, subject to project scope and scheduling. Send the site location, size, drawings or photographs and the services required for review.",
      },
      {
        question: "Do you handle landscape civil works?",
        answer:
          "Yes. The service includes pathways, steps, retaining and boundary walls, arches, pergolas, water bodies, shelters, sit-outs, gates and related structures.",
      },
      {
        question: "Can the work be planned in phases?",
        answer:
          "Yes. Levels, drainage, irrigation and major structures can be completed first, followed by trees, lawns and detail planting as the site becomes ready.",
      },
    ],
  },
  {
    slug: "sheikhupura",
    name: "Sheikhupura",
    scope: "pakistan",
    region: "Punjab",
    title: "Landscaping in Sheikhupura: Garden Design & Build",
    h1: "Landscaping in Sheikhupura",
    metaDescription:
      "Industrial, commercial and residential landscaping in Sheikhupura, including design, development, planting, irrigation and maintenance.",
    primaryKeyword: "landscaping Sheikhupura",
    keywords: [
      "landscaping Sheikhupura",
      "landscaping services Sheikhupura",
      "factory landscaping Sheikhupura",
      "industrial landscaping Sheikhupura",
      "garden design Sheikhupura",
      "lawn maintenance Sheikhupura",
    ],
    image: "/gardenplus-work/civil-works.jpg",
    intro: [
      "Sheikhupura landscaping can involve industrial sites, power facilities, offices, housing and private residences. Large operational sites need planting that improves entrances and staff areas while respecting access, utilities, safety and long-term maintenance routes.",
      "Development work should resolve levels, drainage, filling materials and irrigation before lawns and planting are installed. On exposed sites, early tree and boundary planting builds the long-term structure while detailed areas can be delivered in stages.",
      "GardenPlus's completed-project list includes Sapphire Electric's 234 MW Power Plant in Sheikhupura. The company can review new industrial, commercial and residential landscaping briefs in the district.",
    ],
    popular: [
      "Industrial and power-site landscaping",
      "Factory entrances and office grounds",
      "Landscape levels, drainage and development",
      "Tree belts, lawns and soft landscaping",
      "Irrigation infrastructure and controls",
      "BOQs and phased execution planning",
    ],
    considerations: [
      {
        heading: "Operational access",
        text: "Planting, paths and irrigation components must stay clear of service routes, utilities, security sightlines and areas needed for ongoing operations.",
      },
      {
        heading: "Exposed large sites",
        text: "Tree belts and robust structural planting should be established early, with irrigation and maintenance access designed for the full mature landscape.",
      },
      {
        heading: "Phased delivery",
        text: "Development, irrigation and tree planting can precede lawns and detail areas so landscaping follows the construction and commissioning programme.",
      },
    ],
    nearby: ["Sheikhupura", "Sheikhupura District", "Muridke", "Ferozewala"],
    faqs: [
      {
        question: "Has GardenPlus completed work in Sheikhupura?",
        answer:
          "The completed-project list includes Sapphire Electric — 234 MW Power Plant, Sheikhupura. See the portfolio for the full owner-supplied project list.",
      },
      {
        question: "Can GardenPlus landscape an operating industrial site?",
        answer:
          "The design and execution plan can be coordinated around access, utilities, safety requirements and project phasing. Site-specific requirements are reviewed before quotation.",
      },
      {
        question: "Do you provide maintenance after development?",
        answer:
          "Landscape Maintenance covers plants, lawns, water bodies, irrigation equipment, pest control, fertilisation and general upkeep. Scheduling depends on the site and required scope.",
      },
    ],
  },
];

export const pakistanSeoLocationLinks = pakistanSeoLocations.map(
  (location) => ({
    name: location.name,
    region: location.region ?? "Pakistan",
    href: `/landscaping/${location.slug}`,
  }),
);
