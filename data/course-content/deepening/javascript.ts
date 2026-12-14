import { section, type LessonTeaching } from "./types";

export const javascriptTeaching: LessonTeaching = {
  "javascript-01": [
    section("从表达式到可见输出",
      "JavaScript 先计算表达式，再把得到的值交给下一条操作。表达式本身不会自动写到屏幕上；明确区分计算与输出，才能判断代码没有运行，还是运行了但没有显示。",
      "const 名称 = 表达式 保存计算结果；console.log(值) 由运行环境提供，用于显示值。括号内的计算先完成，再执行外侧运算。",
      `// 先算三组各两件，再加入一件样品
const total = (3 * 2) + 1;
console.log("件数：" + total);`, "件数：7",
      "3 * 2 得到 6，加 1 后 total 保存 7；最后把它拼到标签后面，日志才看到「件数：7」。去掉最后一行，计算仍会执行，但不产生输出。",
      "混淆示例：只写 total; 不是打印语句。正确：需要显示时用 console.log(total)；需要继续计算时直接使用 total。",
      "制作购物车或课表时先算出一个小结果并打印验证，再接入界面，较容易定位是计算还是显示逻辑出了问题。"),
    section("JavaScript 语法与宿主接口",
      "同一门语言可以运行在浏览器或 Node.js 中；浏览器额外提供文档与页面按钮，Node.js 的常见任务是运行脚本和处理服务器数据。宿主接口不是语言语法。",
      "typeof 标识符 返回类型的字符串；typeof 对未声明的全局名称也可返回字符串 undefined。比较式 === 不会先替你转换两侧类型。",
      `// 用纯语言功能探测环境，不直接访问缺失接口
const hasDocument = typeof document !== "undefined";
const environment = hasDocument ? "有文档接口" : "无文档接口";
console.log(environment);`, "无文档接口",
      "本站以 Node.js 运行普通 JS 示例，document 未提供，所以条件为 false，选冒号后的文本。浏览器控制台里通常会得到「有文档接口」，这是环境差异，不是语法错误。",
      "错误示例：在本站直接写 document.title 会因 document 不存在而报错。正确：先探测接口；通用计算逻辑不要依赖它。",
      "把校验、费用计算写成与页面无关的函数，使同一套规则可同时在前端与 Node.js 脚本中使用。"),
  ],
  "javascript-02": [
    section("let 允许重新赋值",
      "变量名是一条绑定。用 let 声明后，可以给同一个名字赋另一项值，如任务从待处理变成已完成。",
      "let 名称 = 初始值 声明变量；名称 = 新值 修改已有绑定。第二次赋值不用重复写 let。",
      `// 后一条赋值修改任务状态
let state = "待处理";
console.log(state);
state = "已完成";
console.log(state);`, "待处理\n已完成",
      "第一次打印读取最初绑定的字符串；第二次打印已能读到赋值后的新状态。这里只替换变量的值，不修改字符串内部。",
      "同一作用域重复写 let state = ... 会产生 SyntaxError；要改已声明的变量，直接写 state = ...。",
      "记录任务状态、累计次数等确需在执行期间更新的值。"),
    section("块作用域避免名字互相干扰",
      "作用域决定一个名字在哪里能被找到。两个同名变量可以活在不同的花括号块里；内层优先读到自己声明的名字，外层值不受影响。",
      "在 { ... } 里声明的 let 和 const 仅在当前块及其内部可用。读取标识符时先查当前词法作用域，再向外找。",
      `// 内层标签只服务于局部处理
const label = "整单";
{
  const label = "单项";
  console.log(label);
}
console.log(label);`, "单项\n整单",
      "块内先命中内层 label，打印「单项」；结束花括号后内层绑定不可见，下一次查找只能找到外层，打印「整单」。",
      "错误示例：在块外使用只在块内声明的字段名，会遇到 ReferenceError。正确：外层确实要使用的结果应提前在合适的外层声明。",
      "临时计算一项折扣时，把只用一次的变量放在该分支内，避免它被后续另一种折扣误用。"),
    section("将文本转换为数值后再校验",
      "表单和文件可能给出看似数值的字符串。直接拼接可能得到「122」，因此计算之前要显式转换；无效输入的结果也必须检查。",
      "Number(值) 尝试转成数值；Number.isFinite(值) 检查是不是有限的 number，不会把字符串先转换。trim() 去除字符串两端空白。",
      `// 空文本和无法解析的文本都不参与计算
const input = " 12 ";
const parsed = input.trim() === "" ? NaN : Number(input);
console.log(Number.isFinite(parsed) ? parsed + 2 : "输入无效");
console.log(Number.isFinite(Number("A12")));`, "14\nfalse",
      "去掉空白后不是空字符串，Number 得到 12；有限检查通过，加 2 得到 14。第二条转换得到 NaN，有限检查返回 false。",
      "错误示例：只用 Number(\"\") 得到 0，把缺失当成有效数量。正确：先判断 trim 后的空文本，再做数值和业务范围检查。",
      "输入数量、价格或时长时，转换和校验应该集中在接收数据的第一步，计算函数只接收确认过的数字。"),
  ],
  "javascript-03": [
    section("数组的索引、长度与有序元素",
      "数组按位置保存元素，适合任务列表。相同的值可出现在多个位置；位置顺序与值是不是重复是两回事。",
      "用 [值一, 值二] 创建；arr[0] 是首项，arr.length 是项数，arr.at(-1) 从末尾数一项。普通越界读取返回 undefined。",
      `// 两次相同记录也有不同的索引
const checks = ["校验", "存储", "校验"];
console.log(checks[0], checks.at(-1), checks.length);
console.log(checks[3] === undefined);`, "校验 校验 3\ntrue",
      "首项与末项恰好都是「校验」，但数组仍有三项。最后一个合法下标为 2；读取下标 3 得到 undefined，比较返回 true。",
      "错误示例：checks[checks.length] 不是末项。正确：非空时用 checks[checks.length - 1] 或 checks.at(-1)，空数组需另行处理。",
      "按时间显示待办时使用数组；如果只关心某项是否出现过，再选择不重复的 Set。"),
    section("追加元素与保留旧列表",
      "push 会修改数组本身。若旧列表是页面上一刻的状态，常希望生成一份新数组；展开运算能把旧元素带进新容器。",
      "arr.push(值) 追加并返回新长度，不返回数组。用 [...arr, 值] 得到新数组；它复制元素位置，但不会递归复制内部对象。",
      `// 保留初始列表，再评估候选列表
const original = ["观察"];
const candidate = [...original, "记录"];
console.log(original.join("、"));
console.log(candidate.join("、"));`, "观察\n观察、记录",
      "新数组先复制原来的一项，再加「记录」，因此 candidate 有两项；original 仍只有「观察」。join 把数组项按指定分隔符拼成字串。",
      "错误示例：const next = original.push(\"记录\") 会修改 original，且 next 是数字。正确：需要无改动地追加时用 [...original, \"记录\"]。",
      "更新筛选标签的页面时保留旧数组，可方便比较前后状态或撤销；数组内若还含可变对象，要同时考虑字段是否共享。"),
    section("对象属性与安全查找",
      "对象通过名称保持一组相关字段，适合表示订单或库存。点号适合写死的字段，括号适合程序运行时得出的字段名。",
      "obj.字段 使用固定字段；obj[key] 先计算 key 再查同名属性；值 ?? 默认值 仅在值为 null 或 undefined 时采用后项。",
      `// 库存为 0 是有效信息，不能当成缺失
const stock = { pen: 0, book: 3 };
const key = "pen";
console.log(stock[key] ?? "未登记");
console.log(stock.ruler ?? "未登记");`, "0\n未登记",
      "key 的内容是 pen，所以第一条找到数字 0；?? 不会替换 0。第二条找不到 ruler，得到 undefined，才显示「未登记」。",
      "错误示例：stock.key 查的是名字叫 key 的字段；stock[key] || 默认值 会把 0 也替换掉。正确：按需求使用括号和 ??。",
      "显示库存、次数和音量时应区别「没有这条记录」与「该字段的数值就是零」。"),
  ],
  "javascript-04": [
    section("事件目标与监听函数",
      "事件把「发生了什么」和「如何响应」分开。页面按钮可作为事件目标；本例改用 Node.js 与浏览器均有的 EventTarget，因此不依赖真实页面也能验证监听逻辑。",
      "target.addEventListener(事件名, 函数) 注册回调；target.dispatchEvent(new Event(事件名)) 同步分发此事件。传函数本身，不是在注册处调用它。",
      `// 在无 DOM 环境运行同一套监听机制
const target = new EventTarget();
function track(event) {
  console.log("收到：" + event.type);
}
target.addEventListener("ready", track);
target.dispatchEvent(new Event("ready"));`, "收到：ready",
      "注册步骤不打印；分发 ready 后，事件目标找到同名监听器。函数从 event.type 得到 ready，日志只出现一次。",
      "错误示例：addEventListener(\"ready\", track()) 会立刻调用且没把函数注册进去。正确：第二个参数直接写 track。",
      "在浏览器可把 target 换成由 document.querySelector 取到的按钮，事件名换成 click；要先检查选择器是否返回 null。"),
    section("once 只监听首次事件",
      "如果只关心第一次启动，不必写一个额外标记来阻止第二次处理。once 选项让运行环境在监听器首次调用后自动移除它。",
      "addEventListener(type, handler, { once: true }) 对这个注册项至多执行一次。",
      `// 初始化只发生一次，其余事件仍可以分发
const channel = new EventTarget();
channel.addEventListener("start", () => console.log("初始化"), { once: true });
channel.dispatchEvent(new Event("start"));
channel.dispatchEvent(new Event("start"));
console.log("结束");`, "初始化\n结束",
      "第一次分发使回调打印并自动解除；第二次没有对应监听器，因此只有分发结束后的最后一行。",
      "如果还需要响应用户之后的行为，不要设置 once；此时在界面销毁时手动解绑。",
      "引导弹窗只需第一次打开时记录曝光，用 once 可避免重复统计。"),
  ],
  "javascript-05": [
    section("同步日志与 Promise 回调的先后",
      "Promise 表示将来可获得的值。即使它已经成功，then 注册的回调也不会插在当前同步代码中间；先走完当前调用栈，再处理已排队的微任务。",
      "Promise.resolve(值) 得到已兑现的 Promise；promise.then(函数) 把函数安排为成功处理，并返回新的 Promise 供继续连接。",
      `// 给输出编号以核对执行顺序
console.log("甲：开始");
Promise.resolve("样本").then(value => console.log("丙：" + value));
console.log("乙：同步结束");`, "甲：开始\n乙：同步结束\n丙：样本",
      "第一条日志立即输出；then 只登记回调；第三句仍是同步操作先输出「乙」。当前栈清空后才从 Promise 取得「样本」并打印「丙」。",
      "错误示例：写完 then 就马上读取由回调设置的变量。正确：在 then 回调里使用结果，或把后续逻辑放在 await 后。",
      "加载一组配置时，先显示加载状态，再在结果到达后填入资料；不要假定处理器注册时资料已经准备好。"),
    section("在 await 处处理一次可预期的失败",
      "async 让函数返回 Promise，await 解开成功值，或者把拒绝变成可捕获的异常。把窄范围的异步调用放进 try，能区分本次失败和正常输出。",
      "async function 名称() 定义异步函数。try { await 任务 } catch (error) { ... } 捕获任务拒绝；new Error(说明) 保存可读原因。",
      `// 不依赖网络，主动构造失败以核对错误路径
async function loadTicket() {
  try {
    await Promise.reject(new Error("票号不存在"));
    console.log("已加载");
  } catch (error) {
    console.log(error.message);
  }
}
loadTicket();`, "票号不存在",
      "loadTicket 进入 try，await 得到拒绝；不会执行「已加载」，而会进入 catch，把 Error 上的 message 打印出来。",
      "错误示例：在 try 里调用返回拒绝的 Promise 却没有 await。正确：等待它，或者给 Promise 接上 catch 处理。",
      "当服务器未找到某个订单时，界面应提示原因，而不是继续把未获取到的订单当成成功数据使用。"),
    section("独立任务并行等待",
      "前一步结果不是下一步输入时，可先启动多个任务再统一等待。Promise.all 的结果顺序按传入顺序排列，不按完成时间排列。",
      "Promise.all([任务一, 任务二]) 在全部成功后提供值数组；任一任务拒绝则整体拒绝。数组解构可分别给每个结果命名。",
      `// 资料和配额互相独立
async function loadPanel() {
  const profile = Promise.resolve("访客");
  const quota = Promise.resolve(5);
  const [name, remaining] = await Promise.all([profile, quota]);
  console.log(name, remaining);
}
loadPanel();`, "访客 5",
      "两个任务先建立；all 收集按位置排列的 [\"访客\", 5]。第一个位置进入 name，第二个进入 remaining，最终一次输出两项。",
      "错误示例：第二个请求需要第一个返回的 ID 却依旧并行。正确：存在数据依赖时先 await 第一个；独立时才用 Promise.all。",
      "加载个人资料和使用配额时可并行；先拿订单再查其收件地址时，应该按依赖先后读取。"),
  ],
  "javascript-06": [
    section("解构时给字段指定本地名字",
      "解构从对象挑选字段。外部字段名不够清楚时，可以保留原数据结构，同时给当前函数里的变量一个更合适的名字。",
      "const { 字段: 本地名 } = 对象。冒号左边用于在对象中读数据，右边才是本地变量。",
      `// 接口以 locale 保存设置，当前模块叫它 language
const settings = { locale: "zh-CN" };
const { locale: language } = settings;
console.log(language);`, "zh-CN",
      "从 settings.locale 读取文本，把它放入名为 language 的新绑定，原对象的键名不变。",
      "冒号左右不能互换。若写 { language: locale }，会读不存在的 settings.language。",
      "对接字段命名不同的模块时，可在读取处明确转换，而不必修改接口数据。"),
    section("用命名导出组织可复用规则",
      "模块让每段代码维护自己的作用域，仅公开调用者需要的成员。这里用内存数据链接表示一个独立模块，以单文件在本站的 Node.js 环境运行；通常的项目会放成单独的 .js 或 .mjs 文件。",
      "模块中的 export const 名称 = 值 公开成员；import(路径) 得到含导出成员的 Promise。真实项目可用 import { 名称 } from \"./文件.mjs\" 静态导入。",
      `// 把独立的规则模块放在内存中，不发网络请求
const source = "export const unit = 6; export function total(n) { return unit * n; }";
async function main() {
  const rules = await import("data:text/javascript," + encodeURIComponent(source));
  console.log(rules.total(3));
}
main();`, "18",
      "编码后的文本被 Node.js 当作单独模块。导入完成得到命名空间，可访问公开的 total；把 3 传进去，模块内单位数 6 乘 3 得到 18。",
      "错误示例：导入未 export 的名称。正确：检查导出是否命名、导入拼写是否一致；真实文件用符合模块模式的路径与后缀。",
      "把计算规则从入口脚本独立出去后，可以在业务页面和测试里导入同一份规则，避免维护两个版本。"),
  ],
  "javascript-07": [
    section("小函数与可重复的边界检查",
      "可测试的计算函数只依赖传给它的输入，不需要页面、网络和当前时间。对同一个输入两次得同一个输出，可以单独查清业务规则。",
      "function 名称(参数) { return 结果; } 返回可测试的值。用 === 比较预期与实际，不一致时 throw new Error(说明) 让失败可见。",
      `// 运费只依赖金额，测试刚好达到免运费的边界
function shipping(amount) {
  return amount >= 80 ? 0 : 8;
}
if (shipping(79) !== 8 || shipping(80) !== 0) {
  throw new Error("免运费边界不正确");
}
console.log("两项通过");`, "两项通过",
      "79 不到免运费线返回 8，80 恰好达线返回 0。两个预期都满足，if 不进入错误分支，才打印「两项通过」。",
      "错误示例：只测 100 等典型数值，发现不了把 >= 写成 > 的问题。正确：同时测阈值本身和阈值旁边的合法数字。",
      "维护优惠、权限等规则时，先用不依赖界面的测试验证分界条件，再把函数接入页面。"),
    section("验证外部数据后再进入业务",
      "界面输入、配置文件和接口响应都可能缺字段或类型不符。将「判断是否合法」放在入口，内部函数便能专注正常的计算。",
      "Number.isInteger(值) 判断输入是不是整数；&& 在左侧为假时不再计算右侧。配合范围比较可表达一个完整输入契约。",
      `// 座位编号必须是 1 至 30 的整数
function validSeat(value) {
  return Number.isInteger(value) && value >= 1 && value <= 30;
}
console.log(validSeat(30));
console.log(validSeat("30"));
console.log(validSeat(31));`, "true\nfalse\nfalse",
      "30 既是整数也在范围里，返回 true；字符串在整数检查处终止；31 虽为整数，但最后一个范围条件不满足。",
      "错误示例：只写 value <= 30 会接受一些非整数文本和负数。正确：先确认类型，再检查业务范围的两端。",
      "预约系统由入口校验挡住无效编号；如果允许文本，应提前明确转换规则并同样检查结果。"),
  ],
  "javascript-08": [
    section("分支顺序与互斥区间",
      "if 链从上到下找首个为真的条件，一旦找到就不会再查后续的 else if。宽范围和窄范围重叠时，先写较具体的规则。",
      "if (条件一) { ... } else if (条件二) { ... } else { ... }。条件可由 >= 等比较表达式产生，最后的 else 不带条件。",
      `// 先判断最高档，再判断普通达标
function grade(score) {
  if (score >= 90) return "优秀";
  if (score >= 60) return "达标";
  return "继续练习";
}
console.log(grade(90));
console.log(grade(59));`, "优秀\n继续练习",
      "90 先命中严格条件，return 立即结束函数。59 两次都不满足，落到最后的默认返回；两个条件如同按顺序检查的门槛。",
      "错误示例：先判断 score >= 60，95 也会落入普通档。正确：重叠条件按从严到宽排列，并用阈值做测试。",
      "分档计价、成绩评级、告警等级都适合先写出各自的边界，再按确定的优先顺序转成代码。"),
    section("用 for…of 逐项读取数组元素",
      "当前任务只关心每项内容而不需要其位置时，可用 for…of 直接取值，不必手动维护下标。",
      "for (const item of iterable) { ... } 对每个值执行一次。for…in 遍历的是属性键，不是数组的值。",
      `// 依次读取数组里的路线名称
const route = ["水房", "书桌", "门口"];
for (const name of route) console.log("经过：" + name);`, "经过：水房\n经过：书桌\n经过：门口",
      "循环每次把对应元素交给本轮的 name，从数组头到尾完成三轮。",
      "若只需值，不要误用 for…in 读取键；普通对象若没有迭代协议也不能直接传给 for…of。",
      "逐条发送提醒、显示站名或输出清单时，从有序的数组里直接拿值。"),
  ],
  "javascript-09": [
    section("自有属性与原型查找",
      "对象找不到自有属性时，可以沿原型链查找共享属性。两个对象即使读到相同值，也可能分别来自自己或原型。",
      "Object.create(原型) 建立一个新对象；Object.hasOwn(对象, 键) 只查对象自身；用 obj.键 查找时允许向原型继续查。",
      `// 两个记录共享任务类型，但各自保存标题
const defaults = { type: "巡检" };
const task = Object.create(defaults);
task.title = "门锁";
console.log(task.type, Object.hasOwn(task, "type"));
console.log(task.title, Object.hasOwn(task, "title"));`, "巡检 false\n门锁 true",
      "task 自己只有 title；读取 type 向原型找到「巡检」，但 hasOwn 为 false。title 直接从 task 一层找到，判定为 true。",
      "错误示例：用 obj.type !== undefined 判断字段是否自己持有。正确：业务需要自有字段时用 Object.hasOwn。",
      "表单检查是否确实填写了某属性与读取默认值是不同问题，两者不可用同一个判断代替。"),
    section("类创建各自状态的方法",
      "class 将创建对象的规则与实例共享的方法放到一个定义中。constructor 每次创建对象都执行，this 引用正在构造或操作的实例。",
      "class 名称 { constructor(参数) { this.字段 = 参数; } 方法() { ... } }；用 new 名称(参数) 获得独立实例。",
      `// 两个计数器互不共享状态
class Counter {
  constructor(start) { this.value = start; }
  addOne() { this.value += 1; }
}
const a = new Counter(2);
const b = new Counter(8);
a.addOne();
console.log(a.value, b.value);`, "3 8",
      "第一次构造把 2 保存到 a，第二次把 8 保存到 b；以 a.addOne() 形式调用时 this 为 a，所以只有 a 的计数增加。",
      "错误示例：把 const f = a.addOne 拿出来后直接调用，原来接收者 a 不再自动传入。正确：用 a.addOne() 或明确绑定 a。",
      "多张卡片各维护一份独立状态，但共享行为时，类可以让构造参数和实例方法易于查找。"),
  ],
  "javascript-10": [
    section("把输入错误报告给调用者",
      "函数遇到违反约定的输入，不应默默返回一个会污染后续计算的值。抛出带原因的错误，调用者可以给用户提示或终止这一小步。",
      "throw new Error(说明) 中断当前路径；try { ... } catch (error) { ... } 捕获异常。return 只正常交付值，语义不同。",
      `// 不让负数或小数进入计价逻辑
function parcelFee(count) {
  if (!Number.isInteger(count) || count < 0) throw new Error("件数必须是非负整数");
  return count * 4;
}
console.log(parcelFee(2));
try {
  console.log(parcelFee(-1));
} catch (error) {
  console.log(error.message);
}`, "8\n件数必须是非负整数",
      "2 通过约束，正常返回 8；-1 触发 throw，此次 console.log 的参数来不及算完，执行流跳进 catch 只打印原因。",
      "错误示例：接受 -1 后计算得到负运费。正确：先验证参数范围，错误返回与合法的 0 件费用不要混为一谈。",
      "费用、库存和工时计算应在边界明确拒绝不合理输入，避免错误结果被保存到后面的数据记录。"),
    section("证明清理逻辑始终执行",
      "finally 是离开 try 之前的清理位置：正常、异常甚至 try 中提前返回时都适用。清理与返回结果分开，可避免遗漏。",
      "try { ... } finally { ... } 可只负责清理并保留异常传播。finally 中不要再返回一个值，以免覆盖 try 原本的返回。",
      `// 模拟任务无论结果如何都要关闭记录
function finishTask() {
  try {
    console.log("处理任务");
    return "结果已返回";
  } finally {
    console.log("关闭记录");
  }
}
console.log(finishTask());`, "处理任务\n关闭记录\n结果已返回",
      "try 先打印并计算返回值；函数在真正交出这个值之前执行 finally，所以先写「关闭记录」，外层最后才收到返回值。",
      "错误示例：在 finally 写 return \"清理完成\"，会覆盖业务返回，甚至掩盖已抛出的异常。正确：finally 只清理。",
      "无论请求是否成功，都要解除加载状态、关闭资源或恢复控件时，把复位操作放在 finally。"),
  ],
  "javascript-11": [
    section("Map 的键和值分开管理",
      "Map 以键定位值，重复设置同一键会替换原值。别用读出来的值猜键是否存在，因为存进去的值也可能是 0 或 undefined。",
      "new Map() 建表；map.set(键, 值) 写入，get(键) 读取，has(键) 判断是否登记，size 计算键数。",
      `// 把同一站点的旧计数更新为新计数
const visits = new Map();
visits.set("西站", 0);
console.log(visits.has("西站"), visits.get("西站"));
visits.set("西站", 2);
console.log(visits.size, visits.get("西站"));`, "true 0\n1 2",
      "第一次存的值是 0，键仍明确存在。再次 set 西站不会增加新的键，size 仍是 1，但取值变成 2。",
      "错误示例：if (visits.get(\"西站\")) 判断已经记录会把 0 当缺失。正确：用 has 做存在判断，用 get 读取内容。",
      "统计站点数、文件类型次数或用户设置时，映射可以同时记录条目是否存在及它的实际值。"),
    section("Set 去重与首次出现顺序",
      "Set 保存唯一成员。相同字符串再次加入时不会多出一项，遍历按插入顺序。对象则按引用识别，结构相同不等于同一个对象。",
      "new Set(可迭代对象) 初始去重；Array.from(set) 转成按插入顺序排列的数组。",
      `// 保留第一次出现的标签
const tags = new Set(["备份", "归档", "备份"]);
console.log(Array.from(tags).join("、"));`, "备份、归档",
      "第二个「备份」被视为相同成员，集合顺序仍是「备份」「归档」。",
      "错误示例：用 set[0] 访问首项；Set 没有数组下标。正确：用 for…of 遍历，或转换成数组后按下标读取。",
      "从多条记录提取可选类别时，Set 去除重复标签又可保留第一次出现的展示顺序。"),
  ],
  "javascript-12": [
    section("JSON.stringify 将值编码为文本",
      "发送或存储普通数据时，可以把对象转换为 JSON。生成的是一段文本；源对象的字段类型没有随之改变。",
      "JSON.stringify(值) 生成 JSON 文本。普通 JSON 属性名及字符串内容使用双引号；JSON 本身不支持注释。",
      `// 把读书进度写成可存储的文本
const snapshot = { page: 7, finished: false };
const text = JSON.stringify(snapshot);
console.log(typeof text);
console.log(text);`, 'string\n{"page":7,"finished":false}',
      "snapshot 是对象；text 是字符串，内容中的 7 与 false 分别用 JSON 数字和布尔记号表示。",
      "把普通对象传给接收文本的接口，不会自动得到这段 JSON；应先确认接口需求，再主动编码。",
      "将设置保存到只接受字符串的存储时，用 JSON 编码保留字段和值。"),
    section("捕获格式不合法的 JSON 文本",
      "解析器先检查传入的文本是不是合法 JSON。若语法有误，会抛出错误；此时还不存在可验证的字段。",
      "try { JSON.parse(text) } catch (error) { ... }。无效 JSON 语法会抛出 SyntaxError。",
      `// JSON 的属性名必须有双引号
const text = "{page:5}";
try {
  JSON.parse(text);
  console.log("格式正确");
} catch (error) {
  if (!(error instanceof SyntaxError)) throw error;
  console.log("格式错误");
}
`, "格式错误",
      "page 未加双引号，解析在构造结果之前被拒绝。错误类别是 SyntaxError，所以代码只打印自定义提示。",
      "不要把 JavaScript 对象字面量直接当成 JSON：未加引号的键、单引号字符串、尾逗号都不是合法 JSON 写法。",
      "配置文件无法解码时，提示使用者检查文本格式，而不是报成某个字段的业务值不合法。"),
  ],
};
