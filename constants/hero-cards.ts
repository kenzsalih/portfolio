/**
 * Cards in the hero's swipeable deck. Keep each one specific and true: a card should tell a
 * visitor something about Kenz they would not guess from the headline.
 *
 * `tint` is an HSL triple (no `hsl()`), used for the card's wash, border and eyebrow.
 */

export type HeroCardLink = { label: string; href: string };

/** A small Polaroid pinned to a text card. Images are 4:5 (800×1000). */
export type HeroCardPhoto = { src: string; alt: string; caption: string };

export type HeroCard =
  | { id: string; kind: "text"; eyebrow: string; title: string; body: string; tint: string; link?: HeroCardLink; photos?: HeroCardPhoto[] }
  | { id: string; kind: "photo"; eyebrow: string; image: { src: string; alt: string }; caption: string; body: string; tint: string; link?: HeroCardLink };

export const heroCards: HeroCard[] = [
  {
    id: "hello",
    kind: "text",
    eyebrow: "Hello",
    title: "A few things about me, one card at a time.",
    body: "Drag a card away, swipe it on your phone, or use the arrows below.",
    tint: "36 78% 57%",
    photos: [{ src: "/about/portrait-cafe.jpg", alt: "Black-and-white photo of Kenz at a café table, looking to the side and smiling", caption: "Hey there" }],
  },
  {
    id: "shipped",
    kind: "text",
    eyebrow: "Shipped",
    title: "Two real businesses run on code I wrote.",
    body: "A fabric shop in Bahrain and a handmade baby and kids’ brand. Both have a website for customers and an app for the owner.",
    tint: "168 55% 50%",
    link: { label: "See the work", href: "/#work" },
  },
  {
    id: "grills",
    kind: "text",
    eyebrow: "Off the clock",
    title: "I’ll drive an hour for a good grills place.",
    body: "If you know one worth the trip, tell me. It’s a better opener than most cover letters.",
    tint: "8 75% 63%",
  },
  {
    id: "metres",
    kind: "text",
    eyebrow: "Ask me about",
    title: "Why a fabric shop needs 0.5 m steps.",
    body: "Selling by the metre changes the cart, the stock, the shipping and the reports. Getting that unit right early saved rework everywhere.",
    tint: "205 80% 64%",
    link: { label: "Hamilton Textiles", href: "/projects/hamilton-textiles" },
  },
  {
    id: "detectme",
    kind: "photo",
    eyebrow: "Final-year project",
    image: { src: "/projects/detectme/prototype-breadboard.jpg", alt: "The DetectMe prototype: a Raspberry Pi wired to a breadboard with a green LED lit" },
    caption: "DetectMe, before the case went on",
    body: "A Raspberry Pi that listens for weevils inside banana stems. About 98% accurate.",
    tint: "100 45% 55%",
    link: { label: "How it works", href: "/projects/detectme" },
  },
  {
    id: "two-homes",
    kind: "text",
    eyebrow: "Two places",
    title: "Kerala monsoons, Bahrain sunsets.",
    body: "One is green and soaked, the other gold and dry. I’ve stopped trying to pick a favourite.",
    tint: "28 85% 62%",
    photos: [
      { src: "/about/kerala.jpg", alt: "Kenz giving a thumbs up in the sun, with coconut palms behind him", caption: "Kerala" },
      { src: "/about/bahrain.jpg", alt: "Kenz at a sunny seaside café, resting his chin on his hand", caption: "Bahrain" },
    ],
  },
  {
    id: "decisions",
    kind: "text",
    eyebrow: "Same input, same answer",
    title: "I built a decision engine that shows its working.",
    body: "It ranks your options across weighted criteria, with no AI and no randomness, and explains every score.",
    tint: "265 60% 70%",
    link: { label: "Try the model", href: "/projects/decision-companion-engine" },
  },
  {
    id: "ai",
    kind: "text",
    eyebrow: "Learning right now",
    title: "Teaching myself to build with AI.",
    body: "AI automation is next on my list. I’m still working out what’s worth building, so watch this space for the project.",
    tint: "190 75% 58%",
  },
  {
    id: "fonts",
    kind: "text",
    eyebrow: "A confession",
    title: "Ratio of time spent choosing fonts to writing code: embarrassing.",
    body: "Good type is worth it. That’s my excuse, anyway.",
    tint: "48 85% 62%",
  },
  {
    id: "open",
    kind: "text",
    eyebrow: "Right now",
    title: "Open to full-time roles and freelance work.",
    body: "Hiring, or need something built? I’d be glad to hear about it.",
    tint: "152 58% 54%",
    link: { label: "Get in touch", href: "/#contact" },
  },
];
