export const profile = {
  name: "Pedro Gontijo",
  role: "Full Stack Developer",
  location: "Belo Horizonte, Brazil",
  email: "pedrotolentino2002@gmail.com",
  github: "https://github.com/PedroGontijo13",
  linkedin: "https://www.linkedin.com/in/pedro-gontijo-b08989204/",
  languages: ["Portuguese (native)", "English (fluent)", "Italian (fluent)"],
};

export type Shot = {
  id: string;
  title: string;
  blurb: string;
  href: string;
  img: string;
  alt: string;
  layers: string[];
};

export const shots: Shot[] = [
  {
    id: "hellobrain",
    title: "Hellobrain",
    blurb:
      "Storefront landing for a cognitive-nutrition supplement brand: product hero, trust stats and a cart-ready header.",
    href: "https://prototipo-hello-brain.vercel.app/prototipo-2",
    img: "/shots/hellobrain.png",
    alt: "Hellobrain landing page hero with two supplement pouches and the headline about cognitive nutrition",
    layers: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "Vercel"],
  },
  {
    id: "medsenior",
    title: "Health plan quiz",
    blurb:
      "Two-minute lead quiz for a health-insurance brokerage: visitors pick an age band and get matched to a plan.",
    href: "https://quiz-medsenior-es.vercel.app",
    img: "/shots/medsenior.png",
    alt: "Health plan quiz landing with three age-range buttons",
    layers: ["Next.js 15", "React 18", "TypeScript", "Supabase", "Vercel"],
  },
  {
    id: "ecogold",
    title: "EcoGold",
    blurb:
      "Site for a company that appraises and buys jewelry in Belo Horizonte and São Paulo, with appraisal booking and WhatsApp contact. Built end to end in React from Figma designs using the Figma MCP.",
    href: "https://www.ecogoldoficial.com.br/",
    img: "/shots/ecogoldoficial.png",
    alt: "EcoGold homepage: headline about turning jewelry into financial freedom beside a model wearing gold rings and chains",
    layers: ["React", "Figma MCP", "Appraisal booking", "WhatsApp contact"],
  },
];

export type System = {
  id: string;
  title: string;
  blurb: string;
  img?: string;
  alt?: string;
  layers: string[];
  note: string;
};

/** Private, back-end heavy builds with no live URL. Facts come from the repo README; nothing here is a metric. */
export const systems: System[] = [
  {
    id: "garimpo",
    title: "Garimpo",
    blurb:
      "Offer automation: captures promotions from public Telegram channels, extracts the deal with AI, converts the link to an affiliate link (Mercado Livre through browser automation, Amazon through a tag) and publishes to Telegram groups with quiet hours, a minimum interval and a daily limit. A separate worker reconnects on its own when the Telegram session stalls.",
    img: "/shots/garimpo.jpg",
    alt: "Garimpo dashboard overview with daily counters for captured, published, ignored and failed offers, and the three active connections",
    layers: ["Next.js 15", "Payload CMS", "Postgres", "BullMQ + Redis", "Telegram", "Groq AI", "Playwright", "Docker"],
    note: "Private repository. Walkthrough on request.",
  },
];

export const stack = [
  { group: "Front end", items: ["React", "Next.js", "TypeScript", "GSAP", "Tailwind CSS", "Zustand", "Redux"] },
  { group: "Back end", items: ["Node.js", "Express", ".NET Core (C#)", "Python"] },
  { group: "Data", items: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Supabase"] },
  { group: "Cloud and delivery", items: ["AWS", "Azure", "Docker", "Azure DevOps", "CI/CD"] },
  { group: "Integrations", items: ["WhatsApp Business API", "Stripe", "Zendesk", "Meta APIs"] },
  { group: "AI-assisted dev", items: ["Claude Code", "GitHub Copilot", "Cursor"] },
];

// Chronological: oldest first, current role last.
export const path = [
  {
    when: "2021 –",
    what: "B.Sc. Information Systems",
    where: "PUC Minas, Belo Horizonte",
    note: "Java, data structures, databases and web development.",
  },
  {
    when: "2022 – 2024",
    what: "Web Development diploma",
    where: "Cornerstone International College, Vancouver",
    note: "Front end, back end, React, Node and Next.js.",
  },
  {
    when: "2024",
    what: "Front-end Developer",
    where: "DTI Digital",
    note: "Figma to React and Next.js for international brands, accessibility testing and flow-visualization plugins.",
  },
  {
    when: "2025",
    what: "Automation Manager",
    where: "Plugue",
    note: "Startup. Automation and conversational integrations.",
  },
  {
    when: "2025",
    what: "Full Stack Developer",
    where: "MedSênior",
    note: "React, TypeScript and .NET Core systems in healthcare.",
  },
  {
    when: "2025 –",
    what: "Co-founder and CTO",
    where: "TVTech",
    note: "Custom web systems for clients. I own architecture, development and delivery in React, TypeScript and Node.js.",
  },
];

export const easeLab = [
  { label: "power2.out", ease: "power2.out" },
  { label: "back.out", ease: "back.out(1.7)" },
  { label: "elastic.out", ease: "elastic.out(1, 0.4)" },
  { label: "expo.inOut", ease: "expo.inOut" },
  { label: "steps(8)", ease: "steps(8)" },
];
