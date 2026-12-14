import { micro, type FineLessons } from "./types";

function program(body: string, declarations = ""): string {
  return (declarations ? declarations + "\n\n" : "") + "fun main() {\n" +
    body.split("\n").map((line) => line ? "    " + line : "").join("\n") + "\n}";
}

export const kotlinFine: FineLessons = {
  "kotlin-01": {
    practice: [
      ["交换原示例两条输出语句的顺序，再在末尾输出「检查结束」。", "三行依次是设备就绪、检查开始、检查结束。"],
      ["只把第一个 print 换成 println，看看标签和值是否还在同一行。", "三行依次是货位：、C3、记录完成。"],
    ],
    more: [
      micro("从入口参数读取启动选项", "启动程序时可以附加参数。没有参数时应准备默认值，而不是直接取首项。",
        "fun main(args: Array<String>)；args.size 是参数个数；只有至少一项时，args[0] 才有效。",
        `fun main(args: Array<String>) {
    // 没有启动参数时采用默认模式。
    if (args.size == 0) {
        println("普通模式")
    } else {
        println(args[0])
    }
}`, "普通模式",
        "没传参数时数组长度为 0，执行第一个分支；有参数时才读取第一个。",
        "用命令行给程序传一个参数 quick；没有命令行可在函数开头声明 val options = arrayOf(\"quick\")，把函数体读取的 args 换成 options。", "只输出 quick。"),
      micro("用字符串模板放入变量和计算结果", "模板把变量或运算结果放进句子。单个名称可省大括号，复杂表达式需要明确边界。",
        "双引号中用 $name 读取变量；美元符号后接大括号则先计算括号内的表达式。",
        program(`// 将现有变量和计算后的值打印在同一行。
val shelf = "C3"
val boxes = 2
println("货位：$shelf，合计：\${boxes + 1}")`), "货位：C3，合计：3",
        "$shelf 得到 C3；大括号内先算 2 + 1，再把 3 接入字符串。大括号不显示在输出中。",
        "保持货位不变，把 boxes 改为 4，把括号内的计算改为 boxes * 2。", "输出「货位：C3，合计：8」。"),
      micro("使用转义打印引号和路径", "双引号标记字符串边界。想在文本里显示引号或反斜线，要在源码里用转义。",
        "普通双引号字符串中，\\\" 表示双引号，\\\\ 表示反斜线，\\n 表示换行。",
        program(String.raw`// 字符串内的引号和反斜线不是源码的边界。
println("目录：\"data\\logs\"\n检查完成")`), "目录：\"data\\logs\"\n检查完成",
        "反斜线让引号成为文本，成对的反斜线合成一个；打印到 \\n 时开始下一行。",
        "把目录改为 data 下的 reports，并用第二个 \\n 在最后追加「归档完成」。", "输出三行：目录：\"data\\reports\"、检查完成、归档完成。"),
      micro("print 保留同一行", "连续调用 print 时，输出会接在上一段后面。只想最后结束一行，可以调用空参数的 println。",
        "print(value) 写一段；println() 单独补换行。",
        program(`// 先拼接一整行，再明确结束。
print("仓位")
print("A2")
println()`), "仓位A2",
        "前两次调用没有插入空格或换行；第三次只结束这一行。",
        "在两次 print 之间加入 print(\":\")。", "只输出一行仓位:A2。"),
    ],
  },
  "kotlin-02": {
    practice: [
      ["保持 limit 和 items 的初始值，将 current 的初始值改为 1；运行后另加一行 items = mutableListOf(9)，观察编译反馈。", "两行是 3 和 [1, 2]。给 val 重新赋值会编译失败，但 add 可以修改列表内容。"],
      ["把 quantity 改为 13，保留 size 为 4，用两种原写法计算。", "整数除法是 3；先把 quantity 转成小数得到 3.25。"],
      ["保持顶层常量不变，令 packed = 6。", "输出 0，这一箱恰好装满。"],
    ],
    more: [
      micro("用 Long 保存较大的整数", "Int 与 Long 能存的整数范围不同。已经保存为 Int 的变量不能隐式赋给 Long，应显式转换。",
        "较长整数的字面量可写 4L；从 Int 转为 Long 用 x.toLong()。",
        program(`// 小整数先保存成 Int，再显式转成 Long 运算。
val days = 4
val bytes = 3_000_000_000L
val total: Long = days.toLong() * bytes
println(total)`), "12000000000",
        "下划线只分组。后缀 L 明确 bytes 是 Long；计算结果按 Long 保存，不受 Int 的范围限制。",
        "改为每天 2_500_000_000 字节、记录 5 天，保留 Long 运算。", "输出 12500000000。"),
      micro("区分 Char 和 String", "Char 是一个 UTF-16 代码单元；String 保存文本序列，即使其中只有一个字母也不是 Char。",
        "单引号 'A' 表示 Char，双引号 \"A\" 表示 String；单字符可用 toString() 转成字符串。",
        program(`// 先比较第一个 Char，再比较整个 String。
val initial: Char = 'K'
val word: String = "Kotlin"
println(word[0] == initial)
println(word == initial.toString())`), "true\nfalse",
        "word[0] 是 K，可与另一 Char 比较。initial 转成字符串后也只有 K，和完整单词 Kotlin 不相等。",
        "把 word 改为 \"K\"，再改为 \"k\"，两次验证首字符和完整文本。", "第一次 true、true；第二次 false、false。"),
      micro("用余数判断是否需要额外一个箱子", "整除给出装满的箱数，余数表示未装箱的件数。余数为零时不应多算一个箱子。",
        "对非负整数，pieces / size 得到满箱数，pieces % size 得到余数；size 必须大于 0。",
        program(`// 有剩余件才额外增加一个箱子。
val pieces = 14
val size = 6
val rest = pieces % size
println(rest)
println(pieces / size + if (rest > 0) 1 else 0)`), "2\n3",
        "14 除以 6 得到 2 箱、余 2 件；条件为真时加 1，因此需要 3 个箱子。",
        "分别把 pieces 改成 12 与 0，保留每箱 6 件。", "12 件输出 0、2；0 件输出 0、0。"),
      micro("var 可以更新同一个计数槽", "运行中需要改变数量时，使用 var。每次赋值改的是变量当前保存的值，不会让先前保存的基本值跟着变。",
        "var n = 2；val before = n；n += 3 是 n = n + 3 的简写。",
        program(`// 保存初始数量后再补货。
var stock = 2
val before = stock
stock += 3
println(before)
println(stock)`), "2\n5",
        "before 保存赋值时的整数 2；stock 经过一次更新变为 5。",
        "增加一行 stock -= 1，在打印前执行。", "before 仍为 2，stock 变成 4。"),
      micro("先转成 Double，再计算平均量", "除法两边至少有一个 Double 时，结果会保留小数。整数除完才转类型，已经丢掉的部分无法恢复。",
        "total.toDouble() / count；不要把转换放在 (total / count) 之后。",
        program(`// 四人平均分配二十一分钟的备份时间（单位：分钟）。
val total = 21
val people = 4
val perPerson = total.toDouble() / people
println(perPerson)`), "5.25",
        "21 先变成 21.0，随后除以 4 得 5.25。这里人数大于零。",
        "把人数改为 8，再试只对整个商调用 toDouble()。", "先转换得到 2.625；先整除得到 2.0。"),
    ],
  },
  "kotlin-03": {
    practice: [
      ["把 remaining 改为 1，再改为 0，检查边界两侧。", "1 输出可领取；0 输出已领完。"],
      ["不改分支，分别传入 59、60、100。", "三次依次是需复习、及格、满分。"],
      ["将循环改成 0 until 5，把 continue 跳过的编号改为 2。", "每行一个数字，依次是 0、1、3、4。"],
    ],
    more: [
      micro("用 downTo 倒序并指定步长", "倒序遍历不必手动减一。没有恰好到达的下界不会被访问。",
        "for (n in 8 downTo 3 step 2) 访问 8、6、4；step 必须为正数，方向由 downTo 决定。",
        program(`// 从后向前巡检，每次跳过一个编号。
for (slot in 8 downTo 3 step 2) {
    println(slot)
}`), "8\n6\n4",
        "从 8 开始每次减 2。4 再减 2 会低于下界 3，所以不会打印 3 或 2。",
        "把循环改成从 9 到 2 倒数，每次减 3。", "三行依次是 9、6、3。"),
      micro("while 和 do-while 的首次检查时机", "while 先判断再做；do-while 先做一次再判断。初始条件已经不成立时，两者的执行次数不同。",
        "while (条件) { 动作 }；do { 动作 } while (条件)。循环体应让退出条件有机会成立。",
        program(`// 没有待办时，两个循环产生不同的首次结果。
var pending = 0
while (pending > 0) {
    println("处理")
    pending--
}
do {
    println("检查待办")
    pending--
} while (pending > 0)`), "检查待办",
        "while 检查到 0 就跳过；do-while 打印一次，随后判断 -1 > 0 为假并结束。",
        "把 pending 改为 2，并在两种循环之间重置为 2。", "依次输出处理、处理、检查待办、检查待办。"),
      micro("用标签 break 离开双层循环", "在二维表里寻找第一个匹配，如果只 break 内层循环，外层还会继续。给外层命名，才能停止整个搜索。",
        "循环前加 search@，在内部使用 break@search。普通 break 只终止最近的一层。",
        program(`// 命中后不再浏览后续行。
search@ for (row in 1..3) {
    for (column in 1..3) {
        println("$row,$column")
        if (row == 2 && column == 1) break@search
    }
}`), "1,1\n1,2\n1,3\n2,1",
        "第一行遍历三列。第二行第一列匹配后跳出外层，不再打印其他列或第三行。",
        "把停止坐标改为第 1 行第 2 列。", "只打印 1,1 和 1,2 两行。"),
      micro("until 产生不含末端的编号", "从零开始遍历长度为 n 的数组时，n 不是合法下标。从 0 到 n 之前刚好对应 n 个位置。",
        "for (index in 0 until n)；n 为 0 时范围为空。",
        program(`// 三个柜位的编号从零起。
val count = 3
for (index in 0 until count) {
    println(index)
}`), "0\n1\n2",
        "循环消费 0、1、2，不检查不存在的柜位 3。",
        "把 count 变成 1，再变成 0。", "先只输出 0；后一种情况下没有循环输出。"),
      micro("continue 只跳过当前这次处理", "扫描一组记录，有无效项不意味着后续记录也无效。让 continue 跳过当次之后的代码，下一项仍会被检查。",
        "if (值不合格) continue 放在需要跳过的语句之前。",
        program(`// 保留有效水量，负数是坏记录。
for (reading in listOf(6, -1, 8)) {
    if (reading < 0) continue
    println(reading)
}`), "6\n8",
        "第二项未输出；循环接着检查第三项 8。",
        "只把 continue 改成 break。", "只输出 6，说明 break 会退出整个循环。"),
    ],
  },
  "kotlin-04": {
    practice: [
      ["用 area 计算长 2、宽 7 的面积，再计算长 0、宽 7 的面积。", "依次输出 14 和 0。"],
      ["改为给 3 个单位计费，并用命名参数把显式价格 450 写在 units = 3 前。", "使用默认价格得到 900；指定价格得到 1350。"],
    ],
    more: [
      micro("区分函数返回值与 Unit", "计算与打印不是一件事。调用者可以继续使用返回值；只需要打印的函数不必返回一个数字。",
        "fun twice(n: Int): Int = n * 2 用表达式的值作为结果；fun report(value: Int): Unit { println(value) } 声明不返回有用数值的动作。",
        program(`// 先保存计算结果，之后安排输出。
val result = twice(4)
report(result + 1)`, `fun twice(n: Int): Int = n * 2

fun report(value: Int): Unit {
    println("结果：$value")
}`), "结果：9",
        "twice 返回 8，不打印。主函数给结果加 1，把 9 交给 report，report 才负责输出。",
        "让 twice 接收 6，将 report 的参数改为 result - 2。", "只打印「结果：10」。"),
      micro("用 vararg 接收任意个参数", "使用可变参数时，调用者可以给出任意个同类数据。已有数组要用展开符传给它。",
        "fun total(vararg values: Int): Int；现成 IntArray 用 total(*values) 展开。",
        program(`// 比较普通实参、已有数组和没有实参三种调用。
val data = intArrayOf(4, 5)
println(total(1, 2, 3))
println(total(*data))
println(total())`, `fun total(vararg values: Int): Int {
    var result = 0
    for (n in values) result += n
    return result
}`), "6\n9\n0",
        "展开 data 相当于传入 4、5；无实参时循环体不执行，所以保留初始值 0。",
        "把数组改为 5、-5、2，并把第一处调用改成只传 7。", "依次输出 7、2、0。"),
      micro("局部函数可以读取外层数据", "同一函数内反复用到的小操作可写成局部函数。它能访问外层变量，但名称不暴露给外部。",
        "在外层函数的大括号中写 fun label(id: Int)；可以在其内部引用外层作用域的变量。",
        program(`// 给不同编号加上同一个货区前缀。
val zone = "R"
fun label(id: Int): String = "$zone-$id"
println(label(2))
println(label(5))`), "R-2\nR-5",
        "label 每次获得不同的 id，读取的仍是同一个 zone。不必在每次调用时重传前缀。",
        "把 zone 改为 \"N\"，将两次调用的编号改为 3 与 8。", "依次输出 N-3、N-8。"),
      micro("通过名称只覆盖后面的选项", "一组可选配置中，想采用前一项的默认值而只覆盖后一项时，按名称传递更明确，也避免人为填上一个容易失效的默认常量。",
        "layout(label = \"摘要\", end = \"]\")；未提供的 prefix 使用声明中的默认值。",
        program(`// 保持左侧符号，只改变结尾。
println(layout(label = "摘要", end = "]"))`, `fun layout(label: String, prefix: String = "[", end: String = ".") =
    prefix + label + end`), "[摘要]",
        "调用没有传 prefix，所以采用 [；end 显式使用右方括号。",
        "用 prefix = \"《\" 和 end = \"》\" 包住同一个标签。", "输出《摘要》。"),
    ],
  },
  "kotlin-05": {
    practice: [
      ["保留 null 调用，把另一条字符串换为 \"\"。", "两行依次是无备注和 0：空字符串仍是一个对象。"],
      ["分别给 label 传入 null、空字符串和包含空格的「 加急 」。", "三行是未填写、内容为空、加急。"],
    ],
    more: [
      micro("用 ?.let 只在有值时执行代码", "安全调用不仅能取属性，也能有条件地执行一段操作，用于数据不一定存在的场景。",
        "value?.let { name -> 基于 name 计算 }；代码块内的 name 在这里是非空值。",
        program(`// 缺失值不会进入 let 内部。
println(summary(null))
println(summary("K9"))`, `fun summary(code: String?): String =
    code?.let { found -> "已入库：$found，长度：\${found.length}" } ?: "缺少货号"`),
        "缺少货号\n已入库：K9，长度：2",
        "输入 null 时不执行 let，右侧默认值生效；有值时 found 不带问号，可直接读取 length。",
        "保留 null 调用，再分别传入空字符串和 \"A18\"。", "新增两行是「已入库：，长度：0」和「已入库：A18，长度：3」。"),
      micro("Elvis 运算符只在缺失时计算右边", "默认值有时来自一次额外操作。将它直接放在 Elvis 右侧，已有数据时就不需要再查找。",
        "present ?: fallback()；只有 present 为 null 时才调用 fallback()。",
        program(`// 第一个值存在；第二个值需查找备用数据。
val saved: String? = "本地数据"
val missing: String? = null
println(saved ?: fallback())
println(missing ?: fallback())`, `fun fallback(): String {
    println("查找备用")
    return "备用数据"
}`), "本地数据\n查找备用\n备用数据",
        "第一项直接取本地数据。第二项先执行 fallback 的日志，再由外部 println 打印它的返回值。",
        "把 saved 改成空字符串，将第一个输出改成 \"[\" + (saved ?: fallback()) + \"]\"。", "第一行是 []，随后才出现原有的查找备用和备用数据。"),
      micro("用 as? 安全检查对象类型", "某个值可能存在，却不是期待的类型。安全转换把类型不匹配转成 null，再用已有空值规则处理。",
        "value as? String；若值不是 String 或本身为 null，结果为 null，不抛 ClassCastException。",
        program(`// 第一项是数字，第二项是字符串。
println(textSize(42))
println(textSize("42"))`, `fun textSize(value: Any?): Int =
    (value as? String)?.length ?: -1`), "-1\n2",
        "整数对象不能按字符串读取，得到默认值 -1；第二项本来就是字符串，直接读取长度。",
        "追加 textSize(null) 与 textSize(\"\") 的输出。", "新增两行依次为 -1、0。"),
      micro("遇到 !!，先判断是否真的保证非空", "双叹号把非空保证交给程序员，不会自动补默认值。表单、查找等输入可能缺失时，优先使用安全调用或提前返回。",
        "value!!.length 对 null 会抛空指针异常；value?.length ?: 0 显式选择缺失时的结果。",
        program(`// 捕获异常只用来演示行为，不作为正常输入处理方案。
val missing: String? = null
println(missing?.length ?: 0)
try {
    println(missing!!.length)
} catch (error: NullPointerException) {
    println("非空断言失败")
}`), "0\n非空断言失败",
        "安全调用没有尝试读取空值的 length，而是回退 0。双叹号遇到 null 抛异常，因此第二次 println 不输出长度。",
        "把 missing 改为 \"A17\"，再改为空字符串。", "A17 输出 3、3；空字符串输出 0、0，两次都不会进入 catch。"),
      micro("只有安全调用时，缺失仍是 null", "安全调用能阻止对空引用取成员，但它不会创建默认值。保留下来的 null 可以留到更懂业务的地方再决定如何显示。",
        "val length: Int? = note?.length；note 为 null 时 length 也是 null。",
        program(`// 不给缺失的长度伪造一个 0。
val note: String? = null
val length: Int? = note?.length
println(length)`), "null",
        "接收者缺失，length 没有被读取，表达式生成 null。",
        "只把 note 改成空字符串。", "输出 0，说明零长度和缺失不是同一值。"),
      micro("isNullOrBlank 统一拒绝无意义输入", "验证必填标题时，没传、空串和只输入空白都可能不合格。此时可以主动把三种情况合并判断。",
        "String?.isNullOrBlank() 对 null、空串和全空白返回 true。",
        program(`// 按必填字段的规则逐项检查。
val samples: List<String?> = listOf(null, "", "  ", "图书")
for (title in samples) {
    println(title.isNullOrBlank())
}`), "true\ntrue\ntrue\nfalse",
        "前三项都没有可读字符；图书是有效标题。",
        "把最后一项换成 \" 图书 \"。", "最后一项仍为 false；两端有空格不等于全是空白。"),
    ],
  },
  "kotlin-06": {
    practice: [
      ["保留原列表，依次查询 getOrNull(0)、getOrNull(1)、getOrNull(3)，每次都保留缺省文本。", "三个结果依次是 A1、B2、无此记录。"],
      ["把第二次 add 的标签改成「内部」，再按原顺序打印两次追加结果和长度。", "依次为 true、true、2。"],
      ["在原序列之后再记录一次 B 和一次 C，并输出 C 的计数。", "A、B、C 各自的次数为 2、2、1。"],
    ],
    more: [
      micro("列表替换元素和追加元素不同", "set 写入已有位置，不改变长度；add 把新元素追加到末尾。给索引等于长度的位置赋值不会自动追加。",
        "list[index] = value 就是 set(index, value)；list.add(value) 追加。已有索引范围是 0 到 size - 1。",
        program(`// 更新第二项，再给列表增加一项。
val stops = mutableListOf("南门", "北门")
stops[1] = "西门"
println(stops)
stops.add("东门")
println(stops)`), "[南门, 西门]\n[南门, 西门, 东门]",
        "第二项被替换，列表仍有两项；追加后长度才变成三项，新项的位置是 2。",
        "先替换索引 0 为「前台」，再追加「后门」，初始数据保持不变。", "两行是 [前台, 北门]、[前台, 北门, 后门]。"),
      micro("删除列表元素时区分索引和值", "数字列表尤易混淆：remove(1) 删除第一个值为 1 的元素；removeAt(1) 删除索引为 1 的元素，两者范围和返回值不同。",
        "remove(value) 返回是否找到并删除；removeAt(index) 返回被删元素，索引越界会抛异常。",
        program(`// 分开操作；第一次按值，第二次按位置。
val tickets = mutableListOf(9, 1, 1, 5)
println(tickets.remove(1))
println(tickets)
println(tickets.removeAt(0))
println(tickets)`), "true\n[9, 1, 5]\n9\n[1, 5]",
        "删除值 1 只去掉第一个匹配；删除位置 0 则去掉位于开头的 9，后面的索引随即前移。",
        "把首次删除改成删除值 4，第二次改为删除索引 2。", "依次是 false、[9, 1, 1, 5]、1、[9, 1, 5]。"),
      micro("用 withIndex 同时遍历位置和值", "有时既要读一项数据又要给它编号。直接用 withIndex，不必自己管理计数变量。",
        "for ((index, value) in items.withIndex())；index 从 0 开始，给人看的编号通常加 1。",
        program(`// 标签从 1 开始，列表索引仍从 0 开始。
val rooms = listOf("阅读区", "练习区")
for ((index, room) in rooms.withIndex()) {
    println("\${index + 1}：$room")
}`), "1：阅读区\n2：练习区",
        "每次取出一对索引、元素。只给展示用的编号加 1，不改变实际索引。",
        "在末尾加入「讨论区」，编号从 10 开始。", "得到 10：阅读区、11：练习区、12：讨论区。"),
      micro("用 getOrPut 为字典缺失键建立初值", "按分类归档时，每个分类应有自己的列表。第一次遇到某一类才创建列表，后续复用同一类原有列表。",
        "map.getOrPut(key) { 新值 }；普通缺失键会写入新值，已有非空值时不调用右侧代码。",
        program(`// 不同区域存到不同的小列表。
val zones = mutableMapOf<String, MutableList<Int>>()
zones.getOrPut("A") { mutableListOf() }.add(2)
zones.getOrPut("A") { mutableListOf() }.add(5)
zones.getOrPut("B") { mutableListOf() }.add(7)
println(zones["A"])
println(zones["B"])`), "[2, 5]\n[7]",
        "A 首次创建空列表，第二次直接复用；B 创建另一条列表，所以不会混入 A 的编号。",
        "再给 B 添加 9，并打印 zones.size。", "A、B 的列表依次为 [2, 5]、[7, 9]；键的数量是 2。"),
      micro("只读列表引用不等于列表快照", "只读 List 接口禁止通过该引用修改列表；其他持有可修改引用的代码仍可能改变底层数据。有意保存当前状态时应创建快照。",
        "val view: List<String> = working 共享原列表；val snapshot = working.toList() 复制当前列表内容。",
        program(`// 对比通过只读入口看列表与保留当时的快照。
val working = mutableListOf("阅读区", "练习区")
val view: List<String> = working
val snapshot = working.toList()
working.add("讨论区")
println(view)
println(snapshot)`), "[阅读区, 练习区, 讨论区]\n[阅读区, 练习区]",
        "view 与 working 引用同一列表，追加后看到新项。snapshot 记录了复制时的两项；复制的是结构，不是对可变元素做深复制。",
        "追加之前先通过 working[0] 把第一项改成「前台」，把两行打印留在末尾。", "view 变成 [前台, 练习区, 讨论区]；snapshot 保留 [阅读区, 练习区]。"),
      micro("add 在下标处插入，不是替换", "需要把一个元素放到列表中间并保留原有项时，用双参数的 add；被插入位置的旧元素会后移。",
        "list.add(index, value) 使长度加一；index 可以等于 size，表示追加。",
        program(`// 插入临时停靠点，不丢掉原来的两站。
val stops = mutableListOf("南门", "北门")
stops.add(1, "前台")
println(stops)`), "[南门, 前台, 北门]",
        "前台成为索引 1；北门顺延到索引 2，原数据仍在。",
        "把插入下标改为 stops.size。", "输出 [南门, 北门, 前台]。"),
      micro("remove(value) 只删除第一个相等值", "目标给的是值时，应删除第一次匹配，而不是把数字误解成位置。没有匹配时列表保持原样。",
        "list.remove(value) 返回 Boolean，表示是否实际减少了一项。",
        program(`// 删除一个值为 5 的票号，即使还有重复也先保留。
val tickets = mutableListOf(9, 5, 5, 2)
val removed = tickets.remove(5)
println(removed)
println(tickets)`), "true\n[9, 5, 2]",
        "第一个 5 被删除，第二个 5 因此顺延成下标 1；remove 返回 true。",
        "把要删除的值换成 8。", "输出 false 和原始列表 [9, 5, 5, 2]。"),
      micro("removeAt(index) 返回被删除的那一项", "用户选择的是第几行而不是某个值时，按位置删除可以精确处理重复项。返回值还能用于撤销或提示。",
        "list.removeAt(index)；下标必须在 0 到 size-1。",
        program(`// 取消排在第二位的预约。
val queue = mutableListOf("甲", "乙", "甲")
val cancelled = queue.removeAt(1)
println(cancelled)
println(queue)`), "乙\n[甲, 甲]",
        "索引 1 的乙被取出，原索引 2 前移，两个甲都保留。",
        "改成删除索引 2。", "被取消的是甲，剩余列表 [甲, 乙]。"),
    ],
  },
  "kotlin-07": {
    practice: [
      ["将第二个 Parcel 的重量改为不同值；再用 first 创建一个别名并比较它们。", "不同重量的两个对象 == 和 === 均为 false；别名与原对象的两种比较均为 true。"],
      ["用 copy 同时把货位改为 B2、货号改为 RX1。", "旧货位为 A1，新货位为 B2，新货号为 RX1。"],
      ["在独立复制的 Basket 的列表加入「纸」，再分别输出原对象与独立副本的列表。", "原列表还是 [书, 笔]，独立副本是 [书, 纸]。"],
    ],
    more: [
      micro("构造参数不一定是可访问属性", "主构造器中的普通参数只在初始化时使用。写上 val 或 var，外部才可以通过对象访问对应属性。",
        "class ShelfId(prefix: String, val number: Int)；prefix 只是参数，number 是只读属性。",
        program(`// 对象只暴露已声明的编号和整理好的标签。
val shelf = ShelfId(" r ", 8)
println(shelf.number)
println(shelf.label)`, `class ShelfId(prefix: String, val number: Int) {
    val label = "\${prefix.trim()}-$number"
}`), "8\nr-8",
        "prefix 在创建 label 时去掉首尾空白，之后可读取的是 label 与 number。shelf.prefix 不存在。",
        "传入 \" B  \" 和 2；运行后再尝试访问 shelf.prefix。", "原程序输出 2、B-2；增加属性访问后编译失败。"),
      micro("数据类相等只包含主构造器属性", "自动生成的 equals 不把类体中额外声明的属性纳入比较。判断业务相等前，要明确哪些字段代表身份。",
        "data class Stamp(val code: String) { var note = \"\" }；== 自动比较 code，不比较 note。",
        program(`// 改附注不会改变这个数据类定义的相等标准。
val first = Stamp("R1")
val second = Stamp("R1")
second.note = "复核"
println(first == second)
println(first.note == second.note)`, `data class Stamp(val code: String) {
    var note: String = ""
}`), "true\nfalse",
        "两个 code 相同，所以自动生成的 equals 认为它们相等。单独比较 note 才能看到附注不同。",
        "把 second 的 code 改成 R2，并把两个 note 都设为「复核」。", "依次输出 false、true。"),
      micro("数据类按构造器顺序解构", "解构可以一次取出几个值，局部名称不影响取值顺序。若只需要某些值，用下划线略过不用的项。",
        "val (first, second) = data；顺序来自主构造器。val (_, second) = data 会跳过第一项。",
        program(`// price 来自第二个属性，不取决于变量名字。
val item = Item("卡片", 6)
val (label, price) = item
println("$label：$price")
val (_, justPrice) = item
println(justPrice)`, `data class Item(val title: String, val amount: Int)`), "卡片：6\n6",
        "第一个位置取 title，第二个位置取 amount。第二次解构忽略标题，直接得到价格。",
        "把 Item 的值改为「夹子」、4，并在解构后输出两份的总价。", "原两行变为「夹子：4」和 4；新增总价为 8。"),
      micro("同一个实例才满足引用相等", "数据类的内容比较和引用比较用途不同。引用相等检查两个变量是否指向同一个对象，适合验证别名或是否实际创建了副本。",
        "a === b 比较引用；val alias = a 不调用构造器。",
        program(`// 同一对象的别名与重新构造的对象得到不同结果。
val first = Badge("R1")
val alias = first
val another = Badge("R1")
println(first === alias)
println(first === another)`, `data class Badge(val code: String)`), "true\nfalse",
        "alias 共享同一个实例；another 调用构造器产生了另一个实例。",
        "把 another 的赋值改成 first。", "两次引用比较均为 true。"),
      micro("给可变字段明确复制一份列表", "数据类保留快照时，外层对象不同仍不够。同一份可变列表会让旧版被改动，必须有意创建新的外层容器。",
        "old.copy(items = old.items.toMutableList())；这里只复制列表结构，字符串元素不可变。",
        program(`// 旧篮子不随着新篮子的追加一起变化。
val old = Basket(mutableListOf("书"))
val next = old.copy(items = old.items.toMutableList())
next.items.add("笔")
println(old.items)
println(next.items)`, `data class Basket(val items: MutableList<String>)`), "[书]\n[书, 笔]",
        "复制后的 items 与原列表不是同一容器。追加只写入 next.items。",
        "在新列表删掉书，同时追加纸。", "旧列表仍是 [书]；新列表是 [笔, 纸]。"),
    ],
  },
  "kotlin-08": {
    practice: [
      ["另写一个 Labeler 实现，让 label 返回带字样「柜台-」的标签；再把两种实现都应用到编号 7。", "原来的货架-7 保留，第二种实现输出柜台-7。"],
      ["给同一两个 Quote 分别输入 0 和 5，保持 Standard 与 Trial 的规则。", "0 时两者都是 0；5 时标准价为 20、试用价为 5。"],
    ],
    more: [
      micro("接口可以提供默认方法", "接口承诺的是某种能力。多个实现共用的简单逻辑，可以留在接口的方法体中；各个实现仍可提供必需的属性或行为。",
        "interface ... { val name: String; fun label(): String = name }；实现者用 override val name 提供读取方式。",
        program(`// 共享标签格式，不重复写 label。
val desk = Desk("阅读区")
println(desk.label())`, `interface NamedArea {
    val name: String
    fun label(): String = "区域：$name"
}

class Desk(override val name: String) : NamedArea`), "区域：阅读区",
        "Desk 提供 name，调用的是接口中已经定义的 label。方法读取当前对象提供的 name。",
        "添加 class Lab(override val name: String) : NamedArea，创建 Lab(\"实训室\") 后调用 label。", "新增一行「区域：实训室」，不必重写 label。"),
      micro("类默认不可继承，重写要明确标记", "Kotlin 的类和方法默认不可继承或重写。基类要主动开放扩展点，子类才可以替换那部分行为。",
        "open class Parent { open fun action() ... } 允许继承与重写；class Child : Parent() { override fun action() ... } 明确重写继承的方法。",
        program(`// 变量类型是 Alert，实际创建的是 PrefixAlert。
val normal: Alert = Alert()
val prefixed: Alert = PrefixAlert()
println(normal.message())
println(prefixed.message())`, `open class Alert {
    open fun message(): String = "请核对"
}

class PrefixAlert : Alert() {
    override fun message(): String = "仓库：" + super.message()
}`), "请核对\n仓库：请核对",
        "第二个对象调用重写后的方法；super.message() 读取父类文字，子类仅添加自己的前缀。",
        "把前缀改为「前台：」，再单独尝试去掉基类方法的 open。", "前缀改动后两行是「请核对」「前台：请核对」；去掉 open 时重写不能编译。"),
      micro("用 fun interface 表达一个可替换操作", "只约定一个抽象操作的接口，可以让调用方直接传一小段计算，而不必每次写完整的实现类。",
        "fun interface PriceRule { fun total(count: Int): Int }；用 PriceRule { count -> ... } 构造。",
        program(`// 用简短的计算块提供具体规则。
val rule = PriceRule { count -> count * 6 }
println(rule.total(3))`, `fun interface PriceRule {
    fun total(count: Int): Int
}`), "18",
        "花括号内的小段代码充当 total 的实现。调用 total(3) 时，count 取 3，结果是 18。",
        "把规则改为每件 7 元再收 1 元包装费；分别计算 1 件和 4 件。", "输出 8、29。"),
      micro("用 by 将接口方法转给现有实现", "当封装对象仍要提供某个现有能力时，可以把接口实现委托给已准备好的成员。调用者仍只看到接口，不用给每个方法写转发模板。",
        "class Desk(private val target: Reader) : Reader by target；未重写的接口成员由 target 提供。",
        program(`// 调用 Desk 实例，但读取工作由 FixedReader 完成。
val entry: Reader = Desk(FixedReader("已登记"))
println(entry.read())`, `interface Reader { fun read(): String }
class FixedReader(private val text: String) : Reader {
    override fun read(): String = text
}
class Desk(private val target: Reader) : Reader by target`), "已登记",
        "Desk 没自定义 read，编译器生成对 target.read() 的转发。",
        "用 FixedReader(\"待复核\") 创建另一实例。", "该实例独立返回待复核，无须修改 Desk。"),
    ],
  },
  "kotlin-09": {
    practice: [
      ["分别传入 \"+5\"、\" 0 \"、\"2147483648\"，保留原有范围检查。", "依次归入已接受、超出范围、格式错误。第三项语法像整数，但已超出 Int 范围。"],
      ["把触发异常的输入改为 -1，合法输入改为 3。", "第一行是「数量必须为正数」；第二行是 9。"],
    ],
    more: [
      micro("让 try 与 catch 共同提供返回值", "try 可以是一条表达式。成功和失败各有一套取值方式，调用者不用拿着未赋值的临时变量。",
        "val value = try { 计算 } catch (error: 指定异常) { 回退值 }。各块最后一项是其结果。",
        program(`// 演示旧接口会抛异常：在读取边界提供回退值。
println(readCount("7"))
println(readCount("七"))`, `fun readCount(text: String): Int =
    try {
        text.toInt()
    } catch (error: NumberFormatException) {
        -1
    }`), "7\n-1",
        "第一项转换成功，返回 7。第二项抛出指定异常，catch 成为结果 -1。真实输入校验也可改用 toIntOrNull。",
        "追加输入 \"0\" 和一个空字符串。", "新增两行输出 0、-1，合法的 0 不会被当成错误。"),
      micro("用 finally 执行收尾，不替代结果", "同一任务无论成功还是捕获到错误，都可能要作记录或清理。finally 写共有的收尾，原有的计算结果仍来自 try 或 catch。",
        "try { ... } catch (error: 类型) { ... } finally { 收尾 }；finally 的普通末尾表达式不替代结果。",
        program(`// 分别运行正常和失败两条路径。
println(parse("4"))
println(parse("?"))`, `fun parse(text: String): Int =
    try {
        text.toInt()
    } catch (error: NumberFormatException) {
        -1
    } finally {
        println("读取结束")
    }`), "读取结束\n4\n读取结束\n-1",
        "函数返回前先执行 finally。所以两次都先打印读取结束，再由调用者打印 4 或 -1。",
        "把调用顺序改为先传 \"?\" 再传 \"8\"。", "四行依次是读取结束、-1、读取结束、8。"),
      micro("区分 require 的参数错误和 check 的状态错误", "调用者传错值与程序状态不正确属于不同的问题。区分异常类型，能帮助确定该改输入还是调整调用顺序。",
        "require(condition) { message } 抛 IllegalArgumentException；check(condition) { message } 抛 IllegalStateException。",
        program(`// 分开处理错误输入与未就绪状态。
try {
    start(0, true)
} catch (error: IllegalArgumentException) {
    println(error.message)
}
try {
    start(2, false)
} catch (error: IllegalStateException) {
    println(error.message)
}
start(2, true)`, `fun start(count: Int, ready: Boolean) {
    require(count > 0) { "数量必须为正" }
    check(ready) { "设备尚未就绪" }
    println("开始：$count")
}`), "数量必须为正\n设备尚未就绪\n开始：2",
        "第一项在检查数量时结束；第二项通过数量检查，却没准备好；最后一项两个条件都满足。",
        "用 start(0, false) 替代第一次调用，其余不变。", "第一行仍为数量必须为正，说明失败的第一道检查会阻止后续检查。"),
      micro("toIntOrNull 只回答能不能解析成 Int", "把文本变成整数与校验业务范围是两步。解析失败用 null 表达；能解析为 0 的输入仍得到整数 0。",
        "text.toIntOrNull() 得到 Int?，溢出或混入无效字符时返回 null。",
        program(`// 只检查解析，不套用任何数量限制。
for (text in listOf("0", "2x", "2147483648")) {
    println(text.toIntOrNull())
}`), "0\nnull\nnull",
        "第一项符合格式；第二项有非数字后缀；第三项超出 Int 能存的最大值。",
        "追加 \"-3\" 和 \"2147483647\"。", "新增两行 -3 与 2147483647，都是可解析的 Int。"),
      micro("用范围单独验证已有的整数", "拿到整数之后，再应用题目自己的限制。即使数值语法完全正确，也可能不允许登记。",
        "value in 1..4 同时包含 1 和 4。",
        program(`// 这些值已是整数，现阶段不再处理字符串。
for (count in listOf(0, 1, 4, 5)) {
    println(count in 1..4)
}`), "false\ntrue\ntrue\nfalse",
        "0 小于下界，5 大于上界；恰好等于两个边界都通过。",
        "把最后的范围改为 1 until 4。", "仅第二项通过，恰好等于 4 时也会返回 false。"),
    ],
  },
  "kotlin-10": {
    practice: [
      ["保留原两次调用，再让 convert 把 4 变成自身平方，使用 it。", "原输出 5、40；第三行输出 16。"],
      ["把原筛选阈值从 3 提高到 4，保留翻倍和求和。", "筛选只留 [4]，翻倍为 [8]，总和为 8。"],
      ["增加全为负数的列表测试，断言 qualifiedTotal(listOf(-4, -1)) 等于 0，并修改成功提示。", "四个断言通过后才能输出「四项检查通过」。"],
    ],
    more: [
      micro("用 fold 从指定初值累加", "不只是把列表数字求和，也可以在给定起始值上逐步更新。即使列表为空，也有明确的结果。",
        "items.fold(initial) { current, item -> 新的 current }；空列表直接返回 initial。",
        program(`// 初始积分 10 分，再依次计入两次变动。
println(balance(listOf(3, -2)))
println(balance(emptyList()))`, `fun balance(changes: List<Int>): Int =
    changes.fold(10) { current, change -> current + change }`), "11\n10",
        "初值 10 加 3 到 13，再减 2 到 11。第二个列表没有任何变动，仍是 10。",
        "把初始积分改为 20；第一组变动改成 -5、3、0。", "第一行 18，第二行 20。"),
      micro("用 count 计数而不是转换列表", "只关心多少项满足条件时，可以直接数数量，无须先构造筛选后的列表或者逐个改成 1、0。",
        "items.count { item -> 判断 } 返回满足条件的数量；没有匹配项返回 0。",
        program(`// 分别检查普通阈值与没有匹配的情况。
val scores = listOf(2, 4, 4, 7)
println(scores.count { it >= 4 })
println(scores.count { it > 7 })`), "3\n0",
        ">= 4 匹配两次 4 和一次 7，重复数据各计一次。> 7 排除 7 自身，因此为 0。",
        "改成分别统计大于 4 和等于 4 的数量。", "依次输出 1、2。"),
      micro("用惰性 Sequence 只读取所需元素", "当只需要第一个符合条件的结果时，惰性序列可以遇到命中就停，不必先筛完整个列表。",
        "items.asSequence().filter { ... }.firstOrNull()；filter 描述规则，firstOrNull 开始读取。",
        program(`// 用日志观察到底实际检查了几项。
val first = listOf(2, 3, 6, 8).asSequence()
    .filter { value ->
        println("检查：$value")
        value >= 5
    }
    .firstOrNull()
println("首项：$first")`), "检查：2\n检查：3\n检查：6\n首项：6",
        "firstOrNull 逐项索取结果。到 6 时就满足条件，所以不会继续检查 8；没有匹配时会得到 null。",
        "把阈值改为 8，观察读了几项。", "依次检查 2、3、6、8，最后输出「首项：8」。"),
      micro("filter 只筛选，不改写元素", "条件只回答是否保留当前元素，不提供替换值。列表会保留所有命中的原值及其相对顺序，包括重复项。",
        "items.filter { it >= 5 } 生成由合格项组成的新列表。",
        program(`// 只留下满足调度阈值的读数。
val original = listOf(4, 7, 3, 7, 5)
val kept = original.filter { it >= 5 }
println(kept)
println(original.size)`), "[7, 7, 5]\n5",
        "命中的两次 7 和一次 5 都保留；原列表没有变化。",
        "改成 it > 5。", "输出 [7, 7]，原列表长度仍为 5。"),
      micro("map 每个元素变换一次", "只需要换单位时，不要顺便筛选。map 保留元素的数量和顺序，逐项产生新值。",
        "minutes.map { it * 60 }；此处 Int 分钟转换为 Int 秒。",
        program(`// 独立验证单位换算。
val minutes = listOf(3, 0, 2)
val seconds = minutes.map { it * 60 }
println(seconds)`), "[180, 0, 120]",
        "第 2 项虽为 0，仍转换并保留在原位置。",
        "把转换改成 it * 60 + 10，表示加上固定启动耗时。", "输出 [190, 10, 130]，长度与输入一样。"),
      micro("sumOf 按某一个数值属性合计", "总量只与某个属性有关时，可直接让 sumOf 取得各项的值再求和，无须单独建立中间列表。",
        "records.sumOf { it.minutes }；空列表返回对应类型的零。",
        program(`// 两条记录只按耗时合计。
val runs = listOf(Run("预热", 3), Run("收尾", 2))
println(runs.sumOf { it.minutes })`, `data class Run(val label: String, val minutes: Int)`), "5",
        "sumOf 提取 3 和 2，总和为 5；记录名称不参与运算。",
        "把 runs 的初始化改为 emptyList<Run>()。", "没有记录时输出 0。"),
    ],
  },
};
