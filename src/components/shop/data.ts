export type Project = {
  id: string;
  no: string;
  title: string;
  meta: string;
  year: string;
  image: string;
  lead: string;
  body: string;
  rows: [string, string][];
  tags: string[];
  url?: string;
  quote?: string;
  quoteBy?: string;
  cta?: string;
  /** Case-page media. The first item is shown big; a video autoplays muted. */
  gallery: Media[];
};

export type Media = { src: string; video?: boolean; poster?: string; portrait?: boolean };

const c = (f: string): Media => ({ src: `/images/case/${f}` });

export const PROJECTS: Project[] = [
  {
    id: "mesta",
    no: "01",
    title: "Mesta",
    meta: "Bachelor · Product",
    year: "2025",
    image: "/images/mesta.png",
    lead: "An operational dashboard for Norway's largest road-maintenance company.",
    body: "I owned the UI and UX design and led the frontend: overview and reporting flows, interactive maps, KPI cards and bilingual support. Graded A.",
    rows: [
      ["Role", "UI/UX · Frontend lead"],
      ["Stack", "React · TS · MapLibre · .NET · PG"],
      ["Client", "Mesta AS · Norway"],
      ["Grade", "A"],
    ],
    tags: ["React", "TypeScript", "MapLibre", ".NET", "PostgreSQL"],
    quote: "«10, veldig moderne design og bruker Mestas farger.»",
    quoteBy: "Mesta employee · feedback session",
    gallery: [c("mesta.jpg"), c("mesta-dark.jpg"), c("mesta-salt.jpg"), c("mesta-overview.jpg"), c("mesta-report.jpg")],
  },
  {
    id: "ai-trainer",
    no: "02",
    title: "AI Trainer",
    meta: "AI · Startup",
    year: "2025–Now",
    image: "/images/aitrainer.png",
    lead: "A character-driven personal trainer that turns conversation into adaptive workout plans.",
    body: "I am building the product across mobile and backend, including onboarding, voice interaction, coach personas and exercise matching.",
    rows: [
      ["Role", "Product · Full-stack"],
      ["Stack", "React Native · Expo · FastAPI"],
      ["AI", "Claude"],
      ["Status", "In development"],
    ],
    tags: ["React Native", "Expo", "FastAPI", "Python", "Claude"],
    gallery: [c("aitrainer-mock.jpg")],
  },
  {
    id: "liva-food",
    no: "03",
    title: "Liva Food",
    meta: "Web · Client",
    year: "2024",
    image: "/images/livafoodmenu.png",
    lead: "A warm, mobile-first website for a Middle Eastern restaurant in Eindhoven.",
    body: "Menu, catering requests and online ordering brought together in a fast, focused experience.",
    rows: [
      ["Role", "Design · Development"],
      ["Stack", "HTML · CSS · JS · Cloudflare"],
      ["Client", "Liva Food · Eindhoven"],
      ["Status", "Live"],
    ],
    tags: ["HTML5", "CSS3", "Vanilla JS", "Cloudflare Pages"],
    url: "https://www.livafood.nl",
    cta: "Open live site",
    gallery: [c("liva-menu.jpg"), c("liva-about.jpg"), c("liva-catering.jpg"), c("liva-food.jpg")],
  },
  {
    id: "stok",
    no: "04",
    title: "Stok",
    meta: "Product · SaaS",
    year: "2026",
    image: "/images/case/stok-dashboard.jpg",
    lead: "Stock, sales and profit for clothing drops.",
    body: "Online and pop-up sales side by side, the real profit on every sale and VAT for the term already calculated. I own the product: cost, landed cost, VAT and profit rules, design and development, built together with Claude.",
    rows: [
      ["Role", "Product owner · Full-stack"],
      ["Stack", "Next.js 16 · Prisma · Supabase"],
      ["Integrations", "Shopify · Vipps · Norges Bank · MCP"],
      ["Status", "Live · in testing"],
    ],
    tags: ["Next.js 16", "TypeScript", "Tailwind v4", "Prisma 7", "PostgreSQL", "Supabase", "Vercel", "Shopify Admin API", "MCP"],
    url: "https://ekip-nine.vercel.app",
    cta: "Open Stok",
    gallery: [
      { src: "/images/stok-promo.mp4", video: true, poster: "/images/case/stok-poster.jpg" },
      c("stok-dashboard.jpg"),
      c("stok-channels.jpg"),
      c("stok-sales.jpg"),
      c("stok-vat.jpg"),
    ],
  },
  {
    id: "academic",
    no: "05",
    title: "Academic Lab",
    meta: "OsloMet · IT",
    year: "2022–25",
    image: "/images/rapportsiden.png",
    lead: "Bachelor in Information Technology at OsloMet. Graded A.",
    body: "Engineering foundations applied through real projects: UX and accessibility, full-stack web systems, applied AI and data.",
    rows: [
      ["School", "OsloMet"],
      ["Degree", "Bachelor · IT"],
      ["Grade", "A"],
      ["Focus", "UX · Web · AI · Systems"],
    ],
    tags: ["Figma", "React", "Python", "Java"],
    gallery: [c("oslomet-graduation.jpg"), c("mesta-report.jpg"), c("mesta-overview.jpg")],
  },
  {
    id: "ekip",
    no: "06",
    title: "Ekip",
    meta: "Brand · Direction",
    year: "2022–Now",
    image: "/images/ekip.jpeg",
    lead: "An Oslo-based clothing brand built with a close team.",
    body: "I help take the brand from first idea to final release: campaigns, production, finance and the digital presence.",
    rows: [
      ["Role", "COO & CFO"],
      ["Active", "3+ years"],
      ["Reach", "100K+ views"],
      ["Collab", "Akif Akgun · Bashir Mohammed"],
    ],
    tags: ["Creative direction", "Production", "Marketing", "Finance"],
    url: "https://ekipeu.com/",
    cta: "Visit Ekip",
    gallery: [{ src: "/images/vid4.mp4", video: true, portrait: true }, c("ekip-1.jpg"), c("ekip-2.jpg"), c("ekip-3.jpg")],
  },
];

