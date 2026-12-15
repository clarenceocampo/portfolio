import assert from "node:assert/strict";
import test from "node:test";
import {
  detectTechnologies,
  summarizeReadme,
} from "../../lib/technology-detector.ts";

test("detects and deduplicates dependencies, topics, and languages", () => {
  const technologies = detectTechnologies({
    languages: ["TypeScript"],
    topics: ["nextjs", "typescript"],
    files: [
      {
        name: "package.json",
        content: JSON.stringify({
          dependencies: {
            next: "^16.0.0",
            react: "^19.0.0",
            tailwindcss: "^4.0.0",
          },
        }),
      },
    ],
  });

  assert.deepEqual(
    technologies.map(({ name }) => name),
    ["Next.js", "React", "Tailwind CSS", "TypeScript"],
  );
});

test("summarizes the first useful README paragraph without markdown links", () => {
  const summary = summarizeReadme(
    "# Project\n\nA [helpful project](https://example.com) summary.\n\nAnother paragraph.",
  );

  assert.equal(summary, "A helpful project summary.");
});

test("returns null when a README has no useful prose", () => {
  assert.equal(summarizeReadme("# Heading\n\n![diagram](image.png)"), null);
});