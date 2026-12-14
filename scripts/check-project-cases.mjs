import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, realpathSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, delimiter, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { loadCourseModule } from "../tests/helpers/course-module.mjs";
import { caseChecks } from "../tests/helpers/project-case-checks.mjs";

const { practiceCases } = loadCourseModule(new URL("../data/project-cases.ts", import.meta.url));
const supported = [...new Set(practiceCases.map(({ runnerLanguage }) => runnerLanguage))];
const selection = process.argv.slice(2);
assert.ok(selection.length && selection.every((language) => supported.includes(language)), "Specify at least one project language.");

const temp = realpathSync(tmpdir());
const directory = mkdtempSync(join(temp, "blinga-project-cases-"));
const windows = process.platform === "win32";
const javaDir = process.env.BLINGA_JAVA_BIN;
const java = (name) => javaDir ? join(javaDir, name + (windows ? ".exe" : "")) : name;
const binary = join(directory, windows ? "demo.exe" : "demo");
const tsc = fileURLToPath(new URL("../node_modules/typescript/lib/tsc.js", import.meta.url));

function execute(language, code, stdin = "") {
  const names = {
    Python: "main.py", "C/C++": "main.cpp", JavaScript: "main.js", Java: "Main.java",
    TypeScript: "main.ts", Go: "main.go", Rust: "main.rs", Kotlin: "Main.kt",
  };
  const path = join(directory, names[language]);
  writeFileSync(path, code, "utf8");
  function run(command, args, input = stdin) {
    const result = spawnSync(command, args, {
      cwd: directory, input, encoding: "utf8", timeout: 90_000, windowsHide: true,
      env: { ...process.env, PYTHONIOENCODING: "utf-8", GOTOOLCHAIN: "local", GOTELEMETRY: "off" },
    });
    assert.ifError(result.error);
    assert.equal(result.status, 0, [command, result.stderr, result.stdout].filter(Boolean).join("\n"));
    return result.stdout.replace(/\r\n/g, "\n").trimEnd();
  }
  switch (language) {
    case "Python": return run("python", [path]);
    case "C/C++":
      run("g++", ["-std=c++17", "-pedantic-errors", "-Wall", "-Wextra", path, "-o", binary]);
      return run(binary, []);
    case "JavaScript": return run(process.execPath, ["--input-type=commonjs", "-"], code);
    case "Java":
      run(java("javac"), ["-encoding", "UTF-8", "--release", "17", path]);
      return run(java("java"), ["-Dfile.encoding=UTF-8", "-cp", directory, "Main"]);
    case "TypeScript":
      run(process.execPath, [tsc, "--strict", "--target", "ES2022", "--module", "commonjs", path]);
      return run(process.execPath, [join(directory, "main.js")]);
    case "Go": return run("go", ["run", "-gcflags=-lang=go1.23", path]);
    case "Rust":
      run(process.env.BLINGA_RUSTC_BIN || "rustc", ["--edition=2015", path, "-o", binary]);
      return run(binary, []);
    case "Kotlin": {
      const lib = process.env.BLINGA_KOTLIN_LIB;
      assert.ok(lib, "Set BLINGA_KOTLIN_LIB to the Kotlin distribution's lib directory.");
      const stdlib = join(lib, "kotlin-stdlib.jar");
      run(java("java"), ["-Dfile.encoding=UTF-8", "-cp", join(lib, "*"),
        "org.jetbrains.kotlin.cli.jvm.K2JVMCompiler",
        "-no-stdlib", "-no-reflect", "-classpath", stdlib,
        "-jvm-target", "17", "-d", directory, path]);
      return run(java("java"), ["-Dfile.encoding=UTF-8", "-cp", [directory, stdlib].join(delimiter), "MainKt"]);
    }
  }
}

function edit(code, patches) {
  for (const [from, to] of patches) {
    assert.ok(code.includes(from), "Reference patch no longer matches: " + from);
    code = code.replace(from, to);
  }
  return code;
}

try {
  for (const language of selection) {
    const projects = practiceCases.filter(({ runnerLanguage }) => runnerLanguage === language);
    for (const project of projects) {
      const { complete, boundary } = caseChecks[project.slug];
      const label = language + "/" + project.slug;
      const raw = execute(language, project.starterCode, project.stdin);
      assert.notEqual(raw, project.expectedOutput, label + " starter already meets the sample");
      const code = edit(project.starterCode, complete);
      assert.equal(execute(language, code, project.stdin), project.expectedOutput, label + " sample");
      assert.equal(execute(language, edit(code, boundary.slice(0, -1)), project.stdin), boundary.at(-1), label + " boundary");
      console.log(label + ": starter, sample and boundary verified");
    }
  }
} finally {
  const target = realpathSync(directory);
  assert.ok(dirname(target) === temp && basename(target).startsWith("blinga-project-cases-"), "Refusing cleanup outside the task test folder.");
  rmSync(target, { recursive: true, force: true });
}

