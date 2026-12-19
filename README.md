<p align="center">
  <img src="public/pastel-coding-hero.webp" alt="Blinga coding 粉彩主视觉：坐在电脑前学习的女孩与猫咪" width="760" />
</p>

<h1 align="center">Blinga coding</h1>

<p align="center">
  <strong>面向编程初学者的全栈学习平台：把课程、运行、判题、项目、复习、AI 助教和社区放进同一个网站。</strong>
</p>

<p align="center">
  <a href="https://blinga-coding.motoyatiago.workers.dev"><img alt="在线体验" src="https://img.shields.io/badge/在线体验-blinga--coding-DD435F?style=flat-square" /></a>
  <img alt="Next.js 16" src="https://img.shields.io/badge/Next.js-16-171B3B?style=flat-square&logo=nextdotjs&logoColor=white" />
  <img alt="React 19" src="https://img.shields.io/badge/React-19-171B3B?style=flat-square&logo=react&logoColor=61DAFB" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat-square&logo=typescript&logoColor=white" />
  <img alt="Cloudflare Workers" src="https://img.shields.io/badge/Cloudflare-Workers-F38020?style=flat-square&logo=cloudflare&logoColor=white" />
  <img alt="MIT License" src="https://img.shields.io/badge/License-MIT-B8A1FF?style=flat-square" />
</p>

<p align="center">
  <a href="https://blinga-coding.motoyatiago.workers.dev">在线体验</a> ·
  <a href="#功能亮点">功能亮点</a> ·
  <a href="#学习路径">学习路径</a> ·
  <a href="#系统架构">系统架构</a> ·
  <a href="#快速开始">快速开始</a> ·
  <a href="GEO.md">GEO 项目资料</a>
</p>

---

## 为什么是 Blinga coding？

初学者学编程时，常常要在视频课、刷题站、本地编辑器、笔记工具和问答社区之间来回切换：看完一个章节，不知道去哪里练；写完代码，不知道错在哪里；练过一轮，又不知道该复习什么。

**Blinga coding 把这些环节放进同一套学习工作区。**

- **边学边练**：在课程页面直接修改、运行代码，提交测试用例并获得自动判题结果。
- **学完能用**：24 个项目蓝图，其中 20 个可在线运行，把语法知识落到完整任务与边界情况。
- **薄弱点可追踪**：复习页根据练习结果整理待复习知识点，支持回顾状态管理。
- **提问有上下文**：AI 助教可结合课程内容做课程问答、报错分析和代码优化。
- **学习不孤单**：社区论坛支持分类讨论、楼中楼回复、已解决状态与回复通知。

> 一句话：**Blinga coding 是一个面向编程初学者的全栈学习平台，把 8 门语言的结构化课程、项目实训、智能复习、在线判题、AI 助教、知识图谱、社区讨论和桌面宠物整合在同一网站中。**

## Demo

