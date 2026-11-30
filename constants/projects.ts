import type { Project } from "@/lib/project-types";

export const projects: Project[] = [
  {
    id: "project-hamilton-textiles",
    slug: "hamilton-textiles",
    title: "Hamilton Textiles",
    shortDescription: "An online fabric shop and owner app for a textile store in Riffa, Bahrain, selling by the metre in English and Arabic.",
    longDescription: "Hamilton Textiles takes a neighbourhood fabric shop online: a storefront where customers buy fabric cut to length, in English or Arabic, and an installable app the owner uses to run stock, orders and customers from their phone.",
    projectType: "Commerce & operations system",
    status: "Live",
    year: 2026,
    technologies: ["Next.js", "Supabase", "TypeScript", "next-intl", "Tap Payments", "Tailwind CSS"],
    categories: ["Commerce", "Operations"],
    highlights: [],
    thumbnail: { src: "/projects/hamilton-textiles/storefront-home.png", alt: "Hamilton Textiles storefront with hanging fabric swatches" },
    liveDemo: "https://hamilton-textiles.com",
    note: "Launching soon: card and BenefitPay payments are waiting on Tap Payments approval, and the catalogue shows sample fabrics until the shop uploads its own stock.",
    featured: true,
    order: 0,
    content: [
      { type: "narrative", eyebrow: "The shop", title: "A fabric counter, moved online.", content: "Hamilton Textiles is a fabric shop in Riffa that sells abaya crepes, thobe cottons, silks and linens, all cut to the length a customer asks for. The owner wanted to sell beyond the shop floor without hiring staff or learning complicated software, so the job was two products that share one database: a storefront for customers, and a pocket-sized back office for the owner." },
      { type: "technical-challenges", title: "Three rules the shop already had.", items: [
        { problem: "Fabric is sold by the metre, not by the item.", approach: "Modelled every material with a minimum order, a cutting step (0.5 m) and stock held in metres, with a movement log for every restock and sale.", outcome: "The cart, checkout, stock levels and shipping all work in metres, so the shop's real rules hold everywhere." },
        { problem: "Customers read English and Arabic, and buy from across the Gulf and beyond.", approach: "Built the storefront with next-intl and full right-to-left layouts, stored prices as whole fils, and showed other currencies at live rates refreshed every 12 hours.", outcome: "Prices never drift from rounding, and an Arabic visitor gets a mirrored layout, not a translated afterthought." },
        { problem: "Shipping fabric costs depend on weight, not price.", approach: "Priced delivery by destination zone and total metres in banded steps, with anything larger handed off to WhatsApp for a quote.", outcome: "Bahrain orders get simple next-day delivery, and international orders never get an impossible fixed fee." },
      ] },
      { type: "gallery", screenshots: [
        { src: "/projects/hamilton-textiles/storefront-home.png", alt: "Hamilton Textiles storefront home page in English" },
        { src: "/projects/hamilton-textiles/storefront-arabic.png", alt: "Hamilton Textiles storefront home page in Arabic with a right-to-left layout" },
        { src: "/projects/hamilton-textiles/fabric.png", alt: "Fabric page with length selector and per-metre pricing" },
        { src: "/projects/hamilton-textiles/admin-app.png", alt: "Owner app on phones: sales dashboard, orders to pack, and fabric stock" },
      ] },
      { type: "narrative", eyebrow: "The owner's side", title: "Run the shop from a phone.", content: "The admin is an installable web app built mobile-first for one person. It opens on today's sales and what needs cutting and packing, moves orders through To pack, Packed, Out and Delivered, and keeps fabrics, stock alerts, customers and promo codes a tap away. Sign-in, password reset and row-level security in Supabase keep it locked to the owner." },
      { type: "technology-groups", groups: [
        { label: "Storefront", technologies: ["Next.js App Router", "TypeScript", "Tailwind CSS", "next-intl (EN / AR, RTL)"] },
        { label: "Data & auth", technologies: ["Supabase Postgres", "Row-level security", "Supabase Auth"] },
        { label: "Payments & email", technologies: ["Tap Payments (BenefitPay, cards)", "Payment webhooks", "Resend order emails"] },
        { label: "Owner app & hosting", technologies: ["Installable PWA", "Netlify"] },
      ] },
      { type: "lessons", lessons: [
        "Getting the unit right (metres, fils) early saved rework everywhere: cart, stock, shipping and reports all inherit it.",
        "A one-person business needs fewer features, not simpler ones: the owner app shows only what needs doing today.",
      ] },
    ],
  },
  {
    id: "project-recent-creations",
    slug: "recent-creations",
    title: "Recent Creations",
    shortDescription: "An online shop for a handmade baby and kids’ brand, plus the phone app its owner runs it from.",
    longDescription: "Recent Creations sells handmade baby beds, cradles and children’s clothing online. Customers browse and pay on the website; the owner manages products, categories and orders from an Android app.",
    projectType: "Commerce platform & admin app",
    status: "Live",
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "React Native (Expo)", "Razorpay"],
    categories: ["Commerce", "Mobile", "Operations"],
    highlights: [],
    thumbnail: { src: "/projects/recent-creations/storefront-home.png", alt: "Recent Creations storefront home page featuring a handmade baby bed" },
    liveDemo: "https://recent-creations-eight.vercel.app",
    note: "Catalogue in progress: the owner hasn’t uploaded the real collection yet, so the live shop is running on test listings for now.",
    featured: true,
    order: 1,
    content: [
      { type: "narrative", eyebrow: "The business", title: "Handmade, made to order, run from a phone.", content: "Recent Creations makes baby beds, cradles, frocks and prayer wear by hand, and took orders through Instagram and WhatsApp. The owner wanted a real shop where customers can browse and pay, and a way to run it without sitting at a computer." },
      { type: "gallery", screenshots: [
        { src: "/projects/recent-creations/storefront-home.png", alt: "Recent Creations home page with a featured handmade baby bed" },
        { src: "/projects/recent-creations/admin-app.png", alt: "Admin app on phones: dashboard with revenue and order counts, product list, and category list" },
        { src: "/projects/recent-creations/categories.png", alt: "Shop by category grid: baby products, kids clothing, maxi, prayer dresses, bed sheets and bags" },
        { src: "/projects/recent-creations/product.png", alt: "Product page with price, made-to-order status and add to cart" },
        { src: "/projects/recent-creations/cart.png", alt: "Shopping bag drawer with subtotal and checkout" },
        { src: "/projects/recent-creations/storefront-mobile.png", alt: "Recent Creations storefront on phones: home, categories and a product page" },
      ] },
      { type: "narrative", eyebrow: "The owner’s side", title: "No web dashboard. An app instead.", content: "I replaced the first web admin with an Expo app, because the owner manages the shop from a phone. A product photo goes from the camera straight to Cloudinary, stock and prices are edited in place, and orders move from pending through production to delivered. A push notification arrives the moment a paid order comes in. The website and the app share one API, so the business rules live in one place." },
      { type: "technical-challenges", title: "The parts that had to be right.", items: [
        { problem: "Razorpay confirms a payment twice: once from the customer’s browser and once from a server webhook, in either order, and sometimes only one of them arrives.", approach: "Both paths verify Razorpay’s signature and then call the same idempotent step that records the order, reduces stock and sends the notification.", outcome: "Each payment becomes exactly one order, even if the customer closes the tab right after paying." },
        { problem: "Every piece is made to order, often in a colour the customer chooses, so a plain “add to cart” loses information the owner needs.", approach: "Products carry colour options and variants, and the chosen colour travels with the cart line into the order.", outcome: "The order the owner opens says exactly what to make." },
        { problem: "Mixing demo data into the live shop would have been embarrassing and hard to undo.", approach: "Split production and development into separate Neon databases, with a seed script that only creates the admin account and never touches products.", outcome: "The live catalogue holds only the owner’s real stock." },
      ] },
      { type: "technology-groups", groups: [
        { label: "Storefront & API", technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Auth.js", "Zod"] },
        { label: "Data & services", technologies: ["PostgreSQL (Neon)", "Prisma", "Razorpay", "Cloudinary", "Resend"] },
        { label: "Admin app", technologies: ["React Native", "Expo", "TanStack Query", "Expo push notifications"] },
        { label: "Hosting", technologies: ["Vercel", "EAS Build"] },
      ] },
      { type: "lessons", lessons: [
        "Ask where the owner will actually do the work. Building the admin as a phone app instead of a web dashboard changed the whole architecture, for the better.",
        "Payment callbacks are not events you get once, in order. Designing the order step to be safe to repeat removed a whole class of bugs.",
      ] },
    ],
  },
  {
    id: "project-detectme",
    slug: "detectme",
    title: "DetectMe",
    shortDescription: "A handheld acoustic detection device for identifying pseudostem weevil infestation in banana and plantain crops.",
    longDescription: "DetectMe combines microphone-captured audio, signal processing, and on-device machine learning to detect hidden pseudostem weevil activity on Raspberry Pi hardware.",
    projectType: "Embedded ML device",
    status: "Completed",
    year: 2026,
    technologies: ["Python", "Random Forest", "MFCC", "Raspberry Pi"],
    categories: ["Embedded systems", "Machine learning", "Agricultural monitoring"],
    highlights: [],
    thumbnail: { src: "/projects/detectme/prototype-breadboard.jpg", alt: "DetectMe prototype: Raspberry Pi wired to a breadboard with a green indicator LED lit" },
    github: "https://github.com/kenzsalih/DetectME",
    note: "We were a little too busy bringing the device to life to remember to photograph the finished product. The final device made it all the way to college, but unfortunately, we missed the one thing every project needs — a decent final photo ;)\n\nFor now, here’s a glimpse of the device in its unfinished form. Consider it a behind-the-scenes look at the build!",
    featured: true,
    order: 2,
    content: [
      { type: "narrative", eyebrow: "The challenge", title: "Early detection, before visible damage.", content: "Pseudostem weevil activity occurs inside banana and plantain stems, where visual inspection can be too late. Existing detection methods can be slow, labor-intensive, or dependent on specialist knowledge." },
      { type: "narrative", eyebrow: "The solution", title: "Acoustic sensing at the edge.", content: "DetectMe uses a microphone to capture internal acoustic activity, processes the audio on Raspberry Pi hardware, and classifies weevil presence with MFCC features and a Random Forest model. LED indicators provide a direct result in the field." },
      { type: "gallery", eyebrow: "Behind the scenes", title: "The build, before the case went on.", screenshots: [
        { src: "/projects/detectme/prototype-running.jpg", video: "/projects/detectme/prototype-running.mp4", alt: "Video: the DetectMe prototype running, with its green indicator LED lit on the breadboard" },
        { src: "/projects/detectme/prototype-breadboard.jpg", alt: "Raspberry Pi 3 wired to a breadboard with resistors and indicator LEDs" },
        { src: "/projects/detectme/prototype-enclosure.jpg", alt: "The Raspberry Pi and breadboard fitted into a clear plastic enclosure" },
      ] },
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
    id: "project-decision-companion-engine",
    slug: "decision-companion-engine",
    title: "Decision Companion Engine",
    shortDescription: "A decision engine that ranks options across weighted criteria and shows exactly how every score was worked out.",
    longDescription: "Decision Companion Engine is a deterministic, explainable multi-criteria decision tool written in Python: a command-line app first, with a web page that runs the same engine in the browser.",
    projectType: "Decision engine · CLI + web",
    status: "Completed",
    year: 2026,
    technologies: ["Python", "Pyodide", "pytest", "GitHub Actions", "JavaScript"],
    categories: ["Algorithms", "Developer tools"],
    highlights: [],
    thumbnail: { src: "/projects/decision-companion-engine/results.png", alt: "Decision Companion Engine results: DigitalOcean ranked first at 0.700, each score split into coloured parts per criterion" },
    github: "https://github.com/kenzsalih/Decision_Engine",
    liveDemo: "https://kenzsalih.github.io/Decision_Engine/web/",
    featured: true,
    order: 3,
    content: [
      { type: "narrative", eyebrow: "The brief", title: "Help someone decide, and show your working.", content: "This started as a campus placement assignment: build something that helps a person choose between options. Most of us decide by gut feeling and a mental list of pros and cons. I wanted a tool that makes that list explicit, and that never asks to be trusted. Every number it produces can be traced back to the input, and the same input always gives the same answer." },
      { type: "decision-playground", eyebrow: "Try the model", title: "Move a weight. Watch the ranking explain itself.", content: "Each option gets a score out of 1: every criterion is rescaled from 0 to 1 among the options being compared, multiplied by its weight, and the parts are added up. Turn on a hard limit and the options that break it are removed before any scoring happens, which can change who wins in ways a plain weighted sum would hide." },
      { type: "cli-and-web", eyebrow: "Two ways in", title: "A command-line tool first. A web page so anyone can try it.", content: "The engine was built and used as a Python command-line tool: it asks for your options and criteria, then prints a ranked table that breaks every score down by criterion. A CLI asks a lot of a reviewer, though: clone the repo, have Python installed, run it in a terminal. So I added a web page that loads the same Python engine in the browser through Pyodide. It isn’t a JavaScript rewrite that could drift from the original, and decisions saved as JSON work in both.", transcript: `=== Decision Companion Engine ===
Deterministic MCDA decision system

Select mode:
1. Run cloud provider example
2. Create your own decision
3. Load a decision from a JSON file
4. Exit
Enter choice: 1

=== Surviving Options ===
- AWS
- GCP
- Azure
- DigitalOcean

=== Ranking ===

Rank 1 - DigitalOcean (Score: 0.700000)

Criterion              Value   Utility  Weight  Contribution
------------------------------------------------------------
cost_per_month         80      1.000    0.400   0.400
latency_ms             70      1.000    0.300   0.300
availability_percent   99.8    0.000    0.200   0.000
region_support_india   False   0.000    0.100   0.000

Rank 2 - AWS (Score: 0.589324)

Criterion              Value   Utility  Weight  Contribution
------------------------------------------------------------
cost_per_month         110     0.400    0.400   0.160
latency_ms             85      0.571    0.300   0.171
availability_percent   99.95   0.789    0.200   0.158
region_support_india   True    1.000    0.100   0.100

Rank 3 - GCP (Score: 0.580000)
Rank 4 - Azure (Score: 0.354887)

Decision analysis complete.`, screenshot: { src: "/projects/decision-companion-engine/hero.png", alt: "The web demo's opening: a short explanation, a note that it runs the same Python engine through Pyodide, and the six pipeline steps" } },
      { type: "technical-challenges", title: "Decisions I made, and what I turned down.", items: [
        { problem: "Which scoring model? Methods like AHP are more sophisticated, and an AI model could sound smarter.", approach: "Chose a weighted-sum model after researching the alternatives, and kept AI and randomness out of the scoring entirely.", outcome: "Anyone can check a result with a calculator, and the same input always produces the same ranking." },
        { problem: "A deal-breaker (say, “must cost under $120”) is different from a preference, but a weighted sum mixes them together.", approach: "Applied hard limits as a separate step before normalization, and normalized only over the options that survive.", outcome: "An excluded option can’t skew the 0–1 scale for the others, so the remaining scores stay comparable." },
        { problem: "Floating-point scores that differ by 0.0000001 would make a tie look like a winner, and a tie could come out in any order.", approach: "Rounded scores to six decimals, treated anything within 1e-6 as a tie with dense ranking, and broke ties A–Z.", outcome: "Ties are reported honestly and the output order is fully reproducible." },
      ] },
      { type: "gallery", eyebrow: "The web demo", title: "Build a decision, see the calculation.", screenshots: [
        { src: "/projects/decision-companion-engine/results.png", alt: "Results: options entered, removed by limits and ranked, then each option's score as a stacked bar per criterion" },
        { src: "/projects/decision-companion-engine/builder.png", alt: "Decision builder: criteria cards with type, goal, weight and an optional limit for each" },
        { src: "/projects/decision-companion-engine/hero.png", alt: "Web demo intro and the six-step pipeline: validate, parse, filter, normalize, score, rank" },
      ] },
      { type: "results", metrics: [
        { label: "Automated tests", value: "51", description: "Unit and full-pipeline tests, run on every push with Python 3.11 and 3.13." },
        { label: "Pipeline", value: "6 layers", description: "Validate, parse, filter, normalize, score and rank, each in its own module with its own tests." },
        { label: "Dependencies", value: "0", description: "The engine and CLI run on the Python standard library alone." },
        { label: "Interfaces", value: "2", description: "A CLI and a web page share one engine and one JSON format." },
      ] },
      { type: "technology-groups", groups: [
        { label: "Engine & CLI", technologies: ["Python 3.10+", "Dataclasses", "Standard library only"] },
        { label: "Web demo", technologies: ["Pyodide (Python in the browser)", "Vanilla JavaScript", "HTML & CSS", "GitHub Pages"] },
        { label: "Quality", technologies: ["pytest", "JSON test fixtures", "GitHub Actions CI"] },
      ] },
      { type: "lessons", lessons: [
        "Writing down what I rejected, and why, in a research log made the design easier to defend than the code alone.",
        "Order matters in a pipeline: filtering before normalizing is a small choice that decides whether the scores can be trusted.",
        "If a project is hard to try, few people will try it. Putting the same engine on a web page made it something anyone can open in a few seconds.",
      ] },
    ],
  },
];

export function getProjects(): Project[] {
  return [...projects].sort((first, second) => Number(second.featured) - Number(first.featured) || first.order - second.order);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
