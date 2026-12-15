import assert from "node:assert/strict";
import test from "node:test";
import { selectFeaturedProject } from "../../lib/projects.ts";
import type { PublicRepository } from "../../lib/github.ts";

function repository(
  name: string,
  topics: string[] = [],
  lastUpdated: string | null = null,
): PublicRepository {
  return {
    name,
    description: null,
    url: "https://github.com/owner/" + name,
    language: "TypeScript",
    topics,
    lastUpdated,
    updatedAt: null,
    defaultBranch: "main",
  };
}

test("selects the single active project ahead of completed projects", () => {
  const active = repository("active", ["portfolio-active"]);
  const completed = repository("completed", ["portfolio-completed"]);

  assert.deepEqual(selectFeaturedProject([completed, active]), {
    status: "active",
    project: active,
    message: null,
  });
});

test("reports a configuration error when multiple projects are active", () => {
  const result = selectFeaturedProject([
    repository("one", ["portfolio-active"]),
    repository("two", ["portfolio-active"]),
  ]);

  assert.equal(result.status, "configuration-error");
  assert.equal(result.project, null);
});

test("selects the most recently pushed completed project", () => {
  const older = repository(
    "older",
    ["portfolio-completed"],
    "2025-01-01T00:00:00Z",
  );
  const newer = repository(
    "newer",
    ["portfolio-completed"],
    "2025-06-01T00:00:00Z",
  );

  assert.equal(selectFeaturedProject([older, newer]).project?.name, "newer");
});

test("uses exploring state when no repository has a portfolio status topic", () => {
  const result = selectFeaturedProject([repository("unmarked")]);

  assert.equal(result.status, "exploring");
  assert.equal(result.project, null);
  assert.ok(result.message);
});