/**
 * Content for the /resume page. Skills are self-rated, and each one names the projects
 * that prove it, so the page can link a skill to its evidence and back.
 * Keep public/resume.pdf in step with this when either changes.
 */

export type RoleId = "fullstack" | "erp" | "mobile";
export type SkillLevel = "Working" | "Advanced" | "Expert";
export type ProofId = "hamilton" | "recent" | "detectme" | "decision" | "portfolio";

export const roles: { id: RoleId; label: string; summary: string }[] = [
  {
    id: "fullstack",
    label: "Full-stack developer",
    summary: "I build web products end to end: the data model, the API, the payment flow and the interface people actually touch. Two of them are live for real businesses.",
  },
  {
    id: "erp",
    label: "ERP & ops engineer",
    summary: "I turn the way a small business already works into software: stock in metres, orders that move through packing and delivery, and a back office the owner runs from a phone.",
  },
  {
    id: "mobile",
    label: "Mobile app developer",
    summary: "I build the apps owners run their business from: a React Native admin with camera uploads and push alerts, and an installable PWA that works like a native app.",
  },
];

export const levels: { level: SkillLevel; value: number; note: string }[] = [
  { level: "Working", value: 1, note: "Shipped with it" },
  { level: "Advanced", value: 2, note: "Use it daily, solve hard problems with it" },
  { level: "Expert", value: 3, note: "Go-to tool, deep knowledge" },
];

export type Skill = { name: string; level: SkillLevel; roles: RoleId[]; proof: ProofId[] };
export type SkillGroup = { label: string; skills: Skill[] };

export const skillGroups: SkillGroup[] = [
  {
    label: "Frontend",
    skills: [
      { name: "TypeScript", level: "Expert", roles: ["fullstack", "erp", "mobile"], proof: ["hamilton", "recent", "portfolio"] },
      { name: "React", level: "Expert", roles: ["fullstack", "erp", "mobile"], proof: ["hamilton", "recent", "portfolio"] },
      { name: "Next.js", level: "Expert", roles: ["fullstack", "erp"], proof: ["hamilton", "recent", "portfolio"] },
      { name: "Tailwind CSS", level: "Expert", roles: ["fullstack"], proof: ["hamilton", "recent", "portfolio"] },
      { name: "i18n & right-to-left (next-intl)", level: "Working", roles: ["fullstack", "erp"], proof: ["hamilton"] },
    ],
  },
  {
    label: "Backend & data",
    skills: [
      { name: "PostgreSQL", level: "Advanced", roles: ["fullstack", "erp"], proof: ["hamilton", "recent"] },
      { name: "Supabase (Auth, row-level security)", level: "Advanced", roles: ["fullstack", "erp"], proof: ["hamilton"] },
      { name: "Payments & webhooks (Tap, Razorpay)", level: "Advanced", roles: ["fullstack", "erp"], proof: ["hamilton", "recent"] },
      { name: "Prisma", level: "Working", roles: ["fullstack"], proof: ["recent"] },
      { name: "Auth.js & Zod", level: "Working", roles: ["fullstack"], proof: ["recent"] },
    ],
  },
  {
    label: "Mobile",
    skills: [
      { name: "React Native", level: "Advanced", roles: ["mobile"], proof: ["recent"] },
      { name: "Expo (EAS Build, push notifications)", level: "Advanced", roles: ["mobile"], proof: ["recent"] },
      { name: "Progressive Web Apps", level: "Working", roles: ["mobile", "erp"], proof: ["hamilton"] },
    ],
  },
  {
    label: "Machine learning & hardware",
    skills: [
      { name: "Python", level: "Expert", roles: ["fullstack"], proof: ["decision", "detectme"] },
      { name: "scikit-learn & audio features (MFCC, Librosa)", level: "Working", roles: [], proof: ["detectme"] },
      { name: "Raspberry Pi & sensors", level: "Working", roles: [], proof: ["detectme"] },
    ],
  },
  {
    label: "Tools & hosting",
    skills: [
      { name: "Git & GitHub", level: "Expert", roles: ["fullstack", "erp", "mobile"], proof: ["hamilton", "recent", "detectme", "decision", "portfolio"] },
      { name: "Vercel & Netlify", level: "Expert", roles: ["fullstack", "erp"], proof: ["hamilton", "recent", "portfolio"] },
    ],
  },
];

export const proofs: { id: ProofId; title: string; kind: string; href: string }[] = [
  { id: "hamilton", title: "Hamilton Textiles", kind: "Fabric e-shop + owner PWA · live", href: "/projects/hamilton-textiles" },
  { id: "recent", title: "Recent Creations", kind: "E-shop + React Native admin · live", href: "/projects/recent-creations" },
  { id: "detectme", title: "DetectMe", kind: "Embedded ML device", href: "/projects/detectme" },
  { id: "decision", title: "Decision Companion Engine", kind: "Python engine · CLI + web demo", href: "/projects/decision-companion-engine" },
  { id: "portfolio", title: "This portfolio", kind: "Next.js + Framer Motion", href: "/" },
];

export type Bullet = { text: string; roles: RoleId[] };
export type Entry = { proof: ProofId; title: string; subtitle: string; period?: string; link?: { label: string; href: string }; bullets: Bullet[] };

