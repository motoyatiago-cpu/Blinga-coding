import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { resolve } from "node:path";
import test from "node:test";
import ts from "typescript";
import { loadCourseModule } from "./helpers/course-module.mjs";

const { courseDefinitions } = loadCourseModule();
const { baseTeaching, fineTeaching, lessonTeaching, getTeachingSections } = loadCourseModule(new URL("../data/course-content/deepening/index.ts", import.meta.url));

test("every existing lesson has independent, complete teaching sections", () => {
  const lessons = Object.values(courseDefinitions).flatMap((course) => course.lessons);
  const ids = lessons.map((lesson) => lesson.id).sort();
  assert.deepEqual(Object.keys(lessonTeaching).sort(), ids);
  assert.deepEqual(Object.keys(fineTeaching).sort(), ids);
  for (const lesson of lessons) {
    const sections = getTeachingSections(lesson.id);
    const earlier = baseTeaching[lesson.id];
    assert.ok(sections.length >= 5, lesson.id + ": too few independently practiced topics");
    assert.ok(sections.length > earlier.length, lesson.id + ": missing new micro-topics");
    assert.equal(new Set(sections.map((item) => item.title)).size, sections.length, lesson.id);
    assert.equal(new Set(sections.map((item) => item.code)).size, sections.length, lesson.id);
    assert.equal(new Set(sections.map((item) => item.practice?.[0])).size, sections.length, lesson.id + ": duplicated practice");
    for (const [index, section] of sections.entries()) {
      const { practice, ...originalFields } = section;
      if (index < earlier.length) {
        assert.deepEqual(Object.entries(originalFields), Object.entries(earlier[index]), lesson.id + ": existing teaching changed");
        assert.match(section.pitfall, /\p{Script=Han}/u, lesson.id + ": missing common error");
        assert.match(section.application, /\p{Script=Han}/u, lesson.id + ": missing use case");
      }
      for (const field of ["title", "concept", "syntax", "walkthrough"]) {
        assert.match(section[field], /\p{Script=Han}/u, lesson.id + ": " + field);
      }
      assert.equal(practice?.length, 2, lesson.id + ": missing task or self-check");
      for (const text of practice) assert.match(text, /\p{Script=Han}/u, lesson.id + ": missing Chinese exercise text");
      assert.notEqual(practice[0], practice[1], lesson.id + ": self-check repeats task");
      assert.match(section.code, /(?:\/\/|#)[^\n]*\p{Script=Han}/u, lesson.id + ": missing Chinese code comment");
      assert.ok(section.output.trim(), lesson.id + ": missing expected output");
      assert.notEqual(section.code.trim(), lesson.code.trim(), lesson.id + ": repeated main example");
    }
  }
  assert.equal(getTeachingSections("unknown").length, 0);
  assert.equal(getTeachingSections("constructor").length, 0);
});

test("all supplemental JavaScript and TypeScript examples run and match documented output", () => {
  const options = {
    strict: true,
    types: [],
    target: ts.ScriptTarget.ES2022,
    module: ts.ModuleKind.CommonJS,
    moduleDetection: ts.ModuleDetectionKind.Force,
    skipLibCheck: true,
  };
  const snippets = new Map();
  for (const lesson of courseDefinitions.TypeScript.lessons) {
    getTeachingSections(lesson.id).forEach((section, index) => {
      snippets.set(resolve("tests", "__virtual_teaching__", lesson.id + "-" + (index + 1) + ".ts"), section.code);
    });
  }
  const host = ts.createCompilerHost(options);
  const getSourceFile = host.getSourceFile.bind(host);
  host.getSourceFile = (name, target, onError, fresh) => {
    const source = snippets.get(resolve(name));
    return source === undefined ? getSourceFile(name, target, onError, fresh) : ts.createSourceFile(name, source, target, true);
  };
  const program = ts.createProgram([...snippets.keys()], options, host);
  const diagnostics = ts.getPreEmitDiagnostics(program);
  assert.deepEqual(diagnostics.map((diagnostic) => ({
    file: diagnostic.file?.fileName,
    message: ts.flattenDiagnosticMessageText(diagnostic.messageText, "\n"),
  })), []);

  for (const language of ["JavaScript", "TypeScript"]) {
    for (const lesson of courseDefinitions[language].lessons) {
      for (const section of getTeachingSections(lesson.id)) {
        const label = lesson.id + ": " + section.title;
        const input = language === "TypeScript" ? ts.transpileModule(section.code, { compilerOptions: options }).outputText : section.code;
        const result = spawnSync(process.execPath, ["--input-type=commonjs", "-"], { input, encoding: "utf8", timeout: 5000, windowsHide: true });
        assert.ifError(result.error);
        assert.equal(result.status, 0, label + "\n" + result.stderr);
        assert.equal(result.stdout.replace(/\r\n/g, "\n").trimEnd(), section.output, label);
      }
    }
  }
});
