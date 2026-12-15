import type { EvaSystemMapData, SystemMapNode } from "@/components/evangelion/system-map";

/** Everything the page says. Keep it in step with public/cv_SebastianIbanez.pdf. */

export const contact = {
  email: "sebdavidibanezrios@gmail.com",
  github: "https://github.com/sebdavid3",
  linkedin: "https://www.linkedin.com/in/sdibanez/",
  cv: "/cv_SebastianIbanez.pdf",
};

type Skill = { name: string; usedIn: string[] };
type Area = { id: string; label: string; skills: Skill[] };

const SS = "Security Systems";

/** The first skill of each area is the hub of its cluster. */
export const areas: Area[] = [
  {
    id: "backend",
    label: "Backend",
    skills: [
      { name: "Java", usedIn: [SS] },
      { name: "Spring Boot", usedIn: [SS] },
      { name: "Node.js", usedIn: ["Orchestrator"] },
      { name: "NestJS", usedIn: ["Query-Hub"] },
      { name: "FastAPI", usedIn: ["Cadenza", "Climate Node"] },
      { name: "Django", usedIn: ["Haulcast"] },
      { name: "C# / .NET", usedIn: [SS] },
    ],
  },
  {
    id: "frontend",
    label: "Frontend and mobile",
    skills: [
      { name: "React", usedIn: ["Cadenza", "Haulcast", SS] },
      { name: "TypeScript", usedIn: ["Cadenza", "Haulcast", "Fundación Rubato"] },
      { name: "React Native", usedIn: [SS] },
      { name: "Next.js", usedIn: ["LocalMarket", "This site"] },
      { name: "Astro", usedIn: ["Fundación Rubato"] },
    ],
  },
  {
    id: "data",
    label: "Data",
    skills: [
      { name: "PostgreSQL", usedIn: ["Cadenza", "Query-Hub", SS] },
      { name: "Oracle", usedIn: [SS] },
      { name: "SQL Server", usedIn: [] },
      { name: "MongoDB", usedIn: [SS] },
      { name: "Redis", usedIn: ["Query-Hub"] },
    ],
  },
  {
    id: "delivery",
    label: "DevOps and testing",
    skills: [
      { name: "Docker", usedIn: ["Cadenza", "Haulcast", "Query-Hub", SS] },
      { name: "GitHub Actions", usedIn: ["Cadenza", SS] },
      { name: "Grafana", usedIn: [SS] },
      { name: "RabbitMQ", usedIn: ["University project"] },
      { name: "JUnit", usedIn: [SS] },
      { name: "Testcontainers", usedIn: [SS] },
      { name: "pytest", usedIn: ["Cadenza", "Haulcast"] },
    ],
  },
  {
    id: "ai",
    label: "AI tools",
    skills: [
      { name: "Claude Code", usedIn: ["Development"] },
      { name: "Codex", usedIn: ["Development"] },
      { name: "Antigravity", usedIn: ["Development"] },
      { name: "OpenCode", usedIn: ["Development"] },
      { name: "MCP servers", usedIn: ["Development"] },
      { name: "OpenAI API", usedIn: ["Personal projects"] },
      { name: "Ollama", usedIn: ["Personal projects"] },
    ],
  },
];

