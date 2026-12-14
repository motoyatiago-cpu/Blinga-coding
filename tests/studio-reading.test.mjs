import assert from "node:assert/strict";
import test from "node:test";
import { loadCourseModule } from "./helpers/course-module.mjs";

const { courseDefinitions, languageOrder } = loadCourseModule();
const { getTeachingSections } = loadCourseModule(new URL("../data/course-content/deepening/index.ts", import.meta.url));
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

function assertExample(html, { id, code, output, label, heading = "代码示例" }) {
  assert.ok(html.includes(`class="studio-reader-example-pair" id="${id}"`), label);
  const codeTitleId = id === "course-example" ? "studio-reader-example-title" : `${id}-code`;
  const outputTitleId = id === "course-example" ? "studio-reader-output-title" : `${id}-output`;
  assert.ok(html.includes(`class="studio-reader-example" aria-labelledby="${codeTitleId}"`), label);
  assert.ok(html.includes(`class="studio-reader-output" aria-labelledby="${outputTitleId}"`), label);

  const codePanel = html.match(/<section class="studio-reader-example"[^>]*>([\s\S]*?)<\/section>/)?.[1];
  assert.ok(codePanel, label);
  assert.ok(codePanel.includes(`<h3 id="${codeTitleId}">`), label);
  assert.ok(codePanel.includes(`${heading}</h3>`), label);
  assert.match(codePanel, /<button\b[^>]*>[\s\S]*?复制代码<\/button>/, label);
  const renderedCode = codePanel.match(/<pre[^>]*><code>([\s\S]*?)<\/code><\/pre>/)?.[1];
  assert.ok(renderedCode, label);
  assert.equal(
    renderedCode
      .replace(/<span\b[^>]*class="studio-reader-line-number">\d+<\/span>/g, "")
      .replace(/<\/?span\b[^>]*>/g, ""),
    textForHtml(code + "\n"),
    label,
  );

  const outputPanel = html.match(/<section class="studio-reader-output"[^>]*>([\s\S]*?)<\/section>/)?.[1];
  assert.ok(outputPanel, label);
  assert.ok(outputPanel.includes(`<h3 id="${outputTitleId}">`), label);
  assert.match(outputPanel, /预期运行结果/, label);
  assert.ok(outputPanel.includes(`<pre><code>${textForHtml(output)}</code></pre>`), label);
  assert.match(outputPanel, /<button\b[^>]*>[\s\S]*?运行示例<\/button>/, label);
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
    const graphStart = explanation.indexOf('class="studio-reader-inline-graph');
    const exampleStart = explanation.indexOf('id="course-example"');
    assert.ok(graphStart >= 0 && graphStart < exampleStart, `${lesson.id} should show its graph before the example`);
    const graph = explanation.slice(graphStart, exampleStart);
    assert.match(graph, /本节知识图谱/);
    assert.doesNotMatch(graph, /<(?:details|template)\b/);
    assert.ok(graph.includes(textForHtml(lesson.topic)), lesson.id);
    for (const concept of lesson.concepts) {
      assert.ok(graph.includes(textForHtml(concept.title)), `${lesson.id}: ${concept.title}`);
    }
    assert.ok(graph.includes(`href="${href.replace("&", "&amp;")}#map"`), lang);
    assert.match(graph, /打开完整图谱\s*<\/a>/);

    const output = explanation.match(/<section class="studio-reader-output"[^>]*>[\s\S]*?<\/section>/)?.[0];
    assert.ok(output, `${lesson.id} should retain the example output panel`);
    assert.match(output, /预期运行结果/);
    assert.ok(output.includes(textForHtml(lesson.output.split("\n")[0])), lesson.id);
    const buttons = output.match(/<button\b[^>]*>[\s\S]*?<\/button>/g) ?? [];
    assert.ok(buttons.some((button) => button.includes("运行示例")), `${lesson.id} should render an actionable run button`);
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

test("all 88 lessons render independent teaching sections through the existing example panels", async () => {
  let renderedLessons = 0;
  for (const lang of languageOrder) {
    for (const [topicIndex, lesson] of courseDefinitions[lang].lessons.entries()) {
      const href = `/home?lang=${encodeURIComponent(lang)}&topic=${topicIndex + 1}`;
      const html = await render(href);
      const explanation = html.slice(html.indexOf('id="lesson-concepts"'), html.indexOf('id="lesson-errors"'));
      const parts = getTeachingSections(lesson.id);
      const ids = [...explanation.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]);
      assert.equal(new Set(ids).size, ids.length, `${lesson.id}: duplicate heading or example IDs`);
      assert.equal(ids.filter((id) => id === "course-example").length, 1, lesson.id);
      assert.equal(
        [...explanation.matchAll(/<section id="lesson-deepening-[^"]+"/g)].length,
        parts.length,
        lesson.id,
      );
      assert.equal(
        [...explanation.matchAll(/class="studio-reader-example-pair" id="/g)].length,
        parts.length + 1,
        `${lesson.id}: each example needs its own code/output pair`,
      );
      assert.ok(explanation.includes(`href="${href.replace("&", "&amp;")}#map"`), lesson.id);
      const firstPartStart = explanation.indexOf(`<section id="lesson-deepening-${lesson.id}-1"`);
      assert.ok(firstPartStart > 0, `${lesson.id}: missing supplemental teaching`);
      assertExample(explanation.slice(0, firstPartStart), {
        id: "course-example",
        code: lesson.code,
        output: lesson.output,
        label: `${lesson.id}: primary example`,
      });
      for (const [index, part] of parts.entries()) {
        const id = `lesson-deepening-${lesson.id}-${index + 1}`;
        const label = `${lesson.id}: ${part.title}`;
        const start = explanation.indexOf(`<section id="${id}" aria-labelledby="${id}-title">`);
        assert.ok(start >= firstPartStart, label);
        const rest = explanation.slice(start + 1);
        const end = rest.indexOf('<section id="lesson-deepening-');
        const section = end === -1 ? rest : rest.slice(0, end);
        assert.ok(section.includes(`<h3 id="${id}-title">${textForHtml(part.title)}</h3>`), label);
        for (const field of ["concept", "syntax", "walkthrough", "pitfall", "application"]) {
          if (part[field]) assert.ok(section.includes(textForHtml(part[field])), `${label}: missing ${field}`);
        }
        assert.ok(section.includes(`<strong>动手练习：</strong>${textForHtml(part.practice[0])}`), label);
        assert.ok(section.includes(`<strong>自检：</strong>${textForHtml(part.practice[1])}`), label);
        if (part.stdin) {
          assert.ok(section.includes("本次使用的示例输入"), label);
          assert.ok(section.includes(`<pre><code>${textForHtml(part.stdin)}</code></pre>`), label);
        }
        assertExample(section, {
          id: `${id}-example`, code: part.code, output: part.output, label,
          heading: `代码示例 ${String(index + 1).padStart(2, "0")}`,
        });
      }
      const extensions = html.slice(html.indexOf("学习拓展"), html.indexOf("Blinga 小助手"));
      assert.match(extensions, /<button\b[^>]*>[\s\S]*?学习笔记[\s\S]*?<\/button>/, lesson.id);
      assert.match(extensions, /href="\/review"[^\n]+错题复习/, lesson.id);
      assert.ok(extensions.includes(`href="/projects#${courseDefinitions[lang].slug}"`), lesson.id);
      for (const reference of lesson.furtherReading) {
        assert.ok(extensions.includes(`href="${textForHtml(reference.url)}"`), lesson.id);
      }
      renderedLessons++;
    }
  }
  assert.equal(renderedLessons, 88);
});

test("the inline graph preserves the custom Python loop branches without loading the full graph editor", async () => {
  const html = await render("/home?lang=Python&topic=4");
  const inline = html.slice(html.indexOf('class="studio-reader-inline-graph"'), html.indexOf('id="course-example"'));
  assert.match(inline, /本节知识图谱/);
  assert.match(inline, /for 遍历/);
  assert.match(inline, /流程控制[\s\S]*?<ul class="studio-reader-graph-branches">[\s\S]*?break[\s\S]*?continue/);
  assert.doesNotMatch(html, /class="studio-graph-canvas"|knowledge-graph-[^"']+\.(?:js|css)/);
});

test("duplicate deep-link parameters render the same first lesson as browser URLSearchParams", async () => {
  const html = await render("/home?lang=Go&lang=Python&topic=2&topic=7");
  assert.ok(html.includes(textForHtml(courseDefinitions.Go.lessons[1].title)));
  assert.match(html, /href="\/home\?lang=Go&amp;topic=2#learn" aria-current="page"/);
});

test("the reader example runner forwards the provided stdin and does not count as a judged attempt", async (t) => {
  const lesson = courseDefinitions.Python.lessons[0];
  assert.ok(lesson.judge.stdin, "this example exercises an input-reading program");
  const actualOutput = "这是执行服务返回的真实输出\n";
  let submission;
  t.mock.method(globalThis, "fetch", async (url, init) => {
    assert.equal(new URL(url).pathname, "/submissions");
    submission = JSON.parse(init.body);
    return Response.json({
      status: { id: 3, description: "Accepted" },
      stdout: Buffer.from(actualOutput, "utf8").toString("base64"),
      exit_code: 0,
    });
  });

  const response = await worker.fetch(new Request("http://localhost/api/run", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ language: "Python", code: lesson.code, stdin: lesson.judge.stdin, judge: false }),
  }), { CODE_RUNNER_URL: "https://runner.example" }, { waitUntil() {}, passThroughOnException() {} });

  assert.equal(response.status, 200);
  const result = await response.json();
  assert.ok(submission, "the response must come from the execution backend");
  assert.equal(Buffer.from(submission.source_code, "base64").toString("utf8"), lesson.code);
  assert.equal(Buffer.from(submission.stdin, "base64").toString("utf8"), lesson.judge.stdin);
  assert.equal(submission.enable_network, false);
  assert.equal(result.stdout, actualOutput);
  assert.notEqual(result.stdout, lesson.output);
  assert.equal(result.judge, undefined);
  assert.equal(result.completionSaved, false);
  assert.equal(result.runRecorded, false);
});
