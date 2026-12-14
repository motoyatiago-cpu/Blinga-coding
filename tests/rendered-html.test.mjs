import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { loadCourseModule } from "./helpers/course-module.mjs";

const extendedLanguages = [
  ["typescript", "TypeScript", 101],
  ["go", "Go", 107],
  ["rust", "Rust", 108],
  ["kotlin", "Kotlin", 111],
];

async function readLayout() {
  const sources = await Promise.all(["layout.tsx", "site-effects.tsx"].map((file) => readFile(new URL(`../app/${file}`, import.meta.url), "utf8")));
  return sources.join("\n");
}

async function render(pathname = "/home") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${pathname}`, {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the Bento homepage separately from the lesson workspace", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>Blinga coding · AI 编程学习平台<\/title>/i);
  assert.match(html, /class="studio-home"/);
  assert.match(html, /让每一个创意/);
  assert.match(html, /我的学习进度/);
  assert.match(html, /学习动态/);
  assert.match(html, /在线实训/);
  assert.doesNotMatch(html, /class="studio-reader-main"|class="studio-lab"|class="studio-graph"/);
  assert.doesNotMatch(html, /knowledge-graph-[^"']+\.(?:js|css)/);
  assert.doesNotMatch(html, /停止输入 500ms 后自动保存/);
  assert.match(html, /全站课程与 AI 搜索/);
  assert.match(html, /AI 智能问答/);
  assert.match(html, /发送问题/);
  assert.doesNotMatch(html, /Codex is working|Your site is taking shape/);
});

test("new language catalogs expose all ten lessons and cross-language links", async () => {
  const { courseDefinitions } = loadCourseModule();
  for (const [slug, name] of extendedLanguages) {
    const response = await render(`/courses/${slug}`);
    assert.equal(response.status, 200);
    const html = await response.text();
    assert.ok(html.replace(/<!--.*?-->/g, "").includes(`${name} 分级课程`));
    courseDefinitions[name].lessons.forEach((lesson, index) => {
      const title = lesson.title.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#x27;");
      assert.ok(html.includes(title), lesson.id);
      assert.ok(html.includes(`lang=${name}&amp;topic=${index + 1}#learn`), lesson.id);
    });
    assert.match(html, /\/courses\/python/);
    assert.doesNotMatch(html, /新增内容顺延到第八至十节/);
  }
});

test("expanded catalogs expose appended lessons without changing existing course links", async () => {
  const response = await render("/courses/python");
  const html = await response.text();
  assert.match(html, /迭代器与生成器/);
  assert.match(html, /JSON 与数据交换/);
  assert.match(html, /lang=Python&amp;topic=12#learn/);
  assert.match(html, /lang=Python&amp;topic=7#learn/);
  const workspace = await (await render("/home?lang=Python&topic=4#learn")).text();
  assert.match(workspace, /id="mobile-language-select"/);
  assert.match(workspace, /<option[^>]*>TypeScript<\/option>/);
  assert.match(workspace, /<option[^>]*>Go<\/option>/);
  assert.match(workspace, /<option[^>]*>Rust<\/option>/);
  assert.match(workspace, /<option[^>]*>Kotlin<\/option>/);
});

test("the project catalog and each new case render through the existing lab and milestone workflow", async () => {
  const { PROJECT_LANGUAGE_SLUGS, PROJECT_BLUEPRINTS } = loadCourseModule(new URL("../data/project-blueprints.ts", import.meta.url));
  const { practiceCases } = loadCourseModule(new URL("../data/project-cases.ts", import.meta.url));
  const catalog = await render("/projects");
  assert.equal(catalog.status, 200);
  const index = (await catalog.text()).replace(/<!--.*?-->/g, "");
  assert.equal([...index.matchAll(/class="project-card"/g)].length, PROJECT_BLUEPRINTS.length);
  for (const language of PROJECT_LANGUAGE_SLUGS) {
    assert.ok(index.includes(`class="projects-language" id="${language}"`), language);
  }
  for (const project of practiceCases) {
    const pathname = `/projects/${project.language}/${project.slug}`;
    assert.ok(index.includes(`href="${pathname}"`), pathname);
    const response = await render(pathname);
    assert.equal(response.status, 200, pathname);
    const detail = (await response.text()).replace(/<!--.*?-->/g, "");
    assert.ok(detail.includes(`<h1>${project.title}</h1>`), pathname);
    const editors = [...detail.matchAll(/<textarea\b[^>]+id="project-code"[^>]*>([\s\S]*?)<\/textarea>/g)];
    assert.equal(editors.length, 1, pathname);
    assert.match(editors[0][1], /TODO：/, pathname);
    assert.match(detail, /class="project-run-button"[^>]*>运行代码<\/button>/, pathname);
    assert.match(detail, /aria-labelledby="milestone-title"/, pathname);
    for (const milestone of project.milestones) {
      assert.ok(detail.includes(`href="/home?lang=${encodeURIComponent(project.languageName)}&amp;topic=${milestone.topicIndex + 1}#learn"`), pathname);
    }
    for (const { url } of project.references) {
      assert.ok(detail.includes(`href="${url}" target="_blank" rel="noreferrer"`), pathname);
    }
  }
  assert.equal((await render("/projects/python/constructor")).status, 404);
});

test("unknown and prototype-named course routes return 404 without rendering a different language", async () => {
  for (const slug of ["not-a-language", "constructor", "__proto__", "toString"]) {
    const response = await render(`/courses/${slug}`);
    assert.equal(response.status, 404, slug);
    const html = await response.text();
    assert.doesNotMatch(html, /class="course-catalog"/);
  }
});

test("workspace and catalog headers keep utilities without the primary navigation links", async () => {
  for (const [slug, name] of extendedLanguages) {
    for (const path of [`/courses/${slug}`, `/home?lang=${name}&topic=2`]) {
      const html = await (await render(path)).text();
      const header = html.match(/<header class="studio-topbar"[^>]*>[\s\S]*?<\/header>/)?.[0];
      assert.ok(header, path);
      assert.match(header, /class="studio-brand" href="\/home"/);
      assert.match(header, /class="[^"]*theme-toggle/);
      assert.doesNotMatch(header, /studio-primary-nav|href="[^"]*#(?:map|lab|notes)"|href="\/(?:review|projects|forum)"/);
      if (path.startsWith("/home")) assert.match(header, /class="studio-search search-trigger"/);
    }
  }
});

test("new languages reach the existing judge adapter with isolated submissions", async (t) => {
  const { default: worker } = await import(new URL("../dist/server/index.js", import.meta.url).href);
  const { courseDefinitions } = loadCourseModule();
  for (const [, language, languageId] of extendedLanguages) {
    const lesson = courseDefinitions[language].lessons[9];
    let called = false;
    const mocked = t.mock.method(globalThis, "fetch", async (url, init) => {
      called = true;
      assert.ok(String(url).startsWith("https://runner.example/submissions?"));
      const sent = JSON.parse(init.body);
      assert.equal(sent.language_id, languageId);
      assert.equal(sent.enable_network, false);
      assert.equal(Buffer.from(sent.source_code, "base64").toString("utf8"), lesson.code);
      return Response.json({ status: { id: 3, description: "Accepted" }, stdout: Buffer.from(lesson.output).toString("base64"), stderr: null, exit_code: 0 });
    });
    try {
      const response = await worker.fetch(new Request("http://localhost/api/run", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ language, code: lesson.code, topicIndex: 9, judge: true }),
      }), { CODE_RUNNER_URL: "https://runner.example" }, { waitUntil() {}, passThroughOnException() {} });
      assert.equal(response.status, 200);
      const result = await response.json();
      assert.equal(called, true);
      assert.equal(result.judge.passed, result.judge.total);
      assert.equal(result.completionSaved, false, "guest execution must not write user progress");
    } finally { mocked.mock.restore(); }
  }
});