const nodeId = (area: string, name: string) => `${area}-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

const nodes: SystemMapNode[] = areas.flatMap((area) =>
  area.skills.map((skill, i) => ({
    id: nodeId(area.id, skill.name),
    label: skill.name.toUpperCase(),
    group: area.id,
    hub: i === 0,
    meta: skill.usedIn.length
      ? ["USED IN", ...skill.usedIn.map((u) => u.toUpperCase())]
      : ["NO PUBLIC PROJECT"],
  })),
);

export const skillMap: EvaSystemMapData = {
  center: "me",
  layout: "clusters",
  nodes: [{ id: "me", label: "FULL-STACK", meta: ["BACKEND, WEB,", "DESKTOP, MOBILE"] }, ...nodes],
  links: areas.flatMap((area) => {
    const [hub, ...rest] = area.skills.map((s) => nodeId(area.id, s.name));
    return [
      { from: "me", to: hub, weight: 3 as const },
      ...rest.map((to) => ({ from: hub, to })),
    ];
  }),
  groups: areas.map((a) => ({ id: a.id, label: a.label.toUpperCase() })),
  plate: { code: "SKILLS", lines: ["SELECT A NODE", "TO SEE WHERE", "I USED IT"] },
};

/** Cadenza final report, PrIMuS corpus, 2,000 printed incipits. */
export const cadenzaErrorRate = { before: 0.134, after: 0.097 };

export const featured = {
  cadenza: {
    title: "Cadenza",
    id: "FILE_00_CADENZA",
    stack: ["Python", "FastAPI", "PostgreSQL", "React", "TypeScript", "Docker"],
    href: "https://github.com/sebdavid3/Cadenza",
  },
  haulcast: {
    title: "Haulcast",
    id: "FILE_01_ROUTES",
    stack: ["Django", "React", "TypeScript", "MapLibre", "Docker"],
    href: "https://github.com/sebdavid3/weather-aware-truck-routing",
  },
};

export const otherProjects = [
  {
    title: "Query-Hub",
    id: "FILE_02_SQL",
    status: "Stable",
    text: "SQL exercise platform. I built the challenges and evaluations modules: an 8-endpoint REST API and a test-data generator.",
    stack: ["NestJS", "TypeORM", "PostgreSQL"],
    href: "https://github.com/Kacueto/Query-Hub",
  },
  {
    title: "Retentissement",
    id: "FILE_03_RESONANCE",
    status: "Completed",
    text: "A web experience built around Roland Barthes' A Lover's Discourse, with scroll and live spectral audio analysis.",
    stack: ["JavaScript", "Web Audio API", "GSAP"],
    href: "https://github.com/sebdavid3/retentissement-",
  },
  {
    title: "Orchestrator",
    id: "FILE_04_SYS",
    status: "Stable",
    text: "Creates and manages Docker microservices behind one API gateway, with a web dashboard.",
    stack: ["Node.js", "Express", "Docker"],
    href: "https://github.com/sebdavid3/proyecto-contenedores",
  },
  {
    title: "LocalMarket",
    id: "FILE_05_MVP",
    status: "Operational",
    text: "Connects local farmers with buyers: live cart, catalog search and supplier dashboards.",
    stack: ["Next.js", "Supabase", "Zustand"],
    href: "https://localmarket-seven.vercel.app/",
  },
  {
    title: "Climate Node",
    id: "FILE_06_DATA",
    status: "Analytical",
    text: "Statistical weather analysis for Colombia, with automated data fetching and trend tracking.",
    stack: ["FastAPI", "Streamlit", "PostgreSQL"],
    href: "https://github.com/sebdavid3/ColombiaClimateAnalysis",
  },
  {
    title: "WordFreq MPI",
    id: "FILE_07_MPI",
    status: "Parallel",
    text: "Parallel word-frequency analysis that splits the work across several nodes.",
    stack: ["Python", "MPI", "Docker"],
    href: "https://github.com/sebdavid3/MPI",
  },
];

export const jobs = [
  {
    role: "Software Engineer",
    company: "Security Systems S.A.S.",
    place: "Barranquilla, Colombia",
    start: "2025-08-01",
    dates: "Aug 2025 to present",
    points: [
      "Built Guardian Cloud from scratch: a multi-tenant biometric authentication API now in production, with demos that show how to integrate it into any kind of product.",
      "Developed the Java server and its REST API: per-client capture rules, verification policies, a unified error catalog and a public developer portal.",
      "Built the React/TypeScript admin panel, the C#/.NET app for Windows and the React Native app for Android and iOS.",
      "Develop a new self-hosted product in Java 21, Spring Boot and PostgreSQL, with field-level encryption, a tamper-evident audit log, an idempotent REST API and signed webhooks.",
      "Modernized a business-critical Java platform for the financial sector: server upgrade, new features and ongoing support.",
      "Wrote the QA plan and an automated security suite that checks role permissions and tenant isolation.",
    ],
  },
  {
    role: "IT Coordinator and Music Technology Teacher",
    company: "Fundación Rubato",
    place: "Barranquilla, Colombia (hybrid)",
    start: "2024-07-01",
    dates: "Jul 2024 to present",
    points: [
      "Rebuilt the foundation's website (fundacionrubato.com) in Astro and TypeScript on Vercel, with Wix Headless as CMS, event pages, ticket checkout and local SEO.",
      "Automate administrative workflows and manage the internal databases.",
      "Teach music notation and AI for music production.",
    ],
  },
];

const DC = "https://www.datacamp.com/statement-of-accomplishment/";
export const education = [
  { what: "Systems and Computer Engineering", where: "Universidad del Norte", when: "2021 to 2026", note: "Full-tuition Beca Uninorte Caribe scholarship" },
  { what: "Associate Data Engineer in SQL", where: "DataCamp", when: "2025", note: "Career track", href: `${DC}track/5df5ecacb35a0f2357a01312bfdd7e9e0deb0d28?raw=1` },
  { what: "English, CEFR B2", where: "iTEP Academic-Plus", when: "2026", note: "Listening C2, reading C1" },
  { what: "English Language Program", where: "Universidad del Atlántico", when: "2016 to 2019", note: "" },
];
