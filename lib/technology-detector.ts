export type TechnologyCategory =
  | "language"
  | "frontend"
  | "backend"
  | "database"
  | "mobile"
  | "styling"
  | "infrastructure"
  | "tools";

export type TechnologySource = "language" | "manifest" | "config" | "topic";

export interface DetectedTechnology {
  name: string;
  category: TechnologyCategory;
  source: TechnologySource;
}

export interface TechnologyFile {
  name: string;
  content: string;
}

export interface TechnologyDetectionInput {
  languages: string[];
  topics: string[];
  files: TechnologyFile[];
}

const PACKAGE_TECHNOLOGIES: Record<
  string,
  { name: string; category: TechnologyCategory }
> = {
  next: { name: "Next.js", category: "frontend" },
  react: { name: "React", category: "frontend" },
  vue: { name: "Vue", category: "frontend" },
  "@angular/core": { name: "Angular", category: "frontend" },
  svelte: { name: "Svelte", category: "frontend" },
  vite: { name: "Vite", category: "tools" },
  astro: { name: "Astro", category: "frontend" },
  typescript: { name: "TypeScript", category: "language" },
  tailwindcss: { name: "Tailwind CSS", category: "styling" },
  "@tailwindcss/postcss": { name: "Tailwind CSS", category: "styling" },
  express: { name: "Express", category: "backend" },
  fastify: { name: "Fastify", category: "backend" },
  hono: { name: "Hono", category: "backend" },
  "@nestjs/core": { name: "NestJS", category: "backend" },
  "@nestjs/common": { name: "NestJS", category: "backend" },
  django: { name: "Django", category: "backend" },
  flask: { name: "Flask", category: "backend" },
  fastapi: { name: "FastAPI", category: "backend" },
  "laravel/framework": { name: "Laravel", category: "backend" },
  "symfony/framework-bundle": { name: "Symfony", category: "backend" },
  "github.com/gin-gonic/gin": { name: "Gin", category: "backend" },
  "github.com/gofiber/fiber": { name: "Fiber", category: "backend" },
  "axum": { name: "Axum", category: "backend" },
  "actix-web": { name: "Actix Web", category: "backend" },
  prisma: { name: "Prisma", category: "backend" },
  "@prisma/client": { name: "Prisma", category: "backend" },
  "drizzle-orm": { name: "Drizzle ORM", category: "backend" },
  sqlalchemy: { name: "SQLAlchemy", category: "backend" },
  "doctrine/orm": { name: "Doctrine ORM", category: "backend" },
  pg: { name: "PostgreSQL driver", category: "tools" },
  psycopg: { name: "PostgreSQL driver", category: "tools" },
  psycopg2: { name: "PostgreSQL driver", category: "tools" },
  mysql2: { name: "MySQL driver", category: "tools" },
  pymongo: { name: "MongoDB driver", category: "tools" },
  mongoose: { name: "Mongoose", category: "backend" },
  redis: { name: "Redis client", category: "tools" },
  ioredis: { name: "Redis client", category: "tools" },
  expo: { name: "Expo", category: "mobile" },
  "react-native": { name: "React Native", category: "mobile" },
  "firebase": { name: "Firebase", category: "backend" },
  "supabase": { name: "Supabase", category: "backend" },
  "@supabase/supabase-js": { name: "Supabase", category: "backend" },
  "gorm.io/gorm": { name: "GORM", category: "backend" },
  "tokio": { name: "Tokio", category: "tools" },
  "serde": { name: "Serde", category: "tools" },
};

const TOPIC_TECHNOLOGIES: Record<
  string,
  { name: string; category: TechnologyCategory }
> = {
  nextjs: { name: "Next.js", category: "frontend" },
  react: { name: "React", category: "frontend" },
  typescript: { name: "TypeScript", category: "language" },
  javascript: { name: "JavaScript", category: "language" },
  tailwindcss: { name: "Tailwind CSS", category: "styling" },
  python: { name: "Python", category: "language" },
  django: { name: "Django", category: "backend" },
  flask: { name: "Flask", category: "backend" },
  fastapi: { name: "FastAPI", category: "backend" },
  postgresql: { name: "PostgreSQL", category: "database" },
  postgres: { name: "PostgreSQL", category: "database" },
  mongodb: { name: "MongoDB", category: "database" },
  mysql: { name: "MySQL", category: "database" },
  sqlite: { name: "SQLite", category: "database" },
  flutter: { name: "Flutter", category: "mobile" },
  dart: { name: "Dart", category: "language" },
  docker: { name: "Docker", category: "infrastructure" },
  kubernetes: { name: "Kubernetes", category: "infrastructure" },
  laravel: { name: "Laravel", category: "backend" },
  vuejs: { name: "Vue", category: "frontend" },
  svelte: { name: "Svelte", category: "frontend" },
  vite: { name: "Vite", category: "tools" },
};

