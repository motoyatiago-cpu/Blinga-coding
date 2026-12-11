import assert from "node:assert/strict";
import test from "node:test";
import { loadCourseModule } from "./helpers/course-module.mjs";

const { courseDefinitions, languageOrder } = loadCourseModule();
const { default: worker } = await import("../dist/server/index.js");

async function render(path) {
  const response = await worker.fetch(new Request(`http://localhost${path}`, {
    headers: { accept: "text/html" },
  }), {
    ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) },
  }, {
    waitUntil() {},
    passThroughOnException() {},
  });
  assert.equal(response.status, 200, path);
  return (await response.text()).replace(/<!--.*?-->/g, "");
}

function textForHtml(text) {
  return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#x27;");
}

test("the Bento homepage offers every real course and derives its totals from the curriculum", async () => {
  const html = await render("/home");
  const languageGrid = Array.from(html.matchAll(/<a class="sh-lang [^"]+" href="([^"]+)"/g), ([, href]) => new URL(href.replaceAll("&amp;", "&"), "http://localhost"));
  assert.deepEqual(languageGrid.map((url) => url.searchParams.get("lang")), [...languageOrder]);
  for (const url of languageGrid) {
    const language = url.searchParams.get("lang");
    const index = Number(url.searchParams.get("topic")) - 1;
    assert.equal(url.pathname, "/home");
    assert.equal(url.hash, "#learn");
    assert.ok(courseDefinitions[language].lessons[index], url.href);
  }
  const lessons = languageOrder.flatMap((lang) => courseDefinitions[lang].lessons);
  const exercises = lessons.reduce((total, lesson) => total + lesson.exercises.length, 0);
  assert.match(html, new RegExp(`<dt>门语言</dt><dd>${languageOrder.length}</dd>`));
  assert.match(html, new RegExp(`<dt>个章节</dt><dd>${lessons.length}</dd>`));
  assert.match(html, new RegExp(`<dt>项练习</dt><dd>${exercises}</dd>`));
  assert.match(html, /href="\/profile\?tab=history"/);
  assert.match(html, /正在读取学习进度/);
  assert.doesNotMatch(html, /aria-label="整体学习进度"/);
});

test("the three-column reader renders the selected course's real data for every supported language", async () => {
  for (const lang of languageOrder) {
    const course = courseDefinitions[lang];
    const topicIndex = Math.min(5, course.lessons.length - 1);
    const lesson = course.lessons[topicIndex];
    const href = `/home?lang=${encodeURIComponent(lang)}&topic=${topicIndex + 1}`;
    const html = await render(href);
    assert.match(html, /class="studio-workspace-grid studio-reader-grid"/, lang);
    assert.match(html, /class="studio-reader-rail"/, lang);
    assert.match(html, /class="studio-reader-main"/, lang);
    assert.match(html, /class="studio-reader-aside"/, lang);
    assert.ok(html.includes(textForHtml(lesson.title)), lang);
    assert.ok(html.includes(textForHtml(lesson.objectives[0])), lang);
    assert.ok(html.includes(textForHtml(lesson.output.split("\n")[0])), lang);
    assert.match(html, /<h3>示例执行过程与边界<\/h3>/);
    for (const paragraph of lesson.explanation) {
      assert.ok(html.includes(textForHtml(paragraph)), lesson.id);
    }
    assert.match(html, /class="studio-reader-shortcuts"/, lang);
    const explanation = html.slice(html.indexOf('id="lesson-concepts"'), html.indexOf('id="lesson-errors"'));
    assert.ok(explanation.includes(`href="${href.replace("&", "&amp;")}#map"`), lang);
    assert.match(explanation, /知识图谱<\/a>/);
    const extensions = html.slice(html.indexOf("学习拓展"), html.indexOf("Blinga 小助手"));
    assert.match(extensions, /href="\/review"[^\n]+错题复习/);
    for (const [index, exercise] of lesson.exercises.entries()) {
      assert.ok(html.includes(`href="#lesson-exercise-${index + 1}"`), lang);
      assert.ok(html.includes(`id="lesson-exercise-${index + 1}"`), lang);
      assert.ok(html.includes(textForHtml(exercise.title)), lang);
    }
    assert.ok(html.includes(`href="${href.replace("&", "&amp;")}#learn" aria-current="page"`), lang);
  }
});

test("the course catalog retains every canonical chapter URL and exposes only actual exercise totals", async () => {
  const course = courseDefinitions.Python;
  const html = await render(`/courses/${course.slug}`);
  assert.match(html, /class="studio-course-catalog"/);
  const exerciseCount = course.lessons.reduce((count, lesson) => count + lesson.exercises.length, 0);
  assert.ok(html.includes(`${exerciseCount} 个分级练习`));
  course.lessons.forEach((lesson, topicIndex) => {
    assert.ok(html.includes(`lang=Python&amp;topic=${topicIndex + 1}#learn`), lesson.id);
    assert.ok(html.includes(textForHtml(lesson.title)), lesson.id);
  });
});

test("duplicate deep-link parameters render the same first lesson as browser URLSearchParams", async () => {
  const html = await render("/home?lang=Go&lang=Python&topic=2&topic=7");
  assert.ok(html.includes(textForHtml(courseDefinitions.Go.lessons[1].title)));
  assert.match(html, /href="\/home\?lang=Go&amp;topic=2#learn" aria-current="page"/);
});