export const COURSES = [
  { code: "ADSE2100 / DATA1200", title: "Product, UX & accessibility", text: "Human-computer interaction, prototyping, usability testing, WCAG.", tags: "FIGMA · USER TESTING · WCAG" },
  { code: "ITPE3200 / DATA1500", title: "Full-stack web systems", text: "Component frontends connected to REST APIs and relational databases.", tags: "REACT · NODE · REST · SQL" },
  { code: "DAVE3625 / DATA3750", title: "Applied AI & data", text: "Datasets into models and visual explanations.", tags: "PYTHON · PANDAS · SKLEARN" },
  { code: "DATS2300 / DATA2410", title: "Systems & engineering", text: "Algorithms, OOP, networking, cloud and security.", tags: "JAVA · TCP/IP · CLOUD" },
];

export const STACK: [string, string[]][] = [
  ["Frontend", ["React", "Next.js", "TypeScript", "Tailwind CSS", "Vite", "HTML5 / CSS3"]],
  ["Animation & 3D", ["GSAP", "Framer Motion", "Three.js", "React Three Fiber", "Lenis"]],
  ["Backend", ["FastAPI", "ASP.NET Core", "Node.js", "Python", "PostgreSQL", "SQLite"]],
  ["Mobile", ["React Native", "Expo", "Expo Router"]],
  ["AI", ["Claude (Anthropic)", "Anthropic SDK"]],
  ["Tools", ["Figma", "Git / GitHub", "Cloudflare Pages", "MapLibre GL"]],
];

export const CONTACT = {
  email: "siaresatcesur@gmail.com",
  github: "https://github.com/esatcesur74/",
  linkedin: "https://www.linkedin.com/in/esat-cesur-240803390/",
  resume: "/resume.pdf",
};

/* EKIP selected projects, oldest first. Opened from the Ekip section. */
export type EkipProject = {
  title: string;
  tag: string;
  date?: string;
  /** r = width / height, so the strip shows every photo uncropped. */
  media: { src: string; r: number; video?: boolean; poster?: string }[];
  notes: [string, string][];
  collab: string[];
};
const e = (f: string, r: number) => ({ src: `/images/ekip/${f}`, r });
const TEAM = ["Akif Akgun", "Bashir Mohammed"];
export const EKIP_PROJECTS: EkipProject[] = [
  {
    title: "Pop-up Kunsthall",
    tag: "SOLD OUT",
    date: "FEB 2026",
    media: [e("popup-1.jpg", 0.750), e("popup-3.jpg", 1.480), e("popup-2.jpg", 0.670)],
    notes: [["POP-UP", "One-day pop-up at Kunsthall Oslo."], ["CROWD", "200+ people came through the doors."], ["SOLD OUT", "Every piece was gone in 4 hours."]],
    collab: [...TEAM, "Index.oslo"],
  },
  {
    title: "Karpe World",
    tag: "BOOTH",
    media: [e("karpe-1.jpg", 1.489), e("karpe-2.jpg", 1.489)],
    notes: [["BOOTH", "Our own booth at Karpe World."], ["CONCEPT", "Built like a frukt og grønt corner shop."], ["RESPONSE", "Sold our pieces and got a lot of great feedback."]],
    collab: TEAM,
  },
  {
    title: "Munch Ung",
    tag: "WORKSHOP · TALK",
    date: "NOV 2026",
    media: [e("munch-1.jpg", 1.499), { src: "/images/ekip/munch-v1.mp4", r: 0.562, video: true, poster: "/images/ekip/munch-v1.jpg" }, e("munch-2.jpg", 1.496)],
    notes: [["DAY 1", "Free screen-printing workshop with Munch Ung and Index."], ["PARIS", "Filmed the PTSF factory and an interview with Pablo Attal."], ["DAY 2", "Pablo came to Oslo. Panel talk together on stage."]],
    collab: [...TEAM, "Index.oslo"],
  },
  {
    title: "Social media",
    tag: "90K+ / MONTH",
    media: [e("social-1.jpg", 0.670), e("social-2.jpg", 0.670), e("social-3.jpg", 0.667)],
    notes: [["PHOTO", "Campaign photography for every drop."], ["ADS", "Ads for drops and events."], ["REACH", "90K+ monthly profile visits."]],
    collab: [...TEAM, "Index.oslo"],
  },
];
