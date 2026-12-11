export type ProjectCategory = "full-stack" | "frontend";

export interface ProjectItem {
  slug: string;
  title: string;
  category: ProjectCategory;
  featured: boolean;
  eyebrow: string;
  summary: string;
  mobileSummary: string;
  problemStatement: string;
  features: string[];
  technologies: {
    name: string;
    primary?: boolean;
  }[];
  isTemplate: boolean;
  liveDemoHref: string;
  sourceCodeHref: string;
}

export interface EducationItem {
  id: string;
  periodLabel: string;
  statusLabel: string;
  statusTone?: "in-progress" | "neutral";
  title: string;
  organization: string;
  detailsLabel: string;
  details: string[];
  highlighted?: boolean;
}

export interface ContactChannel {
  id: "email" | "github" | "linkedin";
  label: string;
  value: string;
  href: string;
  external?: boolean;
}

export const SITE_META = {
  monogram: "CO",
  handle: "clarence",
  fullName: "Clarence Ocampo",
  roleLabel: "Full-Stack Web Development",
  tagline:
    "I build personal full-stack web applications from scratch. This portfolio documents the software I design, ship, and maintain.",
  footerTagline: "Full-stack web development portfolio",
} as const;

export const CURRENT_FOCUS = {
  eyebrow: "Currently building",
  badge: "Active focus",
  title: "Personal full-stack web apps",
  description:
    "Practicing end-to-end architecture with Next.js, TypeScript, and PostgreSQL.",
  details: [
    { label: "Focus", value: "Frontend, APIs & SQL" },
    { label: "Availability", value: "Open to developer roles" },
  ],
} as const;

export const ABOUT_CONTENT = {
  heading: "About",
  paragraphs: [
    "I am focused on building practical personal software to strengthen my engineering fundamentals across the frontend, backend, and relational data modeling. My goal is to grow as a full-stack developer by shipping complete, well-documented projects rather than isolated exercises.",
    "Every project featured here is a personal build with its problem statement, implementation choices, and source code open for review.",
  ],
  learningStackHeading: "Planned learning stack",
  learningStackSubheading: "Core tools targeted for upcoming personal projects",
  learningStack: [
    { name: "Next.js (App Router)", primary: true },
    { name: "React", primary: false },
    { name: "TypeScript", primary: false },
    { name: "Tailwind CSS", primary: false },
    { name: "PostgreSQL", primary: false },
  ],
} as const;

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    id: "degree-slot",
    periodLabel: "Education · 2027",
    statusLabel: "In Progress",
    statusTone: "in-progress",
    title: "B.S. Computer Engineering",
    organization: "Bulacan State University · Malolos City, Bulacan",
    detailsLabel: "Relevant coursework",
    details: [
      "Data Structures & Algorithms",
      "Database Systems",
      "Web Application Development",
      "Software Engineering",
    ],
    highlighted: true,
  },
  {
    id: "certificates-slot",
    periodLabel: "Certificates & Courses · Year",
    statusLabel: "Template slot",
    statusTone: "neutral",
    title: "Full-Stack & Web Development Coursework",
    organization: "Issuing Organization / Self-Directed Study",
    detailsLabel: "Coursework & focus",
    details: [
      "React",
      "TypeScript",
      "REST APIs",
      "Relational Databases",
    ],
    highlighted: false,
  },
];

export const CONTACT_CONTENT = {
  heading: "Contact",
  description:
    "Open to software development opportunities, technical conversations, and feedback on personal projects.",
  channels: [
    {
      id: "email",
      label: "Email",
      value: "clarence.salas.ocampo@gmail.com",
      href: "mailto:clarence.salas.ocampo@gmail.com",
      external: false,
    },
    {
      id: "github",
      label: "GitHub",
      value: "https://github.com/clarenceocampo",
      href: "https://github.com/clarenceocampo",
      external: true,
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      value: "https://www.linkedin.com/in/clarence-ocampo-38a660405/",
      href: "https://www.linkedin.com/in/clarence-ocampo-38a660405/",
      external: true,
    },
  ] satisfies ContactChannel[],
  resumeSlot: {
    label: "Resume",
    description: "Reserved — link will be added once ready",
    status: "Pending",
    ready: false,
  },
} as const;

