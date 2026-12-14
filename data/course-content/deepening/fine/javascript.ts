import { micro, type FineLessons } from "./types";

export const javascriptFine: FineLessons = {
  "javascript-01": {
    practice: [
      ["把每组件数从 2 改成 4，组数和样品数不变。", "输出「件数：13」。"],
      ["把判断对象从 document 换成 console，并将两个分支文字改成「有控制台」「无控制台」。", "本站输出「有控制台」。"],
    ],
    more: [
      micro("字符串引号与转义", "字符串中的引号如果和外层引号相同，前面加反斜杠可防止它结束字符串。", "双引号字符串中用 \\\" 表示一个双引号；转义符本身不会显示。", String.raw`// 用转义引号标出状态
console.log("状态：\"完成\"");`, '状态："完成"', "外层双引号定界；中间两个经转义的双引号进入文本。", "将状态改成「等待」，保留引号。", '输出 状态："等待"。'),
      micro("模板字符串中的值插入", "模板字符串能用一个可计算的位置将值填进文本，而不必反复拼接。", "用反引号包裹文本，\${表达式} 在运行时求值后接入文本。", `// 票价由表达式现场算出
const price = 8;
console.log(\`共 \${price * 3} 元\`);`, "共 24 元", "插入处先得到 24，再转换为文字。", "购买的数量改成 5 张。", "输出「共 40 元」。"),
      micro("严格相等保留类型差别", "显示上相同的数字和文本不是同一种值。严格比较不会替你转成同一种类型。", "a === b 比较两个值；类型不同时直接为 false。", `// 页码数字与输入文本不是同一种值
console.log(7 === 7);
console.log(7 === "7");`, "true\nfalse", "第一行两个操作数都是数字；第二行右侧是字符串。", "用 Number 转换第二行的右操作数后重新比较。", "第二行变为 true。"),
      micro("用正下标截取固定字段", "需要保留原编号再提取一段时，可让 slice 返回新字符串。这里固定取前两个字符作为库区。", "text.slice(start, end) 含起点不含终点。字符串用 UTF-16 码元计下标，示例中的字母、数字与下标一一对应。", `// 从下标 0 开始，取到下标 2 之前
const code = "AB-007";
const area = code.slice(0, 2);
console.log(area);
console.log(code);`, "AB\nAB-007", "下标 0、1 组成 AB，分隔符 - 在位置 2，不进入结果。原字符串不变。", "把终点改成 3 观察变化。", "第一行成为 AB-，第二行仍为 AB-007。"),
      micro("用负下标取末尾片段", "末尾的编号长度固定时，可从结尾向前数，而不用先算前缀长度。字符串前导零仍被保留。", "text.slice(-n) 从距末尾 n 个码元的位置截到结尾，终点省略时读到末尾。", `// 不关心前缀长短，只取末尾三位
const label = "TRACK-007";
console.log(label.slice(-3));`, "007", "末尾含 0、0、7 三个字符；slice 不执行数值转换。", "把标签改成 CD-0008，按四位编号截取。", "用 slice(-4) 得到 0008；仍用 -3 会漏掉一位。"),
      micro("区分加法与文本拼接", "当一边已经是字符串时，用加号连接普通数字可能得到更长的文本，而非更大的数值。", "先用括号让数值表达式完成加法，再把计算结果拼到标签后面。", `// 对比两种求值顺序
console.log("人数：" + 2 + 3);
console.log("人数：" + (2 + 3));`, "人数：23\n人数：5", "第一行先得到“人数：2”，再接上 3；第二行先算 5，再与标签组合。", "把数字换成 10 和 4，先写出预测再执行。", "两行分别以 104 和 14 结尾。"),
    ],
  },
  "javascript-02": {
    practice: [
      ["在第二条日志前再把状态赋值为「待复核」。", "只打印「待处理」与「待复核」，中间赋的值没有被打印。"],
      ["将内层变量改名为 itemLabel，并让块内的日志仍读取外层 label。", "两行都输出「整单」。"],
      ["把 input 改为只包含三个空格的字符串。", "第一行「输入无效」，第二行仍是 false。"],
    ],
    more: [
      micro("const 不冻结对象的字段", "const 禁止更换绑定，但所指对象的字段仍可以改；更新库存量不必替换整条记录。", "const row = { count: 1 }; row.count = 3。对 row 本身重新赋值会抛出 TypeError。", `// 更新同一份库存记录的数量
const row = { count: 1 };
row.count = 3;
console.log(row.count);`, "3", "变的是 count 属性，而 row 仍指向原对象。", "把修改值改为 0；再单独试一次 row = { count: 4 }，观察之后删掉错误写法。", "字段更新时打印 0；重新赋值给 row 时抛出 TypeError，不打印结果。"),
      micro("没有赋值与明确留空", "未初始化的 let 变量值为 undefined；给它赋 null 可以表达业务上明确没有所指的对象。", "let name; 声明后值为 undefined；name = null 是一次赋值。", `// 区分未赋值与明确标记为空
let seat;
console.log(seat === undefined);
seat = null;
console.log(seat === null, seat === undefined);`, "true\ntrue false", "第一次读到默认的 undefined；赋 null 之后两种状态不再相同。", "将第二步改为 seat = 0。", "第二行是 false false。"),
      micro("用余数判断是否整除", "余数用于取出分组之后剩下多少，和先计算除法商再取整不是一回事。", "个数 % 每组个数 求余；这里两个操作数为非负整数且除数非零。", `// 每盒四张，看看还剩几张
const cards = 14;
console.log(cards % 4);
console.log(cards % 2 === 0);`, "2\ntrue", "14 分成三盒还剩 2；除以 2 则无余数。", "将 cards 改为 15，保留两种除数。", "输出 3、false，各占一行。"),
      micro("参数与 return 连接函数内外", "参数在函数内部为本次调用命名；return 把计算结果交给调用者，并立即退出本次调用。", "function name(parameter) { return 表达式; }；name(实际参数) 调用并取得结果。", `// 两次调用分别传入页数
function remaining(read) { return 12 - read; }
console.log(remaining(4), remaining(12));`, "8 0", "第一次 read 是 4，第二次是 12；函数不共享这两个临时参数。", "加入规则：读完后返回 0，已读 14 页也不能得到负数。", "对 4、12、14 依次得到 8、0、0。"),
      micro("闭包可以保留各自的局部状态", "函数从外层读取的局部变量可以在外层返回后继续存在；每次创建计数器都有自己的一份。", "在外层函数声明 let count，再 return () => ++count。", `// 两条任务线分别编号
function makeCounter() {
  let count = 0;
  return () => ++count;
}
const morning = makeCounter();
const evening = makeCounter();
console.log(morning(), morning(), evening());`, "1 2 1", "morning 两次读写同一份 count；evening 保存的是另一份。", "让 makeCounter 接收起始值，morning 从 10 开始而 evening 从 20 开始。", "原来的三次调用依次得到 11 12 21。"),
      micro("对象赋值会共享同一个对象", "把记录赋给另一个变量不会复制记录。两个名字都能访问同一份字段。", "const alias = obj 复制的是引用。比较 obj === alias 可观察对象身份。", `// 用两个名字访问同一份记录
const row = { score: 5 };
const alias = row;
alias.score = 8;
console.log(row.score, row === alias);`, "8 true", "通过 alias 修改分数，row 重新读取时也得到 8；两者是同一个对象。", "额外通过 row 添加 note 字段，再从 alias 读出它。", "alias 也能读到新加入的 note。"),
      micro("展开对象保留独立的外层字段", "若需要修改一份单层快照而保留原记录，可用展开语法创建新对象。嵌套对象仍可能共享。", "const copy = { ...source } 复制源对象自身的可枚举属性到新对象。", `// 修改快照分数，不改原记录
const source = { score: 5 };
const snapshot = { ...source };
snapshot.score = 9;
console.log(source.score, snapshot.score, source === snapshot);`, "5 9 false", "新对象先从 source 取出数字 5，修改快照自身的 score 不会修改 source。", "将快照创建语句改为 const snapshot = source。", "输出 9 9 true；这是别名，不是快照。"),
      micro("函数默认值与显式传入的零", "有些参数可以省略，例如加印份数。显式传 0 表示不加印，不能把它误作未提供。", "function total(n, extra = 1) 在省略 extra 或传入 undefined 时才使用默认值。", `// 一份留档是默认约定
function total(n, extra = 1) { return n + extra; }
console.log(total(4), total(4, 0), total(4, undefined));`, "5 4 5", "第一次省略、第三次传 undefined，都多留一份；中间明确传零，不加印。", "改为默认留两份，再增加一次 total(4, 3)。", "按相同顺序打印 6 4 6 7。"),
    ],
  },
  "javascript-03": {
    practice: [
      ["在数组头部加入「接收」并把最后的检查改成读取下标 4。", "第一行「接收 校验 4」，第二行 true。"],
      ["用展开语法把「计划」添加到新数组最前面，不再追加「记录」。", "原数组仍输出「观察」，新数组输出「计划、观察」。"],
      ["把 key 改成 book，再打印设置为 0 的 pen 与不存在的 ruler。", "三行依次是 3、0、「未登记」。"],
    ],
    more: [
      micro("push 追加并返回新长度", "追加操作把新值放在已有值之后，适用于按发生顺序保存记录。", "a.push(value) 修改数组，返回添加之后的长度，而不是数组。", `// 记录第二步操作
const history = ["输入"];
const length = history.push("加粗");
console.log(length);
console.log(history.join("、"));`, "2\n输入、加粗", "追加后记录仍在 history 中，第一次日志是元素个数，第二次展示内容。", "再追加「保存」，并打印那次调用返回的长度。", "追加后的第三项是「保存」，新长度为 3。"),
      micro("pop 移除并返回末项", "撤销最近一步时，要知道拿走的是哪条记录。pop 返回被移除的值。", "a.pop() 返回末项并移除；空数组调用返回 undefined。", `// 撤销最近的加粗操作
const history = ["输入", "加粗"];
const undo = history.pop();
console.log(undo, history.length);`, "加粗 1", "拿走末项后只剩「输入」，返回值是「加粗」，长度现在为 1。", "再连续调用两次 pop 并打印这两个返回值。", "依次得到「输入」和 undefined，最终长度为 0。"),
      micro("unshift 在队首插入新项", "需要让一项立即排到现在的首项之前时，可用 unshift。原有条目按顺序右移。", "a.unshift(value) 原地从开头插入并返回新长度。", `// 紧急条目插到首位
const queue = ["甲", "乙"];
console.log(queue.unshift("急"));
console.log(queue.join("、"));`, "3\n急、甲、乙", "插入后「急」位于下标 0，「甲」与「乙」各向后移一位。", "改用 push 插入并观察顺序。", "长度仍是 3，但顺序是「甲、乙、急」。"),
      micro("shift 取走队首元素", "叫号时应取走当前排在最前面的人，后续元素相对次序不变。", "a.shift() 移除并返回首项；空数组返回 undefined。", `// 让第一位入场，其余继续等候
const queue = ["甲", "乙", "丙"];
console.log(queue.shift());
console.log(queue.join("、"));`, "甲\n乙、丙", "第一次调用拿出「甲」，「乙」自然成为新队首。", "在两条日志之间再执行一次 shift，并打印返回值。", "新增一行「乙」，末行只剩「丙」。"),
      micro("slice 截取不改变原数组", "截取一段适合做分页预览；起点包含、终点不含，原数组仍保留。", "arr.slice(start, end) 返回新数组，end 可省略并默认到末尾。", `// 取中间两天，不移除原记录
const days = ["一", "二", "三", "四"];
console.log(days.slice(1, 3).join("、"));
console.log(days.length);`, "二、三\n4", "下标 1 和 2 被复制；下标 3 不包含。", "用一个负起点提取最后两项。", "用 slice(-2)，第一行「三、四」，长度仍为 4。"),
      micro("splice 在原位删除元素", "删除列表的一项会挪动后面元素的下标，splice 返回被拿走的项。", "arr.splice(起点, 删除数量) 修改原数组并返回被删项数组。", `// 删除第二个待办
const tasks = ["登记", "重复项", "发送"];
const removed = tasks.splice(1, 1);
console.log(removed[0]);
console.log(tasks.join("、"));`, "重复项\n登记、发送", "从下标 1 删一项，发送顺移到下标 1。", "只把删除数量改成 2，再输出 removed.join(\"、\")。", "第一行「重复项、发送」，第二行「登记」。"),
      micro("splice 也能只插入而不删除", "需要往表中间增加一行且允许修改原表时，把删除数量写为 0。", "a.splice(start, 0, item) 在 start 前插入 item；返回空数组，因为没有删项。", `// 在原来的第二个任务前加入复核
const tasks = ["登记", "发送"];
const removed = tasks.splice(1, 0, "复核");
console.log(tasks.join("、"));
console.log(removed.length);`, "登记、复核、发送\n0", "原来在下标 1 的「发送」右移，删除列表为空。", "把删除数量由 0 改为 1。", "此时是替换：列表变为「登记、复核」，被删项个数为 1。"),
      micro("includes 只回答是否存在", "检查名单里是否有目标时无需计算下标。数组 includes 检查整个元素，而不是元素中的片段。", "a.includes(value) 返回 true 或 false，不修改数组。", `// 编号相近也必须按整个元素比较
const rooms = ["A12", "B04"];
console.log(rooms.includes("A"), rooms.includes("A12"));`, "false true", "「A」不是数组里存放的任何完整编号；「A12」确实存在。", "把第一个元素换成「A」。", "输出 true false，先后两次查询命中情况互换。"),
      micro("indexOf 查找首次出现的位置", "要删除或替换首次出现的值，先取得其索引。第一个元素下标 0 并不表示未找到。", "a.indexOf(value) 返回首次出现的下标或 -1。用 i >= 0 判断是否找到。", `// 第一项恰好是查找目标
const rooms = ["A", "B", "A"];
console.log(rooms.indexOf("A"));
console.log(rooms.indexOf("C"));`, "0\n-1", "A 第一次出现于下标 0；C 不在列表里，返回 -1。", "从下标 1 开始找 A，即 indexOf(\"A\", 1)。", "第一次命中变成下标 2，找不到 C 的结果不变。"),
      micro("find 返回第一个匹配项，找不到返回 undefined", "只需要首个符合条件的成员时，不必筛出整个列表。", "arr.find(predicate) 按索引顺序找到首个使 predicate 返回真值的元素，随后停止。", `// 查找第一个够装六件的箱子
const limits = [4, 8, 6];
console.log(limits.find(limit => limit >= 6));
console.log(limits.find(limit => limit >= 10) ?? "没有合适的箱子");`, "8\n没有合适的箱子", "8 比 6 先出现；find 不以数值大小排序。", "将第一行查找条件改为 limit >= 8，再用同一条件查找 [2, 6]，找不到时用 ?? 显示提示。", "原列表仍选 8，新列表找不到匹配项。"),
      micro("map 生成同长度的转换结果", "map 针对每个位置产生一个新值，不是挑选要保留的项。", "arr.map(值 => 新值) 返回映射数组；回调的返回值进入对应位置。", `// 将整数元换算为分
const yuan = [2, 5, 1];
console.log(yuan.map(value => value * 100).join(","));`, "200,500,100", "逐个乘 100，顺序和长度保持。", "改为给每笔金额加 1 元再换算。", "输出 300,600,200。"),
      micro("filter 的条件决定保留哪些项", "filter 保留满足条件的原值，不把返回的布尔值收集成列表。", "arr.filter(值 => 条件) 为真则保留该值，返回新数组。", `// 只留至少 4 件的记录
const counts = [2, 4, 1, 6];
console.log(counts.filter(n => n >= 4).join(","));`, "4,6", "2 与 1 不满足；4 与 6 按原顺序留下。", "调整为严格大于 4。", "只输出 6。"),
      micro("reduce 用初值开始归并", "把一组数字汇成一个总值时，明确给出累加初值。空数组也能得到合适的结果。", "arr.reduce((累计值, 当前值) => 新累计值, 初值)；回调必须返回新的累计值。", `// 让空输入的总量也有定义
const sum = items => items.reduce((total, n) => total + n, 0);
console.log(sum([2, 3]), sum([]));`, "5 0", "0 先加 2，再加 3；空数组没有回合，直接返回 0。", "将初值改为 10，模拟包含起始库存。", "输出 15 10。"),
      micro("数字排序要提供比较函数", "不传比较函数时，sort 按转换后的字符串比较，数值 12 可能排在 2 前。", "arr.sort((a, b) => a - b) 就地升序；用 [...arr] 先保留原容器。", `// 将天数按大小排序，不更改原列表
const days = [12, 2, 8];
const sorted = [...days].sort((a, b) => a - b);
console.log(sorted.join(" "));
console.log(days.join(" "));`, "2 8 12\n12 2 8", "负值比较结果把前项排到后项之前；排序只改副本，所以原容器顺序保留。", "改成降序，并取消复制试一次。", "降序结果为 12 8 2；取消复制后原列表也变成这个顺序。"),
      micro("展开数组是浅复制", "新数组的元素槽位独立；如果两个槽位保存同一对象引用，修改对象字段仍会在两边可见。", "用 [...source] 只复制外层；对象也要独立时显式复制相关对象和所需的每层。", `// 先观察共享，再换成独立对象
const rows = [{ count: 2 }];
const snapshot = [...rows];
snapshot[0].count = 5;
console.log(rows[0].count, snapshot[0].count);`, "5 5", "两个数组都保存同一条记录的引用，更新后都读到 5。", "把创建 snapshot 改成 rows.map(row => ({...row}))。", "原始计数保留 2，副本为 5，输出 2 5。"),
      micro("遍历对象的键值对", "库存表的名称不固定时，不必逐个写出属性。Object.entries 能把自己的可枚举字符串属性变成一对对的键和值。", "for (const [name, count] of Object.entries(stock)) 分别取得本次的属性名和值。", `// 逐项计算现有库存
const stock = { pen: 3, book: 2 };
let sum = 0;
for (const [name, count] of Object.entries(stock)) {
  console.log(name, count);
  sum += count;
}
console.log("共", sum);`, "pen 3\nbook 2\n共 5", "第一次读 pen 与 3，第二次读 book 与 2。加法只对数量进行，属性名只用来展示。", "在对象末尾加上 ruler: 0，比较条目数和总数。", "多一行 ruler 0，共三项；总量仍为 5。"),
    ],
  },
  "javascript-04": {
    practice: [
      ["把注册与分发的 ready 都改为 done；再额外分发一次 ready。", "只输出一次「收到：done」。"],
      ["去掉 { once: true }，保留两次 start 分发。", "依次输出两行「初始化」，最后一行「结束」。"],
    ],
    more: [
      micro("阻止默认行为与可取消事件", "preventDefault 只在允许取消的事件上生效。它不等于删除监听器。", "new Event(type, { cancelable: true })；监听器用 event.preventDefault() 表示请求取消。", `// 模拟校验未通过，阻止默认提交
const form = new EventTarget();
form.addEventListener("submit", event => event.preventDefault());
console.log(form.dispatchEvent(new Event("submit", { cancelable: true })));`, "false", "分发时监听器设置取消标记，所以返回 false。", "去掉 cancelable: true，再分发。", "输出 true，因为事件不可取消。"),
      micro("事件对象可携带独立数据", "区分事件名字与本次携带的有效值。多个同名事件可以传来不同内容。", "new CustomEvent(type, { detail: 值 })；监听函数读取 event.detail。", `// 为同类通知附上不同的条数
const inbox = new EventTarget();
inbox.addEventListener("count", event => console.log(event.detail));
inbox.dispatchEvent(new CustomEvent("count", { detail: 2 }));
inbox.dispatchEvent(new CustomEvent("count", { detail: 5 }));`, "2\n5", "两个事件交给同一个函数，detail 各自独立。", "把第一个 detail 改为对象 {total: 2}，并让两个事件和监听函数都使用 total 属性。", "仍输出 2 和 5，监听器按约定读取属性。"),
      micro("append 在容器内追加已经创建的节点", "createElement 只创建元素；必须把它交给容器，节点才进入对应的 DOM 树。这里在独立容器演示，不改正在打开的网页。", "parent.append(child) 在容器末尾加入节点；parent.children.length 查看元素子节点数。", `// 浏览器演示：从空容器变成有一项
if (typeof document === "undefined") {
  console.log("请在浏览器验证节点插入");
} else {
  const container = document.createElement("ul");
  const row = document.createElement("li");
  console.log(container.children.length);
  container.append(row);
  console.log(container.children.length);
}`, "请在浏览器验证节点插入", "网页控制台先看到 0，再看到 1；第二次查询时 row 已是容器的子元素。本站无 DOM，会给出验证提示。", "在浏览器执行并额外 append 另一个独立创建的 li。", "容器的子节点数增加为 2；若再次 append 同一个 row，计数仍为 1。"),
      micro("手动解绑要复用函数引用", "两个内容相同的函数表达式仍是不同函数对象。需要解绑时，保存并使用注册时的引用。", "target.removeEventListener(type, handler) 使用原来的事件名和回调。", `// 保留句柄用于组件卸载
const target = new EventTarget();
const handler = () => console.log("处理了事件");
target.addEventListener("notice", handler);
target.dispatchEvent(new Event("notice"));
target.removeEventListener("notice", handler);
target.dispatchEvent(new Event("notice"));`, "处理了事件", "第一次分发找到监听器，解绑之后第二次分发无日志。", "把解绑处的 handler 改成新写的同内容箭头函数。", "输出两次「处理了事件」，因为引用不同。"),
      micro("创建节点和修改文本依赖浏览器 DOM", "Node 的事件示例能讲监听约定，但不能替代浏览器的文档。更新纯文本时用 textContent，而不是把任意文本当 HTML 解析。", "document.createElement(\"p\") 创建尚未插入页面的元素；node.textContent = 文本 写入字面内容。", `// 浏览器路径验证 DOM；Node 路径只说明环境限制
if (typeof document === "undefined") {
  console.log("当前运行环境没有 DOM");
} else {
  const notice = document.createElement("p");
  notice.textContent = "<正在学习>";
  console.log(notice.textContent);
}`, "当前运行环境没有 DOM", "网页控制台会得到字面文本 <正在学习>；例子没有把节点插入页面。本站 Node 运行按钮会走明确的环境提示。", "在浏览器控制台执行，再把文本换成 <b>已完成</b>，读回 textContent。", "输出完整的 <b>已完成</b> 字样，它没有被解析成粗体元素；本站仍提示没有 DOM。"),
      micro("查询元素时先确认是否找到", "选择器描述要找的元素，不保证页面里一定存在。针对局部容器查询能避免读到其他模块的同名按钮。", "root.querySelector(选择器) 只返回首个匹配元素或 null。用 ?. 和 ?? 处理未找到的情形。", `// 页面里不插入任何测试元素
function readButton(root) {
  return root?.querySelector("button")?.textContent ?? "暂无按钮";
}
const root = typeof document === "undefined" ? null : document.createElement("div");
console.log(readButton(root));`, "暂无按钮", "Node 没有文档，root 是 null；在浏览器中 root 是空容器，查询也返回 null。可选链在各自的空值处停止。", "在浏览器里创建一个 button，把 textContent 设为“报名”，用 root.append(button) 加到刚才的容器后再查询。", "浏览器中第二次得到“报名”；清空容器后再次得到“暂无按钮”。"),
      micro("事件委托：让父元素处理后来加入的按钮", "列表不断加入新按钮时，可以只在父层监听一次。子元素触发的点击向上冒泡，监听器再判断具体点到了谁。", "用 event.target 找点击起点，closest 找最近按钮；event.currentTarget 是注册该监听器的父层。", `// 将取操作名的逻辑分开，Node 中也可检查它
function actionOf(button) {
  return button?.dataset.action ?? "忽略";
}
if (typeof document === "undefined") {
  console.log(actionOf({ dataset: { action: "收藏" } }), actionOf(null));
} else {
  const list = document.createElement("div");
  list.addEventListener("click", event => {
    const hit = event.target.closest("button");
    if (hit && list.contains(hit)) console.log(actionOf(hit));
  });
  const item = document.createElement("button");
  item.dataset.action = "收藏";
  list.append(item);
  item.click();
}`, "收藏 忽略", "本站 Node 只验证操作名和空值分支，不模拟 DOM 冒泡。浏览器里先注册父层监听，再加入按钮；点击时只打印一次“收藏”。", "在浏览器分支再创建一个按钮，设置 dataset.action 为“移除”，追加到 list 后点击它；不要再注册监听器。", "浏览器依次打印“收藏”和“移除”。仅在 list 空白处点击不会触发按钮操作。"),
    ],
  },
  "javascript-05": {
    practice: [
      ["把 then 内部的 value 换成 value.length，其余不变。", "顺序仍是甲、乙、丙；第三行「丙：2」。"],
      ["将 reject 改为 resolve(\"票号存在\")，不改两条日志。", "只输出「已加载」。"],
      ["交换 Promise.all 输入的顺序，同时把解构位置交换回来维持变量含义。", "仍输出「访客 5」。"],
    ],
    more: [
      micro("then 的返回值传给下一环", "每个 then 产生新的 Promise。回调返回的普通值就是下一环收到的值，遗漏 return 会传入 undefined。", "promise.then(x => 变换结果).then(next => ...)，箭头表达式体隐式返回。", `// 两步计算按链式顺序接力
Promise.resolve(4)
  .then(n => n * 3)
  .then(n => console.log(n + 1));`, "13", "第一环把 4 变成 12，第二环再加 1。", "第一环改成 n => { n * 3; }，观察输出并修复。", "漏 return 时输出 NaN；补 return 后又是 13。"),
      micro("finally 清理并保留成功值", "结束加载状态的代码在任务成功或失败后都要跑。finally 默认不会把它的普通返回值替换进成功结果。", "promise.finally(() => 清理动作)；若清理本身抛错，会使后续链失败。", `// 无论成功还是失败都撤下加载标志
Promise.resolve("资料")
  .finally(() => console.log("停止加载"))
  .then(value => console.log(value));`, "停止加载\n资料", "finally 先执行日志，原成功值继续传下去。", "把 finally 的函数改为打印「结束」并 return 123。", "第二行仍是「资料」，不是 123。"),
      micro("allSettled 收集成功与失败两种结果", "多个任务有独立价值时，可以在个别失败后仍收集其他成功结果。", "Promise.allSettled 接收任务数组，每项结果有 status，分别携带 value 或 reason。", `// 一个任务失败，另一个仍有自己的结果
Promise.allSettled([Promise.resolve(7), Promise.reject(new Error("缺货"))])
  .then(results => console.log(results.map(row => row.status).join(",")));`, "fulfilled,rejected", "两个任务均结束后汇总，按输入顺序标记状态。", "把第二个任务改成 resolve(0)。", "输出 fulfilled,fulfilled，0 也是成功值。"),
      micro("Promise.all 有一项拒绝时不交付结果数组", "适用于每项都必要的组合任务。任一失败时整个组合拒绝；已经开始的其他任务不会自动取消。", "Promise.all(任务列表).then(成功处理).catch(失败处理)。若只想收集各自结果，另用 allSettled。", `// 账户和期限都取得，才可以生成报告
const name = Promise.resolve("访客");
const deadline = Promise.reject(new Error("缺少期限"));
Promise.all([name, deadline])
  .then(values => console.log(values.join("、")))
  .catch(error => console.log(error.message));`, "缺少期限", "deadline 拒绝后直接进入 catch，没有可交付的组合数组。", "改用 Promise.resolve(\"周一\") 提供期限。", "输出「访客、周一」，错误分支不执行。"),
      micro("有数据依赖的任务顺序等待", "第二步要使用第一步的输出时，先等到第一步结果再发起下一步。这里用本地 Promise 验证依赖，不需要联网。", "const id = await first(); const row = await second(id); 将两次等待写在 async 函数内。", `// 先取得预约编号，再按编号读取座位名
async function readSeat() {
  const id = await Promise.resolve(3);
  const seat = await Promise.resolve("窗边" + id);
  console.log(seat);
}
readSeat();`, "窗边3", "第一次 await 取到编号 3；之后构造的第二个任务才得到完整座位名。", "把第一次任务的编号改成 5，保留第二步依赖。", "输出变成「窗边5」。"),
      micro("await 暂停当前函数而非整段程序", "即使等待的 Promise 已成功，await 后面的代码也不会抢在当前同步任务之前运行。", "调用 async 函数得到 Promise。遇到 await 后先把控制权交还调用者。", `// 比较函数内外的先后
async function prepare() {
  console.log("开始准备");
  await Promise.resolve();
  console.log("准备完毕");
}
prepare();
console.log("继续接单");`, "开始准备\n继续接单\n准备完毕", "函数先执行到 await，外部接着输出“继续接单”；当前同步代码结束后，之前暂停的部分才继续。", "去掉 await 那一整行，保留函数声明和调用。", "顺序变为“开始准备、准备完毕、继续接单”。"),
      micro("catch 将一次拒绝转为后续可用的结果", "请求失败时，如果业务允许显示缓存，可以在 catch 返回备用值；未处理的拒绝不会自动变成成功。", "promise.catch(handler) 得到新 Promise。handler 正常返回时，后面的 then 会收到这个值。", `// 暂时离线时读取缓存的条数
Promise.reject(new Error("离线"))
  .catch(error => {
    console.log(error.message);
    return 2;
  })
  .then(count => console.log("显示", count));`, "离线\n显示 2", "第一步拒绝，catch 接住错误并返回数值 2，下一步用它生成可读提示。", "把第一行换成 Promise.resolve(5)，其余不变。", "只打印“显示 5”；成功结果跳过 catch。"),
    ],
  },
  "javascript-06": {
    practice: [
      ["把本地名 language 换成 localeName，并修改日志读取该名字。", "仍输出 zh-CN，settings 的属性仍叫 locale。"],
      ["把模块中的 unit 改成 4，调用 total 时传入 5。", "输出 20。"],
    ],
    more: [
      micro("解构默认值仅补上 undefined", "缺少字段时可以给一套默认设置；明确传入的 null 不会被解构默认值覆盖。", "const { theme = \"浅色\" } = settings。读取 theme 得到 undefined 时才应用右侧默认值。", `// 第一份未设置，第二份明确关闭主题选项
const settings = [{}, { theme: null }];
for (const row of settings) {
  const { theme = "浅色" } = row;
  console.log(theme);
}`, "浅色\nnull", "缺少 theme 的对象应用默认值，第二份仍保留 null。", "把第二份的 theme 改为 undefined。", "两行都打印「浅色」；undefined 才触发解构默认值。"),
      micro("可选链只保护当前可能缺失的一段", "中间对象可能为空时，可选链让访问停止并得到 undefined，而不是抛出异常。", "obj.meta?.title 在 meta 为 null 或 undefined 时返回 undefined；若 obj 也可能为空，应写 obj?.meta?.title。", `// 先保留没有资料的状态
const event = { meta: null };
console.log(event.meta?.title ?? "未命名");`, "未命名", "meta 是 null，访问提前结束；?? 使用后备文字。", "把 meta 改成 {title:\"\"}。", "输出空行，说明空字符串不是缺少字段。"),
      micro("?? 与 || 对零的处理不同", "缺省值只想替换缺失时，不要用 || 把合法的 0 或空文本替换掉。", "a ?? b 只对 null/undefined 使用 b；a || b 对所有假值使用 b。", `// 0 是合法的剩余次数
const remaining = 0;
console.log(remaining ?? 3, remaining || 3);`, "0 3", "?? 保留零；|| 因零为假，选择 3。", "把 remaining 改成 null。", "两种写法都得到 3，输出 3 3。"),
      micro("数组解构用空位跳过固定位置", "按位置组织的登记数据有时保留一个暂时用不到的字段。用一个空位跳过，不必给它起名。", "const [first, , third] = items。两个连续逗号之间的空位会跳过索引 1。", `// 不需要第二项的内部编号
const [name, , status] = ["晨班", "B-005", "已签到"];
console.log(name, status);`, "晨班 已签到", "name 从索引 0 取得，status 从索引 2 取得。", "去掉用于跳过位置的空位。", "第二个变量读到 B-005，而不是已签到。"),
      micro("数组解构用剩余元素收集尾部", "拆出一个固定位置后，剩下的标签多少不确定，可以一次放进新数组。", "const [first, ...rest] = items。...rest 必须放在最后，没余项时是空数组。", `// 分开行标题和任意数量的标签
const [name, ...labels] = ["晨班", "准时", "已签到"];
console.log(name);
console.log(labels.join("、"));`, "晨班\n准时、已签到", "第一项进入 name，余项按原顺序进入 labels。", "只给一项「晚班」，再用 console.log(labels.length) 检查剩余列表。", "名称是「晚班」，标签数组长度为 0。"),
      micro("默认导出可由导入者起名", "模块可以指定一个默认入口。调用者为这个入口取适合当前文件的名字，不需要与模块内部函数同名。", "export default 表达式；动态 import 得到命名空间后从 .default 取默认值。真实文件也可写 import 自定名字 from 路径。", `// 使用内存模块演示，不依赖临时文件或网络
const moduleUrl = "data:text/javascript," + encodeURIComponent(
  'export default (boxes) => boxes * 4;'
);
async function printTotal() {
  const { default: countPencils } = await import(moduleUrl);
  console.log(countPencils(3));
}
printTotal();`, "12", "取出模块的 default 导出并命名为 countPencils，调用后用每箱 4 支计算总数。", "把默认导出的每箱数量改成 6，并改一个本地函数名。", "仍能调用，结果为 18；本地变量名不影响模块的导出键。"),
    ],
  },
  "javascript-07": {
    practice: [
      ["将免运费门槛改为 100，并把测试用例同步替换为 99 和 100。", "99 收 8，100 收 0；程序仍输出「两项通过」。"],
      ["新增对 0、1 和 12.5 的检查。", "分别输出 false、true、false。"],
    ],
    more: [
      micro("将时间或费率显式作为参数", "测试失败时，先检查函数是否偷偷依赖变化的外部环境。传入依赖能固定计算条件。", "function due(today, delay) { ... }；调用方提供今天和延迟，而计算函数不查时钟。", `// 用天数表示日期差，不读取当前时间
const due = (today, delay) => today + delay;
console.log(due(10, 3));
console.log(due(10, 3));`, "13\n13", "输入相同，没有时钟副作用，两次得到同值。", "添加 due(10, 0) 的边界测试。", "新增一行 10。"),
      micro("字符串名单用 includes 做明确白名单", "允许值有限时，把可能输入与受支持列表做精确比较，比接受任意文本安全。", "arr.includes(value) 检查成员；规范化按产品约定选择 trim 或大小写折叠。", `// 首尾空白可清理，但不接受任意拼法
const modes = ["简洁", "完整"];
const chosen = " 完整 ";
console.log(modes.includes(chosen.trim()));`, "true", "trim 返回「完整」，与名单第二项完全一致。", "测试输入「完整模式」，不改白名单。", "输出 false，说明不是子串匹配。"),
      micro("输出带标签的结构化诊断信息", "可读的诊断应标记数据来自哪一步；结构化文本比只打印一个裸数字更容易定位。", "JSON.stringify({ stage, count }) 转成一条可记录字符串；不把密码等私人字段放入。", `// 同时记录步骤名和通过数量
const stage = "校验";
const count = 2;
console.log(JSON.stringify({ stage, count }));`, '{"stage":"校验","count":2}', "字段名保留上下文，记录自身不是代码修改。", "给记录增加 rejected: 1，仍保持原字段。", '输出 {"stage":"校验","count":2,"rejected":1}。'),
      micro("区分静态检查、测试和构建的职责", "能构建只说明生成了产物，不代表规则正确。lint 检查已启用的编码规则，类型检查核对类型关系，测试检查选定的行为，构建负责生成运行产物。", "以下代码是可直接执行的行为测试。先写预期，再换入待测函数；本地项目有哪些命令以 package.json 的 scripts 为准。", `// 用边界测试区分“跑得动”和“算得对”
function mayBorrow(count) { return count < 3; }
const checks = [[2, true], [3, false], [4, false]];
for (const [count, expected] of checks) {
  if (mayBorrow(count) !== expected) console.log("失败", count);
}
console.log("检查结束");`, "检查结束", "限制是已借三本就不能再借。正确的函数对三组输入均符合预期，因此循环没有打印失败项。", "将 < 改为 <= 后运行。它仍是合法语法，哪一项能揭示差别？", "出现“失败 3”。只测 2 和 4 就会漏掉这个错误。"),
      micro("把顺序不稳定的输入变成可复现的结果", "合并多个来源的列表时，输入顺序可能变化。若顺序不属于业务信息，先按明确规则整理，再输出，便于发现真实差异。", "复制数组再 sort，不依赖机器时间或随机数；项目构建还应固定工具版本、提交锁文件并按锁文件安装。", `// 两次读取文件名，来源顺序不一样
function manifest(names) {
  return [...names].sort().join(",");
}
const a = manifest(["b.js", "a.js"]);
const b = manifest(["a.js", "b.js"]);
console.log(a, a === b);`, "a.js,b.js true", "同一组文件生成相同清单。这个例子验证的是输入顺序，不保证任何构建都可复现。", "去掉 sort() 再比较；随后恢复排序，给第二组多加 c.js。", "两次比较都得到 false：前一次是顺序不同，后一次是真实内容不同。"),
      micro("用断言验证一个确定的行为", "打印一次结果需要人工判断；断言把预期留在代码里。把这一条当作一个最小的单元测试，而不是构建动作。", "在本站 Node.js 使用 require(\"node:assert/strict\")；equal(actual, expected) 严格比较，不相等时抛出 AssertionError。", `// 固定一组期望，以防之后改错免运费边界
const assert = require("node:assert/strict");
const shipping = amount => amount >= 80 ? 0 : 8;
assert.equal(shipping(80), 0);
console.log("免运费边界通过");`, "免运费边界通过", "shipping(80) 返回 0，断言不抛错，才会继续输出通过消息。", "把比较条件改为 > 80，然后再复原。", "改动后出现 AssertionError，没打印通过消息；复原后断言通过。"),
    ],
  },
  "javascript-08": {
    practice: [
      ["保留函数，新增对 89 和 60 的调用。", "两个边界都打印「达标」。"],
      ["在「书桌」之后插入「窗口」，保持循环不变。", "新增「经过：窗口」，出现在「经过：门口」之前。"],
    ],
    more: [
      micro("continue 只跳过当前项", "遇到一条应排除的记录时，还要处理下一条。continue 不让本轮接着执行，但下一轮仍会运行。", "if (不处理当前项) continue; 放在本轮作用之前。", `// 负值是坏样本，后续样本仍有效
for (const n of [2, -1, 3]) {
  if (n < 0) continue;
  console.log(n);
}`, "2\n3", "负值 -1 的这轮跳过输出，随后仍打印 3。", "把 continue 改成 break，判断后面的 3 是否还会处理。", "只打印 2，因为 break 退出整个循环。"),
      micro("break 在结束标记处停止整轮读取", "扫描一批数据遇到结束标记就停止，不处理后续值；此时不是只略过这一个标记。", "if (n === 标记) break; 退出最近一层循环，然后执行循环后的语句。", `// 0 表示批次结束，9 属于后面的批次
let sum = 0;
for (const n of [2, 3, 0, 9]) {
  if (n === 0) break;
  sum += n;
}
console.log(sum);`, "5", "累计 2 和 3 得 5；遇到 0 退出，9 没被读入计算。", "去掉数组中的 0，其余不变。", "没有结束标记，全部累计后输出 14。"),
      micro("switch 的 break 防止继续执行下一分支", "switch 适合对同一个状态值作多路分派。没有 break、return 或异常时，会继续执行后面分支中的语句。", "switch (value) { case 值: ...; break; default: ...; }；匹配不作类型转换。", `// 处理状态后就离开 switch
const code = 2;
switch (code) {
  case 2: console.log("已送达"); break;
  default: console.log("其他状态");
}`, "已送达", "命中 2，打印后 break，默认分支不运行。", "删掉 break 并保留 code=2。", "两行依次为「已送达」「其他状态」。"),
      micro("while 必须推进终止条件", "while 每轮开始先看条件是否成立，合适于运行次数由数据决定的场景。", "while (条件) { 修改参与条件的值; }；先检查初值和最后一轮。", `// 重试预算每轮减少一次
let remaining = 2;
while (remaining > 0) {
  console.log(remaining);
  remaining -= 1;
}`, "2\n1", "先记录 2 和 1，减到 0 后退出，不打印 0。", "将初始值改为 0，循环后打印「结束」。", "只出现「结束」，因为一轮也不执行。"),
      micro("下标循环避免边界多走一格", "数组最后一个有效索引比长度少一。处理相邻项时还要保证后一项存在。", "for (let i = 0; i + 1 < a.length; i += 1)；这样 a[i + 1] 永远不会越界。", `// 比较相邻测量值
const data = [3, 7, 8];
for (let i = 0; i + 1 < data.length; i += 1) {
  console.log(data[i + 1] - data[i]);
}`, "4\n1", "只遍历两对，7−3 为 4，8−7 为 1。", "把列表改为 [3,7]，不要改变条件。", "只输出一行 4。"),
      micro("短路求值会保留操作数", "&& 左边为假时不执行右边，|| 左边为真时也不执行右边；表达式未必返回布尔值。", "a && b 在 a 为假值时返回 a；a || b 在 a 为真值时返回 a。", `// 通过计数确认右边是否真的被调用
let calls = 0;
function next() { calls += 1; return "候选"; }
console.log(0 && next(), "已有" || next(), calls);
console.log("" || next(), calls);`, "0 已有 0\n候选 1", "前两次都由左值决定结果；最后空串为假，才调用 next 并增加计数。", "将最后的空串改成“确定”。", "末行是“确定 0”，没有一次调用 next。"),
      micro("for…in 遍历可枚举的字符串键", "遍历记录字段名时，可以用 for…in。它会检查原型链，因此只想看自己的登记项时，增加自有属性检查。", "for (const key in obj)；Object.hasOwn(obj, key) 区分自有属性与继承属性。", `// 记录自己的场次，不把继承来的默认场次当登记
const slots = Object.create({ evening: "晚练" });
slots.morning = "晨读";
for (const key in slots) {
  if (Object.hasOwn(slots, key)) console.log(typeof key, key, slots[key]);
}
`, "string morning 晨读", "key 是字符串 morning，动态索引 slots[key] 读取其值；继承来的 evening 不通过判断。", "去掉自有属性判断，仅保留循环中的打印。", "多出一行 string evening 晚练，因为 for…in 也找到了原型上的键。"),
    ],
  },
  "javascript-09": {
    practice: [
      ["给 task 自己添加 type=\"维修\"，再检查读取与 hasOwn。", "第一行「维修 true」，原型对象 defaults.type 仍是「巡检」。"],
      ["额外对 b 调用两次 addOne。", "输出 3 10，a 不受影响。"],
    ],
    more: [
      micro("delete 自有属性会重新显露原型属性", "自有属性遮住同名原型属性；把自有属性删除后，全链查询可以读到旧的共享默认值。", "delete obj.key 删除自有属性，不去改原型对象；Object.hasOwn 可检查剩余所有权。", `// 临时个性化设置撤销后找回默认值
const defaults = { label: "默认" };
const page = Object.create(defaults);
page.label = "定制";
delete page.label;
console.log(page.label, Object.hasOwn(page, "label"));`, "默认 false", "删掉的是 page 上自己的 label；查询仍能到原型。", "把 delete 换成 page.label = undefined。", "输出 undefined true，说明字段仍遮住原型。"),
      micro("bind 保存方法的接收者", "把对象方法作为独立回调传递时，接收者不会随函数名自动保留。bind 可显式绑定它。", "const callback = obj.method.bind(obj) 返回新的函数；调用它时 this 依旧是 obj。", `// 排班提示可以当回调传递
const shift = { name: "早班", display() { return this.name; } };
const callback = shift.display.bind(shift);
console.log(callback());`, "早班", "callback 与 shift 绑定，取的是该对象的 name。", "构造另一个对象 {name:\"晚班\"}，把相同方法绑定给它。", "新回调输出「晚班」，原回调仍是「早班」。"),
      micro("子类用 super 调用父类实现", "继承可以在已有实现之上补少量动作，而不是拷贝父类函数体。", "class Child extends Parent；在实例方法内写 super.method() 执行父类同名方法。", `// 在通用标签后加上访客后缀
class Ticket { label() { return "活动"; } }
class GuestTicket extends Ticket {
  label() { return super.label() + "·访客"; }
}
console.log(new GuestTicket().label());`, "活动·访客", "子类方法先拿到父类标签，再追加后缀。", "改后缀为「·学员」，并打印一个父类实例的标签。", "分别输出「活动·学员」和「活动」。"),
      micro("用私有字段限制非法状态", "库存不能随意变成负数。把读写入口集中在类的方法中，就可以在变更发生前拒绝错误请求。", "类内部声明 #字段，只能在声明它的类体内直接引用。getter 允许外部读取计算结果。", `// 只允许从有余量的容器中取物
class Bin {
  #stock = 1;
  take() {
    if (this.#stock === 0) return false;
    this.#stock -= 1;
    return true;
  }
  get left() { return this.#stock; }
}
const bin = new Bin();
console.log(bin.take(), bin.take(), bin.left);`, "true false 0", "第一次成功后库存归零，第二次提前返回，不会继续递减。left 是读取接口，不是可直接写的库存。", "将初始库存改为 2，再增加一次 take()，最后读取 left。", "三次结果为 true、true、false，余量仍为 0。"),
      micro("getter 把派生值呈现为可读属性", "无需为总价维护第二份状态。读取 total 时，getter 根据现有数量和单价计算。", "类内写 get total() { return ... }；实例上写 invoice.total 读取属性，不加括号。", `// 总价随数量计算，不单独存储
class Invoice {
  constructor(quantity) { this.quantity = quantity; }
  get total() { return this.quantity * 6; }
}
const invoice = new Invoice(2);
console.log(invoice.total);
invoice.quantity = 3;
console.log(invoice.total);`, "12\n18", "第一次读取执行 getter 得 12，修改数量后再次读取则用 3 计算。", "把读取语句改为 invoice.total()，观察错误，再恢复。", "total 返回数字，不能被调用；恢复属性读法后得到 12 与 18。"),
      micro("组合：把可替换的行为作为参数", "运单和打印器不是父子关系。让运单接收一个负责排版的对象，可以不改运单本身就更换格式。", "在函数内调用传入对象的方法；只要求对象提供所需方法，不必继承某个父类。", `// 同一张单据交给两种排版器
function ticket(id, printer) { return printer.format(id); }
const plain = { format: id => "单号" + id };
const compact = { format: id => "#" + id };
console.log(ticket(8, plain), ticket(8, compact));`, "单号8 #8", "两个对象都能处理 format(8)，变化的是排版规则，单据函数仍然只管理调用。", "添加第三个排版器，将编号放在方括号里。", "ticket(8, 新排版器) 返回 [8]，不必修改 ticket。"),
    ],
  },
  "javascript-10": {
    practice: [
      ["保留负数测试，再用相同的 try/catch 验证 2.5。", "2.5 也报告「件数必须是非负整数」；正常费用 8 不变。"],
      ["在 finally 最后故意写 return \"清理结束\" 并观察，再删除该 return。", "第一次最后一行变成「清理结束」；删掉后恢复「结果已返回」。"],
    ],
    more: [
      micro("RangeError 说明数值超出允许范围", "即使数量已经是数字，也可能超出业务允许的容量。选择错误类别后，上层无需比较具体文案。", "throw new RangeError(原因)；捕获处可用 error instanceof RangeError。", `// 收到超出容量的合法整数
const seats = 13;
try {
  if (seats > 12) throw new RangeError("超过容量");
  console.log("可以预订");
} catch (error) {
  if (!(error instanceof RangeError)) throw error;
  console.log(error.message);
}`, "超过容量", "13 类型符合要求，却大于容量上限，所以由范围异常分支解释原因。", "把 seats 改成 12。", "刚好在允许范围内，输出「可以预订」。"),
      micro("TypeError 说明值不符合约定类型", "编号必须是字符串时，不应该擅自把数值变成文字，否则丢掉的前导零无法恢复。", "typeof value !== \"string\" 用于判断这个接口的输入类型；throw new TypeError(原因) 报告类型错误。", `// 读书卡接口必须保留文本编号
function readId(value) {
  if (typeof value !== "string") throw new TypeError("编号须为字符串");
  return value;
}
try {
  console.log(readId(7));
} catch (error) {
  if (!(error instanceof TypeError)) throw error;
  console.log(error.message);
}`, "编号须为字符串", "数值 7 不是字符串，不能进入正常返回分支；catch 只处理预期的类型异常。", "把 7 替换成字符串 \"007\"。", "不再抛错，打印保留前导零的 007。"),
      micro("捕获后只处理预期的异常", "如果当前层只知道怎么处理一种错误，应把未知错误继续抛出交给上层。", "catch (error) { if (...) ...; else throw error; }，重新抛出原错误能保留原始原因。", `// 解析函数只接管 JSON 语法错误
function parse(text) {
  try { return JSON.parse(text); }
  catch (error) {
    if (error instanceof SyntaxError) return "文本格式错误";
    throw error;
  }
}
console.log(parse("{"));`, "文本格式错误", "不完整 JSON 产生 SyntaxError，函数把这一种转成提示。", "再测试合法文本 \"[]\"，输出 Array.isArray(parse(\"[]\"))。", "新增一行 true，合法结果不被捕获分支吞掉。"),
      micro("错误对象的 name 与 message 分开", "name 是错误类别，message 是具体原因；界面不必展示可能包含内部定位信息的堆栈。", "创建 Error(\"原因\") 后分别读取 error.name 和 error.message。", `// 分类和给读者的说明分开
const error = new TypeError("编号不是字符串");
console.log(error.name);
console.log(error.message);`, "TypeError\n编号不是字符串", "类型类别为 TypeError，构造时传入的中文文字成为 message。", "改用普通 Error 并保持消息。", "首行变为 Error，次行不变。"),
      micro("自定义错误保留可判断的业务类别", "让上层通过错误类型区分业务失败，比检查提示文案是否相等可靠。", "class MissingItem extends Error 定义专门的错误；instanceof 可以识别它。", `// 用类别决定是否显示空状态
class MissingItem extends Error {}
try {
  throw new MissingItem("编号不存在");
} catch (error) {
  if (!(error instanceof MissingItem)) throw error;
  console.log("暂无记录", error.message);
}`, "暂无记录 编号不存在", "错误对象沿用 Error 的 message，处理者按实例类型决定分支，不依赖具体中文文案。", "把错误消息换成“记录已移除”，不改类别。", "仍进入空状态，输出“暂无记录 记录已移除”。"),
      micro("异步异常必须等到拒绝发生", "async 函数中抛出的错误会让它返回的 Promise 拒绝。若调用者需要在此处处理，就要在 try 中 await 这个 Promise。", "try { await task(); } catch (error) { ... }。代码堆栈的位置受引擎影响，练习以稳定的错误消息为准。", `// 模拟读取失败，记录失败的步骤
async function load() { throw new Error("没有数据"); }
async function main() {
  try { await load(); }
  catch (error) { console.log("读取失败：" + error.message); }
}
main();`, "读取失败：没有数据", "load 返回拒绝的 Promise。await 把这次拒绝带到当前 try 的 catch，外层可以显示发生错误的步骤。", "把 load 改成返回“成功”，并将 await load() 改为 console.log(await load())。", "只显示“成功”，不会再出现错误前缀。"),
    ],
  },
  "javascript-11": {
    practice: [
      ["在最后一行日志之前用 set 新增「东站」键，值也是 2。", "第二行输出 2 2：共有两个键，读取「西站」仍为 2。"],
      ["把「检查」放在原数组首位，再在末尾重复加入一个「检查」。", "输出「检查、备份、归档」；第二次出现不改变首次位置。"],
    ],
    more: [
      micro("Map.delete 只移除指定的键值对", "撤销一条登记不同于把登记的值写成 undefined。delete 后该键不再被 has 找到。", "map.delete(key) 返回是否真的删除，map.has(key) 查是否仍在表里。", `// 取消西站的登记，保留北站
const visits = new Map([["西站", 0], ["北站", 1]]);
console.log(visits.delete("西站"));
console.log(visits.has("西站"), visits.size);`, "true\nfalse 1", "哪怕原值为 0，该键也存在，可以删除。删除后只剩北站一项。", "连续再调用一次 visits.delete(\"西站\")，另打印其返回值。", "第二次删除返回 false，因为它已经不在表里。"),
      micro("Set.add 追加成员而不制造重复项", "当学习标签新增时，可以直接提交给集合。不必先查成员再决定是否添加。", "set.add(value) 新增成员；已存在时不会重复，返回该 Set 自身。", `// 复盘第二次上报，不重复计数
const tags = new Set(["复盘"]);
tags.add("笔记");
tags.add("复盘");
console.log(tags.size, [...tags].join("、"));`, "2 复盘、笔记", "笔记是新成员，加入后大小变为 2；第二次加入复盘不改变大小或位置。", "把最后一次 add 的值改为「例题」。", "大小为 3，顺序是「复盘、笔记、例题」。"),
      micro("Set.has 查询整个成员", "名单里有没有这一项，只需判断是否存在，不需要先把集合转成数组。", "set.has(value) 返回布尔值；字符串按完整内容匹配。", `// 不用把签到集合变回数组
const checked = new Set(["东门", "南门"]);
console.log(checked.has("东门"), checked.has("东"));`, "true false", "「东门」是成员，「东」只是一段前缀，不能匹配到它。", "把第二次查询改为「南门」。", "两次得到 true。"),
      micro("把对象引用当作 Map 键", "Map 可以用对象作键。字段相同的两个对象仍然是不同的键，因为引用不同。", "map.set(obj, value)；稍后应使用同一 obj 读取。", `// 两张内容相同的卡片是不同对象
const card = { id: 1 };
const cache = new Map([[card, "已计算"]]);
console.log(cache.has(card), cache.has({ id: 1 }));`, "true false", "第一项是原对象，第二项每写一次对象字面量就创建新对象。", "将第二个 has 的参数换成保存 card 的另一个局部变量。", "输出 true true，因为两个变量指向同一对象。"),
      micro("按插入顺序遍历 Map 的条目", "枚举 Map 时可同时得到键和值；更新已有键不会把它挪到末尾。", "for (const [key, value] of map) 逐条解构键值对。", `// 更新东站数值不改变遍历顺序
const counts = new Map([["东", 1], ["西", 2]]);
counts.set("东", 3);
for (const [direction, n] of counts) console.log(direction + n);`, "东3\n西2", "东站原先先加入，更新其值后仍先读到。", "先 delete(\"东\")，再 set(\"东\", 3)。", "顺序变为「西2」「东3」。"),
      micro("用 has 求两个集合的交集", "交集是同时出现在两个集合里的成员。迭代较小集合并去另一个检查即可。", "用 [...left].filter(value => right.has(value))；结果按 left 的迭代顺序。", `// 找出两次活动都参加的人
const first = new Set(["甲", "乙", "丙"]);
const second = new Set(["乙", "丁"]);
console.log([...first].filter(name => second.has(name)).join("、"));`, "乙", "只有乙在第二个集合中，因此结果只包含乙。", "在 second 里加入「甲」，保留原筛选。", "输出「甲、乙」，按 first 的顺序。"),
      micro("Map 的 has 区分缺失与空值", "当读取结果是 undefined，不能反推出一定没存这个键。独立的成员检查能区分“已登记但未测量”和“从未登记”。", "用 map.has(key) 查询键是否存在，再决定如何解释 map.get(key)。", `// 已登记的站点还没有测量值
const readings = new Map([["东站", undefined]]);
for (const key of ["东站", "西站"]) {
  console.log(key, readings.has(key), readings.get(key));
}`, "东站 true undefined\n西站 false undefined", "两次 get 的结果相同，has 却不同。省掉 has 会合并两种业务状态。", "在循环之前插入 readings.set(\"西站\", 0)。", "西站变为“西站 true 0”，零值不表示缺失。"),
      micro("按稳定编号统计对象出现次数", "两次读取同一产品可能得到两个对象。按业务编号聚合可以把它们放进同一个计数桶。", "map.set(id, (map.get(id) ?? 0) + 1) 对首次出现初始化，后续累加。", `// 三条扫码记录中有两个相同的商品号
const rows = [{ id: "A" }, { id: "B" }, { id: "A" }];
const times = new Map();
for (const { id } of rows) times.set(id, (times.get(id) ?? 0) + 1);
console.log(times.size, times.get("A"), times.get("B"));`, "2 2 1", "第一条 A 的计数从 0 到 1，第二条 A 找到同一键，累计为 2。", "再加入两个各自独立的 { id: \"B\" } 对象。", "仍是两种商品，输出 2 2 3。"),
    ],
  },
  "javascript-12": {
    practice: [
      ["把 page 改成 0、finished 改成 true 后重新编码。", '第一行仍为 string，第二行为 {"page":0,"finished":true}。'],
      ['把文本改为 \'{"page":5}\'，先不检查业务字段。', "输出「格式正确」；合法文本是否能使用，要另检查数据字段。"],
    ],
    more: [
      micro("JSON.parse 从合法文本取得 JavaScript 值", "收到一段合法的 JSON 文本时，解码后才能读取其属性。数字和布尔记号还原成对应类型，不是带引号的字符串。", "const row = JSON.parse(text)；解析对象文本得到一个新对象。", `// 恢复页码与阅读状态
const text = '{"page":7,"finished":false}';
const row = JSON.parse(text);
console.log(row.page, typeof row.page);
console.log(row.finished, typeof row.finished);`, "7 number\nfalse boolean", "文本中的 7 没有引号，所以解码后是数字。false 也没有引号，得到布尔类型。", "在 JSON 文本中给 7 加上双引号。", "第一行变成 7 string，第二行不变。"),
      micro("合法 JSON 仍要核对数据结构", "格式正确不等于能用。类似 null、列表和含有字符串页码的对象都能合法解码，但并不符合这份阅读进度契约。", "先排除 null 和数组，再用 Number.isInteger 验证 page；本例页码必须是非负整数。", `// 假设交给此步骤的文本已通过格式检查
function isProgress(row) {
  return row !== null && typeof row === "object" && !Array.isArray(row)
    && Number.isInteger(row.page) && row.page >= 0;
}
for (const text of ['{"page":5}', '{"page":"5"}', "null", '{"page":-1}']) {
  console.log(isProgress(JSON.parse(text)));
}`, "true\nfalse\nfalse\nfalse", "只有第一个对象的页码是非负整数。后面三份语法合法，却依次因字符串、空值和范围不符而没有通过。", "再核验空数组和零页对象，例如 []、{\"page\":0}。", "数组为 false，新读者从 0 页开始则是 true。"),
      micro("JSON 区分 undefined 与 null", "undefined 不是 JSON 的值类型。对象中值为 undefined 的属性会在序列化时省掉，null 则保留。", "JSON.stringify(对象) 省略 undefined 属性；在数组位置中 undefined 会变成 null。", `// 观察对象字段和数组位置的差别
console.log(JSON.stringify({ a: undefined, b: null }));
console.log(JSON.stringify([undefined, null]));`, '{"b":null}\n[null,null]', "对象省略 a 但仍有 b；数组保留位置并用 null 表示该槽。", "把对象的 a 改成 null。", '第一行为 {"a":null,"b":null}。'),
      micro("用 Array.isArray 精确区分数组", "对数组执行 typeof 也得到 object，不能靠这个判断要求的列表结构。", "Array.isArray(value) 专门识别数组；false 不代表值必定是普通对象。", `// 合法 JSON 仍可能是列表或字典
console.log(Array.isArray(JSON.parse("[1,2]")));
console.log(Array.isArray(JSON.parse('{"items":[1,2]}')));`, "true\nfalse", "第一份顶层就是数组，第二份顶层是一个含数组字段的对象。", "让第二个检查针对解析后的 items 字段。", "第二行也变成 true。"),
      micro("reviver 可按字段名还原协议中的值", "协议有时用文本承载数字。确实约定好某个字段前，不能把所有数字形态的文本都转成数。", "JSON.parse(text, (key, value) => 新值) 在解析时处理字段；不转换的字段返回原值。", `// 只转换数量，保留带前导零的编码
const row = JSON.parse('{"id":"004","count":"3"}', (key, value) =>
  key === "count" ? Number(value) : value);
console.log(row.id, row.count + 1);`, "004 4", "count 转为数字再加一；id 保留为带前导零的字符串。", "去掉 reviver 再运行。", "输出 004 31，说明字符串加 1 变成了拼接。"),
      micro("超出安全整数范围的编号用文本传递", "很长的编号不是拿来算术运算的。JSON 数字转换为 JavaScript 的 number 后，原始精度可能已经丢失。", "对需要算术的整数检查 Number.isSafeInteger；需要原样保存的编号从协议开始就使用字符串。", `// 从同一段文本读取编号和数量
const row = JSON.parse('{"id":"9007199254740993","count":0}');
console.log(row.id, Number.isSafeInteger(row.count));
console.log(Number.isSafeInteger(Number(row.id)));`, "9007199254740993 true\nfalse", "文本编号保留所有数字；0 是安全整数，而编号转成数值已不在安全整数范围内。", "把 count 改为 0.5，再将 id 改成带前导零的 \"007\"。", "首行 007 false；次行 true，但数值转换不保留前导零。"),
      micro("BigInt 先按协议转换成字符串", "默认 JSON 编码不接收 BigInt。长编号需要精确传递时，在发送前转换成十进制文本，避免先变成精度不足的 number。", "value.toString() 得到 BigInt 的十进制文本；用 JSON.stringify({ id: 文本 }) 编码。", `// 用单独一个 BigInt 检查类型限制
const id = 9007199254740993n;
try {
  JSON.stringify(id);
} catch (error) {
  if (!(error instanceof TypeError)) throw error;
  console.log("大整数无法直接编码");
}
console.log(JSON.stringify({ id: id.toString() }));`, '大整数无法直接编码\n{"id":"9007199254740993"}', "第一次失败的唯一原因是 id 为 BigInt。转换成字符串后，长编号的每位数字都保留下来。", "把示例编号改为 0n。", '它仍不是一种 JSON 值类型；传输对象里的编号则变成字符串 "0"。'),
      micro("用编号表示引用，避免循环对象编码失败", "一个对象路径如果又指回已经正在编码的对象，JSON 无法直接表示这条引用。这里的字段都是字符串，排除大整数或其他类型的影响。", "JSON.stringify 遇到循环引用会抛出 TypeError；把嵌套引用改成普通的编号字段能够表示关联。", `// 对象只包含可编码值和指回自身的路径
const node = { id: "N7" };
node.next = node;
try {
  JSON.stringify(node);
} catch (error) {
  if (!(error instanceof TypeError)) throw error;
  console.log("检测到循环引用");
}
console.log(JSON.stringify({ id: node.id, nextId: node.next.id }));`, '检测到循环引用\n{"id":"N7","nextId":"N7"}', "第一次沿 next 又遇到了原 node，无法结束；第二次只传 id 和 nextId 两个普通字符串，不再沿对象引用展开。", "将 node.next 改为新对象 { id: \"N8\" }，观察两次编码。", '第一次不再报错，程序仅打印 {"id":"N7","nextId":"N8"}。若要观察第一次成功的文本，可把其调用传给 console.log。'),
    ],
  },
};
