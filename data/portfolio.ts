export type ProjectCategory = "full-stack" | "frontend" | "mobile";

export interface ProjectItem {
  slug: string;
  title: string;
  category: ProjectCategory;
  featured: boolean;
  statusLabel?: string;
  image?: {
    src: string;
    alt: string;
  };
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
  sourceCodeHref?: string;
  demo?: {
    href: string;
    type: "website" | "video";
  };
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
  roleLabel: "Full-Stack Web Developer",
  tagline:
    "I design and build full-stack apps end to end, from Next.js and PostgreSQL backends to cross-platform mobile with Expo.",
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
    "I am focused on building practical personal software to strengthen my engineering fundamentals across the frontend, backend, and relational data modeling.",
    "My goal is to grow as a full-stack developer by shipping complete, well-documented projects rather than isolated exercises.",
  ],
  projectStatement:
    "Every project featured here is a personal build with its problem statement, implementation choices, and source code open for review.",
  learningStackHeading: "Tech stack",
  learningStackSubheading: "Core tools for my personal projects",
  stackGroups: [
    {
      label: "Frontend",
      items: ["Next.js (App Router)", "React", "TypeScript", "Tailwind CSS"],
    },
    { label: "Mobile · New", items: ["Expo", "React Native"] },
    { label: "Backend & data", items: ["PostgreSQL"] },
  ],
  details: [
    { label: "Focus", value: "Full-stack web apps" },
    { label: "Approach", value: "Complete, documented projects" },
    { label: "Source", value: "Open for review" },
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
    ],
    highlighted: true,
  },
  {
    id: "certificates-slot",
    periodLabel: "Self-directed · Ongoing",
    statusLabel: "Ongoing",
    statusTone: "neutral",
    title: "Full-Stack & Web Development Coursework",
    organization: "Independent study and personal projects",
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
    description: "Download a PDF copy of my resume",
    status: "Download PDF",
    ready: true,
  },
} as const;

export const PROJECTS: ProjectItem[] = [
  {
    slug: "project-showcase-template",
    title: "Project Showcase Template",
    category: "mobile",
    featured: true,
    eyebrow: "Template entry · UI preview",
    summary:
      "A sample project entry for reviewing the portfolio card, project detail layout, and technology tags before adding a real build.",
    mobileSummary:
      "A clearly marked sample entry for reviewing the project showcase UI.",
    problemStatement:
      "This template entry provides representative content to preview how a project is presented across the portfolio. Replace this text with the problem your project addresses.",
    features: [
      "A concise project summary for archive and featured cards.",
      "A longer project story for the detail page.",
      "Technology tags and placeholder media for visual review.",
    ],
    technologies: [
      { name: "Next.js", primary: true },
      { name: "TypeScript", primary: true },
      { name: "PostgreSQL" },
      { name: "Tailwind CSS" },
    ],
    isTemplate: true,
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
