import { micro, type FineLessons } from "./types";

export const typescriptFine: FineLessons = {
  "typescript-01": {
    practice: [
      ["把票价改为 42，手续费改为 3，保留参数类型。", "输出 45；将 42 换成字符串则过不了类型检查。"],
      ["把 slot 的增量改为 7。", "第一行为 10，第二行仍为 number string。"],
    ],
    more: [
      micro("boolean 标注避免拿字符串当开关", "字符串即使写着 false，也不是布尔值。开关应初始化为明确的布尔值。", "const enabled: boolean = false；true 和 false 是两个布尔字面量。", `// 通知开关不是提示文案
const enabled: boolean = false;
console.log(enabled ? "已开启" : "已关闭");`, "已关闭", "检查器核对类型，运行时 false 选择后一个分支。", "先改为 true，再尝试字符串 \"false\"。", "true 输出「已开启」，字符串不符合标注。"),
      micro("将值限制为指定字面量", "协议中只允许一种状态时，可以写得比 string 更精确。", "const state: \"ready\" = \"ready\"；冒号后的字面量是允许的类型。", `// 只接收约定的就绪状态
const state: "ready" = "ready";
console.log("状态 " + state);`, "状态 ready", "检查时只能赋 ready；执行时仍是字符串。", "只把初始化改成 \"waiting\"。", "类型检查失败，恢复后输出「状态 ready」。"),
      micro("类型断言不是数值转换", "断言仅改变静态查看方式，不能将文本变为数字。", "value as T 是断言；Number(value) 才执行转换。", `// 对比同一个原值的两种处理
const raw: unknown = "8";
const asserted = raw as number;
console.log(typeof asserted, typeof Number(raw));`, "string number", "断言后的真实值仍是文本；Number 的结果才是数值。", "把 raw 改成 true，同时打印 Number(raw) 本身。", "类型显示 boolean number，转换值为 1。"),
      micro("类型检查、生成文件和运行是三个步骤", "编译器可以只检查而不生成文件，也可以在检查后把代码转成 JavaScript。运行时看到的是生成后的程序，不会重新执行类型标注。", "在有 tsc 的本地目录把示例保存为 main.ts。先 tsc --strict --noEmit main.ts，再用 tsc --strict --target ES2020 --noEmitOnError main.ts，最后 node main.js。", `// hours 后的类型标注不会写入生成的 JavaScript
const hours: number = 2;
console.log(hours * 60);`, "120", "第一条命令只检查；第二条成功时生成 main.js；最后才打印分钟数。若检查有误，不要误跑旧的 main.js。", "在新目录中将 2 改成字符串 \"2\"，用带 --noEmitOnError 的命令检查；再改回数字 3。", "第一次出现类型错误且不生成新文件；修正后运行得到 180。"),
      micro("让编译器根据初始值推断类型", "初始值很明确时，不必把类型写两遍。推断不限制数值只能保持原样，但是后续赋值还得满足推断的类型。",
        "let pending = 3 推断 number；pending = 1 等赋值合法，改成字符串不合法。",
        `// 编辑原有待办数量，而不改变它的数据类型。
let pending = 3;
pending = 1;
console.log(pending + 2);`, "3",
        "赋值将数值从 3 改为 1；执行加法得到 3。静态推断不参与算术。",
        "把第二行右边换成 \"1\"，观察类型错误，然后改为数字 4。", "文本不符合 number；用数字 4 时输出 6。"),
      micro("在表单边界显式转换文本", "输入框通常给字符串，数值计算要在运行时明确转换。如果字段禁止空串，要先单独排除空白，再验证结果是有限数。",
        "Number(text) 执行转换；Number.isFinite(n) 检查有限性。",
        `// 这是数值转换，不是 as number。
const text = " 12 ";
const value = text.trim() === "" ? NaN : Number(text);
console.log(Number.isFinite(value) ? value + 1 : "无效数量");`, "13",
        "有内容的文本转换成 12，验证通过后才能加一；空白不会被 Number 当作合法零。",
        "分别用 \" \" 和 \"0\" 替换原文本。", "前者输出无效数量，后者输出 1。"),
    ],
  },
  "typescript-02": {
    practice: [
      ["在原有两个调用之外新增 firstScore([0])。", "新增「首项：0」，与空数组的提示不同。"],
      ["新增 {name:\"小河\", city:\"\"}。", "输出「小河：」，不会显示未填地点。"],
    ],
    more: [
      micro("元组约定各位置的类型", "当首项是编号、次项是数量时，使用位置可预知的元组。", "type Item = [id: string, count: number]；方括号内逐位声明。", `// 编号保留前导零
const item: [string, number] = ["007", 3];
console.log(item[0], item[1] + 1);`, "007 4", "索引 0 是文本，索引 1 才是数值。", "交换初始化的两个值。", "类型检查指出两项不匹配；恢复后输出 007 4。"),
      micro("只读数组允许取值但不允许 push", "只做展示的函数应声明不改调用方的数组。这个限制只作用于该类型的访问，不冻结对象。", "readonly T[] 或 ReadonlyArray<T> 可读、可遍历，不能调用 push。", `// 展示不修改调用方的原列表
const show = (labels: readonly string[]) => labels.join("|");
const labels = ["登记", "复核"];
console.log(show(labels));
console.log(labels.length);`, "登记|复核\n2", "可变数组能传给只读参数；展示完成后长度仍为 2。", "在 show 中尝试 labels.push(\"归档\")。", "类型检查失败；若要新列表，可以用展开语法复制后再追加。"),
      micro("查询记录时保留键缺失这一结果", "对象可能允许动态键，但不存在的键读取时仍是 undefined。", "Record<string, number | undefined> 将缺项明示；用 ?? 区分缺少与零。", `// 一个站有零条记录，另一个尚未登记
const visits: Record<string, number | undefined> = { east: 0 };
console.log(visits.east ?? 5, visits.west ?? 5);`, "0 5", "east 找到零；west 缺失，才采用默认值。", "在对象中新增 west: 2。", "输出 0 2。"),
      micro("对象数组让每一项遵守同一份约定", "要统计完成时长，先给每条记录命名并说明字段类型。数组本身不需要事先知道记录条数。", "type 定义元素结构；Row[] 描述数组，for…of 逐项取得 Row。", `// 未完成的不计入时长
type Row = { minutes: number; done: boolean };
const rows: Row[] = [{ minutes: 8, done: true }, { minutes: 3, done: false }];
let total = 0;
for (const row of rows) {
  if (row.done) total += row.minutes;
}
console.log(total);`, "8", "第一条使 total 从 0 变为 8，第二条未完成所以跳过。若混入字符串分钟数，检查器会指出不匹配。", "加入一条 5 分钟的已完成记录，然后试把 rows 清空。", "先得到 13；数组为空时循环不执行，结果为 0。"),
      micro("从只读元组保留准确的值类型", "普通数组只描述元素属于哪类，固定的页面配置则可能还要表达位置和值。对字面量用 as const 可以保留这些信息，传入需要只读参数的代码。",
        "const pair = [\"nav\", 3] as const；其类型是 readonly [\"nav\", 3]。",
        `// 首项固定为导航配置的标签。
const pair = ["nav", 3] as const;
function render(label: "nav") {
  return "栏目：" + label;
}
console.log(render(pair[0]));`, "栏目：nav",
        "首项的类型没有被扩大成 string，所以能直接作为只接受 nav 的实参。",
        "去掉 as const 后重新检查；再恢复并改为 render(pair[1])。", "两种改法都不通过：前者失去位置和值信息；后者传入了数字。"),
      micro("读取由位置决定的可选元素", "索引参数可能来自列表外部，Array.at 在越界时返回 undefined。用 ?? 提供缺省提示但保留 0。",
        "values.at(index) 的类型是 number | undefined；负数索引从末尾计算。需要 ES2022 库。",
        `// 零分是有效的值，缺项才使用默认文本。
const points = [0, 6];
console.log(points.at(0) ?? "未录入");
console.log(points.at(5) ?? "未录入");`, "0\n未录入",
        "索引 0 找到数字 0，没有用缺省；索引 5 超过长度，才得到提示。",
        "把第二个索引换成 -1。", "第一行仍是 0；第二行输出最后一项 6。"),
    ],
  },
  "typescript-03": {
    practice: [
      ["新增 formatReading(3.21) 与 formatReading(\"   \")。", "新增 3.2 和一个空行。"],
      ["新增 show({kind:\"ok\",value:18})，保留原缺失分支。", "新增「读数：18」，missing 仍显示「没有读数」。"],
    ],
    more: [
      micro("先排除 null 再读对象字段", "typeof null 得到 object，因此只做类型名称测试不够。", "用 value !== null 把 {id: string} | null 收窄为对象。", `// 空记录不会继续查找编号
function read(value: { id: string } | null) {
  return value !== null ? value.id : "缺失";
}
console.log(read({ id: "A9" }), read(null));`, "A9 缺失", "第一项通过检查，第二项走空值分支。", "使参数也接受 undefined，把判断换为 value != null。", "read(undefined) 也返回「缺失」。"),
      micro("用 in 区分属性形状", "两种对象各有必需字段时，可用属性存在性选择处理方式。", "\"items\" in value 用来判断属性存在，且也能找到继承属性。", `// 有 items 的是容器，其余是单件
function size(value: { items: string[] } | { item: string }) {
  return "items" in value ? value.items.length : 1;
}
console.log(size({items: ["甲", "乙"]}), size({item: "丙"}));`, "2 1", "有 items 就读取数组长度，否则按单件处理。", "把第一个 items 改为空数组。", "输出 0 1，空容器仍是容器。"),
      micro("真值判断可能丢掉数值零", "if (value) 会把 0 等假值一起排除，不能专门表示缺项。", "number | undefined 用 value === undefined 判断缺失。", `// 余量为零不是记录未知
function label(value: number | undefined) {
  return value === undefined ? "未知" : "余量 " + value;
}
console.log(label(0));
console.log(label(undefined));`, "余量 0\n未知", "合法的 0 走数字分支；undefined 才走缺失分支。", "将条件换成 !value，比较后恢复。", "错误写法让 label(0) 显示「未知」。"),
      micro("unknown 要同时通过类型和业务条件", "外部值还没检查时，不要直接参与计算。就算确认是数字，仍可能是无穷大或不符合要求的小数。", "从 typeof 判断开始，按从左到右的顺序检查 Number.isSafeInteger 与业务范围。", `// 一次最多可借五本
function amount(input: unknown): number {
  if (typeof input !== "number") return 0;
  if (!Number.isSafeInteger(input) || input < 1 || input > 5) return 0;
  return input;
}
console.log(amount("2"), amount(3), amount(Infinity), amount(1.5));`, "0 3 0 0", "字符串最先被拒绝。通过第一关后，仍需排除无穷大和小数，只有 3 能原样返回。", "补测下边界 1、上边界 5 和越界值 6。", "依次返回 1、5、0。"),
      micro("instanceof 收窄一个类实例", "有些对象需要根据构造器来选择处理方式。instanceof 可以在一条分支内把联合类型缩小到某一个类。",
        "if (value instanceof Date) 内 value 是 Date；这里另一分支只剩 string。",
        `// 用固定 UTC 日期避免受系统时区影响。
function yearLabel(value: Date | string): string {
  if (value instanceof Date) return String(value.getUTCFullYear());
  return value.trim();
}
console.log(yearLabel(new Date("2026-06-01T00:00:00Z")));
console.log(yearLabel(" 延期 "));`, "2026\n延期",
        "第一项是 Date，读取 UTC 年；文本分支只进行去空白。此处日期有效，真实外部输入还应校验日期。",
        "将第一项换成 2020 年的同格式日期，第二个文本改为全空白。", "第一行变为 2020；第二次调用输出空行。"),
      micro("用类型谓词复用对象形状判断", "一个判断函数供多处调用时，可以用类型谓词告诉检查器真正检查了哪一部分形状。只返回 true 并不会自动证明未检查的字段可靠。",
        "function isEntry(x: unknown): x is Entry；在通过分支读已验证属性。",
        `// 只断言已经检查的标题字段。
type Entry = { title: string };
function isEntry(value: unknown): value is Entry {
  return value !== null && typeof value === "object"
    && "title" in value && typeof value.title === "string";
}
const candidate: unknown = { title: "材料清单" };
console.log(isEntry(candidate) ? candidate.title : "无效条目");`, "材料清单",
        "先确认不是空对象引用，再检查属性是否存在和属性的类型，最后才读取文本。",
        "把 candidate 改为 { title: 3 }，再试 null。", "两者都输出无效条目。"),
    ],
  },
  "typescript-04": {
    practice: [
      ["将默认次数改成 2，第二次显式传 0。", "第一行两个 ●，第二行为空。"],
      ["改映射函数，把小时乘以 60 后注明分钟。", "输出「120 分钟、300 分钟」。"],
    ],
    more: [
      micro("区分可选参数与默认参数", "可选参数省略后为 undefined；默认参数省略时采用指定值。", "note?: string 表示可省略；note = \"无\" 表示自动补默认值。", `// 可选备注在显示时处理
function line(name: string, note?: string): string {
  return name + ":" + (note ?? "无");
}
console.log(line("任务"), line("任务", "加急"));`, "任务:无 任务:加急", "第一项备注缺失，第二项正常保留。", "把第二项备注改成空字符串。", "输出「任务:无 任务:」，空串不会触发 ??。"),
      micro("剩余参数把多个值收集成数组", "当入参个数不定且同类时，剩余参数能将它们一次收集。", "function f(...parts: number[])；剩余参数必须放在最后。", `// 汇总数目可多可少
function sum(...parts: number[]) {
  return parts.reduce((total, n) => total + n, 0);
}
console.log(sum(3, 4, 2), sum());`, "9 0", "三个数字合为 9，空数组没有累计步骤所以返回 0。", "定义 values=[2,3]，改用展开参数。", "sum(...values) 为 5；直接传 values 会报类型错误。"),
      micro("void 回调的返回值不被调用者使用", "记录或通知回调的结果不参与外层运算。void 写清这一约定。", "onValue: (n: number) => void；调用者不把这个返回值当数字。", `// 一项项进行通知
function each(values: number[], onValue: (n: number) => void): void {
  for (const n of values) onValue(n);
}
each([3, 6], n => console.log(n * 2));`, "6\n12", "回调分别打印两项，each 本身不返回需要使用的数据。", "把回调改成 n => n * 2，不再打印。", "程序没有可见输出，因为 each 忽略返回值。"),
      micro("上下文决定回调参数能使用哪些方法", "给处理函数指定签名后，箭头参数就可以从使用位置推断，不必再写一遍类型。", "type Formatter = (n: number) => string；把箭头函数赋给 Formatter 时按这个约定检查输入与输出。", `// 回调的 n 由左侧类型推断
type Formatter = (n: number) => string;
const format: Formatter = n => n.toFixed(2);
console.log([3, 2.5].map(format).join("、"));`, "3.00、2.50", "n 是 number，toFixed 返回字符串。map 按顺序把两项转换成保留两位小数的文本。", "把右侧改成 n => n + 1，观察错误，再改成 n => String(n + 1)。", "前者返回数字，违背 Formatter；后者输出 4、3.5。"),
      micro("默认参数只补缺失，不覆盖显式零", "调用可能省略次数，也可能有意传入 0。函数默认值只在省略或明确传 undefined 时生效。",
        "function makeLabel(count: number = 2)；makeLabel() 与 makeLabel(undefined) 使用 2。",
        `// 0 表示这次不打印，不能替换成默认次数。
function makeLabel(count: number = 2): string {
  return "打印 " + count + " 份";
}
console.log(makeLabel());
console.log(makeLabel(0));`, "打印 2 份\n打印 0 份",
        "省略参数触发默认值；0 是有效数值，不触发替代。",
        "第三次调用传 undefined，第四次传入 1。", "分别新增打印 2 份、打印 1 份。"),
      micro("重载签名分别说明两种调用结果", "一个函数接受不同形态，并且返回类型随输入变化时，可以列出调用者看到的不同签名。真正的函数体仍只有一份。",
        "两条重载签名在前，兼容联合类型的实现放在后。调用 number 用 number 的返回类型。",
        `// 文本转大写，整数增加一级。
function promote(input: string): string;
function promote(input: number): number;
function promote(input: string | number): string | number {
  return typeof input === "number" ? input + 1 : input.toUpperCase();
}
console.log(promote("ab").length);
console.log(promote(7) + 2);`, "2\n10",
        "文本重载返回字符串 AB，可直接取长度；数值重载返回 8，随后相加得到 10。",
        "把 7 改为 0，并试直接传布尔值 true。", "传 0 时第二行是 3；布尔值没有相容的重载。"),
    ],
  },
  "typescript-05": {
    practice: [
      ["把首次调用改成只含「北站」，第二次改为 pickFirst<number>([9])。", "两行输出「北站」、9。"],
      ["在 box 的对象字面量里加入 closed: false，并用 read 读取、转成「关闭」或「开放」。", "新增输出「开放」，原有读取结果不变。"],
    ],
    more: [
      micro("两个类型参数分别推断", "输入形状不必相同，不能总用一个 T 把多个参数绑成一类。", "function pair<A, B>(a: A, b: B): [A, B]；A 和 B 随各自输入确定。", `// 名称与数量各保留类型
function pair<A, B>(a: A, b: B): [A, B] { return [a, b]; }
const record = pair("架位", 8);
console.log(record[0], record[1] + 1);`, "架位 9", "第一个位置是文本，第二项才做加法。", "改成 pair(2, \"展柜\")，让第一个位置加 1。", "输出 3 展柜。"),
      micro("extends 约束声明最小共同能力", "要通用地读取某个属性，只需约束那个属性，不必限定实现类。", "T extends {length: number} 要求参数能读 length。", `// 字符串和数组都能读取长度
function measure<T extends { length: number }>(value: T): number {
  return value.length;
}
console.log(measure([2, 4]), measure("abc"));`, "2 3", "两种输入都有 length，分别得到 2 与 3。", "先试 measure(5)，再试 measure({length:5})。", "前者类型错误，后者得到 5。"),
      micro("泛型容器不丢失原有元素类型", "包装一个值时应沿用实际类型，而不是用 any 留给调用者猜。", "type Box<T> = {value: T}；wrap<T>(value: T): Box<T> 的输入输出共用 T。", `// 盒内的值仍是原类型
type Box<T> = { value: T };
function wrap<T>(value: T): Box<T> { return { value }; }
console.log(wrap(6).value * 3);`, "18", "wrap 的输入是数值，因此 value 继续参与算术。", "改为 wrap(\"标签\").value.length。", "输出 2，不必写断言。"),
      micro("keyof 先列出允许的字段名", "设置界面选项只能指向已有字段，可以从数据形状提取键的联合类型，避免另写一份可能过时的名单。",
        "type Key = keyof Settings；这里是 \"volume\" | \"muted\"。",
        `// 只能把编辑位置标到设置里已有的键。
type Settings = { volume: number; muted: boolean };
const currentField: keyof Settings = "volume";
console.log("正在编辑：" + currentField);`, "正在编辑：volume",
        "keyof 对类型求键集合，运行时 currentField 仍只是普通文本。",
        "改为 muted，再试 brightness。", "muted 正常输出；brightness 不是合法字段名。"),
      micro("泛型可给类型参数一个缺省值", "常用情形可以省略泛型实参，特殊情形仍应明确指定实际类型。这个默认发生在类型检查阶段，不给属性写入运行时值。",
        "type Result<T = string> = { value: T }；Result 省略 T 时使用 string。",
        `// 默认包装摘要文字；计数结果显式指定 number。
type Result<T = string> = { value: T };
const title: Result = { value: "周报" };
const count: Result<number> = { value: 4 };
console.log(title.value + " " + (count.value + 1));`, "周报 5",
        "第一个 value 受 string 约束，第二个能做数值计算。",
        "只去掉 count 类型上的 <number>，再把它改回。", "去掉后类型检查不允许写数字 4；恢复后输出周报 5。"),
    ],
  },
  "typescript-06": {
    practice: [
      ["把更新对象改成 { theme: \"深色\" }，不传 limit。", "打印得到 10 10 深色：限额保留，只替换主题。"],
      ["保留原来未完成的调用，再传入 { title: \"整理订单\", done: true }。", "新增输出“已完成：整理订单”，不必提供 note。"],
    ],
    more: [
      micro("Omit 只调整类型，不会删除属性", "公开对象不该带内部字段；要用运行时代码挑出可公开的字段。", "Omit<T, K> 生成不含键 K 的类型，使用解构或显式组装生成新的对象。", `// 显式构造对外对象
type Entry = { title: string; memo: string };
const entry: Entry = { title: "阅览室", memo: "仅内部使用" };
const publicEntry: Omit<Entry, "memo"> = { title: entry.title };
console.log(publicEntry.title, "memo" in publicEntry);`, "阅览室 false", "公开对象字面量只写 title；最后的 false 来自真实的属性检查。", "把赋值改成 const publicEntry: Omit<Entry, \"memo\"> = entry。", "可以通过类型检查，却打印“阅览室 true”。类型不是过滤器。"),
      micro("Record 让每种状态都有标签", "有限状态全部列在索引类型里时，映射不会安静漏掉任一种状态。", "Record<KeyUnion, Value> 要求为联合类型里的每个键提供同类型的值。", `// 由状态取界面标签
type State = "ready" | "paused";
const captions: Record<State, string> = { ready: "就绪", paused: "暂停" };
function caption(state: State): string { return captions[state]; }
console.log(caption("paused"));`, "暂停", "先约束输入状态，再用状态作键，因此不需要猜索引结果。", "增加状态 \"done\"，先观察缺键提示，再增加 done: \"已完成\" 并查询。", "补齐映射前类型检查失败，补齐后新查询输出“已完成”。"),
      micro("NonNullable 去掉类型中的空值", "非空类型表示已经过检查的数据；它不会替你检查读取到的值。", "NonNullable<T> 从类型 T 排除 null 和 undefined；用 value == null 同时判断两种空值。", `// 判空后再返回数值
type Reading = number | null | undefined;
function resolve(value: Reading): NonNullable<Reading> {
  return value == null ? 12 : value;
}
console.log(resolve(undefined), resolve(0));`, "12 0", "undefined 使用备用值；有效的 0 不应被误当成缺失。", "补一次 resolve(null)，再把判断临时换成 !value 比较 resolve(0)。", "null 得到 12；!value 的误判会让 0 也得到 12。"),
      micro("用字段白名单限制更新范围", "编辑个人资料时允许改昵称，不应该顺便改编号。可选更新类型帮助检查调用，运行时仍要明确选取允许的字段。", "Partial<Pick<Profile, \"name\">> 仅描述可选的 name；组装结果时 id 一律来自旧记录。", `// 多带一个 id 的对象不会覆盖原编号
type Profile = { id: number; name: string };
type Patch = Partial<Pick<Profile, "name">>;
function rename(old: Profile, change: Patch): Profile {
  return { id: old.id, name: change.name ?? old.name };
}
const incoming = { id: 99, name: "阿晴" };
const result = rename({ id: 7, name: "小雨" }, incoming);
console.log(result.id, result.name);`, "7 阿晴", "变量 incoming 可以含额外字段；只读取 name 的实现才让编号保持 7。真正的外部输入仍需先校验形状和字段类型。", "把第二个参数改为 {}，再试 {name: \"\"}。", "依次保留“小雨”和空字符串，编号始终是 7。"),
      micro("展开运算不能复制嵌套对象", "更新外层对象后，内层配置可能仍是同一个引用。对新视图中的嵌套字段赋值可能意外改动旧视图。", "{ ...old } 复制一层；要修改子对象时，在这一层也使用 { ...old.child }。", `// 两份外层设置仍共享同一份子设置
const old = { font: { size: 12 } };
const next = { ...old };
next.font.size = 16;
console.log(old.font.size, next.font.size);`, "16 16", "展开只把 font 所指向的引用拷贝出来，修改发生在同一个子对象内部。", "把 next 改为 { ...old, font: { ...old.font } } 再从头执行。", "两项变成 12 16，只有下一份设置发生变化。"),
      micro("Pick 用来声明只需读取的少量字段", "调用者的数据可能很完整，但只用标题的函数不必要求其他信息都存在。Pick 能直接从类型选中需要的键。",
        "Pick<Card, \"title\"> 保留这个字段的类型与必填属性。",
        `// 标签生成器不依赖库存和配色。
type Card = { title: string; stock: number; color: string };
function label(card: Pick<Card, "title">): string {
  return "专题：" + card.title;
}
console.log(label({ title: "练习" }));`, "专题：练习",
        "形参只需要 title，所以只有标题的对象也足够。",
        "把签名的字段键改成 \"title\" | \"stock\"，再补 stock: 0。", "补库存前类型检查失败；补完后仍输出专题：练习。"),
      micro("Readonly 管访问权限而非冻结实例", "用只读视图把数据交给展示代码，可以防止这段代码赋值；另一个可写引用仍可以改动同一对象。",
        "const view: Readonly<T> = model；view.field 可读不可赋值，model.field 仍可写。",
        `// 不复制对象，视图跟着原模型读取。
const model = { count: 2 };
const view: Readonly<typeof model> = model;
model.count += 3;
console.log(view.count);`, "5",
        "view 与 model 指向同一实例；运行时读到更新后的 5。",
        "把写入改为 view.count += 3，观察错误后恢复。", "写只读属性会被类型检查拒绝；合法写入 model 时仍输出 5。"),
    ],
  },
  "typescript-07": {
    practice: [
      ["另外实现一个 Printer，把前缀改成“纸质票：”，用同一个 createTicket 调用它。", "新增“纸质票：入场”，原有电子票不用改。"],
      ["再用 new Queue() 创建一个计数来源，打印它的第一次 next() 以及旧实例的第三次 next()。", "新增输出 1 3；两个实例各自保存计数。"],
    ],
    more: [
      micro("结构相容看成员，不看类型名", "只需要读取名称的函数，可以接收一个已经存在、同时还带库存字段的变量。", "形参类型 {name: string} 表示最小要求；额外成员不影响变量满足这个要求。新鲜对象字面量还会做额外属性检查。", `// 两种形状共享 name
type Named = { name: string };
function showName(item: Named): void { console.log(item.name); }
const shelf = { name: "工具箱", stock: 4 };
showName(shelf);`, "工具箱", "shelf 不是 Named 的显式实例，但包含兼容的 name。", "把变量直接换成 showName({name: \"工具箱\", stock: 4})，再恢复变量写法。", "直接传字面量会提示额外字段；使用结构相容的变量会输出“工具箱”。"),
      micro("interface extends 继承字段约束", "需要给已有数据形状补字段时，把共同部分留在父接口。", "interface Extra extends Base { key: Type } 要求对象同时满足 Base 和 Extra。", `// 有价商品必须有名称和价格
interface Named { name: string }
interface Priced extends Named { cents: number }
const ticket: Priced = { name: "纪念票", cents: 500 };
console.log(ticket.name, ticket.cents);`, "纪念票 500", "Priced 没重写 name，但创建它时两项都要给。", "先删除 cents 观察错误，再把它恢复为 0。", "缺少 cents 不能通过类型检查；0 是有效价格，输出“纪念票 0”。"),
      micro("构造参数属性把参数保存在实例上", "创建后仍需读取的构造参数必须成为对象属性；仅声明形参不会完成这件事。", "constructor(readonly code: string) 声明并初始化同名实例属性。", `// 生成固定的收据编号
class Receipt {
  constructor(readonly code: string) {}
}
const receipt = new Receipt("R-01");
console.log(receipt.code);`, "R-01", "构造完成后，外部可读 code，类型检查会阻止重新赋值。", "创建编号为 R-02 的第二张收据，并尝试在下一行给第一张的 code 赋值。", "去掉非法赋值后，两张收据分别是 R-01 和 R-02。"),
      micro("用 # 私有字段保护余额规则", "TypeScript 的 private 主要在类型检查阶段限制访问；JavaScript 的 # 字段还受运行时约束。两者都不能代替对业务参数的检查。", "class Wallet { #balance = 5; }；在实例方法内用 this.#balance 访问。运行示例使用 ES2020 或更新的编译目标。", `// 不能透支，也不能用负数反向增加余额
class Wallet {
  #balance = 5;
  spend(n: number): boolean {
    if (!Number.isInteger(n) || n <= 0 || n > this.#balance) return false;
    this.#balance -= n;
    return true;
  }
  get balance() { return this.#balance; }
}
const wallet = new Wallet();
console.log(wallet.spend(3), wallet.spend(4), wallet.balance);`, "true false 2", "首次扣除 3，余下 2；之后尝试扣 4 被拒绝，余额不变。外部读取的是 getter。", "把两次扣款换成 -1 和 5。", "先拒绝负数，再刚好扣完，输出 false true 0。"),
      micro("一个实现类可以承担两份独立接口", "有的对象同时提供两种能力。将契约分开，使用者就能只接受自己依赖的那一小部分能力。",
        "class Terminal implements Named, Reportable；构造器和方法需要满足各接口。",
        `// 同一终端的报表接口与编号接口分开。
interface Named { name: string }
interface Reportable { report(): string }
class Terminal implements Named, Reportable {
  constructor(public name: string) {}
  report(): string { return "已就绪：" + this.name; }
}
function show(device: Reportable): void {
  console.log(device.report());
}
show(new Terminal("北门"));`, "已就绪：北门",
        "调用方 show 不读取 name，仅调用 report；Terminal 自己负责生成正文。",
        "用对象字面量 { report: () => \"备用\" } 调用 show。", "输出备用。缺少 name 也没关系，show 只要求 Reportable。"),
    ],
  },
  "typescript-08": {
    practice: [
      ["把 countTickets 的返回数改成 9；再试返回字符串 \"9\"。", "返回数字时输出 10；返回字符串无法通过 Promise<number> 类型检查。"],
      ["把 lookup(2) 改成 lookup(1)，保留原有的 ok 判断。", "输出“稻田”，成功分支读 value；换回编号 2 则是“未找到”。"],
    ],
    more: [
      micro("捕获 unknown 需要判断错误形状", "异常不保证一定是 Error 对象；只在确认是 Error 时访问 message。", "catch (error: unknown) 接收任意抛出值，error instanceof Error 缩窄类型。", `// 同一个分支应对外部异常
try {
  throw new Error("票号为空");
} catch (error: unknown) {
  console.log(error instanceof Error ? error.message : "未知错误");
}`, "票号为空", "Error 分支使用原错误消息，其余情况走明确的备用提示。", "将抛出的值改成字符串“离线”。", "输出“未知错误”，不会盲目读取字符串的 message。"),
      micro("Promise.all 的结果顺序跟输入位置一致", "不同异步操作的结果不一定同类型，可直接用元组解构分别使用。", "const [a, b] = await Promise.all([promiseA, promiseB]) 按输入位置保留类型和结果。", `// 数量和标签分别读取
async function show(): Promise<void> {
  const [count, label] = await Promise.all([Promise.resolve(3), Promise.resolve("已登记")]);
  console.log(label, count + 1);
}
void show();`, "已登记 4", "count 推断为 number，label 推断为 string，解构依赖位置而非完成时间。", "交换 Promise 的位置，同时交换左侧变量顺序。", "输出仍为“已登记 4”；若只交换一侧，变量含义就错位。"),
      micro("Awaited 获取异步函数最终值的类型", "需要写一个函数处理异步结果时，可以从生产结果的函数取得类型，防止两边手写后漂移。", "Awaited<ReturnType<typeof load>> 从 load 的返回 Promise 取出最终值类型。", `// 消费者沿用加载结果类型
async function load() { return { minutes: 6 }; }
type Loaded = Awaited<ReturnType<typeof load>>;
function display(value: Loaded): void { console.log(value.minutes, "分钟"); }
void load().then(display);`, "6 分钟", "Loaded 是含 minutes 的对象，display 接收的是 Promise 完成后的值。", "改 load 返回的 minutes 为 12；再试把属性名改成 hours，不动 display。", "改值后输出“12 分钟”；改名则提示旧的 minutes 不存在。"),
      micro("正常的业务失败与异常拒绝分两条路处理", "没查到编号可以是有效返回值，服务断开则可能根本拿不到返回对象。仅检查 ok 覆盖不到后者。", "用判别联合表示业务结果，在 await 外围再用 try/catch 接住 Promise 的拒绝。", `// 区分空结果和加载失败
type Result = { ok: true; value: string } | { ok: false };
async function load(online: boolean): Promise<Result> {
  if (!online) throw new Error("离线");
  return { ok: false };
}
async function run() {
  for (const online of [true, false]) {
    try {
      const row = await load(online);
      console.log(row.ok ? row.value : "无记录");
    } catch { console.log("请重试"); }
  }
}
void run();`, "无记录\n请重试", "在线时 resolve 出含 ok 的对象；离线时 await 抛错，跳过 row 的读取，走 catch。", "让在线分支返回 {ok:true, value:\"蓝色\"}。", "第一行变为“蓝色”，第二行仍是“请重试”。"),
      micro("Promise.allSettled 保留每个操作的结局", "并行检查多个来源时，一项失败不一定代表整份摘要不可用。此处不是隐藏错误，而是分别查看每一项成功或拒绝。",
        "Promise.allSettled(列表) 等到每项结束，返回按输入顺序排列的 fulfilled 和 rejected 记录。",
        `// 一项通过，另一项失败；只汇总可用值。
async function checkReports(): Promise<void> {
  const results = await Promise.allSettled([
    Promise.resolve("库存"),
    Promise.reject(new Error("进度未到")),
  ]);
  for (const item of results) {
    console.log(item.status === "fulfilled" ? item.value : "不可用");
  }
}
void checkReports();`, "库存\n不可用",
        "第一个结果 status 是 fulfilled，才读取 value。第二个没有可用值，走提示分支。",
        "用 Promise.resolve(\"进度\") 替代第二项。", "第二行变为进度，顺序仍与输入保持一致。"),
    ],
  },
  "typescript-09": {
    practice: [
      ["给 readLabel 分别传入合法 JSON 文本 '{\"name\":\"松针\"}' 和 '{\"name\":18}'。", "应分别得到“松针”和“无效名称”。"],
      ["逐个传入 {name:\"课本\", cents:320} 和 {name:\"课本\", cents:\"320\"} 检查。", "第一个通过后格式化成“320 分”，第二个 isItem 为 false。"],
    ],
    more: [
      micro("JSON 语法正确不代表字段类型正确", "能解析只是第一关。拿到结果后，还要按业务要求检查形状。", "把 JSON.parse 的返回值接成 unknown；分别捕获解析失败与拒绝字段不合格。", `// 此处约定 JSON 顶层应该是字符串
function parseTitle(raw: string): string {
  try {
    const value: unknown = JSON.parse(raw);
    return typeof value === "string" ? value : "类型不符";
  } catch {
    return "JSON 格式错误";
  }
}
console.log(parseTitle('"记录"'), parseTitle('42'), parseTitle('{'));`, "记录 类型不符 JSON 格式错误", "合法字符串、合法 JSON 数字、非法 JSON 分别进入三条不同路径。", "加上 parseTitle('null') 和 parseTitle('\"\"')。", "null 走“类型不符”；空字符串仍是字符串，是否拒绝需另加规则。"),
      micro("数组形状和元素类型要分别检查", "外部数组即使类型为 Array，里面也可能混有数值、空值等。", "Array.isArray 检查外层，every((item: unknown) => ...) 检查每个元素；空数组的 every 为 true。", `// 至少给一个字符串标签
function hasTags(value: unknown): value is string[] {
  return Array.isArray(value) && value.length > 0 &&
    value.every((item: unknown) => typeof item === "string");
}
console.log(hasTags(["入门"]), hasTags(["入门", 2]), hasTags([]));`, "true false false", "先确认能使用数组方法，再排除空数组，最后逐项检查。", "把规则改为允许空数组但不允许空字符串。", "修改后 [] 返回 true；[\"\"] 由原来的 true 变为 false。"),
      micro("数值边界检查区分小数、非有限值和越界", "类型 number 也包含小数和 NaN 等值，不能直接拿来当库存数量。", "先 typeof value === \"number\"，再 Number.isInteger(value) 并检查下界、上界。", `// 库存只接受 0 到 50 的整数
function validStock(value: unknown): boolean {
  return typeof value === "number" && Number.isInteger(value) && value >= 0 && value <= 50;
}
console.log(validStock(0), validStock(50), validStock(2.5), validStock(NaN));`, "true true false false", "等号保留两端；小数及 NaN 过不了整数检查。", "把 -1、51 和字符串 \"10\" 加入测试。", "三者都应得到 false；有效的 10 必须是数值。"),
      micro("从验证过的输入重建最小对象", "检查一个属性合格不等于整个对象都应该继续传递。只留下需要的字段，避免无关数据混进下一个步骤。", "在 typeof、非空和 in 检查后读取 value.name，再用新对象字面量明确返回字段。", `// 显示名单只需要姓名
function publicName(value: unknown): { name: string } | null {
  if (typeof value !== "object" || value === null || !("name" in value)) return null;
  if (typeof value.name !== "string" || !value.name.trim()) return null;
  return { name: value.name.trim() };
}
console.log(JSON.stringify(publicName({ name: " 松林 ", note: "草稿" })));`, "{\"name\":\"松林\"}", "先排除不能读取属性的值，再检查 name 的类型与内容。结果来自新对象，不含 note。", "试传 {name:\"  \"}、null 和 {name:\"山谷\",extra:8}。", "前两次得到 null，最后的结果只有 name，值为“山谷”。"),
      micro("检查可选字段：缺失允许，类型错误不允许", "从 JSON 得到的值缺失时，取一个合理缺省。若确实提供了字段却不是应有类型，就要报告输入错误，不能悄悄默认掉。",
        "先收窄 unknown；若 !(\"limit\" in value) 则返回缺省；已有 limit 则检查类型与值域。",
        `// 场景约定限额可以缺省，但不能传文本数字。
function limitFor(value: unknown): number | "无效" {
  if (value === null || typeof value !== "object" || Array.isArray(value)) return "无效";
  if (!("limit" in value)) return 3;
  const limit = value.limit;
  return typeof limit === "number" && Number.isSafeInteger(limit) && limit >= 0
    ? limit : "无效";
}
console.log(limitFor({}));
console.log(limitFor({ limit: 0 }));
console.log(limitFor({ limit: "0" }));`, "3\n0\n无效",
        "第一项没有字段；第二项提供合法 0；第三项虽写着 0 仍是字符串，不能按数字使用。",
        "分别测试 { limit: null } 和 { limit: 5 }。", "前者无效，后者得到 5，二者都不是缺省 3。"),
    ],
  },
  "typescript-10": {
    practice: [
      ["在 samples 中额外加入输入刚好为 0 和 100 的两项，预期分别为 0 和 100。", "五组都通过，输出“5 项通过”。"],
      ["给 Mail 增加 { kind: \"failed\" }，先观察默认分支检查，再补失败的 case 并调用。", "补 case 前 unreachable(mail) 通不过类型检查；补齐后打印“发送失败”。"],
    ],
    more: [
      micro("satisfies 检查形状，保留表达式自己的类型", "配置值既要符合约束，有时又需要保留具体成员类型；不必把它整体声明成更宽的类型。", "表达式 satisfies Target 会做编译时检查，不会更改表达式值。", `// 保留确定的模式值
type Settings = { mode: "阅读" | "实训"; pageSize: number };
const settings = { mode: "阅读", pageSize: 6 } satisfies Settings;
const mode: "阅读" = settings.mode;
console.log(mode, settings.pageSize);`, "阅读 6", "mode 与联合约束匹配，表达式的 mode 仍可赋给具体的“阅读”类型。", "把 pageSize 改成字符串 \"6\"，观察报错后改为数值 8。", "字符串不满足 Settings；修正后输出“阅读 8”。"),
      micro("断言函数检查失败时抛出错误", "断言应真的执行验证；它不是把不安全的值假装成目标类型。", "function check(value: unknown): asserts value is T 在正常返回后缩窄值，失败路径必须抛出。", `// 检查后才可读取文本长度
function requireText(value: unknown): asserts value is string {
  if (typeof value !== "string") throw new Error("必须传文本");
}
function size(value: unknown): number {
  requireText(value);
  return value.length;
}
console.log(size("练习"));`, "2", "requireText 没抛错时，后续可安全读取字符串的 length。", "分别试 size(8) 和 size(\"\")，说明是否还要验证非空。", "8 会抛出“必须传文本”；空字符串通过类型检查并得到 0。"),
      micro("参数表同时验证普通值和边界值", "同一个纯函数用多组输入校验，比只验证一个恰好能通过的示例有效。", "为每个输入写下 expected，遍历测试表并用实际结果严格比较。", `// 测试库存够与不够
function canTake(stock: number, amount: number): boolean {
  return amount > 0 && amount <= stock;
}
const cases = [{ stock: 2, amount: 2, expected: true }, { stock: 2, amount: 3, expected: false }];
console.log(cases.filter(row => canTake(row.stock, row.amount) === row.expected).length, "项通过");`, "2 项通过", "第一条检查刚好取完，第二条检查库存不够。", "补一条 { stock: 2, amount: 0, expected: false }，再故意把 amount > 0 改为 amount >= 0。", "先得到“3 项通过”；改错条件后只有“2 项通过”。"),
      micro("只读数组不会递归冻结元素", "readonly Row[] 限制的是数组结构。若 Row 的字段仍可写，函数照样可以改变调用方看见的内容。", "用 readonly Readonly<Row>[] 同时限制数组与每个元素的第一层属性；更深层对象仍需分别约束。", `// 这个函数有意演示一次隐藏的修改
type Row = { done: boolean };
function mark(rows: readonly Row[]) {
  for (const row of rows) row.done = true;
}
const rows = [{ done: false }];
mark(rows);
console.log(rows[0].done);`, "true", "数组里没有新增、删除或替换元素，但循环写入了同一个元素对象，所以调用方观察到 true。", "将参数改成 readonly Readonly<Row>[]，改用 map 返回新对象，并同时读取原行和新行。", "原赋值会被拒绝；改成 rows.map(row => ({...row, done:true})) 后，原行为 false，新行为 true。"),
      micro("用失败测试确定边界不是偶然通过", "好的边界测试既能证明正常输入通过，也能在故意弄错实现时暴露问题。用最小断言固定恰好等于阈值的行为。",
        "if (actual !== expected) throw new Error(...)；异常会中止确认输出。",
        `// 恰好达到限制仍可以借阅。
function canBorrow(count: number): boolean {
  return count <= 3;
}
if (canBorrow(3) !== true) throw new Error("遗漏等于限制的情况");
if (canBorrow(4) !== false) throw new Error("数字超过限制");
console.log("限额检查通过");`, "限额检查通过",
        "等于 3 的正例与 4 的反例一起验证界限，检查不通过就不会给出通过提示。",
        "把 <= 改成 <，运行一次，再恢复。", "第一次出现遗漏等于限制的情况；恢复后验证通过。"),
    ],
  },
};
