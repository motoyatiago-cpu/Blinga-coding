import { section, type LessonTeaching } from "./types";

export const typescriptTeaching: LessonTeaching = {
  "typescript-01": [
    section("类型标注限制允许的操作",
      "TypeScript 在执行前检查对值的使用。标注表达「这里应该存什么」，并不会在运行时把一个字符串自动改成数字；输出仍由 JavaScript 执行。",
      "const 名称: 类型 = 值。冒号后的 number 是类型，不是转换函数。function 名称(参数: 类型): 返回类型 定义参数和返回值的契约。",
      `// 两个价格都是数值，+ 才表示加法
function total(base: number, fee: number): number {
  return base + fee;
}
const ticket: number = 25;
console.log(total(ticket, 4));`, "29",
      "检查器先核对两个实参和返回表达式的类型。执行时 ticket 的值为 25，fee 得到 4，普通加法产生 29。",
      "错误示例：total(\"25\", 4) 传入字符串，会在类型检查时报错。正确：先验证并转换文本，或直接传数字 25。",
      "把金额、次数等核心函数标成数值参数，可以在写页面调用时就发现把输入框文本直接传入的问题。"),
    section("推断与运行时类型判断",
      "当初始值已足够明确，编译器通常能推断变量类型。推断和手写标注都只帮助静态检查；运行时仍可通过 typeof 观察当前值。",
      "let n = 3 通常推断为 number；const limit = 3 的类型可保留具体字面量 3。typeof 值 在运行时返回描述类型的字符串。",
      `// 初始值已经说明 slot 是数字，不必重复标注
let slot = 3;
slot += 2;
const room = "东侧";
console.log(slot);
console.log(typeof slot, typeof room);`, "5\nnumber string",
      "slot 根据初始数字推断为 number，增加 2 后值为 5。room 实际值为文本，typeof 分别观察到 number 和 string。",
      "错误示例：slot = \"东侧\" 试图给数值变量分配字符串。正确：维持一致的类型；确实需要多种形态时再设计联合类型。",
      "本地变量优先使用清晰的初始值；在函数入参、返回或外部数据边界补上类型，用接口表达稳定约定。"),
  ],
  "typescript-02": [
    section("数组元素类型与空数组",
      "number[] 表示每项都是数字的数组，不保证长度。类型检查能阻止混入字符串，但不能代替「数组是否有第一个元素」的判断。",
      "T[] 或 Array<T> 表示元素类型 T；arr.length 查看项数。arr.at(0) 在较新的运行环境中会在缺项时返回 undefined。",
      `// 长度判断保护第一次读取
function firstScore(scores: number[]): string {
  return scores.length === 0 ? "暂无分数" : "首项：" + scores[0];
}
console.log(firstScore([82, 96]));
console.log(firstScore([]));`, "首项：82\n暂无分数",
      "第一组长度为 2，取下标 0 得到 82。空数组虽然同样符合 number[]，但长度为 0，不调用索引分支。",
      "错误示例：认为 number[] 一定非空，直接对 scores[0] 调用数值方法。正确：先判断是否存在，再使用该值。",
      "成绩榜、通知队列和搜索结果都有正常的空状态，数据类型和空列表提示要分别设计。"),
    section("区分必填属性与可选属性",
      "对象类型限制字段形状。可选属性表示可以没有这个字段，因此读取时可能得到 undefined；并不等于该字段可以随意填错类型。",
      "type Person = { name: string; city?: string }; 问号表示 city 可省略。读取后用 ?? 处理缺项，空字符串仍是已提供的值。",
      `// 缺少地点的记录不妨碍读出姓名
type Visitor = { name: string; city?: string };
function describe(visitor: Visitor): string {
  return visitor.name + "：" + (visitor.city ?? "未填地点");
}
console.log(describe({ name: "小雨" }));
console.log(describe({ name: "小松", city: "杭州" }));`, "小雨：未填地点\n小松：杭州",
      "小雨只提供必填字段，city 读出 undefined，使用默认文字；小松提供地点，?? 保留原字符串。",
      "错误示例：describe({ city: \"杭州\" }) 漏掉了必填 name。正确：补齐必填属性，再明确希望怎样处理选填属性。",
      "表示用户资料时，不把选填信息写成必填；也不使用一个没有说明的空字符串同时表示缺失和用户输入。"),
  ],
  "typescript-03": [
    section("使用 typeof 缩小联合类型",
      "联合类型表示值可能有几种形态。操作不同的形态前要先判断；编译器沿控制流排除不可能出现的类型，让相应方法变得安全可用。",
      "string | number 用竖线连接候选类型。if (typeof value === \"number\") 只在此分支把 value 视为数字，另一分支为字符串。",
      `// 数字保留一位小数，文本去除外侧空白
function formatReading(value: number | string): string {
  if (typeof value === "number") return value.toFixed(1);
  return value.trim();
}
console.log(formatReading(9));
console.log(formatReading(" 待测 "));`, "9.0\n待测",
      "数字 9 命中判断，toFixed 返回文本 9.0；输入「 待测 」不匹配 number，剩下 string，trim 去掉两侧空白。",
      "错误示例：在判断前直接 value.trim()，number 不提供该方法。正确：先做真正的运行时检查，再调用特有方法。",
      "显示同时可能来自机器读数和人工备注的数据时，用联合类型保留差异，比把所有值强行断言为字符串更安全。"),
    section("用标签区分不同结果",
      "两个对象如果共享一个标签字段，但每种分支的标签值不同，检查器能利用标签判断有哪些属性。这种联合适合表达互斥状态。",
      "用 { kind: \"ok\"; value: number } | { kind: \"missing\" } 定义带字面量标签的联合；比较 result.kind 后再读取对应字段。",
      `// 缺数据的分支刻意没有 value
type Reading = { kind: "ok"; value: number } | { kind: "missing" };
function show(reading: Reading): string {
  return reading.kind === "ok" ? "读数：" + reading.value : "没有读数";
}
console.log(show({ kind: "ok", value: 0 }));
console.log(show({ kind: "missing" }));`, "读数：0\n没有读数",
      "kind 为 ok 才允许读 value，因此 0 被正确显示而不是当成缺失。kind 为 missing 不包含 value，返回明确提示。",
      "错误示例：用 if (reading.value) 同时判断状态与内容，既不能安全访问又会漏掉 0。正确：先判断 kind。",
      "以标签区分请求成功、未找到和失败，可以让每种结果准确携带专属数据。"),
  ],
  "typescript-04": [
    section("先明确函数可接收和返回什么",
      "调用方与实现方靠签名约定输入和输出。函数的返回类型不是注释，内部有分支返回错误形态时，会在检查阶段暴露。",
      "function f(input: string, times = 1): string 表示第一个参数为文本，省略第二个时用 1，返回值为字符串。",
      `// 同一套标记规则可使用默认次数或显式次数
function mark(label: string, times = 1): string {
  return label.repeat(times);
}
console.log(mark("●"));
console.log(mark("●", 3));`, "●\n●●●",
      "第一条调用省略 times，用默认值 1。第二条传 3，repeat 复制标签三次。times 推断为 number，实际业务如禁止负数还需单独校验。",
      "错误示例：mark(\"●\", \"3\") 传了文本。正确：第二个参数提供数字，或省略它来采用默认值。",
      "生成进度标记或格式化标签时，签名先固定数据形态，再在实现中处理允许的取值范围。"),
    section("回调签名说明何时产生结果",
      "回调是作为参数交给另一个函数执行的函数。给回调写清输入和返回类型，调用者才能独立决定如何转换，而外层不必了解具体规则。",
      "(value: number) => string 表示接收一个数字并返回文本。回调以函数值传递，外层用 transform(实际参数) 在需要时调用。",
      `// 处理流程不关心显示单位如何拼接
function formatAll(items: number[], format: (value: number) => string): string[] {
  return items.map(format);
}
const labels = formatAll([2, 5], hours => hours + " 小时");
console.log(labels.join("、"));`, "2 小时、5 小时",
      "map 依次把 2 和 5 传入 format，箭头函数返回有单位的两段文本。formatAll 最终返回数组，由调用者选择分隔符。",
      "错误示例：把已经调用的字符串结果作为回调参数。正确：传函数本身，例如 hours => hours + \" 小时\"。",
      "统计报表可复用数据遍历逻辑，按场景传入不同格式化回调，例如显示小时、分钟或金额。"),
  ],
  "typescript-05": [
    section("泛型保留输入与返回之间的类型关系",
      "一段算法有时适用于多种元素，但一次调用仍有明确的元素类型。泛型描述这层关系，而 any 会直接丢掉这项信息。",
      "function pickFirst<T>(list: T[]): T | undefined；T 是待确定的类型，通常由传入的数组推断，空数组明确返回 undefined。",
      `// 同一函数在两次调用中分别理解字符串和数字
function pickFirst<T>(list: T[]): T | undefined {
  return list.length ? list[0] : undefined;
}
const station = pickFirst(["南站", "西站"]);
const count = pickFirst<number>([]);
console.log(station ?? "没有站点");
console.log(count ?? 0);`, "南站\n0",
      "第一次推断 T 为 string，返回「南站」。第二次显式写 T 为 number，但数组为空，真实返回 undefined，外围用 0 表示未计数。",
      "错误示例：把返回值标为任意类型，再无检查地调用字符串方法。正确：保留 T | undefined，使用前按需要处理缺项。",
      "集合读取工具通常应为调用者保留元素类型，以便编译器核对拿到的值可做哪些操作。"),
    section("用键约束保持查找安全",
      "读取对象动态属性时，只接受该对象允许的键。返回值也随具体键变化：读取名称应得到文本，读取件数应得到数字。",
      "K extends keyof T 把键类型 K 限制为 T 的键集合；T[K] 表示对应属性的类型。keyof 在类型层面工作，不会在运行时枚举键。",
      `// 同一次复用获得两种准确的返回类型
function read<T, K extends keyof T>(record: T, key: K): T[K] {
  return record[key];
}
const box = { label: "工具箱", items: 6 };
console.log(read(box, "label"));
console.log(read(box, "items") + 1);`, "工具箱\n7",
      "box 的键只有 label 与 items。传 label 得到字符串；传 items 得到数字 6，因而能继续加 1，输出 7。",
      "错误示例：read(box, \"weight\") 不在键集合中。正确：用实际存在的键；外部输入的字符串仍需先在运行时验证。",
      "表格读取配置指定的列时，可让列名与字段类型联动，修改数据形状后及时发现无效列。"),
  ],
  "typescript-06": [
    section("用 Partial 表达可选更新",
      "创建一条完整记录和提交一个局部修改是不同操作。Partial 让对象类型的各属性在更新参数中可选，而旧数据仍应是完整对象。",
      "Partial<T> 将 T 的顶层属性改为可选；{ ...原值, ...补丁 } 先复制旧字段，再用补丁覆盖同名字段，属于浅层操作。",
      `// 仅调整页容量，不替换主题
type Config = { theme: string; limit: number };
function update(config: Config, patch: Partial<Config>): Config {
  return { ...config, ...patch };
}
const oldConfig: Config = { theme: "浅色", limit: 10 };
const changed = update(oldConfig, { limit: 20 });
console.log(oldConfig.limit, changed.limit, changed.theme);`, "10 20 浅色",
      "补丁只含 limit，所以新对象的 limit 为 20，theme 从原值保留。oldConfig 不是新对象，自己的 limit 仍是 10。",
      "错误示例：把补丁直接当 Config，或合并含显式 undefined 的外部字段。正确：先校验补丁、忽略不接受的值，再与完整配置浅合并；Partial 本身不会验证数据。",
      "设置页分批保存某个字段时，可只发送改变项，而接口内部仍始终得到结构完整的设置对象。"),
    section("用 Pick 和 Readonly 缩小读取契约",
      "列表摘要不必依赖全部详情字段。Pick 选择少数可见键，Readonly 提醒调用者在类型层面不应改动这些字段。",
      "Pick<T, \"键一\" | \"键二\"> 保留指定属性；Readonly<T> 禁止通过这个类型去赋值顶层属性，运行时不会自动冻结对象。",
      `// 列表只依赖标题与已完成状态
type Task = { title: string; done: boolean; note: string };
type Row = Readonly<Pick<Task, "title" | "done">>;
function renderRow(row: Row): string {
  return (row.done ? "已完成：" : "待做：") + row.title;
}
console.log(renderRow({ title: "核对库存", done: false }));`, "待做：核对库存",
      "Row 只要求 title 与 done；不需要 note。done 为 false，因此选择「待做」，后面拼入标题。",
      "错误示例：在 renderRow 里写 row.done = true，会违反只读契约。正确：显示函数只读取，更新应由拥有数据的函数完成。",
      "详情、列表和导出分别声明自己需要的字段，避免改动内部备注导致本来无关的显示代码也要更新。"),
  ],
  "typescript-07": [
    section("接口描述行为而不是指定实现",
      "接口规定调用者可以依赖的属性与方法。不同对象只要结构满足约定都能使用，不需要继承同一个类，也不会生成运行时检查。",
      "interface Printer { print(text: string): string } 定义一个接收文本并返回文本的方法。实参需要具备兼容结构。",
      `// 传入的是普通对象，不要求特定父类
interface Printer { print(text: string): string }
function createTicket(printer: Printer): string {
  return printer.print("入场");
}
const display: Printer = { print(text) { return "电子票：" + text; } };
console.log(createTicket(display));`, "电子票：入场",
      "display 有参数和返回类型都满足要求的 print。createTicket 调用它，只交入内容「入场」，具体前缀由对象实现。",
      "错误示例：用 instanceof Printer 动态验证，因为接口在 JavaScript 中不存在。正确：按需要检查对象字段，或依赖已经受检的类型。",
      "需要测试通知格式时，可以传入内存实现；正式使用时再替换成同一契约的界面或文件输出。"),
    section("类实现接口并保护自身状态",
      "实现接口的类仍可以维护内部状态。调用方通过公开方法操作对象，不必知道内部计数如何保存；接口只描述公开能力。",
      "class Name implements Interface 要求兼容接口。private 字段是 TypeScript 对访问位置的限制，不要与 JavaScript 的 # 私有字段混同。",
      `// 只允许通过 next 更新内部编号
interface NumberSource { next(): number }
class Queue implements NumberSource {
  private current: number = 0;
  next(): number { return ++this.current; }
}
const queue: NumberSource = new Queue();
console.log(queue.next(), queue.next());`, "1 2",
      "构造后 current 是 0。第一次 ++ 先加到 1 再返回，第二次加到 2；queue 的接口类型只暴露 next。",
      "错误示例：在类外直接修改 current，绕开编号规则。正确：用 next 或另行提供符合业务规则的公开方法。",
      "打印排队号或任务序号时，可以随时替换编号的实现，而使用者只依赖 next 返回一个数字。"),
  ],
  "typescript-08": [
    section("Promise 泛型说明成功时的值",
      "异步函数的接口不仅要写出它最终给什么，也要让调用者知道现在拿到的是 Promise，不是最终值。await 后才能按结果类型操作。",
      "async function f(): Promise<T> 声明异步函数；const value = await f() 得到 T。Promise<T> 描述成功值，不规定拒绝值的类型。",
      `// 本地模拟一份计数，不访问真实接口
async function countTickets(): Promise<number> {
  return 6;
}
async function main(): Promise<void> {
  const count = await countTickets();
  console.log(count + 1);
}
void main();`, "7",
      "countTickets 即使返回常量，也交付兑现为 6 的 Promise；main 等待完成后 count 才是数字 6，加 1 输出 7。void main 表示不使用返回值。",
      "错误示例：countTickets() + 1 把 Promise 当成数字。正确：await 成功值，再做算术；实际程序处理可能的拒绝。",
      "读取库存或计数时，定义好 Promise 的结果类型可以让界面调用在数据到达后安全更新。"),
    section("把可预期的业务失败建模成结果",
      "「查无记录」是常见业务结果，不一定要把它当成程序异常。联合结果类型可以同时告诉调用者成功时有哪些数据，失败时有哪些说明。",
      "Promise<{ ok: true; value: T } | { ok: false; reason: string }> 把异步与结果的两种情况分开。await 后先判断 ok。",
      `// 找不到记录仍正常兑现为可识别的失败状态
type Lookup = { ok: true; value: string } | { ok: false; reason: string };
async function lookup(id: number): Promise<Lookup> {
  return id === 1 ? { ok: true, value: "稻田" } : { ok: false, reason: "未找到" };
}
async function main() {
  const result = await lookup(2);
  console.log(result.ok ? result.value : result.reason);
}
void main();`, "未找到",
      "ID 为 2 进入失败的分支，Promise 仍成功完成并给出 ok: false。判断后允许取 reason，程序没有访问不存在的 value。",
      "错误示例：把两种失败混在一起，假定 catch 能收到本例的业务失败。正确：先接收返回值、检查 ok；异常则单独捕获。",
      "查询工单或库存有结果/无结果时，可以用同一种数据约定渲染正确信息，真实连接失败则使用不同提示。"),
  ],
  "typescript-09": [
    section("解析结果先作为 unknown",
      "刚从外部读到的数据即使长得像对象，也可能为 null、数组或结构错误。标为 unknown 可以阻止代码在没有验证时随意读取字段。",
      "const parsed: unknown = JSON.parse(text)；用 typeof parsed === \"object\" && parsed !== null 后再使用 \"键\" in parsed 检查属性。",
      `// 只接受包含文本名称的对象
function readLabel(text: string): string {
  const data: unknown = JSON.parse(text);
  if (typeof data === "object" && data !== null && "name" in data && typeof data.name === "string") {
    return data.name;
  }
  return "无效名称";
}
console.log(readLabel('{"name":"桂花"}'));
console.log(readLabel('{"name":8}'));`, "桂花\n无效名称",
      "第一份数据符合非空对象、存在 name、name 是字符串三项检查。第二份 name 虽存在但为 8，返回「无效名称」。本例输入 JSON 语法均已知合法。",
      "错误示例：JSON.parse(text) as {name:string} 不会验证任何字段。正确：在解析成功后逐个检查重要字段，非法 JSON 另用 try/catch。",
      "导入 CSV 转换后的 JSON 或接收配置响应时，边界先拒绝错误类型，避免深处才遇到方法不存在。"),
    section("复用数据校验并验证值域",
      "一致的验证函数可以兼做类型守卫：它用真实的条件检查数据，检查通过后，TypeScript 知道参数符合业务需要的形状。",
      "function isItem(value: unknown): value is Item 返回布尔值；is 左侧是参数名，右侧是通过检查后认可的数据类型。",
      `// 价格虽是 number，还必须有限且非负
type Item = { cents: number };
function isItem(value: unknown): value is Item {
  return typeof value === "object" && value !== null && "cents" in value
    && typeof value.cents === "number" && Number.isInteger(value.cents) && value.cents >= 0;
}
const data: unknown = JSON.parse('{"cents":320}');
console.log(isItem(data) ? data.cents + " 分" : "价钱无效");
console.log(isItem({ cents: -1 }));`, "320 分\nfalse",
      "先确认数据非空且有 cents，再确认它是非负整数；第一条得到 320 及单位，第二条类型虽然是数字但值域不合格，返回 false。",
      "错误示例：只写 typeof value === \"object\" 就认定是 Item。正确：类型守卫必须和实际业务验证一致，不能只凭声明跳过检查。",
      "金额、人数、页数等字段不仅需要正确类型，也需要业务值域校验，适合集中在这样的边界函数。"),
  ],
  "typescript-10": [
    section("用表格驱动测试对比边界输入",
      "多个输入使用同一条规则时，把预期放在数据表中，然后用同一条断言验证。这样新增边界不必重新写一套测试代码。",
      "type Sample = { input: number; expected: number }；Sample[] 保证每个测试用例带齐输入和预期，for…of 逐个执行。",
      `// 超出上界、低于下界和范围内分别验证
function clampPercent(n: number): number { return Math.max(0, Math.min(100, n)); }
type Sample = { input: number; expected: number };
const samples: Sample[] = [
  { input: -5, expected: 0 }, { input: 50, expected: 50 }, { input: 120, expected: 100 },
];
for (const row of samples) {
  if (clampPercent(row.input) !== row.expected) throw new Error("输入 " + row.input + " 未通过");
}
console.log(samples.length + " 项通过");`, "3 项通过",
      "三个输入依次得到 0、50、100，与用例表逐条比较。只有所有断言都通过，才打印总数；错误信息能指出失败输入。",
      "错误示例：预期值用和被测函数相同的公式算出，错误可能被重复一遍。正确：用小值和明确规则写出独立预期。",
      "测试百分比、折扣或排名边界时，可从等号两侧选少量代表值，后续发现新缺陷就加入一行。"),
    section("用 never 检查所有业务状态都已处理",
      "带标签联合新增一种状态时，显示层也应该补上对应规则。把剩余情况要求为 never，可以让漏写分支在静态检查里暴露。",
      "函数 unreachable(value: never): never 表示不应被传入任何正常值；switch 遍历完联合的所有 case 后，才可把 value 传进去。",
      `// 编译器帮助检查状态分支是否穷尽
type Mail = { kind: "draft" } | { kind: "sent" };
function unreachable(value: never): never { throw new Error("未知状态：" + String(value)); }
function mailStatus(mail: Mail): string {
  switch (mail.kind) {
    case "draft": return "草稿";
    case "sent": return "已发送";
    default: return unreachable(mail);
  }
}
console.log(mailStatus({ kind: "sent" }));`, "已发送",
      "sent 命中第二个分支并立即返回；两种合法标签都已穷尽，默认分支中的 mail 在类型上成为 never，不会参与正常输出。",
      "错误示例：给 Mail 增加 failed 却不添加对应的 case，unreachable(mail) 会报类型错误。正确：为新状态补上明确行为和测试。",
      "清单、订单和消息状态持续变化时，用穷尽检查保证没有状态被粗略归入一个不合适的默认提示。"),
  ],
};