const CATEGORY_ORDER: TechnologyCategory[] = [
  "frontend",
  "backend",
  "mobile",
  "database",
  "styling",
  "infrastructure",
  "language",
  "tools",
];

function normalize(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]/g, "");
}

function parsePackageNames(file: TechnologyFile): string[] {
  const lowerName = file.name.toLowerCase();

  if (lowerName === "package.json" || lowerName === "composer.json") {
    try {
      const manifest: unknown = JSON.parse(file.content);
      if (typeof manifest !== "object" || manifest === null) return [];
      const record = manifest as Record<string, unknown>;
      const sections =
        lowerName === "package.json"
          ? ["dependencies", "devDependencies", "peerDependencies"]
          : ["require", "require-dev"];

      return sections.flatMap((section) => {
        const dependencies = record[section];
        return typeof dependencies === "object" && dependencies !== null
          ? Object.keys(dependencies)
          : [];
      });
    } catch {
      return [];
    }
  }

  if (lowerName === "requirements.txt") {
    return file.content.split(/\r?\n/).flatMap((line) => {
      const match = line.replace(/\s+#.*$/, "").trim().match(/^([A-Za-z0-9_.-]+)/);
      return match ? [match[1]] : [];
    });
  }

  if (lowerName === "pyproject.toml") {
    const quotedDependencies = Array.from(
      file.content.matchAll(/["']([A-Za-z0-9_.-]+)(?:\[[^\]]+\])?(?:[<>=!~][^"']*)?["']/g),
      (match) => match[1],
    );
    const tableDependencies: string[] = [];
    let inDependencySection = false;

    for (const line of file.content.split(/\r?\n/)) {
      const section = line.match(/^\s*\[([^\]]+)\]/);
      if (section) {
        inDependencySection =
          /^tool\.poetry(?:\.group\.[^.]+)?\.dependencies$/i.test(section[1]) ||
          /^project\.optional-dependencies(?:\..+)?$/i.test(section[1]);
        continue;
      }
      const dependency = inDependencySection
        ? line.match(/^\s*([A-Za-z0-9_.-]+)\s*=/)
        : null;
      if (dependency) tableDependencies.push(dependency[1]);
    }

    return [...quotedDependencies, ...tableDependencies];
  }

  if (lowerName === "pipfile") {
    const names: string[] = [];
    let inDependencySection = false;
    for (const line of file.content.split(/\r?\n/)) {
      const section = line.match(/^\s*\[([^\]]+)\]/);
      if (section) {
        inDependencySection = /^(packages|dev-packages)$/i.test(section[1]);
        continue;
      }
      const dependency = inDependencySection
        ? line.match(/^\s*([A-Za-z0-9_.-]+)\s*=/)
        : null;
      if (dependency) names.push(dependency[1]);
    }
    return names;
  }

  if (lowerName === "go.mod") {
    return file.content.split(/\r?\n/).flatMap((line) => {
      const match = line.trim().match(/^(?:require\s+)?([^\s()]+)\s+v[\w.+-]+/);
      return match ? [match[1]] : [];
    });
  }

  if (lowerName === "cargo.toml") {
    const names: string[] = [];
    let inDependencySection = false;
    for (const line of file.content.split(/\r?\n/)) {
      const section = line.match(/^\s*\[([^\]]+)\]/);
      if (section) {
        inDependencySection = /^(?:dev-)?dependencies(?:\.|$)/i.test(section[1]);
        continue;
      }
      const dependency = inDependencySection
        ? line.match(/^\s*([A-Za-z0-9_-]+)\s*=/)
        : null;
      if (dependency) names.push(dependency[1]);
    }
    return names;
  }

  if (lowerName === "pubspec.yaml") {
    const names: string[] = [];
    let inDependencySection = false;
    for (const line of file.content.split(/\r?\n/)) {
      const section = line.match(/^(dependencies|dev_dependencies):\s*$/i);
      if (section) {
        inDependencySection = true;
        continue;
      }
      if (/^[^\s#][^:]*:/.test(line)) inDependencySection = false;
      const dependency = inDependencySection
        ? line.match(/^\s{2}([A-Za-z0-9_-]+):/)
        : null;
      if (dependency && dependency[1] !== "sdk") names.push(dependency[1]);
    }
    return names;
  }

  return [];
}

function detectConfigTechnology(file: TechnologyFile) {
  const name = file.name.toLowerCase();
  if (/^next\.config\.(js|mjs|cjs|ts|mts|cts)$/.test(name)) {
    return { name: "Next.js", category: "frontend" as const };
  }
  if (/^vite\.config\.(js|mjs|cjs|ts|mts|cts)$/.test(name)) {
    return { name: "Vite", category: "tools" as const };
  }
  if (/^tailwind\.config\.(js|mjs|cjs|ts|mts|cts)$/.test(name)) {
    return { name: "Tailwind CSS", category: "styling" as const };
  }
  if (name === "dockerfile") {
    return { name: "Docker", category: "infrastructure" as const };
  }
  if (["docker-compose.yml", "docker-compose.yaml", "compose.yml", "compose.yaml"].includes(name)) {
    return { name: "Docker Compose", category: "infrastructure" as const };
  }
  if (name === "tsconfig.json") {
    return { name: "TypeScript", category: "language" as const };
  }
  if (name === "pubspec.yaml") {
    return { name: "Flutter", category: "mobile" as const };
  }
  if (/^app\.config\.(js|ts)$/.test(name) && /\bexpo\b/i.test(file.content)) {
    return { name: "Expo", category: "mobile" as const };
  }
  if (name === "eas.json") {
    return { name: "Expo", category: "mobile" as const };
  }
  if (name === "app.json") {
    try {
      const config: unknown = JSON.parse(file.content);
      if (typeof config === "object" && config !== null && "expo" in config) {
        return { name: "Expo", category: "mobile" as const };
      }
    } catch {
      return null;
    }
  }
  return null;
}

export function detectTechnologies({
  languages,
  topics,
  files,
}: TechnologyDetectionInput): DetectedTechnology[] {
  const detected = new Map<string, DetectedTechnology>();
  const add = (
    technology: { name: string; category: TechnologyCategory },
    source: TechnologySource,
  ) => {
    const key = normalize(technology.name);
    if (key && !detected.has(key)) {
      detected.set(key, { ...technology, source });
    }
  };

  for (const file of files) {
    for (const dependency of parsePackageNames(file)) {
      const technology = PACKAGE_TECHNOLOGIES[dependency.toLowerCase()];
      if (technology) add(technology, "manifest");
    }
  }

  for (const file of files) {
    const technology = detectConfigTechnology(file);
    if (technology) add(technology, "config");
  }

  for (const topic of topics) {
    const technology = TOPIC_TECHNOLOGIES[normalize(topic)];
    if (technology) add(technology, "topic");
  }

  for (const language of languages) {
    const name = language.trim();
    if (name) add({ name, category: "language" }, "language");
  }

  return [...detected.values()].sort(
    (first, second) =>
      CATEGORY_ORDER.indexOf(first.category) -
      CATEGORY_ORDER.indexOf(second.category),
  );
}

export function summarizeReadme(readme: string): string | null {
  const lines = readme.replace(/<!--[\s\S]*?-->/g, "").split(/\r?\n/);
  const overviewHeading =
    /^#{1,6}\s+(?:project\s+)?overview\s*#*\s*$|^#{1,6}\s+about(?:\s+(?:the|this)\s+project)?\s*#*\s*$/i;
  const headingIndex = lines.findIndex((line) => overviewHeading.test(line.trim()));

  if (headingIndex < 0) return null;

  const overviewLines: string[] = [];
  for (const line of lines.slice(headingIndex + 1)) {
    if (/^\s{0,3}#{1,6}\s+/.test(line)) break;
    overviewLines.push(line);
  }

  const paragraph = overviewLines.join("\n").split(/\n\s*\n/)[0] ?? "";
  const candidate = paragraph
    .split(/\r?\n/)
    .filter((line) => !/^\s*(?:#|!\[|\[!|\x60{3}|<)/.test(line))
    .join(" ")
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[\x60*_~>#]/g, "")
    .replace(/<[^>]*>/g, "")
    .replace(/\s+/g, " ")
    .trim();

  if (!candidate || !/[A-Za-z0-9]/.test(candidate)) return null;

  const sentenceEnd = candidate.search(/[.!?](?=\s|$)/);
  const firstSentence =
    sentenceEnd < 0 ? candidate : candidate.slice(0, sentenceEnd + 1).trim();

  if (firstSentence.length <= 240) return firstSentence;

  const shortened = firstSentence.slice(0, 237);
  const lastSpace = shortened.lastIndexOf(" ");
  return shortened.slice(0, lastSpace > 160 ? lastSpace : 237).trimEnd() + "...";
}