export const PROJECTS: ProjectItem[] = [
  {
    slug: "study-task-planner",
    title: "Study & Task Planner",
    category: "full-stack",
    featured: true,
    eyebrow: "Sample Project Detail Template",
    summary:
      "Sample project slot: a structured planner for organizing weekly goals, daily tasks, and progress notes with persistent storage.",
    mobileSummary:
      "Weekly study goals, daily tasks, and progress notes with persistent storage.",
    problemStatement:
      "Many general-purpose task apps feel overloaded when all you need is a clear weekly plan and a place to record what you actually learned. This template demonstrates how each completed project explains the concrete problem it solves and how the user interacts with it.",
    features: [
      "Structured relational schema for tasks, weekly milestones, and study notes using PostgreSQL.",
      "Server-rendered App Router pages paired with focused client interactions for quick status updates.",
      "Accessible keyboard navigation and high-contrast status indicators without unnecessary visual noise.",
    ],
    technologies: [
      { name: "Next.js", primary: true },
      { name: "React" },
      { name: "TypeScript" },
      { name: "Tailwind CSS" },
      { name: "PostgreSQL" },
    ],
    isTemplate: true,
    liveDemoHref: "#live-demo-placeholder",
    sourceCodeHref: "https://github.com",
  },
  {
    slug: "snippet-bookmark-vault",
    title: "Snippet & Bookmark Vault",
    category: "frontend",
    featured: true,
    eyebrow: "Sample Project Detail Template",
    summary:
      "Sample project slot: a searchable personal utility for tagging technical references and reusable code snippets.",
    mobileSummary:
      "Searchable utility for tagging technical references and reusable code snippets.",
    problemStatement:
      "Technical references and small code patterns often get lost across browser tabs and scattered notes. This project slot models a fast, keyboard-accessible personal index organized by tag and language.",
    features: [
      "Instant client-side filtering across title, tags, and snippet language without page reloads.",
      "Clean, copy-friendly monospaced code blocks with clear empty and filtered states.",
      "Accessible tag pills and focus-visible keyboard controls throughout the workspace.",
    ],
    technologies: [
      { name: "TypeScript", primary: true },
      { name: "Tailwind CSS" },
      { name: "React" },
    ],
    isTemplate: true,
    liveDemoHref: "#live-demo-placeholder",
    sourceCodeHref: "https://github.com",
  },
  {
    slug: "expense-budget-tracker",
    title: "Expense & Budget Tracker",
    category: "full-stack",
    featured: true,
    eyebrow: "Sample Project Detail Template",
    summary:
      "Sample project slot: a personal finance tracker with recurring categories, monthly summaries, and database persistence.",
    mobileSummary:
      "Personal finance tracker with recurring categories, monthly summaries, and database persistence.",
    problemStatement:
      "Spreadsheets work well early on but quickly become error-prone when categorizing recurring expenses across months. This slot documents a straightforward full-stack ledger backed by relational tables.",
    features: [
      "Normalized tables for accounts, categories, and monthly transactions in PostgreSQL.",
      "Typed API handlers and validation boundaries for creating and categorizing entries.",
      "Clear monthly breakdown summaries built with minimal, high-legibility typography.",
    ],
    technologies: [
      { name: "Next.js", primary: true },
      { name: "PostgreSQL" },
      { name: "TypeScript" },
      { name: "Tailwind CSS" },
    ],
    isTemplate: true,
    liveDemoHref: "#live-demo-placeholder",
    sourceCodeHref: "https://github.com",
  },
  {
    slug: "markdown-notes-workspace",
    title: "Markdown Notes Workspace",
    category: "frontend",
    featured: true,
    eyebrow: "Sample Project Detail Template",
    summary:
      "Sample project slot: a keyboard-friendly note editor with live preview, tag filtering, and local persistence.",
    mobileSummary:
      "Keyboard-friendly note editor with live preview, tag filtering, and local persistence.",
    problemStatement:
      "Writing technical notes should feel immediate without waiting on heavy cloud sync or complex formatting toolbars. This template slot highlights a focused Markdown editor with split preview and tag organization.",
    features: [
      "Side-by-side Markdown input and rendered preview with predictable typography.",
      "Tag-based note filtering and local browser persistence for offline drafting.",
      "Full light and dark theme parity with reduced-motion-safe transitions.",
    ],
    technologies: [
      { name: "React", primary: true },
      { name: "TypeScript" },
      { name: "Tailwind CSS" },
    ],
    isTemplate: true,
    liveDemoHref: "#live-demo-placeholder",
    sourceCodeHref: "https://github.com",
  },
];

export const NAV_LINKS = [
  { label: "Projects", href: "/#projects" },
  { label: "About", href: "/#about" },
  { label: "Education", href: "/#education" },
  { label: "Contact", href: "/#contact" },
] as const;

export function getFeaturedProjects(): ProjectItem[] {
  return PROJECTS.filter((project) => project.featured);
}

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}
