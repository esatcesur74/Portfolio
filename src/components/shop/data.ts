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
  sub?: { title: string; text: string; url: string; label: string }[];
};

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
  },
  {
    id: "independent",
    no: "04",
    title: "Independent Work",
    meta: "Design · Motion · Data",
    year: "Ongoing",
    image: "/images/conceptrestaurant.png",
    lead: "Self-directed projects built to explore an idea properly.",
    body: "Visual concepts, interaction studies and data products where I set the brief, design the system and build the result.",
    rows: [
      ["Items", "×3"],
      ["Scope", "Brand · Motion · Data"],
    ],
    tags: ["GSAP", "Three.js", "Python", "Streamlit"],
    sub: [
      {
        title: "Liva Concept",
        text: "A fictional street-food identity built around oversized type and bold colour.",
        url: "https://esatcesur74.github.io/Concept-Restaurant/",
        label: "Visit concept",
      },
      {
        title: "Motion Gallery",
        text: "An interaction playground for floating imagery, depth and parallax.",
        url: "https://esatcesur74.github.io/gsap_training/",
        label: "Open gallery",
      },
      {
        title: "eScout",
        text: "Football recruitment database ranking 230 centre-backs by system fit (462 scores). Work in progress.",
        url: "https://github.com/esatcesur74/scout",
        label: "View on GitHub",
      },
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
    body: "Engineering foundations applied through real projects.",
    rows: [
      ["School", "OsloMet"],
      ["Degree", "Bachelor · IT"],
      ["Grade", "A"],
    ],
    tags: ["Figma", "React", "Python", "Java"],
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
    ],
    tags: ["Creative direction", "Production", "Marketing", "Finance"],
    url: "https://ekipeu.com/",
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
