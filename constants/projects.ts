import type { Project } from "@/lib/project-types";

export const projects: Project[] = [
  {
    id: "project-recent-creations",
    slug: "recent-creations",
    title: "Recent Creations",
    shortDescription: "A storefront and operations workspace for a handmade children’s-products business.",
    longDescription: "Recent Creations combines a customer-facing catalog with internal product, category, and order-management views for a handmade children’s-products business.",
    projectType: "Commerce platform",
    status: "Shipped",
    technologies: [],
    categories: ["Commerce", "Operations"],
    highlights: [],
    thumbnail: { src: "/projects/recent-creations/storefront-home.png", alt: "Recent Creations customer storefront showing handmade children’s products" },
    featured: true,
    order: 1,
    content: [
      { type: "narrative", eyebrow: "The challenge", title: "A real problem, clarified.", content: "Recent Creations needed a clear way to present made-to-order products to customers while giving the business a separate place to manage products, categories, and orders." },
      { type: "narrative", eyebrow: "The solution", title: "A deliberate path forward.", content: "The project provides two focused surfaces: a customer storefront for collection browsing, catalog filtering, and cart review; and an operations workspace for product, category, and order management." },
      { type: "engineering-highlights", items: [
        { icon: "architecture", title: "Focused product surfaces", description: "Customer browsing and business operations are presented as distinct interfaces, each organized around its own tasks." },
        { icon: "maintainability", title: "Structured catalog views", description: "Products, categories, stock, publication status, and order data are shown in dedicated management views." },
        { icon: "scalability", title: "Operational visibility", description: "Order status, payment status, totals, and customer details are visible together in the order board." },
      ] },
      { type: "technical-challenges", items: [
        { problem: "Help customers browse a varied catalog without losing the handmade character of the brand.", approach: "Organized the storefront around collections, category navigation, product search, and sorting controls.", outcome: "Customers can move from curated collections to a searchable catalog and cart review flow." },
        { problem: "Make routine catalog updates visible to the business.", approach: "Provided product and category management views with search, status, category, stock, ordering, and featured-state information.", outcome: "Catalog information is surfaced in a single operational interface instead of being hidden in the storefront." },
        { problem: "Keep order fulfillment information easy to scan.", approach: "Built an orders board that combines customer details, order totals, production status, payment status, and filters.", outcome: "The current state of each order is visible from the board without opening a separate view first." },
      ] },
      { type: "features", items: [
        { icon: "workflow", title: "Customer storefront", description: "A homepage and curated collection views introduce the product range and guide customers toward browsing." },
        { icon: "insight", title: "Catalog discovery", description: "Category navigation, product search, filtering, and sorting support exploration across the catalog." },
        { icon: "system", title: "Cart review", description: "A side-panel cart shows selected items, quantities, subtotals, and product personalization details." },
        { icon: "quality", title: "Business operations", description: "Dedicated views support products, categories, and orders, including product status, stock, and fulfillment states." },
      ] },
      { type: "gallery", screenshots: [
        { src: "/projects/recent-creations/storefront-home.png", alt: "Recent Creations storefront home page" },
        { src: "/projects/recent-creations/collections.png", alt: "Recent Creations curated collections page" },
        { src: "/projects/recent-creations/value-proposition.png", alt: "Recent Creations product quality and customization section" },
        { src: "/projects/recent-creations/catalog.png", alt: "Recent Creations catalog with category navigation, search, and sorting" },
        { src: "/projects/recent-creations/cart.png", alt: "Recent Creations shopping cart drawer" },
        { src: "/projects/recent-creations/admin-products.png", alt: "Recent Creations admin products management screen" },
        { src: "/projects/recent-creations/admin-categories.png", alt: "Recent Creations admin categories management screen" },
        { src: "/projects/recent-creations/admin-orders.png", alt: "Recent Creations admin orders board" },
      ] },
      { type: "results", metrics: [
        { label: "Customer experience", value: "Storefront", description: "Home, collections, catalog browsing, and cart review are implemented." },
        { label: "Catalog operations", value: "Products", description: "Products can be viewed with category, stock, status, and pricing information." },
        { label: "Category control", value: "Categories", description: "Category order, active state, and featured state are represented in the admin view." },
        { label: "Order visibility", value: "Orders", description: "Order, payment, and fulfillment statuses are visible in the operations board." },
      ] },
      { type: "lessons", lessons: [
        "Keeping storefront and operations workflows separate avoids forcing business-management concerns into the customer journey.",
        "Catalog and order states need to be readable at a glance when the business is managing physical, made-to-order products.",
        "A consistent visual system across customer and admin interfaces makes different workflows feel part of the same product."], },
    ],
  },
  {
    id: "project-detectme",
    slug: "detectme",
    title: "DetectMe",
    shortDescription: "A handheld acoustic detection device for identifying pseudostem weevil infestation in banana and plantain crops.",
    longDescription: "DetectMe combines microphone-captured audio, signal processing, and on-device machine learning to detect hidden pseudostem weevil activity on Raspberry Pi hardware.",
    projectType: "Embedded ML device",
    status: "Shipped",
    year: 2026,
    technologies: ["Python", "Random Forest", "MFCC", "Raspberry Pi"],
    categories: ["Embedded systems", "Machine learning", "Agricultural monitoring"],
    highlights: [],
    github: "https://github.com/kenzsalih/DetectME",
    featured: true,
    order: 2,
    content: [
      { type: "narrative", eyebrow: "The challenge", title: "Early detection, before visible damage.", content: "Pseudostem weevil activity occurs inside banana and plantain stems, where visual inspection can be too late. Existing detection methods can be slow, labor-intensive, or dependent on specialist knowledge." },
      { type: "narrative", eyebrow: "The solution", title: "Acoustic sensing at the edge.", content: "DetectMe uses a microphone to capture internal acoustic activity, processes the audio on Raspberry Pi hardware, and classifies weevil presence with MFCC features and a Random Forest model. LED indicators provide a direct result in the field." },
      { type: "engineering-highlights", items: [
        { icon: "architecture", title: "Layered detection pipeline", description: "Sensing, preprocessing, feature extraction, classification, and feedback are separated into clear stages." },
        { icon: "performance", title: "Edge-friendly inference", description: "MFCC features and the final Random Forest model keep the detection pipeline suited to Raspberry Pi hardware." },
        { icon: "scalability", title: "Local field operation", description: "Inference runs on the device, avoiding a continuous internet dependency during field use." },
        { icon: "accessibility", title: "Farmer-facing feedback", description: "LED indicators provide a simple result without requiring a technical interface." },
      ] },
      { type: "features", items: [
        { icon: "workflow", title: "Acoustic acquisition", description: "A microphone captures audio from banana and plantain pseudostems for analysis." },
        { icon: "insight", title: "Signal preprocessing", description: "Filtering, noise reduction, normalization, and segmentation prepare field audio for feature extraction." },
        { icon: "system", title: "On-device classification", description: "MFCC features are evaluated by the trained Random Forest model on Raspberry Pi hardware." },
        { icon: "quality", title: "Immediate LED output", description: "LED indicators communicate the detection result for practical field use." },
      ] },
      { type: "technical-challenges", items: [
        { problem: "Weevil activity is hidden inside pseudostems and cannot be reliably identified from visible damage alone.", approach: "Used acoustic sensing to capture the pest’s feeding sounds from within the plant stem.", outcome: "The device targets earlier detection of hidden infestation activity." },
        { problem: "Field recordings contain background noise that can obscure short chewing sounds.", approach: "Applied bandpass filtering, noise reduction, normalization, segmentation, and MFCC feature extraction.", outcome: "The classifier receives processed, smaller audio windows rather than raw field recordings." },
        { problem: "Embedded hardware has limited compute and must remain portable for field work.", approach: "Used Raspberry Pi hardware with a lightweight Random Forest model for local inference and LED feedback.", outcome: "The system was deployed for real-time or near-real-time Raspberry Pi field testing." },
      ] },
      { type: "technology-groups", groups: [
        { label: "Detection pipeline", technologies: ["Python", "Librosa", "NumPy", "SciPy", "pydub", "soundfile", "noisereduce"] },
        { label: "Machine learning", technologies: ["scikit-learn", "Random Forest", "MFCC", "joblib"] },
        { label: "Hardware", technologies: ["Raspberry Pi 3 Model B", "INMP441 digital MEMS microphone", "I2S", "LEDs", "RPi.GPIO"] },
        { label: "Deployment", technologies: ["Raspberry Pi edge inference", "Field testing"] },
      ] },
      { type: "results", metrics: [
        { label: "Model evaluation", value: "~98%", description: "Accuracy reported for the Random Forest evaluation in the main project report." },
        { label: "Detection pipeline", value: "End-to-end", description: "Audio acquisition, preprocessing, feature extraction, classification, and feedback were implemented." },
        { label: "Deployment", value: "Edge", description: "The system was deployed and tested on Raspberry Pi for field or real-time operation." },
        { label: "Feedback", value: "LED", description: "The detection result is communicated with simple visual indicators." },
      ] },
      { type: "lessons", lessons: [
        "For resource-constrained hardware, a lightweight feature-and-classifier pipeline can be a better fit than a heavier deep-learning model.",
        "In agricultural audio, preprocessing decisions are central to the system because target sounds are brief and field recordings are noisy.",
        "The phase-1 TensorFlow Lite direction and later Random Forest implementation made it important to document model and hardware trade-offs clearly."], },
    ],
  },
  {
    id: "project-epic-games-portal",
    slug: "epic-games-portal",
    title: "Epic Games Portal",
    shortDescription: "A browser-based JavaScript portal for intentionally pointless, procedural mini-games.",
    longDescription: "Epic Games Portal hosts experimental browser games created for a Useless Project competition, including a procedural maze game and a shooter where projectile accuracy is intentionally sabotaged.",
    projectType: "Browser game portal",
    status: "In progress",
    technologies: ["HTML5", "CSS3", "JavaScript", "HTML5 Canvas"],
    categories: ["Game development", "Creative coding", "Web application"],
    highlights: [],
    thumbnail: { src: "/projects/epic-games-portal/portal-placeholder.svg", alt: "Temporary interface preview for Epic Games Portal" },
    featured: false,
    order: 3,
    content: [
      { type: "narrative", eyebrow: "The brief", title: "A competition prompt without a practical goal.", content: "The project needed to turn a deliberately useless-game competition prompt into browser experiences that were still interactive, understandable, and worth replaying." },
      { type: "features", items: [
        { icon: "workflow", title: "Multi-game portal", description: "A browser-based entry point groups multiple humorous game concepts in one project." },
        { icon: "insight", title: "Procedural maze rounds", description: "Maze layouts, exits, timers, and round regeneration introduce a different game state each session." },
        { icon: "system", title: "0% Accuracy Shooter", description: "Randomized bullet directions intentionally undermine aiming and define the game’s core joke." },
        { icon: "quality", title: "Keyboard HUD interaction", description: "Keyboard movement, timer feedback, and a win counter support the maze’s playable loop." },
      ] },
      { type: "narrative", eyebrow: "Implementation", title: "Browser-native by design.", content: "A lightweight HTML, CSS, and JavaScript portal hosts separate mini-game concepts. The maze uses procedural generation and round state, while the shooter makes randomized projectile behavior part of the game’s premise." },
      { type: "engineering-highlights", items: [
        { icon: "architecture", title: "Client-side portal", description: "Multiple game concepts are organized in one browser application with no backend or database dependency." },
        { icon: "performance", title: "Lightweight rendering", description: "The initial implementation uses browser-native HTML5 Canvas and small maze sizes for local execution." },
        { icon: "maintainability", title: "Iterative rendering path", description: "The project moved from colored rectangles toward image-based assets while evaluating a Three.js graphical upgrade." },
      ] },
      { type: "technical-challenges", items: [
        { problem: "The original maze concept could never be completed because the exit moved away from the player.", approach: "Redesigned each round around one legitimate exit, multiple fake exits, and maze regeneration after a win or timeout.", outcome: "The maze remains intentionally uncertain while allowing players to complete a round." },
        { problem: "The first block-based maze graphics were too limited for the intended visual direction.", approach: "Explored higher-resolution textures, lighting, and a transition from Canvas toward Three.js rendering.", outcome: "The rendering direction expanded beyond the initial colored-rectangle implementation, though the Three.js work remains exploratory." },
        { problem: "The early Three.js migration produced a black screen instead of rendered textures.", approach: "Traced the issue to placeholder Base64 strings and identified the need for real wall, floor, and exit image assets.", outcome: "The investigation clarified the texture-loading and asset-organization requirements for the next rendering iteration." },
      ] },
      { type: "gallery", screenshots: [
        { src: "/projects/epic-games-portal/portal-placeholder.svg", alt: "Temporary portal preview for Epic Games Portal" },
        { src: "/projects/epic-games-portal/maze-placeholder.svg", alt: "Temporary maze-game preview for Epic Games Portal" },
        { src: "/projects/epic-games-portal/shooter-placeholder.svg", alt: "Temporary shooter-game preview for Epic Games Portal" },
      ] },
      { type: "technology-groups", groups: [
        { label: "Frontend", technologies: ["HTML5", "CSS3", "JavaScript"] },
        { label: "Rendering", technologies: ["HTML5 Canvas", "Three.js (explored)"] },
        { label: "Development", technologies: ["Visual Studio Code", "Live Server"] },
        { label: "Runtime", technologies: ["Browser", "Local execution"] },
      ] },
      { type: "results", metrics: [
        { label: "Portal", value: "Multiple games", description: "The browser application hosts more than one game concept." },
        { label: "Maze game", value: "Playable", description: "The procedural maze evolved from intentionally impossible to randomly winnable." },
        { label: "Shooter", value: "Prototyped", description: "A second game applies randomized projectile behavior as its central mechanic." },
        { label: "Rendering", value: "Explored", description: "Canvas rendering was implemented and a Three.js upgrade path was investigated." },
      ] },
      { type: "lessons", lessons: [
        "A joke mechanic still needs clear player feedback and a stable game loop to remain engaging.",
        "Procedural content needs explicit state rules so randomness increases replayability without making outcomes arbitrary.",
        "Moving from primitive Canvas shapes to textured Three.js scenes makes asset loading and validation part of the rendering architecture."], },
    ],
  },
];

export function getProjects(): Project[] {
  return [...projects].sort((first, second) => Number(second.featured) - Number(first.featured) || first.order - second.order);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
