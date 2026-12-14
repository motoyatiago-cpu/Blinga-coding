import type { ProjectBlueprint } from "./project-blueprints";

// Independent exercises with original offline fixtures. References describe
// the real-world formats; they are not data sources consulted by the runner.
export const practiceCases: ProjectBlueprint[] = [
  {
    slug: "quake-csv", language: "python", languageName: "Python", runnerLanguage: "Python",
    title: "地震目录清洗", summary: "读取带引号和缺失值的 CSV，找出达到筛选线的事件编号。",
    scenario: "参照 USGS 地震目录的字段，为地理课整理一份离线样本。地点中也有逗号，不能把每个逗号都当成列分隔符。震级为空表示缺少记录，并不等于零。",
    references: [{ label: "USGS 地震目录 CSV 格式", url: "https://earthquake.usgs.gov/earthquakes/feed/v1.0/csv.php" }],
    difficulty: "入门", duration: "25–35 分钟", runnable: true,
    skills: ["CSV 读取", "缺失值", "列表筛选"],
    milestones: [
      { id: "read", title: "对齐列名", description: "DictReader 已用表头作为键。先观察第一条记录的 place 和 mag，确认地点没有被截断。验收前移除调试输出。", topicIndex: 7, deliverable: "第一条数据的地点保留逗号，震级文本为 3.0" },
      { id: "select", title: "先判空再比较", description: "逐行取出 mag，跳过空串；其余值转成浮点数，保留大于或等于 3.0 的编号。", topicIndex: 2, deliverable: "按原始顺序收集编号" },
      { id: "check", title: "复核筛选线", description: "把第一条记录的震级改为 2.99 再运行，应只剩 Q4。还原样本后再验收。", topicIndex: 9, deliverable: "一行逗号分隔的编号" },
    ],
    successCriteria: ["样本输出：Q1,Q4", "恰好 3.0 也入选，空值不参与比较", "没有符合条件的事件时打印“无”"],
    starterCode: `import csv

rows = csv.DictReader([
    'id,place,mag',
    'Q1,"北湾, 西侧",3.0',
    'Q2,白石岭,',
    'Q3,杉谷,2.7',
    'Q4,南堤,3.6',
])

picked = []
for row in rows:
    raw = row["mag"].strip()
    # TODO：先排除空串，再比较数值并追加编号

print(",".join(picked) or "无")`,
    expectedOutput: "Q1,Q4",
  },
  {
    slug: "issue-triage", language: "python", languageName: "Python", runnerLanguage: "Python",
    title: "开源问题分拣台", summary: "从混合列表里排除合并请求，再按标签筛出尚未解决的问题。",
    scenario: "GitHub 的 Issues 列表也可能包含合并请求。维护者只想查看仍然开放、带 bug 标签的普通问题。本站使用虚构记录，不需要访问仓库。",
    references: [{ label: "GitHub REST Issues 文档", url: "https://docs.github.com/en/rest/issues/issues" }],
    difficulty: "进阶", duration: "35–50 分钟", runnable: true,
    skills: ["嵌套字典", "条件组合", "生成器表达式"],
    milestones: [
      { id: "exclude", title: "辨认记录类型", description: "检查 pull_request 键是否存在，而不是检查它的值是否为真。空字典是假值，但仍表示有这个键。", topicIndex: 5, deliverable: "排除编号 12" },
      { id: "labels", title: "匹配任一标签", description: "只接受 state 为 open 的记录。遍历 labels，任一对象的 name 等于 bug 即可入选。", topicIndex: 10, deliverable: "标签不在第一位也能选中" },
      { id: "verify", title: "测试空标签", description: "把 11 的标签改成空列表，应只输出 #15。不要在循环里删除原记录。", topicIndex: 4, deliverable: "函数始终返回布尔值" },
    ],
    successCriteria: ["样本输出：#11 #15", "合并请求、已关闭或无标签的记录均排除", "若没有匹配项，输出“无待办”"],
    starterCode: `bug = {"name": "bug"}
issues = [
    {"number": 11, "state": "open", "labels": [{"name": "ui"}, bug]},
    {"number": 12, "state": "open", "labels": [bug], "pull_request": {}},
    {"number": 13, "state": "closed", "labels": [bug]},
    {"number": 14, "state": "open", "labels": []},
    {"number": 15, "state": "open", "labels": [bug]},
]

def needs_review(item):
    # TODO：补上记录类型和标签判断
    return item["state"] == "open"

print(" ".join(f"#{i['number']}" for i in issues if needs_review(i)) or "无待办")`,
    expectedOutput: "#11 #15",
  },
  {
    slug: "night-bus", language: "c-cpp", languageName: "C/C++", runnerLanguage: "C/C++",
    title: "跨午夜的末班车", summary: "按运营日换算时刻，计算跨过午夜的两段候车时间。",
    scenario: "GTFS 时刻表里，同一运营日的次日零点十分可以写成 24:10:00。本站只用整分钟班次，已把时和分拆好。若把小时对 24 取余，间隔就可能变成负数。",
    references: [{ label: "GTFS Schedule 时间字段", url: "https://gtfs.org/documentation/schedule/reference/#field-types" }],
    difficulty: "入门", duration: "20–30 分钟", runnable: true,
    skills: ["整数运算", "函数参数", "相邻差值"],
    milestones: [
      { id: "units", title: "统一时间单位", description: "一小时等于 60 分钟。把时、分都换成相对运营日起点的累计分钟数。", topicIndex: 1, deliverable: "24:10 换算为 1450" },
      { id: "gap", title: "计算相邻间隔", description: "从下标 1 开始，用当前班次减去前一班。下标 0 没有前一项。", topicIndex: 3, deliverable: "3 个时刻对应 2 段间隔" },
      { id: "midnight", title: "验证零点边界", description: "把前两个时刻改为 23:59 和 24:00，两者只差 1 分钟。", topicIndex: 5, deliverable: "跨日不重置计数" },
    ],
    successCriteria: ["样本输出：15 20", "不对小时取余", "相同时间间隔为 0"],
    starterCode: `#include <iostream>

int minutes(int hour, int minute) {
    // TODO：补上小时对应的分钟数
    (void)hour;
    return minute;
}

int main() {
    const int times[] = {minutes(23, 55), minutes(24, 10), minutes(24, 30)};
    for (int i = 1; i < 3; ++i) {
        if (i > 1) std::cout << ' ';
        std::cout << times[i] - times[i - 1];
    }
    std::cout << '\\n';
}`,
    expectedOutput: "15 20",
  },
  {
    slug: "wet-streak", language: "c-cpp", languageName: "C/C++", runnerLanguage: "C/C++",
    title: "连续降水时段", summary: "遍历逐小时降水量，找出持续最久的一段降水。",
    scenario: "气象社团按 Open-Meteo 的逐小时降水量字段制作图表。本题约定：一小时累计至少 0.2 毫米才算有效，记录缺失时也要中断连续计数。输入已换成十分之一毫米的整数。",
    references: [{ label: "Open-Meteo 逐小时天气字段", url: "https://open-meteo.com/en/docs" }],
    difficulty: "进阶", duration: "30–45 分钟", runnable: true,
    skills: ["范围循环", "连续计数", "更新最大值"],
    milestones: [
      { id: "threshold", title: "读懂单位", description: "数值 2 对应 0.2 毫米，-1 是这份样本的缺测标记。不要把 1 也算进去。", topicIndex: 1, deliverable: "区分达标、未达标和缺测" },
      { id: "streak", title: "保留当前长度", description: "连续达标就让 current 加一，遇到不达标或缺测时清零。不要清除已经找到的最大值。", topicIndex: 2, deliverable: "首段长度为 2" },
      { id: "peak", title: "处理最后一段", description: "每次读数后更新 best，不等待下一个零值。把末项改为 1，最长长度应变为 2。", topicIndex: 8, deliverable: "末尾没有分隔符也能统计" },
    ],
    successCriteria: ["样本输出：3", "空序列或全部缺测时输出 0", "只统计连续长度，不累加分散的时段"],
    starterCode: `#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    const std::vector<int> rain{2, 4, -1, 2, 1, 0, 3, 2, 5};
    int current = 0, best = 0;
    for (int value : rain) {
        // TODO：根据阈值更新连续长度，未达标时归零
        (void)value;
        best = std::max(best, current);
    }
    std::cout << best << '\\n';
}`,
    expectedOutput: "3",
  },
  {
    slug: "course-filters", language: "javascript", languageName: "JavaScript", runnerLanguage: "JavaScript",
    title: "还原分享链接的筛选条件", summary: "从网址查询串恢复多个选项，去重并保留首次出现的顺序。",
    scenario: "同学分享了一条带多个 tag 参数的课程链接。只读取第一个会漏选项，而手工拆分还可能丢掉 C++ 中的加号。使用 URLSearchParams 处理编码和重复键。",
    references: [{ label: "MDN URLSearchParams.getAll()", url: "https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams/getAll" }],
    difficulty: "入门", duration: "20–30 分钟", runnable: true,
    skills: ["查询参数", "数组清洗", "Set 去重"],
    milestones: [
      { id: "decode", title: "获取全部标签", description: "读取所有 tag，而非其他参数。getAll 会返回数组，%2B 会解码成加号。", topicIndex: 0, deliverable: "取得包括空白项在内的 4 项" },
      { id: "trim", title: "清理空白", description: "先用 map 对每项调用 trim，再用 filter 去掉空字符串。不要更改名称内部的字符。", topicIndex: 2, deliverable: "剩下 3 个非空标签" },
      { id: "unique", title: "按首次出现顺序去重", description: "用 Set 存放清洗后的字符串，再展开为数组。把全部 tag 换成 q，测试没有标签的情况。", topicIndex: 10, deliverable: "保留两个不同标签" },
    ],
    successCriteria: ["样本输出：C++ / Go", "同名标签只出现一次，顺序不变", "无标签时输出“全部”"],
    starterCode: `const params = new URLSearchParams("tag=C%2B%2B&tag=+Go+&page=1&tag=Go&tag=+");
const tags = params.getAll("tag");
// TODO：清理两端空白、去空并去重
const selected = tags;
console.log(selected.join(" / ") || "全部");`,
    expectedOutput: "C++ / Go",
  },
  {
    slug: "resource-budget", language: "javascript", languageName: "JavaScript", runnerLanguage: "JavaScript",
    title: "首屏资源预算", summary: "汇总浏览器记录的传输字节，找出超过单文件预算的资源。",
    scenario: "页面加载变慢，先看看浏览器的资源计时记录。这里使用 PerformanceResourceTiming 的简化快照，transferSize 是报告的字节数。零值可能与缓存或跨域可见性有关，不能直接解释成文件为空。",
    references: [{ label: "MDN transferSize 属性", url: "https://developer.mozilla.org/en-US/docs/Web/API/PerformanceResourceTiming/transferSize" }],
    difficulty: "进阶", duration: "30–40 分钟", runnable: true,
    skills: ["对象数组", "累加", "阈值判断"],
    milestones: [
      { id: "units", title: "设置单文件预算", description: "1 KiB 等于 1024 字节。预算为 4 KiB，恰好等于预算不算超标。", topicIndex: 1, deliverable: "以字节为比较单位" },
      { id: "sum", title: "累计报告值", description: "从 0 开始遍历记录，累计 transferSize，空数组也能返回 0。", topicIndex: 7, deliverable: "传输量合计 11264 字节" },
      { id: "flag", title: "标出超预算资源", description: "只保存严格超过预算的名称，按原顺序连接。把图像改为 4096 字节，此时不应有超标项。", topicIndex: 2, deliverable: "没有超标项时名称显示为“无”" },
    ],
    successCriteria: ["样本输出：11264 B | cover.webp", "恰好 4096 字节不超标", "空列表输出：0 B | 无"],
    starterCode: `const entries = [
  { name: "app.js", transferSize: 4096 },
  { name: "cover.webp", transferSize: 6144 },
  { name: "logo.svg", transferSize: 0 },
  { name: "base.css", transferSize: 1024 }
];
const budget = 4 * 1024;
let total = 0;
const over = [];
for (const entry of entries) {
  // TODO：累计字节数，超预算时追加文件名
}
console.log(total + " B | " + (over.join(",") || "无"));`,
    expectedOutput: "11264 B | cover.webp",
  },
  {
    slug: "library-years", language: "java", languageName: "Java", runnerLanguage: "Java",
    title: "书单年代索引", summary: "根据初版年份列出早期作品，明确处理没有年份的记录。",
    scenario: "读书会整理目录。参照 Open Library 搜索结果中的 title 与 first_publish_year，先把样本转为 Java 对象。年份不详不代表出版于公元零年。",
    references: [{ label: "Open Library Search API", url: "https://openlibrary.org/dev/docs/api/search" }],
    difficulty: "入门", duration: "30–40 分钟", runnable: true,
    skills: ["对象列表", "空值判断", "字符串拼接"],
    milestones: [
      { id: "model", title: "读懂书目字段", description: "Book 把标题和可为空的 Integer 年份放在一起，year 为 null 时不能直接与数字比较。", topicIndex: 5, deliverable: "找出缺少初版年份的书" },
      { id: "cutoff", title: "设置截止年份", description: "先判断 year 不为空，再判断是否早于 2000 年。2000 年本身不应入选。", topicIndex: 2, deliverable: "只保留有明确年代的早期作品" },
      { id: "order", title: "生成推荐书单", description: "向列表追加符合条件的书名，按原顺序输出。把第一本年份改为 2000，应只留下云图。", topicIndex: 3, deliverable: "书名之间用顿号连接" },
    ],
    successCriteria: ["样本输出：远帆、云图", "缺少年份时不抛出异常", "没有入选作品时打印“无”"],
    starterCode: `import java.util.*;

public class Main {
    static class Book {
        String title;
        Integer year;
        Book(String title, Integer year) {
            this.title = title;
            this.year = year;
        }
    }

    public static void main(String[] args) {
        List<Book> books = Arrays.asList(
            new Book("远帆", 1998), new Book("积木", null),
            new Book("塔楼", 2000), new Book("云图", 1982));
        List<String> picks = new ArrayList<>();
        for (Book book : books) {
            // TODO：先检查年份再比较，满足条件就添加书名
        }
        System.out.println(picks.isEmpty() ? "无" : String.join("、", picks));
    }
}`,
    expectedOutput: "远帆、云图",
  },
  {
    slug: "meeting-instants", language: "java", languageName: "Java", runnerLanguage: "Java",
    title: "跨时区会议去重", summary: "识别写法不同但实际同时发生的会议，统计有效时刻和坏记录。",
    scenario: "两个日历导出的同一场会议分别使用 UTC 与东八区。样本采用 RFC 3339 的常用时间写法；本题只按时刻去重，不合并会议标题，也不实现完整标准解析器。",
    references: [{ label: "RFC 3339 日期时间格式", url: "https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6" }],
    difficulty: "进阶", duration: "40–55 分钟", runnable: true,
    skills: ["时间解析", "集合去重", "异常隔离"],
    milestones: [
      { id: "parse", title: "读入带偏移的时刻", description: "OffsetDateTime.parse 读取带偏移的时间；在循环中逐条处理，不能因某行格式错误而丢掉后续记录。", topicIndex: 6, deliverable: "跳过一条坏记录并计数" },
      { id: "instant", title: "换算为同一时间线", description: "对解析结果调用 toInstant()。09:00+08:00 与 01:00Z 指向同一时刻，不能只比字符串。", topicIndex: 4, deliverable: "前两条记录只占一个时刻" },
      { id: "dedupe", title: "统计不同的时刻", description: "用 Set<Instant> 收集有效时刻。把最后一条时刻改为 01:00Z，去重后应只剩一个。", topicIndex: 3, deliverable: "分别输出不同的时刻数和异常数" },
    ],
    successCriteria: ["样本输出：时刻 2，异常 1", "只捕获 DateTimeParseException", "空数组两项均为 0"],
    starterCode: `import java.time.*;
import java.time.format.DateTimeParseException;
import java.util.*;

public class Main {
    public static void main(String[] args) {
        String[] rows = {"2026-05-04T09:00:00+08:00", "2026-05-04T01:00:00Z",
                         "待确认", "2026-05-04T01:30:00Z"};
        Set<Instant> times = new HashSet<>();
        int invalid = 0;
        for (String row : rows) {
            // TODO：逐条解析，成功时加入时刻，失败时计数
        }
        System.out.println("时刻 " + times.size() + "，异常 " + invalid);
    }
}`,
    expectedOutput: "时刻 2，异常 1",
  },
  {
    slug: "arrival-board", language: "typescript", languageName: "TypeScript", runnerLanguage: "TypeScript",
    title: "公交到站提示", summary: "区分提前、准点、晚点与尚未收到预报四种状态。",
    scenario: "公交屏幕从 GTFS Realtime 记录读取延迟秒数。负数表示提前，零表示准点。这里没有可用于推算的其他时间字段，缺少 delay 时须显示未知。",
    references: [{ label: "GTFS Realtime 到站事件", url: "https://gtfs.org/documentation/realtime/reference/#message-stoptimeevent" }],
    difficulty: "入门", duration: "20–30 分钟", runnable: true,
    skills: ["可选属性", "类型收窄", "分支返回"],
    milestones: [
      { id: "missing", title: "识别缺失", description: "delay? 允许字段缺失。先判断是否为 undefined，不能用 !delay 把 0 也排除。", topicIndex: 1, deliverable: "空对象显示未知" },
      { id: "sign", title: "分清正负和零", description: "排除缺失后再与 0 比较。提前时显示秒数的绝对值，不带负号。", topicIndex: 2, deliverable: "零秒明确显示准点" },
      { id: "format", title: "按原顺序生成提示", description: "让 map 对每条记录调用同一函数。再传入 {delay: 1} 检查最小正数。", topicIndex: 3, deliverable: "每条记录只产生一个提示" },
    ],
    successCriteria: ["样本输出：提前15秒 / 准点 / 未知 / 晚点45秒", "不使用非空断言绕开缺失检查", "一秒晚点也要显示"],
    starterCode: `type Arrival = { delay?: number };
const rows: Arrival[] = [{ delay: -15 }, { delay: 0 }, {}, { delay: 45 }];

function describe(row: Arrival): string {
  if (row.delay === undefined) return "未知";
  // TODO：分别处理负值和正值
  return "准点";
}

console.log(rows.map(describe).join(" / "));`,
    expectedOutput: "提前15秒 / 准点 / 未知 / 晚点45秒",
  },
  {
    slug: "release-channel", language: "typescript", languageName: "TypeScript", runnerLanguage: "TypeScript",
    title: "稳定版更新通道", summary: "从混合发布记录中选择首个可展示的稳定版本。",
    scenario: "桌面应用的更新页收到了预先按发布时间从新到旧排列的离线数据。参照 GitHub Releases 字段，排除草稿和预发布；输入中还混入了字段类型错误的对象。",
    references: [{ label: "GitHub REST Releases 文档", url: "https://docs.github.com/en/rest/releases/releases" }],
    difficulty: "进阶", duration: "35–50 分钟", runnable: true,
    skills: ["unknown", "对象校验", "函数返回类型"],
    milestones: [
      { id: "guard", title: "排除非对象", description: "输入是 unknown。先排除 null 和非对象，再用 in 检查 tag_name、draft、prerelease 是否都存在。", topicIndex: 8, deliverable: "空值不会导致读取属性时报错" },
      { id: "flags", title: "核验标记类型", description: "标签必须是非空白字符串，两项标记都必须严格等于布尔值 false。字符串形式不合格。", topicIndex: 2, deliverable: "跳过草稿、预发布和异常字段" },
      { id: "first", title: "找到首个可用标签", description: "在校验后的结果里取第一个有效标签。把 v2.1 和 v2.0 都改为草稿，再验证空结果。", topicIndex: 9, deliverable: "不按标签的字典序排序" },
    ],
    successCriteria: ["样本输出：v2.1", "保留给定的发布时间顺序", "全部不合格时打印“暂无稳定版”"],
    starterCode: `const rows: unknown[] = [
  null,
  { tag_name: "v4", draft: true, prerelease: false },
  { tag_name: "v3", draft: false, prerelease: true },
  { tag_name: "v2.2", draft: "false", prerelease: false },
  { tag_name: "v2.1", draft: false, prerelease: false },
  { tag_name: "v2.0", draft: false, prerelease: false }
];

function stableTag(item: unknown): string | undefined {
  // TODO：检查对象、三个字段和标记，合格后返回标签
  return undefined;
}

const tag = rows.map(stableTag).find(value => value !== undefined);
console.log(tag ?? "暂无稳定版");`,
    expectedOutput: "v2.1",
  },
  {
    slug: "http-digest", language: "go", languageName: "Go", runnerLanguage: "Go",
    title: "HTTP 状态日报", summary: "按状态码区间汇总请求，另行记录格式不合法的状态。",
    scenario: "团队收集了一小段离线状态记录。按照 HTTP 状态码的类别，将 2xx 记为成功，5xx 记为服务端错误，其他合法类别另计。0 并不是一个 HTTP 状态码。",
    references: [{ label: "RFC 9110 状态码类别", url: "https://www.rfc-editor.org/rfc/rfc9110.html#section-15" }],
    difficulty: "入门", duration: "20–35 分钟", runnable: true,
    skills: ["切片", "switch 条件分支", "计数"],
    milestones: [
      { id: "validate", title: "检查状态范围", description: "合法状态码在 100 到 599 的范围内。先把超出范围的值计入无效项。这里不核验具体码值是否已经登记。", topicIndex: 2, deliverable: "0 计为无效" },
      { id: "count", title: "按首位分类", description: "把合法的整数状态码除以 100 得到类别。2 和 5 分开计数，其余进入 other。", topicIndex: 3, deliverable: "204 仍是成功类" },
      { id: "boundary", title: "检查类别边界", description: "分别以 499、500、599 和 600 作为单条输入，确认分到其他、服务端错误、服务端错误、无效。", topicIndex: 9, deliverable: "四个计数之和等于输入条数" },
    ],
    successCriteria: ["样本输出：成功 2 | 服务端错误 2 | 其他 2 | 无效 1", "499 不归入 5xx，600 无效", "空输入四个计数均为 0"],
    starterCode: `package main

import "fmt"

func main() {
    codes := []int{200, 204, 301, 404, 500, 503, 0}
    success, server, other, invalid := 0, 0, 0, 0
    for _, code := range codes {
        // TODO：校验范围，再按类别计数
        _ = code
    }
    fmt.Printf("成功 %d | 服务端错误 %d | 其他 %d | 无效 %d\\n", success, server, other, invalid)
}`,
    expectedOutput: "成功 2 | 服务端错误 2 | 其他 2 | 无效 1",
  },
  {
    slug: "retry-delay", language: "go", languageName: "Go", runnerLanguage: "Go",
    title: "排队提醒的重试秒数", summary: "解析 Retry-After 的秒数写法，给不支持的输入返回明确结果。",
    scenario: "排队页面收到一个 Retry-After 值。本题只处理非负十进制秒数，暂不解析规范允许的 HTTP 日期写法。程序只生成提示，不会发起或重试请求。",
    references: [{ label: "RFC 9110 Retry-After", url: "https://www.rfc-editor.org/rfc/rfc9110.html#section-10.2.3" }],
    difficulty: "进阶", duration: "35–45 分钟", runnable: true,
    skills: ["字符串检查", "整数解析", "多返回值"],
    milestones: [
      { id: "digits", title: "验证十进制文本", description: "去掉两端空白，拒绝空串。逐字符只允许 ASCII 0 到 9，不允许显式正负号。", topicIndex: 2, deliverable: "+1、-1、1.5 都不合格" },
      { id: "parse", title: "处理整数越界", description: "交给 strconv.Atoi，并用它的错误返回值区分整数解析失败和合法的 0。", topicIndex: 4, deliverable: "合法 0 秒，仍返回 ok 为 true" },
      { id: "fallback", title: "检查约定外的输入", description: "分别用空值、HTTP 日期、超长数字和 007 检查。只有 007 是本题支持的秒数。", topicIndex: 9, deliverable: "无效时输出不支持；007 解析成 7 秒" },
    ],
    successCriteria: ["样本输出四行，依次为：12 秒、0 秒、不支持、不支持", "日期或溢出的数字不会造成程序中断", "0 秒不是解析失败"],
    starterCode: `package main

import "fmt"

func parseDelay(text string) (int, bool) {
    // TODO：补上纯数字检查及 strconv.Atoi；按需导入 strings、strconv
    return 0, false
}

func main() {
    for _, header := range []string{"12", "0", "-1", "Mon, 01 Jun 2026 08:00:00 GMT"} {
        if seconds, ok := parseDelay(header); ok {
            fmt.Printf("%d 秒\\n", seconds)
        } else {
            fmt.Println("不支持")
        }
    }
}`,
    expectedOutput: "12 秒\n0 秒\n不支持\n不支持",
  },
  {
    slug: "container-state", language: "rust", languageName: "Rust", runnerLanguage: "Rust",
    title: "容器状态巡检", summary: "用模式匹配生成简短的容器状态报告，不解析面向人的状态描述。",
    scenario: "运维同学需要整理 Docker 容器的状态。样本来自虚构的 State 列，不是 Status 文案。只标出 exited 和 dead，其他状态不在这份报告范围内。案例不执行 Docker 命令。",
    references: [{ label: "Docker 容器列表 State 字段", url: "https://docs.docker.com/reference/cli/docker/container/ls/#format-the-output" }],
    difficulty: "入门", duration: "20–30 分钟", runnable: true,
    skills: ["&str", "match 分支", "数组遍历"],
    milestones: [
      { id: "match", title: "匹配状态字段", description: "在 needs_review 里用 match，把 exited 和 dead 指定为需要关注，其他状态返回 false。", topicIndex: 2, deliverable: "running 和 paused 不进入报告" },
      { id: "collect", title: "只收集对应名称", description: "遍历这组名称与状态，符合条件才把名称放入 Vec；不用复制或修改原状态。", topicIndex: 8, deliverable: "待关注名单保留输入顺序" },
      { id: "empty", title: "验证没有命中的情况", description: "把所有状态改成 running，报告应给出“无”而不是空行。", topicIndex: 9, deliverable: "正常运行的服务不出现在名单中" },
    ],
    successCriteria: ["样本输出：worker, archive", "paused 不按退出处理", "没有需关注的记录时打印“无”"],
    starterCode: `fn needs_review(state: &str) -> bool {
    // TODO：区分需关注与其他状态
    let _ = state;
    false
}

fn main() {
    let rows = [("web", "running"), ("worker", "exited"),
                ("cache", "paused"), ("archive", "dead")];
    let mut names = Vec::new();
    for &(name, state) in &rows {
        if needs_review(state) {
            names.push(name);
        }
    }
    println!("{}", if names.is_empty() { "无".to_string() } else { names.join(", ") });
}`,
    expectedOutput: "worker, archive",
  },
  {
    slug: "note-search", language: "rust", languageName: "Rust", runnerLanguage: "Rust",
    title: "离线笔记关键词定位", summary: "逐行查找关键字并保留原行号，处理空白和不同换行。",
    scenario: "借鉴 Rust 官方书中的文本查询场景，为自己的复习笔记做一个离线搜索。本题使用原创短文本，从 1 开始记行号，只对 ASCII 字母忽略大小写。",
    references: [{ label: "Rust Book：逐行查询文本", url: "https://doc.rust-lang.org/book/ch12-04-testing-the-librarys-functionality.html" }],
    difficulty: "进阶", duration: "35–50 分钟", runnable: true,
    skills: ["字符串借用", "迭代器", "条件筛选"],
    milestones: [
      { id: "query", title: "规范化搜索词", description: "先 trim，再用 to_ascii_lowercase 生成统一的查询词。空词返回空列表，不匹配所有行。", topicIndex: 5, deliverable: "“ API ”和“api”查询等效" },
      { id: "lines", title: "保留原始行号", description: "用 lines().enumerate() 遍历，再做筛选，从下标加一得到真实行号。空白行仍占一行。", topicIndex: 8, deliverable: "第二个命中仍记为第 4 行" },
      { id: "verify", title: "运行边界样本", description: "改为不存在的关键词，以及全是空格的查询，两者都应该显示未找到。", topicIndex: 9, deliverable: "只显示含关键字的行号" },
    ],
    successCriteria: ["样本输出：行号：[2, 4]", "ASCII 大小写不影响结果", "无命中或空词时打印“未找到”"],
    starterCode: `fn find_lines(text: &str, query: &str) -> Vec<usize> {
    // TODO：处理空词，再遍历各行，收集匹配的 1 基行号
    let _ = (text, query);
    Vec::new()
}

fn main() {
    let text = "章节笔记\\r\\nAPI 返回值\\r\\n\\r\\n先校验 api 响应\\r\\n处理空行";
    let lines = find_lines(text, " API ");
    if lines.is_empty() {
        println!("未找到");
    } else {
        println!("行号：{:?}", lines);
    }
}`,
    expectedOutput: "行号：[2, 4]",
  },
  {
    slug: "bike-stations", language: "kotlin", languageName: "Kotlin", runnerLanguage: "Kotlin",
    title: "共享单车可借站点", summary: "同时核对可租状态和车辆数量，生成可借车的站点名单。",
    scenario: "出发前希望知道哪些站点可借车。GBFS 将 is_renting 和 num_vehicles_available 分开；只看数量会列出暂停租借的站点。这里使用转换成 Kotlin 对象的离线样本。",
    references: [{ label: "GBFS 站点状态字段", url: "https://gbfs.org/documentation/reference/#station_statusjson" }],
    difficulty: "入门", duration: "20–30 分钟", runnable: true,
    skills: ["数据类", "布尔条件", "filter 与 map"],
    milestones: [
      { id: "rules", title: "组合两个条件", description: "站点当前允许租借，而且车数大于 0 才保留。两项条件用 && 连接。", topicIndex: 2, deliverable: "不列出暂停租借或无车站点" },
      { id: "names", title: "把记录转换成名称", description: "先 filter，再 map 提取 name。不要把 Station 的完整对象结构直接打印。", topicIndex: 9, deliverable: "按输入顺序输出站名" },
      { id: "empty", title: "检查空结果", description: "把所有站点改为禁止租借，此时无论车数是多少都应该返回“无站点”。", topicIndex: 5, deliverable: "空结果不输出空白行" },
    ],
    successCriteria: ["样本输出：北门 / 河岸", "不能租借时再多的车也不显示", "车数恰好为零的站点不显示"],
    starterCode: `data class Station(val name: String, val renting: Boolean, val available: Int)

fun main() {
    val rows = listOf(
        Station("北门", true, 3), Station("东街", false, 7),
        Station("操场", true, 0), Station("河岸", true, 1)
    )
    // TODO：过滤当前可借站点，再取得站名
    val names = rows.map { it.name }
    println(if (names.isEmpty()) "无站点" else names.joinToString(" / "))
}`,
    expectedOutput: "北门 / 河岸",
  },
  {
    slug: "task-lifecycle", language: "kotlin", languageName: "Kotlin", runnerLanguage: "Kotlin",
    title: "后台任务完成看板", summary: "用枚举汇总 Android 后台任务，区分终止状态与仍在执行的状态。",
    scenario: "参照 Android WorkManager 的状态定义，在纯 Kotlin 中生成离线摘要。成功、失败、取消都属于已结束；等待、运行和阻塞均未结束。本题不依赖 Android SDK。",
    references: [{ label: "Android WorkInfo.State", url: "https://developer.android.com/reference/androidx/work/WorkInfo.State" }],
    difficulty: "进阶", duration: "30–45 分钟", runnable: true,
    skills: ["枚举", "when 表达式", "集合统计"],
    milestones: [
      { id: "states", title: "穷举当前枚举", description: "在 when 表达式中写出全部六种状态。把可以继续处理的三种状态返回 false。", topicIndex: 2, deliverable: "阻塞不当作失败" },
      { id: "count", title: "分别统计已结束和失败", description: "用 count 与 isFinished 统计已结束，然后单独统计 FAILED。一次取消不会增加失败数。", topicIndex: 9, deliverable: "失败数不大于已结束数" },
      { id: "empty", title: "验收极端输入", description: "分别把数据换成空列表和只有 CANCELLED 的列表，观察两项计数。", topicIndex: 5, deliverable: "仅有取消时，输出已结束 1，失败 0" },
    ],
    successCriteria: ["样本输出：已结束 3，失败 1", "已结束包含成功、失败和取消", "空任务列表两项均为 0"],
    starterCode: `enum class State { ENQUEUED, RUNNING, BLOCKED, SUCCEEDED, FAILED, CANCELLED }

fun isFinished(state: State): Boolean {
    // TODO：用穷举式 when 处理全部状态
    return state == State.SUCCEEDED
}

fun main() {
    val states: List<State> = listOf(State.SUCCEEDED, State.RUNNING, State.CANCELLED,
        State.BLOCKED, State.ENQUEUED, State.FAILED)
    val finished = states.count(::isFinished)
    val failed = states.count { it == State.FAILED }
    println("已结束 $finished，失败 $failed")
}`,
    expectedOutput: "已结束 3，失败 1",
  },
];