test("keeps the notes endpoint and persistent schema wired together", async () => {
  const [page, worker, schema, hosting] = await Promise.all([
    readFile(new URL("../app/learning-workspace.tsx", import.meta.url), "utf8"),
    readFile(new URL("../worker/index.ts", import.meta.url), "utf8"),
    readFile(new URL("../db/schema.ts", import.meta.url), "utf8"),
    readFile(new URL("../.openai/hosting.json", import.meta.url), "utf8"),
  ]);

  assert.match(page, /fetch\(`\/api\/notes\?\$\{params\}`/);
  assert.match(page, /setTimeout\(async \(\) => \{/);
  assert.match(page, /\}, 500\)/);
  assert.match(worker, /url\.pathname === "\/api\/notes"/);
  assert.match(worker, /ON CONFLICT\(user_email, language, topic_index\) DO UPDATE/);
  assert.match(schema, /sqliteTable\("learning_notes"/);
  assert.match(hosting, /"d1": "DB"/);
});

test("indexes every independent lesson for instant course search", async () => {
  const page = await readFile(new URL("../app/learning-workspace.tsx", import.meta.url), "utf8");

  assert.match(page, /const courseSearchIndex: CourseSearchItem\[\]/);
  assert.match(page, /function findCourseMatches\(query: string\)/);
  assert.match(page, /terms\.every\(\(term\) => item\.searchText\.includes\(term\)\)/);
  assert.match(page, /navigateToCourse\(item\.language, item\.topicIndex, true\)/);
  assert.match(page, /即时课程匹配/);
});

test("makes AI requests cancellable and time-bounded", async () => {
  const [page, worker] = await Promise.all([
    readFile(new URL("../app/learning-workspace.tsx", import.meta.url), "utf8"),
    readFile(new URL("../worker/index.ts", import.meta.url), "utf8"),
  ]);

  assert.match(page, /function stopAiAnswer\(\)/);
  assert.match(page, /chatAbortRef\.current\?\.abort\(\)/);
  assert.match(page, /container\.scrollTo\(\{ top: container\.scrollHeight, behavior: "smooth" \}\)/);
  assert.match(page, /aria-label=\{aiBusy \? "停止 AI 回答" : "发送问题"\}/);
  assert.match(worker, /const AI_UPSTREAM_TIMEOUT_MS = 45_000/);
  assert.match(worker, /signal: controller\.signal/);
  assert.match(worker, /AI 服务响应超时，请稍后重试/);
});

test("uses AI knowledge answers without Brave or fabricated web sources", async () => {
  const [page, worker, envExample] = await Promise.all([
    readFile(new URL("../app/learning-workspace.tsx", import.meta.url), "utf8"),
    readFile(new URL("../worker/index.ts", import.meta.url), "utf8"),
    readFile(new URL("../.env.example", import.meta.url), "utf8"),
  ]);

  assert.doesNotMatch(envExample + worker, /BRAVE_SEARCH_API_KEY|searchWeb|buildSearchEvidence/);
  assert.match(envExample, /^LLM_MODEL=deepseek-flash$/m);
  assert.match(worker, /webSearched: false/);
  assert.match(worker, /sources: \[\]/);
  const { systemPrompt } = await import("../worker/ai-response.ts");
  assert.match(systemPrompt("search"), /当前未执行联网搜索/);
  assert.match(worker, /Authorization: `Bearer \$\{env.LLM_API_KEY\}`/);
  assert.match(page, /AI 智能问答/);
  assert.match(page, /即时课程匹配/);
  assert.doesNotMatch(page, /联网搜索来源|正在联网检索|sourceHostname|AI 深度搜索/);
});

test("keeps editor line numbers, cursor position, and indentation synchronized", async () => {
  const page = await readFile(new URL("../app/learning-workspace.tsx", import.meta.url), "utf8");

  assert.match(page, /const lineNumbers = useMemo/);
  assert.match(page, /function syncEditorScroll/);
  assert.match(page, /lineNumbersRef\.current\.scrollTop = event\.currentTarget\.scrollTop/);
  assert.match(page, /function handleEditorKeyDown/);
  assert.match(page, /event\.key !== "Tab"/);
  assert.match(page, /第 \{cursorPosition\.line\} 行，第 \{cursorPosition\.column\} 列/);
  assert.match(page, /highlightRef\.current\.scrollLeft = event\.currentTarget\.scrollLeft/);
  assert.match(page, /event\.key === "Tab" && leaveEditorRef\.current/);
});

test("provides a reversible sandbox focus mode", async () => {
  const [page, css] = await Promise.all([
    readFile(new URL("../app/learning-workspace.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/studio-lab.css", import.meta.url), "utf8"),
  ]);

  assert.match(page, /const \[requestedFocusMode, setFocusMode\] = useState\(false\)/);
  assert.match(page, /const focusMode = active && requestedFocusMode/);
  assert.match(page, /active=\{activeView === "lab" && !showWelcome\}/);
  assert.match(page, /if \(!focusMode\) return;\s*const unlockScroll = lockBodyScroll\(\)/);
  assert.match(page, /event\.key === "Escape" && !event\.defaultPrevented && !event\.isComposing/);
  assert.match(page, /unlockScroll\(\);\s*window\.removeEventListener\("keydown", exitOnEscape\)/);
  assert.match(page, /aria-pressed=\{focusMode\}/);
  assert.match(css, /\.studio-lab--focus\s*\{\s*position:\s*fixed/);
  assert.match(css, /\.studio-lab--focus :is\(\.studio-lab-hero,\.studio-lab-problem,\.studio-lab-history\)\s*\{\s*display:\s*none/);
});

test("imports and downloads source files without an upload endpoint", async () => {
  const page = await readFile(new URL("../app/learning-workspace.tsx", import.meta.url), "utf8");

  assert.match(page, /const sourceFileExtensions: Record<Lang, string\[\]>/);
  assert.match(page, /async function importSourceFile/);
  assert.match(page, /await file\.text\(\)/);
  assert.match(page, /importedCode\.includes\("\\u0000"\)/);
  assert.match(page, /function downloadSourceFile\(\)/);
  assert.match(page, /new Blob\(\[code\], \{ type: "text\/plain;charset=utf-8" \}\)/);
  assert.doesNotMatch(page, /fetch\([^)]*importSourceFile/);
});

test("protects source reset with confirmation and a timed undo", async () => {
  const [page, css] = await Promise.all([
    readFile(new URL("../app/learning-workspace.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/studio-lab.css", import.meta.url), "utf8"),
  ]);

  assert.match(page, /useState<"idle" \| "confirm" \| "undo">\("idle"\)/);
  assert.match(page, /resetSnapshotRef/);
  assert.match(page, /再次点击“确认重置”将恢复课程初始代码/);
  assert.match(page, /已重置，可在 10 秒内撤销/);
  assert.match(page, /resetAction === "confirm"/);
  assert.match(page, /resetAction === "undo"/);
  assert.match(page, /resetAction === "idle" \? "" : " studio-lab-reset-active"/);
  assert.match(css, /\.studio-lab \.studio-lab-reset-active/);
});

test("adds a reusable and reduced-motion-safe GSAP hover layer", async () => {
  const [motion, layout, css, packageJson] = await Promise.all([
    readFile(new URL("../app/hover-bounce.tsx", import.meta.url), "utf8"),
    readLayout(),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
  ]);

  assert.match(motion, /export function bindHoverBounce/);
  assert.match(motion, /gsap\.utils\.toArray<HTMLElement>\("\.hover-bounce"/);
  assert.match(motion, /duration: 0\.8/);
  assert.match(motion, /scale: 1\.1/);
  assert.match(motion, /ease: "elastic\.out\(1, 0\.3\)"/);
  assert.match(motion, /duration: 0\.5/);
  assert.match(motion, /ease: "elastic\.out\(1, 0\.5\)"/);
  assert.match(motion, /prefers-reduced-motion: reduce/);
  assert.match(motion, /new MutationObserver/);
  assert.match(layout, /<HoverBounceMotion \/>/);
  assert.match(css, /\.hover-bounce\{/);
  assert.match(packageJson, /"gsap":/);
});

test("uses the desktop pet as the only floating AI entry", async () => {
  const [page, css] = await Promise.all([
    readFile(new URL("../app/learning-workspace.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
  ]);

  assert.doesNotMatch(page, /className=\{`chat-dock/);
  assert.doesNotMatch(page, /className="chat-fab"/);
  assert.match(page, /id="ai-programming-assistant"/);
  assert.match(page, /addEventListener\(OPEN_AI_ASSISTANT_EVENT/);
  assert.match(page, /setChatOpen\(true\)/);
  assert.doesNotMatch(css, /button\.hover-bounce\{\s*position:relative/);
});

test("moves, resizes, and restores the existing AI assistant panel", async () => {
  const [page, hook, css] = await Promise.all([
    readFile(new URL("../app/learning-workspace.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/use-draggable-ai-panel.ts", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
  ]);

  assert.match(page, /useDraggableAiPanel\(chatOpen\)/);
  assert.match(page, /ref=\{chatPanelRef\}/);
  assert.match(page, /\.\.\.chatDragHandleProps/);
  assert.match(page, /\.\.\.chatResizeHandleProps/);
  assert.match(page, /resetChatPanelLayout/);
  assert.match(page, /data-lenis-prevent/);
  assert.match(hook, /setPointerCapture/);
  assert.match(hook, /releasePointerCapture/);
  assert.match(hook, /window\.localStorage\.setItem/);
  assert.match(hook, /window\.addEventListener\("resize"/);
  assert.match(hook, /clampLayout/);
  assert.match(hook, /ArrowLeft/);
  assert.doesNotMatch(hook, /requestAnimationFrame/);
  assert.match(css, /\.chat\.ai-floating-panel\.is-dragging/);
  assert.match(css, /\.chat-resize-handle/);
  assert.match(css, /touch-action:none/);
});

test("provides a streamlined visual AI tutor workspace with working learning actions", async () => {
  const [page, icons, themeCss, hook] = await Promise.all([
    readFile(new URL("../app/learning-workspace.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/ai-assistant-icons.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/theme.css", import.meta.url), "utf8"),
    readFile(new URL("../app/use-draggable-ai-panel.ts", import.meta.url), "utf8"),
  ]);

  assert.doesNotMatch(page, /分享对话|复制对话|下载对话/);
  assert.doesNotMatch(page, /buildConversationText|shareConversation|copyConversation|downloadConversation/);
  assert.doesNotMatch(page, /className="ai-panel-title"><img/);
  assert.match(page, /解释核心概念/);
  assert.match(page, /分析代码报错/);
  assert.match(page, /优化现有代码/);
  assert.match(page, /className="ai-welcome-spacer"/);
  assert.match(page, /chatFileInputRef/);
  assert.match(page, /SpeechRecognition/);
  assert.match(page, /speechSynthesis/);
  assert.match(page, /\/web-pet\/robot\/idle\.webp/);
  assert.match(icons, /name: AiAssistantIconName/);
  assert.doesNotMatch(icons, /"share"|"copy"|"download"/);
  assert.match(themeCss, /AI tutor — tactile, full-featured assistant surface/);
  assert.match(themeCss, /\.ai-quick-actions/);
  assert.match(themeCss, /\.ai-panel-body\.is-welcome\s*\{[\s\S]*?overflow-y:\s*auto/);
  assert.match(themeCss, /container-name:\s*ai-assistant/);
  assert.match(themeCss, /@container ai-assistant \(max-height:680px\)/);
  assert.match(themeCss, /\.ai-welcome-spacer\s*\{[\s\S]*?flex:\s*1 0 176px/);
  assert.match(themeCss, /\.ai-chat-status:empty\s*\{[\s\S]*?flex-basis:\s*0/);
  assert.match(themeCss, /@media\(min-width:651px\) and \(max-height:720px\)/);
  assert.doesNotMatch(themeCss, /\.ai-panel-tools/);
  assert.match(themeCss, /@media\(max-width:650px\)/);
  assert.match(hook, /blinga-ai-panel-layout-v3/);
  assert.match(hook, /DEFAULT_WIDTH = 520/);
  assert.match(hook, /DEFAULT_HEIGHT = 700/);
});

test("adds macOS graphite code surfaces and isolated Lenis scrolling", async () => {
  const [smoothScroll, layout, css, packageJson, page] = await Promise.all([
    readFile(new URL("../app/smooth-scroll.tsx", import.meta.url), "utf8"),
    readLayout(),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
    readFile(new URL("../app/learning-workspace.tsx", import.meta.url), "utf8"),
  ]);

  assert.match(smoothScroll, /new Lenis\(\{/);
  assert.match(smoothScroll, /autoRaf: true/);
  assert.match(smoothScroll, /duration: 1\.05/);
  assert.match(smoothScroll, /anchors: \{ offset: -82 \}/);
  assert.match(smoothScroll, /data-lenis-prevent/);
  assert.match(smoothScroll, /prefers-reduced-motion: reduce/);
  assert.match(smoothScroll, /\.graph-shell/);
  assert.doesNotMatch(smoothScroll, /allowNestedScroll/);
  assert.match(layout, /<SmoothScrollMotion \/>/);
  assert.match(layout, /lenis\/dist\/lenis\.css/);
  assert.match(packageJson, /"lenis":/);
  assert.match(css, /--mac-graphite:#0d1118/);
  assert.match(css, /--xcode-titlebar-top:#30323a/);
  assert.match(css, /\.pane-head::before,\s*\.run-history-head::before,\s*\.mac-code-head::before/);
  assert.match(css, /box-shadow:18px 0 var\(--xcode-yellow\),36px 0 var\(--xcode-green\)/);
  assert.match(css, /\.terminal-pane>pre\{/);
  assert.match(css, /\.stdin-panel textarea\{/);
  assert.match(css, /\.code-line-numbers\{/);
  assert.match(page, /className="studio-lab-gutter" aria-hidden="true"/);
  assert.match(css, /"SFMono-Regular","SF Mono",Menlo,Monaco,Consolas/);
});

test("removes decorative and redundant UI prompts while preserving status feedback", async () => {
  const page = await readFile(new URL("../app/learning-workspace.tsx", import.meta.url), "utf8");

  assert.doesNotMatch(page, /拖拽节点，直接编辑内容，并用颜色标记核心考点/);
  assert.doesNotMatch(page, /输入变化即时诊断，运行状态与终端结果动态同步/);
  assert.doesNotMatch(page, /仅保存状态与性能数据，不保存代码、输入和输出/);
  assert.doesNotMatch(page, /即时匹配全部课程，需要时再使用 AI 深度解释/);
  assert.doesNotMatch(page, /AI 学习建议/);
  assert.doesNotMatch(page, /图谱核心交互保持不变，导出由独立文档层完成/);
  assert.doesNotMatch(page, /Tab 缩进 · Ctrl↵ 运行/);
  assert.doesNotMatch(page, /⌘ K/);
  assert.match(page, /className="studio-lab-status" data-tone=\{runStatus\.tone\} role="status"/);
  assert.match(page, /statusDescription/);
  assert.match(page, /aria-live="polite"/);
});

test("removes decorative uppercase eyebrow labels across learning and profile pages", async () => {
  const [page, coursePage, profile] = await Promise.all([
    readFile(new URL("../app/learning-workspace.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/courses/[language]/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/profile/profile-client.tsx", import.meta.url), "utf8"),
  ]);

  const renderedLabels = [
    "CORE CONCEPT",
    "AI KNOWLEDGE GRAPH",
    "LIVE SANDBOX",
    "RUN HISTORY",
    "IN-DEPTH GUIDE",
    "CODE WALKTHROUGH",
    "DEBUG CHECKLIST",
    "PERSONAL NOTES",
    "DOCUMENT EXPORT",
    "AI ANSWER",
    "CURRENT COURSE",
    "PROGRAMMING PATH",
    "COURSE NAVIGATION",
    "PERSONAL WORKSPACE",
    "RECENT CONTENT",
    "CONNECTED ACCOUNTS",
    "PASSWORD &amp; RECOVERY",
    "ACTIVE SESSIONS",
    "DANGER ZONE",
  ];

  for (const label of renderedLabels) {
    assert.doesNotMatch(`${page}\n${coursePage}\n${profile}`, new RegExp(`>${label}(?:[^<]*)<`));
  }
});

test("applies the Blinga coding V2 product design system without replacing feature modules", async () => {
  const [css, page, graph, motion, smoothScroll] = await Promise.all([
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
    readFile(new URL("../app/learning-workspace.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/knowledge-graph.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/hover-bounce.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/smooth-scroll.tsx", import.meta.url), "utf8"),
  ]);

  assert.match(css, /Blinga coding V2/);
  assert.match(css, /--accent:#7182ff/);
  assert.match(css, /--radius-lg:24px/);
  assert.match(css, /@view-transition\{\s*navigation:auto/);
  assert.match(css, /\.chat\{\s*right:18px/);
  assert.match(css, /\.graph-shell\{/);
  assert.match(css, /\.sandbox\{/);
  assert.match(page, /<DynamicKnowledgeGraph lesson=\{lesson\} code=\{lesson\.code\}/);
  assert.match(graph, /<ReactFlow/);
  assert.match(page, /<StableSandbox lang=\{lang\}/);
  assert.match(page, /\/api\/ai/);
  assert.match(motion, /gsap\.utils\.toArray/);
  assert.match(smoothScroll, /new Lenis/);
});

test("uses one-based lesson numbers in every public course URL", async () => {
  const [links, page, catalog, viewer, profile, reader] = await Promise.all([
    readFile(new URL("../app/course-links.ts", import.meta.url), "utf8"),
    readFile(new URL("../app/learning-workspace.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/courses/[language]/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/code-viewer-dialog.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/profile/profile-client.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/studio-reading.tsx", import.meta.url), "utf8"),
  ]);

  assert.match(links, /topicIndex\)\) \+ FIRST_TOPIC_NUMBER/);
  assert.match(links, /topicNumber <= 0 \? 0 : topicNumber - FIRST_TOPIC_NUMBER/);
  assert.match(links, /&topic=\$\{courseTopicNumber\(topicIndex\)\}/);
  assert.match(page, /courseTopicIndex\(\s*requestedTopicNumber/);
  assert.match(page, /canonicalUrl\.searchParams\.set\("topic", canonicalTopicNumber\)/);
  assert.match(reader, /href=\{buildCourseUrl\(lang, index, view\)\}/);
  assert.match(catalog, /buildCourseUrl\(course\.queryName, lessonIndex\)/);
  assert.match(catalog, /buildCourseUrl\(course\.queryName, 0\)/);
  assert.match(viewer, /buildCourseUrl\(record\.language, record\.topicIndex, "lab"\)/);
  assert.match(profile, /buildCourseUrl\(item\.language, item\.topicIndex, "notes"\)/);
  assert.doesNotMatch(`${page}\n${catalog}\n${viewer}\n${profile}`, /&topic=\$\{(?:index|[^}]*topicIndex)\}/);
});

test("adds an accessible avatar menu and a dedicated personal workspace", async () => {
  const [page, menu, profile, css, nav] = await Promise.all([
    readFile(new URL("../app/learning-workspace.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/account-menu.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/profile/profile-client.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/profile/profile.css", import.meta.url), "utf8"),
    readFile(new URL("../app/studio-navigation.tsx", import.meta.url), "utf8"),
  ]);

  assert.match(page, /<StudioNavigation /);
  assert.match(nav, /<AccountMenu showNotifications \/>/);
  assert.match(menu, /aria-haspopup="menu"/);
  assert.match(menu, /aria-expanded=\{open\}/);
  assert.match(menu, /href="\/profile"/);
  assert.match(menu, /\/api\/auth\/transition\/activate/);
  assert.match(menu, /更换头像/);
  assert.match(menu, /accept="image\/png,image\/jpeg,image\/webp"/);
  assert.match(menu, /密码与安全/);
  assert.match(menu, /transitionActivationPromise/);
  assert.match(menu, /showAccountActions/);
  assert.doesNotMatch(menu, /正在准备个人账户/);
  assert.doesNotMatch(menu, /微信、QQ 与 Microsoft 登录将在/);
  assert.doesNotMatch(menu, /旧学习数据已安全保留/);
  assert.match(profile, /学习与运行记录/);
  assert.match(profile, /密码与安全/);
  assert.match(profile, /独立密码/);
  assert.match(profile, /启用密码登录/);
  assert.doesNotMatch(profile, /密码由登录平台管理/);
  assert.doesNotMatch(profile, /Blinga coding 不保存独立密码/);
  assert.match(profile, /清除我的学习数据/);
  assert.match(profile, /accept="image\/png,image\/jpeg,image\/webp"/);
  assert.match(profile, /contentType\.includes\("application\/json"\)/);
  assert.doesNotMatch(profile, /检测到受保护的旧学习数据/);
  assert.doesNotMatch(profile, /外部登录正在等待平台配置/);
  assert.match(css, /\.profile-layout/);
  assert.match(css, /@media\(max-width:650px\)/);
});

test("implements external OAuth sessions, account linking, private avatars, and user-owned data", async () => {
  const [auth, profile, worker, schema, hosting, envExample] = await Promise.all([
    readFile(new URL("../worker/auth.ts", import.meta.url), "utf8"),
    readFile(new URL("../worker/profile.ts", import.meta.url), "utf8"),
    readFile(new URL("../worker/index.ts", import.meta.url), "utf8"),
    readFile(new URL("../db/schema.ts", import.meta.url), "utf8"),
    readFile(new URL("../.openai/hosting.json", import.meta.url), "utf8"),
    readFile(new URL("../.env.example", import.meta.url), "utf8"),
  ]);

  assert.match(auth, /type AuthProvider = "microsoft" \| "qq" \| "wechat-open" \| "wechat-oa"/);
  assert.match(auth, /code_challenge_method: "S256"/);
  assert.match(auth, /SameSite=Lax/);
  assert.match(auth, /HttpOnly/);
  assert.match(auth, /crypto\.subtle\.verify/);
  assert.match(auth, /必须至少保留一种登录方式/);
  assert.match(auth, /migrateLegacyData/);
  assert.match(auth, /async function activateTransition/);
  assert.match(auth, /未检测到可信的平台身份/);
  assert.match(auth, /INSERT OR IGNORE INTO users/);
  assert.match(auth, /\/api\/auth\/transition\/activate/);
  assert.match(auth, /ACCOUNT_ACTIVATION_FAILED/);
  assert.match(auth, /ON CONFLICT\(user_email, language, topic_index\) DO UPDATE SET/);
  assert.match(auth, /mergedTopics\[language\] = Math\.max/);
  assert.match(auth, /DELETE FROM learning_progress WHERE user_email = \?/);
  assert.match(profile, /AVATAR_MAX_BYTES = 2 \* 1024 \* 1024/);
  assert.match(profile, /仅支持真实的 JPEG、PNG 或 WebP 图片/);
  assert.match(profile, /DELETE FROM learning_activity WHERE user_id = \?/);
  assert.match(worker, /handleAuthRequest\(request, env\)/);
  assert.match(worker, /handleProfileRequest\(request, env\)/);
  assert.match(worker, /请先登录后使用 AI 助教/);
  assert.match(schema, /sqliteTable\("oauth_identities"/);
  assert.match(schema, /sqliteTable\("auth_sessions"/);
  assert.match(schema, /sqliteTable\("password_credentials"/);
  assert.match(schema, /sqliteTable\("password_login_attempts"/);
  assert.match(schema, /sqliteTable\("learning_activity"/);
  assert.match(schema, /uniqueIndex\("users_legacy_email_idx"\)/);
  assert.match(hosting, /"r2": "AVATARS"/);
  assert.match(envExample, /MICROSOFT_CLIENT_SECRET=/);
  assert.match(envExample, /WECHAT_OPEN_APP_SECRET=/);
  assert.match(envExample, /QQ_CLIENT_SECRET=/);
});

test("adds username or email login, registration, password management, and guest browsing", async () => {
  const [auth, profile, login, register, loginCss, menu, passwordMigration, usernameMigration, schema] = await Promise.all([
    readFile(new URL("../worker/auth.ts", import.meta.url), "utf8"),
    readFile(new URL("../app/profile/profile-client.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/login/login-client.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/register/register-client.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/login/login.css", import.meta.url), "utf8"),
    readFile(new URL("../app/account-menu.tsx", import.meta.url), "utf8"),
    readFile(new URL("../drizzle/0008_lame_manta.sql", import.meta.url), "utf8"),
    readFile(new URL("../drizzle/0009_clumsy_wendell_vaughn.sql", import.meta.url), "utf8"),
    readFile(new URL("../db/schema.ts", import.meta.url), "utf8"),
  ]);

  assert.match(auth, /derivePasswordBytes\(password, salt, iterations\)/);
  assert.match(await readFile(new URL("../worker/password-kdf.ts", import.meta.url), "utf8"), /pbkdf2Async/);
  assert.match(auth, /PASSWORD_ITERATIONS = 210_000/);
  assert.match(auth, /constantTimeEqual/);
  assert.match(auth, /PASSWORD_MAX_FAILURES = 5/);
  assert.match(auth, /尝试次数过多，请 15 分钟后再试/);
  assert.match(auth, /\/api\/auth\/password\/login/);
  assert.match(auth, /\/api\/auth\/password\/register/);
  assert.match(auth, /u\.username = \? OR u\.email = \?/);
  assert.match(auth, /SESSION_SHORT_AGE_SECONDS/);
  assert.match(auth, /\/api\/auth\/password/);
  assert.match(auth, /DELETE FROM auth_sessions WHERE user_id = \? AND id <> \?/);
  assert.match(profile, /className="profile-password-form"/);
  assert.match(profile, /className="profile-account-form"/);
  assert.match(profile, /body: JSON\.stringify\(\{ username: accountUsername \}\)/);
  assert.match(profile, /autoComplete="current-password"/);
  assert.match(profile, /autoComplete="new-password"/);
  assert.match(profile, /至少 10 个字符，同时包含字母和数字/);
  assert.match(login, /账号或邮箱/);
  assert.match(login, /30 天内保持登录/);
  assert.match(login, /忘记密码？/);
  assert.match(login, /href="\/register"/);
  assert.match(login, /访客浏览/);
  assert.match(login, /无需登录，仅浏览公开课程/);
  assert.match(login, /fetch\("\/api\/auth\/password\/login"/);
  assert.match(login, /safeReturnTo/);
  assert.match(register, /fetch\("\/api\/auth\/password\/register"/);
  assert.match(register, /pattern="\[A-Za-z0-9_\]\{4,20\}"/);
  assert.match(register, /已有账号？/);
  assert.match(loginCss, /\.login-panel/);
  assert.match(menu, /href="\/login"/);
  assert.match(passwordMigration, /CREATE TABLE `password_credentials`/);
  assert.match(passwordMigration, /CREATE TABLE `password_login_attempts`/);
  assert.match(usernameMigration, /ALTER TABLE `users` ADD `username` text/);
  assert.match(usernameMigration, /CREATE UNIQUE INDEX `users_username_idx`/);
  assert.match(usernameMigration, /CREATE UNIQUE INDEX `users_email_idx`/);
  assert.match(schema, /username: text\("username"\)/);
  assert.doesNotMatch(`${profile}\n${login}\n${register}`, /localStorage|sessionStorage/);
});

test("stores authenticated run snapshots and opens saved code in an accessible viewer", async () => {
  const [page, profile, viewer, worker, profileWorker, schema, migration, css] = await Promise.all([
    readFile(new URL("../app/learning-workspace.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/profile/profile-client.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/code-viewer-dialog.tsx", import.meta.url), "utf8"),
    readFile(new URL("../worker/index.ts", import.meta.url), "utf8"),
    readFile(new URL("../worker/profile.ts", import.meta.url), "utf8"),
    readFile(new URL("../db/schema.ts", import.meta.url), "utf8"),
    readFile(new URL("../drizzle/0007_living_lady_vermin.sql", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
  ]);

  assert.match(schema, /sourceCode: text\("source_code"\)/);
  assert.match(migration, /ALTER TABLE `code_run_history` ADD `source_code` text/);
  assert.match(worker, /passed_tests, total_tests, source_code, created_at/);
  assert.match(worker, /judge\?\.total \?\? null,\s*code,/);
  assert.match(worker, /url\.pathname === "\/api\/code-record"/);
  assert.match(worker, /WHERE id = \? AND user_email = \?/);
  assert.match(worker, /source_code IS NOT NULL AS code_available/);
  assert.match(profileWorker, /codeAvailable: Boolean\(item\.code_available\)/);
  assert.match(page, /consumeCodeImport\(lang, topicIndex\)/);
  assert.match(page, /<CodeViewerDialog request=\{codeViewerRequest\}/);
  assert.match(profile, /kind: "draft"/);
  assert.match(profile, /kind: "run"/);
  assert.match(viewer, /role="dialog"/);
  assert.match(viewer, /aria-modal="true"/);
  assert.match(viewer, /data-lenis-prevent/);
  assert.match(viewer, /navigator\.clipboard\.writeText/);
  assert.match(viewer, /sessionStorage\.removeItem\(CODE_IMPORT_STORAGE_KEY\)/);
  assert.doesNotMatch(viewer, /searchParams\.set\("code"/);
  assert.match(css, /\.code-viewer-dialog\{/);
  assert.match(css, /@media\(max-width:700px\)/);
});

test("removes redundant sidebar glyphs and balances the learning and profile type scale", async () => {
  const [page, coursePage, profile, css, profileCss, motion] = await Promise.all([
    readFile(new URL("../app/learning-workspace.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/courses/[language]/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/profile/profile-client.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
    readFile(new URL("../app/profile/profile.css", import.meta.url), "utf8"),
    readFile(new URL("../app/hover-bounce.tsx", import.meta.url), "utf8"),
  ]);

  assert.doesNotMatch(page, /className="course-progress"/);
  assert.doesNotMatch(page, /completedForCurrentLanguage\.includes\(index\) \? "✓"/);
  assert.doesNotMatch(page, /style=\{\{ background: lessons\[lang\]\.color \}\}/);
  assert.doesNotMatch(coursePage, /className="course-icon"/);
  assert.doesNotMatch(coursePage, /className="entry-marker"/);
  assert.doesNotMatch(coursePage, /className="sidebar-tip"/);
  assert.doesNotMatch(profile, /item\.symbol/);
  assert.doesNotMatch(profile, /profile-mini-avatar/);
  assert.doesNotMatch(profile, /profile-password-summary">\s*<i>/);
  assert.doesNotMatch(motion, /"\.course-icon"|"\.entry-marker"/);
  assert.match(css, /\.course-topic-nav a>b\{\s*font-size:13px/);
  assert.match(css, /\.lesson-card>p,\s*\.deep-intro p\{\s*font-size:15px/);
  assert.match(profileCss, /\.profile-sidebar nav button span\{\s*font-size:13px/);
  assert.match(profileCss, /\.profile-panel header h2\{\s*font-size:17px/);
  assert.match(profileCss, /\.profile-orb\.one\{\s*display:none/);
});

test("uses rounded filled surfaces across every profile workspace tab", async () => {
  const [profile, profileCss, pet] = await Promise.all([
    readFile(new URL("../app/profile/profile-client.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/profile/profile.css", import.meta.url), "utf8"),
    readFile(new URL("../app/web-pet/web-desktop-pet.tsx", import.meta.url), "utf8"),
  ]);

  assert.match(profile, /tab === "overview"/);
  assert.match(profile, /tab === "history"/);
  assert.match(profile, /tab === "settings"/);
  assert.match(profile, /tab === "security"/);
  assert.match(profile, /tab === "data"/);
  assert.match(profileCss, /body:has\(\.profile-page\)::before,[\s\S]*?display:none/);
  assert.match(profileCss, /--profile-card-bg:#15181d;/);
  assert.match(profileCss, /--profile-card-radius:20px;/);
  assert.match(profileCss, /\.profile-sidebar,[\s\S]*?\.profile-panel\{[\s\S]*?border:1px solid var\(--profile-card-line\);[\s\S]*?background:var\(--profile-card-bg\);/);
  assert.match(profileCss, /\.profile-panel\{[\s\S]*?border-radius:var\(--profile-card-radius\);[\s\S]*?overflow:hidden;/);
  assert.match(profileCss, /html\[data-theme="light"\] \.profile-page\{[\s\S]*?--profile-card-bg:#ffffff;[\s\S]*?--profile-card-line:rgba\(24,33,49,\.1\);/);
  assert.match(profile, /const providerOrder: Provider\[\] = \["microsoft", "qq", "wechat-open", "wechat-oa"\]/);
  assert.match(profile, /<b>账号或邮箱 \+ 密码<\/b>/);
  assert.match(profile, /当前站点尚未配置此登录方式/);
  assert.doesNotMatch(profile, /<h2>活跃设备<\/h2>/);
  assert.match(profileCss, /\.profile-password-form\{[\s\S]*?grid-template-columns:minmax\(0,720px\);[\s\S]*?padding:24px;/);
  assert.match(profileCss, /\.profile-account-form\{[\s\S]*?grid-template-columns:repeat\(2,minmax\(0,1fr\)\);[\s\S]*?padding:24px;/);
  assert.match(pet, /WebDesktopPet/);
});

test("restores rounded corners and omits active-device profile data", async () => {
  const [themeCss, workerProfile] = await Promise.all([
    readFile(new URL("../app/theme.css", import.meta.url), "utf8"),
    readFile(new URL("../worker/profile.ts", import.meta.url), "utf8"),
  ]);
  assert.match(themeCss, /\.course-hero\.glass\{[\s\S]*?border-radius:20px;[\s\S]*?overflow:hidden;/);
  assert.match(themeCss, /html\[data-theme="light"\] \.course-entry\.glass,[\s\S]*?border-radius:16px;[\s\S]*?background:transparent;/);
  assert.doesNotMatch(workerProfile, /sessions: sessions\.results/);
});

test("applies the new reading hierarchy without touching the desktop pet", async () => {
  const [layout, page, catalog, css, pet, reader] = await Promise.all([
    readLayout(),
    readFile(new URL("../app/learning-workspace.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/courses/[language]/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/refined-dark-ui.css", import.meta.url), "utf8"),
    readFile(new URL("../app/web-pet/web-desktop-pet.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/studio-reading.tsx", import.meta.url), "utf8"),
  ]);

  assert.match(layout, /import "\.\/refined-dark-ui\.css"/);
  assert.match(layout, /<WebDesktopPet \/>/);
  assert.match(css, /--bg:\s*#0d0f12/);
  assert.match(css, /--surface:\s*#15181d/);
  assert.match(css, /--surface-hover:\s*#1a1e24/);
  assert.match(css, /--text:\s*#f1f3f5/);
  assert.match(css, /--text-muted:\s*#8b929d/);
  assert.match(css, /--accent:\s*#818cf8/);
  assert.match(css, /\.topbar\.glass[\s\S]*?border:\s*0/);
  assert.match(css, /\.course-topic-nav a\.active,[\s\S]*?box-shadow:\s*inset 2px 0 0 var\(--accent\)/);
  assert.match(css, /\.lesson-card,[\s\S]*?background:\s*transparent/);
  assert.match(css, /\.code-example,[\s\S]*?border:\s*1px solid var\(--line\)/);
  assert.match(css, /\.mac-traffic-lights[\s\S]*?display:\s*none/);
  assert.doesNotMatch(css, /(?:^|\})\s*\*\s*\{[^}]*border\s*:\s*(?:0|none)/s);
  assert.doesNotMatch(css, /web-pet|desktop-pet|pet-stage/);
  assert.match(page, /className="studio-reader-main"/);
  assert.doesNotMatch(page, /className="lesson-card(?: glass)?"/);
  assert.match(reader, /学习提示/);
  assert.match(reader, /onClick=\{onPractice\}[\s\S]*?>进入在线实训<\/button>/);
  assert.match(page, /id="ai-assistant-title">AI 助教<\/b>/);
  assert.doesNotMatch(page, /AI 编程助教/);
  assert.match(catalog, />开始第一节<\/a>/);
  assert.match(pet, /requestExistingAiAssistant/);
});

test("keeps the account menu compact and exports mind maps as PDF only", async () => {
  const [graph, css] = await Promise.all([
    readFile(new URL("../app/knowledge-graph.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/refined-dark-ui.css", import.meta.url), "utf8"),
  ]);

  assert.match(graph, /function GraphDocumentExport\(\)/);
  assert.match(graph, /function exportPdf\(\)/);
  assert.match(graph, />导出 PDF<\/button>/);
  assert.match(graph, /function exportGraph\(\)/);
  assert.doesNotMatch(graph, /application\/msword|\.doc`|value="word"|导出 Word/);
  assert.match(css, /\.account-popover\.glass\s*\{[\s\S]*?width:\s*232px/);
  assert.match(css, /\.account-popover\.glass\s*\{[\s\S]*?background:\s*#07080a/);
  assert.match(css, /\.account-popover header b\s*\{[\s\S]*?color:\s*#fff/);
  assert.match(css, /\.account-popover > a,[\s\S]*?height:\s*34px/);
  assert.match(css, /\.account-popover i,[\s\S]*?display:\s*none/);
  assert.doesNotMatch(css, /web-pet|desktop-pet|pet-stage/);
});

test("removes passive microcopy while preserving functional error feedback", async () => {
  const [page, catalog, css, reader] = await Promise.all([
    readFile(new URL("../app/learning-workspace.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/courses/[language]/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/refined-dark-ui.css", import.meta.url), "utf8"),
    readFile(new URL("../app/studio-reading.tsx", import.meta.url), "utf8"),
  ]);

  assert.doesNotMatch(page, /lesson-example/);
  assert.doesNotMatch(page, /已完成 \{completedCount\}/);
  assert.doesNotMatch(page, /progressStatus|学习进度已同步|学习进度自动同步/);
  assert.doesNotMatch(page, /01 准备数据|02 逐个遍历|03 处理结果/);
  assert.doesNotMatch(catalog, /个核心知识点<\/small>/);
  assert.match(reader, /className="studio-reader-copy"[\s\S]*?copyExample\(\)/);
  assert.match(reader, /onClick=\{onPractice\}[\s\S]*?>进入在线实训<\/button>/);
  assert.doesNotMatch(page, /仅保存到你的账号|输入后自动保存|停止输入 500ms 后自动保存/);
  assert.doesNotMatch(page, /实时通道|监听中|已同步编辑器/);
  assert.doesNotMatch(page, /className="lesson-notes-status"/);
  assert.match(page, /className="studio-lab-status" data-tone=\{runStatus\.tone\} role="status"/);
  assert.match(page, /lesson-notes-error/);
  assert.match(css, /\.pane-head\.code-example-actions\s*\{[\s\S]*?justify-content:\s*flex-end/);
  assert.doesNotMatch(css, /web-pet|desktop-pet|pet-stage/);
});

test("adds a persistent light and dark theme without recoloring code tools", async () => {
  const [layout, toggle, themeCss, page, coursePage, profile, forum, login, register, nav] = await Promise.all([
    readLayout(),
    readFile(new URL("../app/theme-toggle.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/theme.css", import.meta.url), "utf8"),
    readFile(new URL("../app/learning-workspace.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/courses/[language]/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/profile/profile-client.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/forum/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/login/login-client.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/register/register-client.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/studio-navigation.tsx", import.meta.url), "utf8"),
  ]);

  assert.match(layout, /import "\.\/theme\.css"/);
  assert.match(layout, /suppressHydrationWarning/);
  assert.match(layout, /blinga-color-theme/);
  assert.match(toggle, /localStorage\.setItem\(STORAGE_KEY, theme\)/);
  assert.match(toggle, /切换到深色模式/);
  assert.match(toggle, /切换到浅色模式/);
  assert.match(themeCss, /html\[data-theme="light"\]/);
  assert.match(themeCss, /--ui-surface:#ffffff/);
  assert.match(themeCss, /--ui-text:#182131/);
  assert.match(themeCss, /html\[data-theme="light"\] \.chat\.glass/);
  assert.match(themeCss, /html\[data-theme="light"\] \.message\.ai/);
  assert.match(themeCss, /--ui-chat-text:#101828/);
  assert.match(themeCss, /html\[data-theme="light"\] \.message\.ai\{\s*color:var\(--ui-chat-text\)/);
  assert.match(themeCss, /html\[data-theme="light"\] \.message\.user\{\s*color:var\(--ui-chat-text\)/);
  assert.match(themeCss, /html\[data-theme="light"\] \.chat-input textarea::placeholder/);
  assert.match(themeCss, /html\[data-theme="light"\] \.profile-topbar/);
  assert.match(themeCss, /html\[data-theme="light"\] :is\(\.search-dialog-head button,\.course-search-results>div>button\)/);
  assert.match(themeCss, /Code, terminal and source-viewer surfaces deliberately remain dark/);
  assert.match(themeCss, /:is\(\.code-example,\.sandbox,\.run-history,\.code-viewer-dialog/);
  assert.match(page, /<StudioNavigation /);
  assert.match(coursePage, /<StudioNavigation \/>/);
  for (const source of [nav, profile, forum, login, register]) {
    assert.match(source, /<ThemeToggle/);
  }
});

test("server-renders the personal workspace route", async () => {
  const response = await render("/profile");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /个人主页 · Blinga coding/);
  assert.match(html, /正在加载个人主页/);
  assert.match(html, /profile-entry-overlay/);
});

test("server-renders the password and guest login route", async () => {
  const response = await render("/login");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /登录 · Blinga coding/);
  assert.match(html, /访客浏览/);
  assert.match(html, /账号或邮箱/);
  assert.match(html, /密码/);
});

test("server-renders the account registration route", async () => {
  const response = await render("/register");
  assert.equal(response.status, 200);
  assert.match(await response.text(), /创建账号/);
});