export const experience = {
  title: "Freelance Full-Stack Developer",
  org: "Self-employed",
  period: "Aug 2026 – Present",
  entries: [
    {
      proof: "hamilton",
      title: "Hamilton Textiles",
      subtitle: "E-commerce storefront and owner admin PWA for a fabric shop in Riffa, Bahrain",
      link: { label: "hamilton-textiles.com", href: "https://hamilton-textiles.com" },
      bullets: [
        { text: "Designed and launched a production storefront selling fabric by the metre to retail and wholesale customers in Bahrain and abroad.", roles: ["fullstack", "erp"] },
        { text: "Modelled minimum lengths, 0.5 m cutting steps and stock held in metres, with a movement log for every restock and sale.", roles: ["erp", "fullstack"] },
        { text: "Built an installable, mobile-first admin PWA: stock alerts, orders moving from To pack to Delivered, customers, sales dashboard and promo codes.", roles: ["erp", "mobile"] },
        { text: "Built a bilingual English/Arabic storefront with full right-to-left layouts and a live-rate currency switcher.", roles: ["fullstack"] },
        { text: "Secured the admin with Supabase Auth and row-level security; integrated Tap Payments (BenefitPay, cards) with webhooks.", roles: ["fullstack", "erp"] },
        { text: "Priced shipping by destination zone and total metres, handing oversized orders to WhatsApp for a quote.", roles: ["erp"] },
      ],
    },
    {
      proof: "recent",
      title: "Recent Creations",
      subtitle: "E-commerce platform and mobile admin app for a handmade baby and kids’ brand",
      link: { label: "recent-creations-eight.vercel.app", href: "https://recent-creations-eight.vercel.app" },
      bullets: [
        { text: "Replaced the first web admin with a React Native (Expo) app after learning the owner runs the business from a phone.", roles: ["mobile", "erp"] },
        { text: "Delivered camera-to-Cloudinary photo uploads, in-place stock editing and push notifications for every new paid order.", roles: ["mobile"] },
        { text: "Made Razorpay handling idempotent, so browser and webhook confirmations always create exactly one order.", roles: ["fullstack", "erp"] },
        { text: "Moved orders from pending through production to delivered, with colour variants carried from cart to order.", roles: ["erp", "fullstack"] },
        { text: "Shared one API between the website and the app, and split production and development databases on Neon.", roles: ["fullstack"] },
      ],
    },
  ] satisfies Entry[],
};

export const projectEntries: Entry[] = [
  {
    proof: "decision",
    title: "Decision Companion Engine",
    subtitle: "Deterministic, explainable multi-criteria decision engine · campus placement assignment",
    period: "2026",
    link: { label: "Live demo", href: "https://kenzsalih.github.io/Decision_Engine/web/" },
    bullets: [
      { text: "Built a six-layer Python pipeline (validate, parse, filter, normalize, score, rank) using a weighted-sum model with no AI or randomness in the scoring.", roles: ["fullstack", "erp"] },
      { text: "Applied hard limits before normalization and broke every score down per criterion, so each result can be traced back to its input.", roles: ["erp", "fullstack"] },
      { text: "Shipped it as a CLI, then added a web page that runs the same Python engine in the browser through Pyodide, so no install is needed.", roles: ["fullstack"] },
      { text: "Covered it with 51 automated tests, run with pytest on GitHub Actions on every push.", roles: ["fullstack", "erp", "mobile"] },
    ],
  },
  {
    proof: "detectme",
    title: "DetectMe",
    subtitle: "Handheld acoustic pest detector for banana crops · final-year project",
    period: "2026",
    link: { label: "Source on GitHub", href: "https://github.com/kenzsalih/DetectME" },
    bullets: [
      { text: "Built an end-to-end pipeline: audio capture, filtering, noise reduction, MFCC features and classification on a Raspberry Pi.", roles: ["fullstack"] },
      { text: "Trained a Random Forest model that reached about 98% accuracy, chosen over TensorFlow Lite to suit the hardware.", roles: [] },
      { text: "Ran inference offline on the device, with LED results for use in the field.", roles: ["mobile"] },
    ],
  },
];

export const education = {
  degree: "B.Tech in Computer Science and Engineering",
  school: "Government Engineering College, Idukki",
  period: "2022 – 2026",
  detail: "CGPA 7.21",
};

export const certifications: { title: string; issuer: string; date: string; note?: string; href?: string }[] = [
  { title: "Programming, Data Structures and Algorithms using Python", issuer: "NPTEL · IIT Madras", date: "Jul – Sep 2024", note: "Elite · 70%", href: "https://nptel.ac.in/noc/E_Certificate/NPTEL24CS78S43960023302686567" },
  { title: "SQL and Relational Databases 101", issuer: "Cognitive Class · IBM", date: "Jun 2021", href: "https://courses.cognitiveclass.ai/certificates/9f8ecc4113144c99a5fbdbd3278fdc3c" },
  { title: "Python 101 for Data Science", issuer: "Cognitive Class · IBM", date: "May 2021", href: "https://courses.cognitiveclass.ai/certificates/11f8ac400c2e4f69a88b1e2de07829e4" },
];

export const resumeUpdated = "November 2026";