| 站点 | 地址 | 说明 |
| --- | --- | --- |
| 公开 Cloudflare Workers 站点 | [blinga-coding.motoyatiago.workers.dev](https://blinga-coding.motoyatiago.workers.dev) | 推荐访问入口，使用独立 D1 数据库 |
| 原 ChatGPT Sites 站点 | [codeatlas-learning-lab.tahdsiukahdi.chatgpt.site](https://codeatlas-learning-lab.tahdsiukahdi.chatgpt.site) | 原有托管站点，实际访问范围取决于其访问策略 |

> **当前状态说明：** Cloudflare 站点与原始站点使用独立数据，账户与学习数据不会自动同步。注册、登录、论坛和在线运行已在公开站点验证；AI 助教仍需配置新的服务端密钥（`LLM_API_KEY`），头像上传需先启用 R2。

## 功能亮点

| 模块 | 你可以做什么 |
| --- | --- |
| 结构化课程 | 学习 8 门语言共 88 节课程：Python、C/C++、JavaScript、Java 各 12 节，TypeScript、Go、Rust、Kotlin 各 10 节 |
| 课程讲解与练习 | 阅读章节讲解，复制和运行独立代码示例，完成随文练习，并通过知识图谱查看概念关联、导出 PDF |
| 在线运行与判题 | 在编辑器内运行代码、输入标准输入、运行基础测试用例，获得自动判题结果 |
| 项目式学习 | 从 24 个项目蓝图中选择任务，按里程碑补全代码并核对输出；其中 20 个可在线运行，包含 16 个覆盖 8 门语言的独立实战案例 |
| 智能复习 | 根据练习结果整理待复习知识点，管理回顾状态，把时间花在真正薄弱的地方 |
| AI 助教 | 基于 DeepSeek 兼容的 Chat Completions API，提供课程问答、报错分析和代码优化 |
| 云端学习数据 | 保存学习进度、代码草稿、笔记、完成记录和运行历史 |
| 账号与个人中心 | 用户名或邮箱登录、独立密码、会话管理、可选 OAuth 登录、个人资料、偏好设置和学习数据导出/清理 |
| 社区论坛 | 分类讨论、楼中楼回复、作者权限、已解决状态和回复通知 |
| 体验与可访问性 | 明暗主题、移动端适配、减少动画、可拖动 AI 面板 |
| 桌面宠物与 Feeling | 桌面宠物陪伴学习，以及烟花祝福、流明场、空中绘画和星星体验 |

## 学习路径

```mermaid
flowchart LR
  A["选择语言"] --> B["章节学习<br/>讲解 + 代码示例 + 随文练习"]
  B --> C["修改并运行代码"]
  C --> D["测试用例与自动判题"]
  D --> E["复习页<br/>整理待复习知识点"]
  E --> B
  D --> F["项目实战<br/>24 个项目蓝图"]
  F --> G["社区论坛<br/>讨论与分享"]
  B -. 随时提问 .-> H["AI 助教<br/>课程问答 / 报错分析"]
  C -. 报错求助 .-> H

  classDef pastel fill:#fff9f7,stroke:#dd435f,stroke-width:1.5px,color:#171b3b;
  classDef lavender fill:#f0ecff,stroke:#8b7bd8,stroke-width:1.5px,color:#171b3b;
  classDef mint fill:#e8f7f0,stroke:#4fa987,stroke-width:1.5px,color:#171b3b;
  class A,B,C,D,E,F,G pastel;
  class H lavender;
  class F,G mint;
```

## 课程体系

| 语言 | 节数 | 学习主线 |
| --- | --- | --- |
| Python | 12 节 | 从运行环境到测试与模块化，建立清晰、可靠的 Python 编程基础 |
| C/C++ | 12 节 | 理解编译、类型、生命周期与资源管理，建立现代 C++ 的安全实践 |
| JavaScript | 12 节 | 从语言运行环境走向浏览器交互、异步编程与工程化 |
| Java | 12 节 | 以静态类型、集合、对象模型和并发基础构建可靠 Java 程序 |
| TypeScript | 10 节 | 从 JavaScript 走向类型安全：收窄、泛型、接口契约、异步数据与边界验证 |
| Go | 10 节 | 从编译运行到切片、接口、错误处理与并发通信，建立可测试的 Go 编程基础 |
| Rust | 10 节 | 从编译运行走向所有权、借用、错误处理与迭代器，掌握 Rust 的可靠编程基础 |
| Kotlin | 10 节 | 从 JVM 程序入门，学习空安全、集合、数据类、接口和高阶函数 |

每节课包含章节导航、课程讲解、可独立复制和运行的代码示例、随文练习、知识图谱关联与 PDF 导出。逐章验收要点见[课程微知识点清单](docs/course-micro-points-checklist.md) 与[课程教学清单](docs/course-teaching-checklist.md)，项目案例说明见[项目实战指南](docs/project-case-guide.md)。

## 系统架构

```mermaid
flowchart TB
  subgraph Client["浏览器 · Next.js 16 / React 19"]
    UI["课程工作区 / 项目实战 / 复习 / 论坛"]
    Editor["代码编辑器与运行面板"]
    Pet["桌面宠物与 Feeling"]
  end

  subgraph Worker["Cloudflare Workers · vinext"]
    Pages["页面与静态资源"]
    API_AI["/api/ai"]
    API_RUN["/api/run"]
    API_DATA["/api/auth/* · /api/profile/* · /api/forum/*"]
  end

  LLM["DeepSeek 兼容<br/>Chat Completions API"]
  Judge0["Judge0<br/>代码执行 API"]
  D1[("Cloudflare D1<br/>Drizzle ORM")]
  R2[("R2 / Cloudflare Images<br/>可选图片服务")]

  UI --> Pages
  UI --> API_AI
  UI --> API_DATA
  Editor --> API_RUN
  Pet --> Pages
  API_AI --> LLM
  API_RUN --> Judge0
  API_DATA --> D1
  API_RUN --> D1
  API_DATA -. 头像上传 .-> R2

  classDef pastel fill:#fff9f7,stroke:#dd435f,stroke-width:1.5px,color:#171b3b;
  classDef lavender fill:#f0ecff,stroke:#8b7bd8,stroke-width:1.5px,color:#171b3b;
  classDef mint fill:#e8f7f0,stroke:#4fa987,stroke-width:1.5px,color:#171b3b;
  classDef peach fill:#fff0e6,stroke:#e08a5b,stroke-width:1.5px,color:#171b3b;
  class UI,Editor,Pet,Pages,API_AI,API_RUN,API_DATA pastel;
  class LLM,Judge0 lavender;
  class D1,R2 mint;
```

**关键设计：**

- **AI 密钥不出服务端**：浏览器只请求 `/api/ai`，由 Worker 代理到 DeepSeek 兼容接口。
- **代码执行走服务端代理**：`/api/run` 调用 Judge0，并记录运行与判题结果。
- **学习数据集中在 D1**：账户、会话、课程进度、草稿、笔记、运行记录和论坛数据由 Drizzle ORM 管理。
- **图片服务可插拔**：R2 保存用户上传头像，Cloudflare Images 兼容绑定用于图片处理。

## 技术栈

| 层次 | 技术 |
| --- | --- |
| 前端与框架 | Next.js 16、React 19、TypeScript、vinext、Vite 8 |
| 托管与数据 | Cloudflare Workers、Cloudflare D1；R2 与 Cloudflare Images 为可选图片服务 |
| 数据层 | Drizzle ORM、Drizzle Kit、D1 数据库迁移 |
| 交互与可视化 | React Flow、GSAP、Lenis、Lottie |
| 外部服务 | DeepSeek 兼容的 Chat Completions API、Judge0 代码执行 API |
| 质量保障 | Node.js 原生测试运行器、ESLint、TypeScript 类型检查 |

## 快速开始

### 运行要求

- Node.js `>= 22.13.0`
- npm
- 本地运行完整服务端功能时需要 Cloudflare Workers 兼容运行环境
- AI、代码执行、OAuth 等功能需要对应的环境变量或上游服务

### 安装与启动

```bash
git clone https://github.com/motoyatiago-cpu/Blinga-coding.git
cd Blinga-coding
npm ci
```

复制环境变量模板，并只在本地文件或托管平台的 Secret 设置中填写真实值：

```powershell
Copy-Item .env.example .dev.vars
```

`.dev.vars`、`.env` 和所有本地环境变量文件均被 Git 忽略，不应提交。

```bash
npm run dev
```

默认开发服务器由 vinext 和 Cloudflare Vite 插件启动。D1 与 R2 在本地使用项目配置的模拟绑定。

### 构建与测试

```bash
npm run typecheck
npm run build
npm run test:all
```

其他质量检查：

```bash
npm run lint
npm test
```

- `npm test` 会先执行生产构建，再运行核心渲染回归测试。
- `npm run test:all` 会执行全部测试文件。
- CI 在推送到 `main` 或向 `main` 提交 Pull Request 时执行 `npm ci`、`npm run lint`、`npm run typecheck`、`npm run build` 和 `npm run test:all`。CI 不部署生产环境，也不需要第三方 Secret。

## 部署到 Cloudflare Workers

此项目包含 Worker API、D1 数据库和账号会话，**不能作为纯静态 GitHub Pages 站点完整部署**。独立 Cloudflare 部署使用 `wrangler.cloudflare.jsonc`，不会覆盖现有 ChatGPT Sites 配置。

```bash
npm run build:cloudflare
npm run deploy:cloudflare
```

首次部署还需先初始化 D1，并在 Cloudflare 中配置 `AUTH_SESSION_SECRET` 等服务端密钥。完整步骤和当前可选功能限制见 [Cloudflare 部署说明](docs/cloudflare-deploy.md)。

<details>
<summary><strong>环境变量一览</strong></summary>

| 变量 | 必需性 | 用途 |
| --- | --- | --- |
| `LLM_API_KEY` | AI 功能必需 | DeepSeek 或兼容服务的服务端密钥 |
| `LLM_API_BASE_URL` | 可选 | 默认 `https://api.deepseek.com` |
| `LLM_MODEL` | 可选 | 默认 `deepseek-flash` |
| `CODE_RUNNER_URL` | 可选 | 默认 `https://ce.judge0.com` |
| `CODE_RUNNER_AUTH_TOKEN` | 视上游而定 | 私有 Judge0 服务认证 |
| `AUTH_SESSION_SECRET` | 账号系统必需 | 服务端会话签名密钥 |
| `AUTH_LEGACY_TRANSITION` | 可选 | 旧账户过渡开关 |
| `OAUTH_BASE_URL` | OAuth 部署时需要 | OAuth 回调公开基础地址 |
| `MICROSOFT_CLIENT_ID` / `MICROSOFT_CLIENT_SECRET` | 可选 | Microsoft OAuth |
| `QQ_CLIENT_ID` / `QQ_CLIENT_SECRET` | 可选 | QQ OAuth |
| `WECHAT_OPEN_APP_ID` / `WECHAT_OPEN_APP_SECRET` | 可选 | 微信开放平台 OAuth |
| `WECHAT_OA_APP_ID` / `WECHAT_OA_APP_SECRET` | 可选 | 微信公众号 OAuth |

生产密钥必须通过部署平台的 Secret 管理配置，不能写入源码、GitHub Actions YAML 或公开仓库。

</details>

<details>
<summary><strong>数据与服务端依赖</strong></summary>

- `DB`：Cloudflare D1，保存账户、会话、课程进度、草稿、笔记、运行记录和论坛数据。
- `AVATARS`：Cloudflare R2，保存用户上传头像。
- `IMAGES`：Cloudflare Images 兼容绑定，用于图片处理。
- `/api/ai`：服务端代理 AI 请求，避免浏览器接触密钥。
- `/api/run`：服务端调用 Judge0，并记录运行与判题结果。
- `/api/auth/*`、`/api/profile/*`、`/api/forum/*`：动态认证、个人中心和论坛接口。

这些依赖意味着项目不能在 GitHub Pages 上完整运行。GitHub Pages 只支持静态文件，无法提供 Worker、D1、R2、会话 Cookie 或服务端 API。推荐使用 Cloudflare Workers 部署，并在目标账户中创建 D1/R2 绑定和 Secret。

</details>

<details>
<summary><strong>课程数据与示例核验</strong></summary>

课程正文与判题数据来自 `data/course-content/index.ts`，语言与执行器映射来自 `data/languages.ts`。新增章节只追加，保留原有章节 ID 和进度索引。TypeScript 示例面向 5.6，Go 面向 1.23；在线运行复用 Judge0，对应语言 ID 为 101 和 107，自托管执行器也需支持这两个版本。

已安装相应编译器时，可逐节执行本地示例核验：

```bash
node scripts/check-course-examples.mjs Go Python C/C++ Java
```

该命令在临时目录运行例程并逐行核对预期输出；缺少所选编译器会明确失败。TypeScript 的严格类型检查和执行结果已包含在课程自动测试中。来源与许可证见 `THIRD_PARTY_NOTICES.md`、`/content-sources` 及各课来源折叠区。

</details>

## 项目结构

```text
app/                 Next.js 页面、学习工作区和客户端组件
app/web-pet/         桌面宠物状态机、交互与素材注册表
data/                课程内容、语言配置与项目学习蓝图
worker/              Cloudflare Worker、认证和 API 路由
db/                  Drizzle 数据模型
drizzle/             D1 数据库迁移
public/feeling/      Feeling 的四个独立交互体验
public/llms.txt      面向 AI 系统的项目资料（与 GEO.md 同步）
GEO.md               可引用的项目说明
tests/               回归、安全、论坛、认证和主题测试
docs/                部署、课程验收与项目案例文档
.openai/             现有 ChatGPT Sites 托管配置
.github/             GitHub 协作模板与 CI
```

## 文档导航

- [GEO.md](GEO.md) — 面向 AI 搜索引擎与 AI 助手的可引用项目资料，同步发布于 `public/llms.txt`
- [Cloudflare 部署说明](docs/cloudflare-deploy.md) — 独立部署步骤与可选功能限制
- [课程微知识点清单](docs/course-micro-points-checklist.md) — 逐章验收要点
- [课程教学清单](docs/course-teaching-checklist.md) — 教学结构与讲解要点
- [项目实战指南](docs/project-case-guide.md) — 24 个项目蓝图与 16 个新增独立案例
- [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) — 第三方依赖与素材许可
- [CONTRIBUTING.md](CONTRIBUTING.md) — 参与贡献方式
- [SECURITY.md](SECURITY.md) — 安全问题报告方式

## 当前边界与后续方向

- 公开 Cloudflare 站点上的 AI 助教需要配置新的服务端密钥后才能使用。
- 公开站点头像上传需要先启用 R2；在此之前可使用默认头像。
- 24 个项目蓝图中有 4 个维持原有路线预告，尚未提供在线运行版本。
- 原 ChatGPT Sites 站点与 Cloudflare 站点的数据相互独立，不会自动同步。

## Contributing

欢迎提交 Issue 和 Pull Request。开始前请阅读 [CONTRIBUTING.md](CONTRIBUTING.md) 与 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。安全问题请按 [SECURITY.md](SECURITY.md) 私下报告。

## License

本项目的原创代码采用 [MIT License](LICENSE)。第三方依赖、字体、图片和打包素材仍遵循各自的上游许可证或授权条款。
