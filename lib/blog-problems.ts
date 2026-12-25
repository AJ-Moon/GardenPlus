import type { Post } from "@/lib/blog";
import { photos } from "@/lib/site-content";

/**
 * Problem-led guides (SEO 2026-12-25).
 *
 * Each article answers one problem people in Pakistan type into Google that no
 * GardenPlus page covered. Sources: Search Console queries and Google
 * autocomplete (Pakistan), 25 Dec 2026. Plant-health advice follows the
 * references listed on each article.
 */
const articles: Omit<Post, "readTime">[] = [
  {
    slug: "why-is-my-lawn-grass-turning-yellow",
    title: "Why Is My Lawn Grass Turning Yellow? Causes and Fixes",
    excerpt:
      "Yellow lawn grass usually means winter rest, too much water, hungry soil, a blunt mower or a local spill. Here is how to tell which one you have, and what to do.",
    image: photos.lawnCloseUp,
    category: "Lawn Care",
    date: "2026-12-25",
    keywords: ["lawn grass turning yellow", "grass turning yellow in winter", "yellow grass treatment", "grass dying in patches", "urea for lawn grass"],
    relatedServices: ["landscape-maintenance", "irrigation-systems"],
    relatedLinks: [
      { name: "Gardening Services in Lahore", href: "/services/mali-gardener-service-lahore" },
      { name: "Fertilizer & Compost", href: "/services/fertilizer-compost-lahore" },
    ],
    sources: [
      { title: "University of Maryland Extension: Diagnose Lawn Problems", url: "https://extension.umd.edu/resource/diagnose-lawn-problems-maryland" },
      { title: "Missouri Botanical Garden: Iron Chlorosis", url: "https://www.missouribotanicalgarden.org/gardens-gardening/your-garden/help-for-the-home-gardener/advice-tips-resources/insects-pests-and-problems/environmental/iron-chlorosis" },
    ],
    content: [
      { type: "p", text: "Look at the pattern first. If the whole lawn has faded evenly in December or January, it is most likely resting and will green up in spring. If it is yellow in patches, or yellow in the growing season, the cause is usually water, feeding, mowing or something spilled on the grass. Do not add urea until you know which one it is." },
      { type: "h2", text: "Match the pattern to the cause" },
      { type: "ul", items: [
        "Even straw colour across a sunny lawn in winter: normal rest. Bermuda types show it most.",
        "Pale green to yellow all over in summer or autumn: short of nitrogen or iron.",
        "Yellow blades with green veins, newest leaves worst: short of iron, common where soil is alkaline.",
        "Yellow and soft underfoot, with water standing after irrigation: too much water or poor drainage.",
        "Dull, ragged, pale tips a day after mowing: a blunt mower blade, not a disease.",
        "Small dead patches ringed by dark green grass: dog urine.",
        "Orange dust that rubs off on your shoes: rust, a fungus.",
        "Yellow in the shape of a leaf pile, a mat or a parked car: the grass was covered.",
      ] },
      { type: "h2", text: "Yellow grass in winter" },
      { type: "p", text: "Almost every lawn grass sold in Pakistan is a warm-season type. It slows down and loses colour in the cold, then recovers when the weather warms. Clear fallen leaves, cut the watering right back and stay off frosted grass. Do not re-turf a lawn that is only resting. Judge it in March, when growth restarts." },
      { type: "h2", text: "Too much water, or water that cannot drain" },
      { type: "p", text: "Roots sitting in wet soil cannot feed the plant, so an overwatered lawn turns yellow just like a hungry one. Push a screwdriver into the ground the day after watering. If it slides into mud, stop and let the surface dry before the next cycle." },
      { type: "p", text: "Then change the habit. Water deeply and less often, early in the morning. If one corner stays wet while the rest dries, the problem is levels or compacted soil under the grass, and no fertiliser will fix it." },
      { type: "h2", text: "Hungry soil: nitrogen or iron" },
      { type: "p", text: "The two shortages look different. When nitrogen is short, the older, lower leaves fade first and the whole lawn looks pale. When iron is short, the newest leaves turn yellow while their veins stay green." },
      { type: "p", text: "Iron is often present in alkaline soil but locked up, so the grass cannot use it. In that case more nitrogen can make things worse, because it pushes growth that needs still more iron. A soil test settles the question before you spend on fertiliser." },
      { type: "p", text: "If it is nitrogen, feed when the grass is growing, from March onwards, at the rate on the bag. Spread it evenly on dry leaves and water it in. Urea is strong: heavy handfuls or clumps burn the grass and leave the yellow patches you were trying to cure." },
      { type: "h2", text: "Mowing too low, or with a blunt blade" },
      { type: "p", text: "Never take off more than a third of the leaf in one cut. Cutting lower removes the green part and exposes pale stems, so the lawn looks yellow the same day. A blunt blade tears each leaf, and the torn tips dry out and turn brown." },
      { type: "h2", text: "Dead patches: how to repair them" },
      { type: "ul", items: [
        "Remove the cause first: move the pots or parked car, fix the leaking pipe, or water the dog's spot heavily straight away.",
        "Rake out the dead grass and loosen the top 5–8cm of soil.",
        "Work in compost and level the patch with the lawn around it.",
        "Plant plugs or a cut piece of the same grass between March and early autumn, and keep it moist until it grips.",
      ] },
      { type: "p", text: "If a patch gets under three hours of sun, new grass will thin out again. Use shade plants, ground cover or paving there." },
      { type: "h2", text: "When to call someone" },
      { type: "p", text: "Get the lawn looked at if the yellow area spreads from week to week in the growing season, if water stands for hours after rain, or if new turf fails in the same place twice. Those point to disease, drainage or soil, and each needs a different repair." },
      { type: "p", text: "Send GardenPlus a photo of the whole lawn, a close-up of the leaves and your city: WhatsApp +92 300 8450025." },
      { type: "h2", text: "Frequently asked questions" },
      { type: "ul", items: [
        "Is urea good for yellow grass? Only if the lawn is short of nitrogen and growing. It does nothing for a resting winter lawn, and it can worsen yellowing caused by lack of iron or by waterlogging.",
        "Will yellow grass turn green again? Resting or underfed grass will. If the stems and roots are brown, dry and pull out easily, that patch is dead and needs replanting.",
        "How often should I water a yellow lawn? Check the soil rather than the calendar. Water when the surface has dried, and water deeply enough to wet the top 15–20cm.",
      ] },
    ],
  },
  {
    slug: "white-insects-termites-on-plants-pakistan",
    title: "White Insects and Termites (Deemak) on Plants: What to Do",
    excerpt:
      "White cotton on the stems, tiny white flies under the leaves or mud tubes on the trunk? How to tell mealybugs, whiteflies and termites apart, and treat each one safely.",
    image: photos.herbRaisedBeds,
    category: "Plant Care",
    date: "2026-12-25",
    keywords: ["white insects on plants", "mealybug treatment in Pakistan", "deemak ka ilaj plants", "termite treatment for plants", "whitefly on plants"],
    relatedServices: ["landscape-maintenance", "soft-landscaping"],
    relatedLinks: [
      { name: "Gardening Services in Lahore", href: "/services/mali-gardener-service-lahore" },
      { name: "Tree Pruning & Removal", href: "/services/tree-pruning-lahore" },
      { name: "Garden Tools & Plant-Safe Pest Control", href: "/services/garden-accessories-lahore" },
    ],
    sources: [
      { title: "University of California IPM: Mealybugs", url: "https://ipm.ucanr.edu/home-and-landscape/mealybugs/" },
      { title: "University of California IPM: Whiteflies", url: "https://ipm.ucanr.edu/home-and-landscape/whiteflies/" },
      { title: "University of California IPM: Aphids", url: "https://ipm.ucanr.edu/home-and-landscape/aphids/" },
      { title: "University of California IPM: Subterranean and Other Termites", url: "https://ipm.ucanr.edu/home-and-landscape/subterranean-and-other-termites/" },
      { title: "Termite diversity and damage assessment in urban trees from different parks of Lahore (AGRIS)", url: "https://agris.fao.org/search/en/records/65dff1754c5aef494fe6f8c0" },
    ],
    content: [
      { type: "p", text: "White, cottony lumps that stay put are mealybugs. A cloud of tiny white insects that flies up when you touch the plant is whitefly. Mud tubes on a trunk, or soil packed over the bark, mean termites (deemak). Mealybugs and whiteflies can usually be cleared at home. Termites in a tree close to the house need a professional." },
      { type: "h2", text: "Which one do you have?" },
      { type: "ul", items: [
        "Mealybugs: white wax or cotton in leaf joints, under leaves and on stems near the soil. They hardly move. Hibiscus, citrus and houseplants are common targets.",
        "Whiteflies: tiny white-winged insects under the leaves. Leaves turn yellow, look dry and may fall.",
        "Aphids: soft green, yellow or black insects crowded on new shoots. Leaves curl and feel sticky.",
        "Termites: mud tubes or a crust of soil on bark, hollow-sounding wood, and damage that starts in dead or wounded parts.",
      ] },
      { type: "p", text: "Ants running up and down a plant are a clue as well. They feed on the sticky honeydew that mealybugs and aphids leave behind, and they protect those insects from their natural enemies." },
      { type: "h2", text: "How to get rid of mealybugs" },
      { type: "ul", items: [
        "Move the plant away from the others.",
        "Pick or prune off the worst parts and put them in a sealed bag, not on the compost heap.",
        "On houseplants, dab each white lump with cotton dipped in rubbing alcohol of 70% strength or less.",
        "Spray insecticidal soap, horticultural oil or neem oil, following the label, and cover leaf joints and undersides.",
        "Check again every week. The young insects are the easiest stage to kill, so repeat treatments matter.",
      ] },
      { type: "p", text: "If a small, cheap houseplant is covered, throwing it away is often the better choice. It protects the rest of your plants." },
      { type: "h2", text: "How to control whiteflies and aphids" },
      { type: "p", text: "Start with water. A strong jet from the hose, aimed under the leaves, knocks off large numbers of both. Repeat every few days. Remove leaves that are heavily infested, and hang yellow sticky traps near the plant to see whether whitefly numbers are falling." },
      { type: "p", text: "If that is not enough, use insecticidal soap or oil. These work only where they touch the insect. Expect them to reduce whiteflies, not remove every one." },
      { type: "h2", text: "Spray safely" },
      { type: "ul", items: [
        "Test on a few leaves and wait a day before treating the whole plant.",
        "Do not spray a thirsty plant or spray in hot sun. In summer, spray early in the morning.",
        "Avoid homemade mixes with dish soap, which can burn leaves.",
        "Do not spray open flowers. Bees visit them.",
        "On vegetables and herbs, use only a product labelled for food plants, and wait the number of days the label gives before harvest.",
      ] },
      { type: "h2", text: "Termites (deemak) in garden trees and plants" },
      { type: "p", text: "Termites in Lahore's trees are well documented. A study of the city's parks and canal plantations recorded four termite species on living and dead standing trees, with the most damaged trees along the canal. Larger trunks held larger colonies." },
      { type: "ul", items: [
        "Scrape away the mud tubes and see whether they are rebuilt. Fresh tubes mean the colony is active.",
        "Remove dead branches, old stumps, buried wood and scrap timber. That is what draws them in.",
        "Keep soil, mulch and wood piles off the trunk and away from the house wall.",
        "Fix leaking taps and pipes. Damp soil suits termites.",
        "Avoid cutting or knocking the bark with trimmers. Wounds give them a way in.",
      ] },
      { type: "p", text: "Do not pour termite chemicals into the soil yourself, especially near a vegetable bed, a borewell or a water tank. Soil treatments are for a trained applicator using a registered product at the label rate. If mud tubes lead towards the building, call a pest-control company, because the house now matters more than the tree." },
      { type: "h2", text: "Keep them from coming back" },
      { type: "ul", items: [
        "Look over every new plant, under the leaves and at the soil line, before it joins the others.",
        "Go easy on nitrogen fertiliser. Soft new growth attracts sap-sucking insects.",
        "Leave space between plants so air can move and you can see the stems.",
        "Ask the mali to check leaf undersides at every visit. Ten insects are easier to deal with than ten thousand.",
      ] },
      { type: "h2", text: "Need a second opinion?" },
      { type: "p", text: "Send a close-up of the insect and a photo of the whole plant with your city: WhatsApp +92 300 8450025. Pest checks are also part of our regular gardening visits in Lahore." },
      { type: "h2", text: "Frequently asked questions" },
      { type: "ul", items: [
        "What are the white cotton-like insects on my plants? Mealybugs. The white wax protects them, which is why a light spray of water does little.",
        "Does neem oil kill mealybugs? It reduces them when it touches the young insects directly. Cover the undersides and leaf joints, and repeat as the label says.",
        "Paudon mein deemak ka ilaj kya hai? Pehle mitti ki lakeerein aur sookhi lakri hatayein, paani ka rasao theek karein, aur bade darakht ya ghar ke qareeb ho to professional pest control ko bulayein.",
        "Can a tree with termites be saved? Often, if the living wood is sound and the damage is limited to dead parts. A hollow trunk near a house or road should be inspected before the next storm.",
      ] },
    ],
  },
  {
    slug: "hedge-boundary-wall-plants-pakistan",
    title: "Hedge Plants in Pakistan: Names and Best Picks for Boundary Walls",
    excerpt:
      "The hedge and boundary wall plants that work in Lahore and Punjab, with local names, how fast each one grows, how close to plant it and which ones to avoid.",
    image: "/gardenplus-work/garden-seating.jpg",
    category: "Plant Supply",
    date: "2026-12-25",
    keywords: ["hedge plants in Pakistan", "hedge plants names", "boundary wall plants", "privacy plants Pakistan", "fast growing hedge plants Pakistan", "marwa kamni hedge"],
    relatedServices: ["soft-landscaping", "landscape-design"],
    relatedLinks: [
      { name: "Plant Nursery & Delivery in Lahore", href: "/services/plant-supply-lahore" },
      { name: "Climbers and Creepers", href: "/plants/climbers" },
      { name: "Gardening Services in Lahore", href: "/services/mali-gardener-service-lahore" },
    ],
    sources: [
      { title: "Zameen Blog: Give your home some privacy with these plants", url: "https://www.zameen.com/blog/give-your-home-some-privacy-with-these-plants.html" },
      { title: "American University of Beirut Landscape Plants: Clerodendrum inerme", url: "https://landscapeplants.aub.edu.lb/Plants/PlantProfile/cc318f26-20b6-4638-836e-2189b28b6349" },
      { title: "The Express Tribune: Non-native trees threaten local biodiversity", url: "https://tribune.com.pk/story/2599247/non-native-trees-threaten-local-biodiversity" },
    ],
    content: [
      { type: "p", text: "For most homes in Lahore, marwa (kamni) is the best all-round hedge: evergreen, fragrant and easy to keep neat. Choose golden duranta for a low, bright hedge, clerodendrum for a quick dense one, and bamboo or saru for height. Where there is no room for a hedge, let bougainvillea cover the boundary wall instead." },
      { type: "h2", text: "Hedge plants in Pakistan with names" },
      { type: "ul", items: [
        "Marwa or kamni (orange jessamine, Murraya paniculata): glossy evergreen leaves and scented white flowers. Medium to slow growth. Sun or part shade.",
        "Golden duranta (golden dewdrop, Duranta): yellow-green leaves that hold a clipped edge. Fast. Best colour in full sun.",
        "Clerodendrum (Clerodendrum inerme): dense and quick. It takes heat well but not hard frost, and needs regular trimming.",
        "Gudhal (hibiscus): an informal flowering hedge. Do not clip it tightly or you cut off the flowers.",
        "Saru (cypress): narrow and tall for a formal line. Needs sun and soil that drains.",
        "Baans (bamboo): the fastest tall screen. Choose a clumping type, because running types spread under paving.",
      ] },
      { type: "h2", text: "Low, medium or tall: pick the height first" },
      { type: "p", text: "Decide the finished height before you decide the plant. A low edge along a path is about 30–60cm, which suits duranta. A divider you can see over is about 1m. A privacy screen has to reach eye level from the street or the neighbour's window, often 2m or more, so use marwa, clerodendrum, bamboo or saru." },
      { type: "p", text: "Then check the width. A dense hedge needs a bed at least 45–60cm wide, plus space for someone to stand and trim it. In a narrow side passage, a climber on wires takes far less room." },
      { type: "h2", text: "Plants for a boundary wall" },
      { type: "p", text: "Bougainvillea is the toughest cover for a sunny wall, and its thorns discourage anyone climbing over. Rangoon creeper grows quickly and is scented. Give both a wire or trellis from the start, and keep the stems off gutters and electrical fittings." },
      { type: "p", text: "Keep large trees and strong-rooted ficus away from the wall. Damp soil heaped against the brickwork causes trouble as well, so leave a gap and slope the bed away from the wall." },
      { type: "h2", text: "Think twice about these" },
      { type: "ul", items: [
        "Conocarpus: it grows fast, but the Lahore City Biodiversity Action Plan names it among the non-native species that can threaten local vegetation.",
        "Lantana: colourful and tough, but the same report lists it among Lahore's prominent non-native plants.",
        "Running bamboo: it comes up where you do not want it, including the neighbour's lawn.",
      ] },
      { type: "h2", text: "How to plant a hedge" },
      { type: "ul", items: [
        "Plant in February to March or in the monsoon, July to August.",
        "Dig one continuous trench rather than separate holes, and mix compost into the soil.",
        "Space small shrubs such as duranta and marwa about 30–45cm apart, and larger plants wider.",
        "Water deeply two or three times a week in the first summer. A drip line saves a lot of time on a long hedge.",
        "Trim lightly and early. Cutting the tips while plants are young makes the base thick.",
        "Keep the top slightly narrower than the bottom so light reaches the lower leaves.",
      ] },
      { type: "h2", text: "How many plants do you need?" },
      { type: "p", text: "Measure the run in metres and divide by the spacing. A 10m wall planted at 40cm needs about 25 plants. Add a few extra of the same batch, because replacing a gap later with a different size always shows." },
      { type: "p", text: "The price depends on the plant, the size of the bag and how many you need. Send the length of your wall and a photo to WhatsApp +92 300 8450025 and we will suggest a plant and quote for supply, or for planting as well." },
      { type: "h2", text: "Frequently asked questions" },
      { type: "ul", items: [
        "Which is the fastest growing hedge plant in Pakistan? Bamboo is the fastest tall screen. For a clipped hedge, clerodendrum and golden duranta fill in more quickly than marwa.",
        "Which hedge plant needs the least trimming? Marwa, because it grows more slowly than duranta or clerodendrum.",
        "Which hedge plant grows in shade? Marwa copes with part shade. No common hedge stays dense in deep shade.",
        "How often should a hedge be trimmed in Lahore? Every few weeks for fast growers in the warm months, and rarely in winter.",
      ] },
    ],
  },
];

export const problemPosts: Post[] = articles.map((post) => {
  const words = post.content
    .map((block) => (block.type === "ul" ? block.items.join(" ") : block.text))
    .join(" ")
    .split(/\s+/).length;
  return { ...post, readTime: `${Math.max(1, Math.ceil(words / 200))} min read` };
});
