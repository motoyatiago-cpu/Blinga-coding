import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { loadCourseModule } from "./helpers/course-module.mjs";
import { caseChecks } from "./helpers/project-case-checks.mjs";

async function source(path) {
  return readFile(new URL(path, import.meta.url), "utf8");
}

test("keeps the original project keys and adds two independent runnable cases for all eight languages", () => {
  const data = loadCourseModule(new URL("../data/project-blueprints.ts", import.meta.url));
  const { practiceCases } = loadCourseModule(new URL("../data/project-cases.ts", import.meta.url));
  const { courseDefinitions, languageOrder } = loadCourseModule();
  const legacy = [
    ["python", "study-scoreboard", "model-data,calculate,report", true],
    ["python", "reading-log", "book-model,library,summary", false],
    ["c-cpp", "temperature-audit", "samples,statistics,audit", true],
    ["c-cpp", "inventory-console", "item-class,operations,scenarios", false],
    ["javascript", "task-summary", "filter,priority,format", true],
    ["javascript", "request-dashboard", "state-model,async-flow,render", false],
    ["java", "expense-summary", "expenses,aggregate,print", true],
    ["java", "support-queue", "ticket,queue,validation", false],
  ];

  assert.deepEqual(Array.from(data.PROJECT_LANGUAGE_SLUGS), Array.from(languageOrder, (lang) => courseDefinitions[lang].slug));
  assert.equal(data.PROJECT_BLUEPRINTS.length, 24);
  assert.equal(new Set(data.PROJECT_BLUEPRINTS.map(({ language, slug }) => language + "/" + slug)).size, 24);
  assert.deepEqual(Array.from(practiceCases, ({ slug }) => slug).sort(), Object.keys(caseChecks).sort());

  for (const [language, slug, milestoneKeys, runnable] of legacy) {
    const project = data.getProjectBlueprint(language, slug);
    assert.ok(project, slug);
    assert.equal(project.milestones.map(({ id }) => id).join(","), milestoneKeys, slug);
    assert.equal(project.runnable, runnable, slug);
  }

  for (const language of data.PROJECT_LANGUAGE_SLUGS) {
    const projects = data.getProjectsForLanguage(language);
    const earlier = legacy.filter(([slug]) => slug === language);
    assert.equal(projects.length, earlier.length + 2, language);
    assert.equal(projects.filter((project) => project.runnable).length, (earlier.length ? 1 : 0) + 2, language);
    for (const project of projects) {
      const course = courseDefinitions[project.languageName];
      assert.equal(course.slug, language, project.slug);
      assert.equal(project.runnerLanguage, project.languageName, project.slug);
      assert.equal(project.milestones.length, 3);
      assert.ok(project.successCriteria.length >= 3);
      assert.ok(project.starterCode.length > 20 && project.starterCode.length <= 12_000);
      assert.ok(project.milestones.every((milestone) => course.lessons[milestone.topicIndex]), project.slug);
      assert.equal(new Set(project.milestones.map((milestone) => milestone.id)).size, project.milestones.length);
      if (project.runnable) assert.ok(project.expectedOutput?.trim(), project.slug);
      if (Object.hasOwn(caseChecks, project.slug)) {
        assert.match(project.starterCode, /TODO：/, project.slug);
        assert.ok(project.runnable && project.references.length, project.slug);
        for (const reference of project.references) {
          assert.equal(new URL(reference.url).protocol, "https:", project.slug);
          assert.ok(reference.label, project.slug);
        }
        for (const [target] of caseChecks[project.slug].complete) {
          assert.ok(project.starterCode.includes(target), project.slug);
        }
      }
    }
  }
});

test("course project links only target rendered language anchors", () => {
  const data = loadCourseModule(new URL("../data/project-languages.ts", import.meta.url));
  for (const slug of data.PROJECT_LANGUAGE_SLUGS) {
    assert.equal(data.getProjectPracticeLink(slug).href, `/projects#${slug}`);
    assert.equal(data.getProjectPracticeLink(slug).label, "项目实战");
  }
  for (const slug of ["unknown", "constructor"]) {
    assert.equal(data.getProjectPracticeLink(slug).href, "/projects");
    assert.equal(data.getProjectPracticeLink(slug).label, "浏览项目实战");
  }
});

test("catalog and detail routes are server-first with a focused interactive workflow", async () => {
  const [catalog, detail, workflow, course, css] = await Promise.all([
    source("../app/projects/page.tsx"),
    source("../app/projects/[language]/[project]/page.tsx"),
    source("../app/projects/project-workflow.tsx"),
    source("../app/studio-reading.tsx"),
    source("../app/projects/projects.css"),
  ]);

  assert.doesNotMatch(catalog, /"use client"/);
  assert.doesNotMatch(detail, /"use client"/);
  assert.match(detail, /notFound\(\)/);
  assert.match(workflow, /^"use client"/);
  assert.match(workflow, /fetch\("\/api\/auth\/session"/);
  assert.match(workflow, /\/api\/projects\/progress\?language=/);
  assert.match(workflow, /fetch\("\/api\/run"/);
  assert.match(workflow, /auth === "guest"/);
  assert.match(workflow, /disabled=\{auth !== "authenticated"/);
  assert.match(workflow, /aria-live="polite"/);
  assert.match(course, /getProjectPracticeLink\(course\.slug\)/);
  assert.match(course, /href=\{projectPractice\.href\}>[^\n]+\{projectPractice\.label\}/);
  assert.match(css, /min-height:44px/);
  assert.match(css, /prefers-reduced-motion:reduce/);
  assert.match(css, /@media \(max-width:560px\)/);
  assert.match(css, /:focus-visible/);
});

test("project progress API is authenticated, owner-scoped, bounded, and CSRF protected", async () => {
  const [worker, migration, schema, profile] = await Promise.all([
    source("../worker/projects.ts"),
    source("../drizzle/0015_project_learning.sql"),
    source("../db/schema.ts"),
    source("../worker/profile.ts"),
  ]);

  assert.match(worker, /resolvePrincipal\(request, env\)/);
  assert.match(worker, /if \(!principal\).*401/);
  assert.match(worker, /sameOrigin\(request\)/);
  assert.match(worker, /MAX_REQUEST_BYTES = 2_048/);
  assert.match(worker, /MAX_WRITES_PER_MINUTE = 20/);
  assert.match(worker, /owner_key = \? AND language = \? AND project_slug = \?/);
  assert.match(worker, /VALID_STATUSES\.has\(status\)/);
  assert.match(worker, /"Cache-Control": "no-store"/);
  assert.match(worker, /"Retry-After": "60"/);
  assert.doesNotMatch(worker, /body\.(?:userId|ownerKey)/);

  assert.match(migration, /CREATE TABLE `project_progress`/);
  assert.match(migration, /PRIMARY KEY\(`owner_key`, `language`, `project_slug`\)/);
  assert.match(migration, /project_progress_owner_updated_idx/);
  assert.match(migration, /PRAGMA optimize/);
  assert.match(schema, /export const projectProgress/);
  assert.match(profile, /\["projectProgress", "project_progress", "owner_key"\]/);
  assert.match(profile, /table === "project_progress"\s*\? "owner_key"/);
});
