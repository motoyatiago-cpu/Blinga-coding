import { section, type LessonTeaching } from "./types";

// 规则依据：Kotlin 官方文档；示例针对 Kotlin/JVM 2.1.10 编写。
export const kotlinTeaching: LessonTeaching = {
  "kotlin-01": [
    section(
      "源文件、入口与 JVM",
      "Kotlin 源文件里的字符不是 JVM 直接执行的指令。面向 JVM 的 Kotlin 编译器先生成字节码；JVM 再从程序入口执行。在线实训代为完成这两步，因此点运行看到的是程序输出，不是编译命令的回显。",
      "fun main() { ... } 声明顶层入口：fun 表示函数，圆括号内可以接收参数，大括号里是依次执行的语句。使用命令行工具时可执行 kotlinc Main.kt -include-runtime -d lesson.jar，再运行 java -jar lesson.jar。",
      `fun main() {
    // 进入 main 后，检查步骤依次输出。
    println("检查开始")
    println("设备就绪")
}`,
      "检查开始\n设备就绪",
      "编译成功后启动，程序进入 main；两次 println 按源码顺序各写一行。该示例不读取输入，也不需要创建类或调用构造器。",
      "错误：把入口改为 fun start() 却未提供 main，普通应用找不到启动入口；正确：保留顶层 main()，把要启动的语句放在其中。",
      "用两条阶段输出判断代码是否已真正进入启动流程，便于辨别编译失败、启动失败与业务执行失败。",
    ),
    section(
      "用输出区分值与换行",
      "print 和 println 都将值写到标准输出，只有 println 自动结束当前行。字符串模板中的变量会在执行到那一行时求值，而不是照样打印变量名。",
      "用双引号写字符串模板，$name 插入一个变量；复杂表达式用 ${表达式}。print(值) 后不换行，println(值) 输出后换行。",
      `fun main() {
    val shelf = "C3"
    // 先写货位，再结束该行。
    print("货位：")
    println(shelf)
    println("记录完成")
}`,
      "货位：C3\n记录完成",
      "print 写入标签但不换行，println(shelf) 接着写 C3 并换行。状态文字独占第二行。",
      "错误：println(\"shelf\") 会输出字面上的 shelf；正确：要打印值用 println(shelf)，若需拼标签也可用 println(\"货位：$shelf\")。",
      "在线判题常比较精确输出，命令行工具也需要稳定的键值显示格式。",
    ),
  ],
  "kotlin-02": [
    section(
      "val、var 与集合的可变性",
      "val 保护本地变量的绑定：声明初始化后不能把另一对象或值重新赋给它。var 可以重新赋值。若 val 保存的是可修改对象的引用，并不意味着对象内部不能变化。",
      "val fixed = 5、var current = 2 都能推断 Int。val items = mutableListOf(1) 声明一个不能重新赋值的变量，但是列表可以通过 add 改内容。列表操作在集合章节细讲。",
      `fun main() {
    val limit = 5
    var current = 2
    val items = mutableListOf(1)
    // 更新进度和列表内容，不重新给 val 赋值。
    current += 1
    items.add(current)
    println(limit - current)
    println(items)
}`,
      "2\n[1, 3]",
      "current 由 2 变 3；原列表 [1] 追加 3 后变为 [1, 3]，items 仍指向原列表。上限 5 保留，剩余是 2。",
      "错误：认为 val items 可以用 items = mutableListOf(7) 替换列表；正确：需要调整同一可变列表时改元素，需要反复替换引用才用 var。",
      "区分上限等固定配置、计数等可变状态，以及业务对象内部的可变性。",
    ),
    section(
      "Int 除法与显式数值转换",
      "两个 Int 运算时，除法的结果仍是 Int，小数部分按向零截断的规则舍弃。要保留小数，应该先改变参与运算的某一个操作数的类型。",
      "quantity / size 是 Int 除法；quantity.toDouble() / size 先得到 Double，再做除法。Kotlin 的数值变量赋值不会把 Int 隐式提升为 Double。",
      `fun main() {
    val quantity = 11
    val size = 4
    // 先算整箱数，再算平均装箱比例。
    println(quantity / size)
    println(quantity.toDouble() / size)
}`,
      "2\n2.75",
      "11 除以 4 的整数结果是 2；另一条表达式先将 11 变为 11.0，所以得到带小数的 2.75。quantity 仍是原来的 Int。",
      "错误：(quantity / size).toDouble() 只会得到 2.0；正确：在除法之前就对一个操作数调用 toDouble()。",
      "计算每组平均值、进度比例或单位换算时，决定在哪一步保留小数。",
    ),
    section(
      "普通只读值与编译期常量",
      "普通 val 可以等程序运行到某步才求出初始值，不能重新赋值；const val 还要求值在编译期就已确定，并且类型和声明位置符合规则。",
      "顶层 const val MAX_PER_BOX = 6 可作为编译期常量，也可放在 object 或 companion object 中。本地变量用 val，例如 val remaining = MAX_PER_BOX - packed。",
      `const val MAX_PER_BOX = 6

fun main() {
    // 显式区分固定容量和由当前数量算出的余量。
    val packed = 2
    val remaining = MAX_PER_BOX - packed
    println(remaining)
}`,
      "4",
      "MAX_PER_BOX 在编译期是 6；packed 为 2；main 运行时计算 remaining 得 4。两者都不允许重新赋值，但 remaining 不符合本地 const 的声明位置要求。",
      "错误：在 main 内写 const val remaining = MAX_PER_BOX - packed；正确：局部计算写 val，只有编译期已知的全局规则用 const val。",
      "固定批次容量、协议标签等用常量；读取运行时配置、从状态推导的只读结果用普通 val。",
    ),
  ],
  "kotlin-03": [
    section(
      "if 是可以产生值的表达式",
      "if 既能用来决定是否执行某段代码，也能产生下一步所需的值。将两条分支的结果直接绑定到 val，可以让两个分支都必须清楚地给出答案，不必先声明一个等着赋值的 var。",
      "val label = if (条件) 真分支 else 假分支；用作表达式时需要提供 else。分支有多句时可用大括号，末尾表达式作为该分支结果。",
      `fun main() {
    val remaining = 0
    // 选择标签后，再统一输出。
    val label = if (remaining > 0) "可领取" else "已领完"
    println(label)
}`,
      "已领完",
      "remaining 等于 0，条件 remaining > 0 为 false，只求值 else 右边的字符串，将已领完绑定到 label。",
      "错误：val label = if (remaining > 0) \"可领取\" 缺少没有余量时的返回值；正确：补 else，例如 \"已领完\"。",
      "页面状态、小于库存上限时的按钮提示，可以用表达式为两条路径生成统一类型的文本。",
    ),
    section(
      "when 分类按从上到下判断",
      "条件超过两种时，when 能将不同值或范围对应的动作分开。条件重叠时只选最先匹配的分支，因此先写更精确的条件。",
      "when (score) { 100 -> ...; in 60..99 -> ...; else -> ... }。-> 右侧是分支的结果，in 检查值是否属于范围，else 接住没有匹配的情况。",
      `fun main() {
    val score = 60
    // 满分、及格、其他是互斥分类。
    val label = when (score) {
        100 -> "满分"
        in 60..99 -> "及格"
        else -> "需复习"
    }
    println(label)
}`,
      "及格",
      "score 不是 100，继续判断 60..99。两端都包含，所以 60 命中，得到及格后结束 when。",
      "错误：把条件写为 in 61..99 导致恰好 60 进入复习；正确：先确认临界值，再选择包含上界或不包含上界的范围写法。",
      "课程分档、工单状态和活动范围等多分支规则，适合逐条验证边界。",
    ),
    section(
      "for 的范围、开区间与跳过一轮",
      "for 会从可遍历对象依次取值，为每一步绑定一个循环变量。用 0 until n 生成不包含上界的编号；continue 跳过当前轮，和结束整个循环的 break 不同。",
      "for (slot in 0 until 4) 从 0、1、2、3 取值。if (slot == 1) continue 只让 1 这一轮不输出。",
      `fun main() {
    // 检查编号 0 至 3，其中 1 已核对。
    for (slot in 0 until 4) {
        if (slot == 1) continue
        println(slot)
    }
}`,
      "0\n2\n3",
      "首轮打印 0，第二轮遇到 continue 直接前进到 2，之后输出 2 和 3。编号 4 不在区间中。",
      "错误：使用 0..4 多跑一轮，或将 continue 错换成 break 导致 2、3 都不执行；正确：用 until 表达不含上界，只跳过一项时用 continue。",
      "按零起始下标遍历集合时可用 indices；扫描时跳过已处理项，不应中断剩余检查。",
    ),
  ],
  "kotlin-04": [
    section(
      "参数是输入，return 是结果",
      "函数可把独立的计算封装起来。调用时实际传入的数据会对应到参数名；计算结果通过 return 交回调用处，不必在函数内部立即显示。",
      "fun area(width: Int, height: Int): Int { ... }。冒号后的 Int 描述参数或返回值，return width * height 返回整数面积。",
      `fun area(width: Int, height: Int): Int {
    return width * height
}

fun main() {
    // 函数只负责算数，调用者选择如何使用结果。
    val result = area(3, 4)
    println(result)
}`,
      "12",
      "调用时 width 得到 3、height 得到 4；乘积 12 返回给 main，存入 result 后才由 println 打印。",
      "错误：在声明返回 Int 的大括号函数中只写 width * height；正确：写 return，或使用表达式函数 fun area(...): Int = width * height。",
      "把面积、费用或里程换算抽成可单独验证的函数，方便同一个规则在多个地方复用。",
    ),
    section(
      "默认参数与命名实参",
      "对大多数调用都相同的选项，可以在参数声明中提供默认值。通过参数名传实参可突出含义，也可以只覆盖需要变化的那一个选项。",
      "fun charge(units: Int, centsPerUnit: Int = 300) 中，第二个参数默认 300。charge(2) 不传单价；charge(units = 2, centsPerUnit = 450) 显式传两个。",
      `fun charge(units: Int, centsPerUnit: Int = 300): Int = units * centsPerUnit

fun main() {
    // 相同数量，第一笔用默认规则，第二笔按特别单价。
    println(charge(2))
    println(charge(units = 2, centsPerUnit = 450))
}`,
      "600\n900",
      "第一次保留 300 分单价，2×300 得 600；第二次通过名为 centsPerUnit 的参数传 450，得到 900。",
      "错误：把 centsPerUnit = 450 误以为修改了函数的默认值；正确：命名实参只影响本次调用，下一次未指定仍使用 300。",
      "对批量收费、重复预约、分页查询提供合理的缺省设置，同时让特殊调用写得清楚。",
    ),
  ],
  "kotlin-05": [
    section(
      "可空类型把缺失写进类型",
      "若输入字段可以缺失，就不能把它描述成一定有值的 String。String? 表示它可以是字符串也可以是 null；先判断不为空再访问属性，能够把风险在使用点附近处理。",
      "fun showLength(note: String?) 要求调用者接受可能缺失。if (note != null) 在这一分支内将稳定的 note 参数视为非空 String，可以直接访问 note.length。",
      `fun showLength(note: String?) {
    if (note != null) {
        println(note.length)
    } else {
        println("无备注")
    }
}

fun main() {
    // 一个参数真实缺失，另一个是有两个字的文本。
    showLength(null)
    showLength("已取")
}`,
      "无备注\n2",
      "第一调用让 note 为 null，走 else；第二次条件成立，在分支中读取长度 2。方法没有把不存在的数据误当作空字符串。",
      "错误：直接使用 note.length，编译器会拒绝可能为空的接收者；正确：显式判空，或在简单访问时使用 note?.length。",
      "用户可不写备注、暂时没有优惠码时，缺失应以可空类型显式表示。",
    ),
    section(
      "安全调用、缺省值和空字符串",
      "安全调用 ?. 遇到 null 时返回 null 而不访问成员；?: 只在左侧结果为 null 时提供备选值，并不会把空字符串判成缺失。",
      "note?.trim() ?: \"未填写\" 先在存在时去掉两端空白；只有 null 触发 ?:。需要区别空白文本时，另用 isEmpty() 或 isBlank()。",
      `fun label(note: String?): String {
    val clean = note?.trim() ?: return "未填写"
    return if (clean.isEmpty()) "内容为空" else clean
}

fun main() {
    // 同时测真正缺失、只包含空格和正常文字。
    println(label(null))
    println(label("   "))
    println(label("  急件  "))
}`,
      "未填写\n内容为空\n急件",
      "null 让 ?: 右侧直接返回未填写；空格字符串经 trim 成为长度 0 的文本，仍需 isEmpty 判断；第三项返回清理后的急件。",
      "错误：note!!.trim() 把空值问题推给运行时，遇到 null 就失败；正确：用安全调用，并按业务分别处理缺失与空文本。",
      "搜索条件未提交与用户主动清空输入常需要不同处理，尤其在区分默认过滤与清除过滤时。",
    ),
  ],
  "kotlin-06": [
    section(
      "List：顺序与重复项是信息",
      "列表适合需要知道先后顺序的记录，也允许相同值出现多次。listOf 创建通过 List 只读接口访问的列表；需要增删时改用 mutableListOf，不要把只读接口当成深度不可变承诺。",
      "kotlin 的 List 从下标 0 开始；list[index] 取值，size 是元素数。getOrNull(index) 在下标越界时给 null。",
      `fun main() {
    val scans = listOf("A1", "B2", "A1")
    // 第二次 A1 仍保存于下标 2。
    println(scans[2])
    println(scans.size)
    println(scans.getOrNull(3) ?: "无此记录")
}`,
      "A1\n3\n无此记录",
      "A1 在下标 0 和 2 各出现一次，元素数为 3，合法下标到 2 为止。读取 3 时 getOrNull 返回 null，于是使用缺省提示。",
      "错误：scans[scans.size] 越界；正确：末项下标为 size - 1，未知下标用 getOrNull 或先验证范围。",
      "保留有顺序的扫码历史、访问记录；如果只想知道哪些编号出现过，再转成集合。",
    ),
    section(
      "Set：检验是否已记录",
      "集合强调成员唯一。如果某次操作需要知道新值是不是第一次出现，可以让 MutableSet 的 add 返回值回答这个问题。遍历顺序取决于具体实现和创建方法，不要将任何 Set 当列表。",
      "mutableSetOf<String>() 创建可追加的字符串集合；add(值) 在发生新增时返回 true；size 返回目前唯一值的数量。",
      `fun main() {
    val visited = mutableSetOf<String>()
    // 只有首次扫码会扩展集合。
    println(visited.add("门口"))
    println(visited.add("门口"))
    println(visited.size)
}`,
      "true\nfalse\n1",
      "第一次添加门口，此前不存在，集合变大；第二次相等的值已经存在，add 返回 false。集合只有 1 项。",
      "错误：用 visited[0] 获取第一个元素，Set 没有按位置访问的常规接口；正确：用 in 检查成员，真的需要顺序和下标时用 List。",
      "对已发放名额、唯一用户标识、筛选标签去重。",
    ),
    section(
      "Map：按键读取与更新计数",
      "映射用一个键定位一个值。对计数这种场景，同一个键每出现一次都应读取旧计数再累加，而不是追加相同的键；不存在的键可以用零作为初始计数。",
      "val totals = mutableMapOf<String, Int>()；totals[key] 读取 Int?，赋值写 totals[key] = 新值。?: 0 表示没查到时以 0 起算。",
      `fun main() {
    val totals = mutableMapOf<String, Int>()
    // 循环中把每个货位的出现次数累加。
    for (shelf in listOf("A", "B", "A")) {
        totals[shelf] = (totals[shelf] ?: 0) + 1
    }
    println(totals["A"])
    println(totals["B"])
}`,
      "2\n1",
      "第一次 A 未找到，变 1；B 也从 0 到 1；再次 A 读取旧值 1 加到 2。最终从两个键分别读出 2 和 1。",
      "错误：每轮直接 totals[shelf] = 1 会覆盖之前的计数；正确：先读旧值并处理缺失后再写回。",
      "从多个签到记录统计每个场地人数，或按标签汇总操作次数。",
    ),
  ],
  "kotlin-07": [
    section(
      "数据类自动按主构造属性比较",
      "数据类常用来承载一个状态快照。默认的结构相等比较构造器中声明的属性值；两个不同实例也可能含有相同内容。",
      "data class Parcel(val label: String, val weight: Int) 定义两个属性。== 检查结构相等，=== 检查是否同一个引用。",
      `data class Parcel(val label: String, val weight: Int)

fun main() {
    val first = Parcel("K1", 300)
    val second = Parcel("K1", 300)
    // 内容相同，不代表创建的是同一个实例。
    println(first == second)
    println(first === second)
}`,
      "true\nfalse",
      "构造器调用执行两次，得到两个实例。它们的 label 和 weight 相同，== 返回 true；引用不同，所以 === 返回 false。",
      "错误：用 === 判断两次读取的记录是否同内容；正确：需要比较内容用 ==，并把希望参与比较的字段写进主构造器。",
      "对比表单内容是否修改，或比较两次库存快照是否相同。",
    ),
    section(
      "copy：替换指定字段的快照",
      "copy 会用旧对象的主构造属性作为默认参数创建新实例，可只指定要改变的字段。它不会修改原对象，也不是递归复制内部对象。",
      "data.copy(shelf = \"B2\") 中 shelf 是字段参数名，未传入的字段继续使用 data 里的值。若字段是可变对象且没有替换，它仍会被共享。",
      `data class Placement(val code: String, val shelf: String)

fun main() {
    val old = Placement("PK9", "A1")
    // 更新货位而不改动先前那份记录。
    val next = old.copy(shelf = "B2")
    println(old.shelf)
    println(next.shelf)
    println(next.code)
}`,
      "A1\nB2\nPK9",
      "old 的 shelf 没有重新赋值，仍是 A1；next 的 shelf 是 B2，code 继承旧值 PK9。三个输出让变化部分和不变部分都能验证。",
      "错误：调用 normal.copy(shelf = \"B2\") 却不使用其返回值，并期待 normal 改变；正确：把结果赋给新快照变量。",
      "保存移动物品前后的两个快照，方便撤销或检查变化。",
    ),
    section(
      "浅复制与可变列表共享",
      "当数据类属性包含可变对象时，普通 copy 只复制引用。若想隔离两个版本的列表，应在创建新版本时把列表本身也复制一份；复制元素是否也需要复制，要看元素可变性。",
      "old.copy(items = old.items.toMutableList()) 同时换用一份新的列表。toMutableList 复制外层容器；这里元素都是不可变字符串。",
      `data class Basket(val items: MutableList<String>)

fun main() {
    val old = Basket(mutableListOf("书"))
    val shallow = old.copy()
    val independent = old.copy(items = old.items.toMutableList())
    // 只通过 shallow 追加一个元素。
    shallow.items.add("笔")
    println(old.items)
    println(independent.items)
}`,
      "[书, 笔]\n[书]",
      "shallow 与 old 共享同一个列表，所以追加反映到 old；independent 在追加前就复制了外层列表，仍只有书。",
      "错误：以为数据类的 val 字段与 copy 组合等于深度不可变；正确：明确可变对象的共享策略，必要时对各层做独立复制。",
      "编辑暂存购物篮时，不应无意改到作为备份的历史版本。",
    ),
  ],
  "kotlin-08": [
    section(
      "接口描述行为，实例提供行为",
      "接口描述调用者可以期待的方法，不负责决定某种具体算法。将变量声明为接口类型，能在无需修改调用代码的情况下替换不同实现。",
      "interface Labeler { fun label(id: Int): String } 定义契约。class ShelfLabeler : Labeler 使用冒号声明实现；override 说明方法覆盖了契约。",
      `interface Labeler {
    fun label(id: Int): String
}
class ShelfLabeler : Labeler {
    override fun label(id: Int): String = "货架-" + id
}

fun main() {
    // 使用者只知道可以按编号生成标签。
    val labeler: Labeler = ShelfLabeler()
    println(labeler.label(7))
}`,
      "货架-7",
      "实例 ShelfLabeler 接收 7，按自己的规则拼接标签。main 的 labeler 声明只依赖 Labeler 的方法签名。",
      "错误：实现方法少了 override，或把 Int 参数误写为 String；正确：添加 override 并保持接口签名一致。",
      "二维码、货架和配送等不同标签格式可以共用同一个调用点，各自实现生成规则。",
    ),
    section(
      "组合让规则在对象外部替换",
      "组合是让一个对象持有另一个完成特定职责的对象。把规则作为构造参数交给服务，服务无需知道具体是哪种规则；改变规则也不必复制全部业务流程。",
      "class Quote(private val rule: FeeRule) 在构造时接收规则。服务的 total(units) 转交给 rule.fee(units)，只依赖接口。",
      `interface FeeRule {
    fun fee(units: Int): Int
}
class StandardRule : FeeRule {
    override fun fee(units: Int): Int = units * 4
}
class TrialRule : FeeRule {
    override fun fee(units: Int): Int = units
}
class Quote(private val rule: FeeRule) {
    fun total(units: Int): Int = rule.fee(units)
}

fun main() {
    // 同一种报价流程可以装配不同的收费规则。
    println(Quote(StandardRule()).total(3))
    println(Quote(TrialRule()).total(3))
}`,
      "12\n3",
      "第一份 Quote 持有正式规则，3×4 得 12。第二份持有试用规则，返回原数量 3。total 的定义没有改变。",
      "错误：把 StandardRule() 直接写死在 Quote 内，再试图外部换规则；正确：让构造器接收 FeeRule，并由调用方提供实现。",
      "把定价、审批或排序规则作为可替换的依赖，便于测试和新增业务策略。",
    ),
  ],
  "kotlin-09": [
    section(
      "先解析文本，再验证业务范围",
      "字符串像数字不代表能被转成合法整数；能转换也不代表符合业务限制。分成两步，能分别告诉用户“格式错误”和“超出范围”。",
      "text.trim().toIntOrNull() 得到 Int?；val value = ... ?: return \"格式错误\" 先处理解析失败，再用 value in 1..5 检查取值范围。",
      `fun message(text: String): String {
    val value = text.trim().toIntOrNull() ?: return "格式错误"
    return if (value in 1..5) "已接受" else "超出范围"
}

fun main() {
    // 检查三条来自文本表单的记录。
    println(message(" 3 "))
    println(message("3x"))
    println(message("10"))
}`,
      "已接受\n格式错误\n超出范围",
      "第一条去掉空白得到 3，既能转换也在 1 到 5；3x 无法转换；10 能解析为整数，但超出限制。",
      "错误：直接 text.toInt() 并假设永远成功，坏文本会抛出 NumberFormatException；正确：预期格式不合法时用 toIntOrNull，再分开处理范围。",
      "从 CSV、搜索框或外部请求读取数量时，先规范化和解析，再校验业务规则。",
    ),
    section(
      "require 与捕获的范围",
      "require 用来声明函数只接受满足条件的参数，失败时抛出 IllegalArgumentException。能复原的层级才应捕获；不应把所有异常都视作输入不合法。",
      "require(units > 0) { \"数量必须为正数\" }。第二段代码是异常消息 Lambda，只在条件不满足时求值；catch (error: IllegalArgumentException) 在调用边界抓取。",
      `fun pack(units: Int): Int {
    require(units > 0) { "数量必须为正数" }
    return units * 3
}

fun main() {
    // 错误提示只针对这个已知的输入约束。
    try {
        println(pack(0))
    } catch (error: IllegalArgumentException) {
        println(error.message)
    }
    println(pack(2))
}`,
      "数量必须为正数\n6",
      "0 先被 require 拒绝，计算没有发生，catch 输出带中文消息的异常。第二次传 2 满足约束，返回 6。",
      "错误：把 require 当作会返回 true/false 的检查；正确：预期普通输入失败就直接分支或返回错误值；违反调用契约时再使用 require。",
      "将非法评分、无效订单数量尽早挡在函数入口，让后续计算只处理明确有效的值。",
    ),
  ],
  "kotlin-10": [
    section(
      "函数类型与 Lambda 参数",
      "高阶函数把行为当作输入或输出。接收一个转换规则，比给每种计算都写一份相同遍历逻辑更有复用价值。",
      "(Int) -> Int 描述接收 Int 并返回 Int 的函数类型；{ value -> value + 1 } 声明 Lambda，箭头后最后一个表达式是结果。",
      `fun convert(input: Int, rule: (Int) -> Int): Int {
    return rule(input)
}

fun main() {
    // 同一函数以不同规则处理两次。
    println(convert(4) { value -> value + 1 })
    println(convert(4) { value -> value * 10 })
}`,
      "5\n40",
      "第一次规则接收到 4 加一得到 5，第二次接收同一个值乘十得到 40。Lambda 是最后一个参数时可写在括号外。",
      "错误：{ value -> println(value) } 只有输出动作，没有 Int 返回值；正确：规则应返回计算结果，例如 { value -> value + 1 }。",
      "根据三种展示方式复用同一数据转换过程，不用在循环里维护一串分支。",
    ),
    section(
      "筛选、转换、归约分阶段验证",
      "filter 选出符合条件的元素，map 产生对应转换值，sum 把数字汇总。初学时可暂用局部变量保存每一步的结果，容易检查哪一段出现偏差。",
      "values.filter { it >= 3 } 保留至少 3；map { it * 2 } 放大；sum() 加总，空列表求和为 0。这里的 List 扩展会按步骤生成中间集合。",
      `fun main() {
    val source = listOf(1, 4, 2, 3)
    // 逐步筛选、转换和合计，便于按阶段检查。
    val qualified = source.filter { it >= 3 }
    val doubled = qualified.map { it * 2 }
    println(qualified)
    println(doubled)
    println(doubled.sum())
}`,
      "[4, 3]\n[8, 6]\n14",
      "source 中合格值为 4 和 3，保留原相对顺序；翻倍为 8 与 6；求和为 14。源列表仍可在其他计算中复用。",
      "错误：用 map 来删除不合格项，却为其返回 0 造成结果里多出记录；正确：先 filter，再对剩余元素 map。",
      "在报表里找达标记录、换算单位、求总成本：按步骤验证比一次塞进一个表达式更清楚。",
    ),
    section(
      "用 check 建立小型可重复测试",
      "用固定输入与期望输出建立最小测试。check 的条件为 false 时会抛出 IllegalStateException 提示行为不符合预期；和可以由 JVM 配置关闭的 assert 不同，check 会执行检查。",
      "check(实际值 == 预期值) { \"失败时的中文提示\" }。为正常输入、空输入和刚好在阈值上的输入分别写一条，成功后再输出确认行。",
      `fun qualifiedTotal(values: List<Int>): Int {
    return values.filter { it >= 4 }.sum()
}

fun main() {
    // 三条断言覆盖普通、空列表和边界值。
    check(qualifiedTotal(listOf(2, 4, 7)) == 11) { "普通案例失败" }
    check(qualifiedTotal(emptyList()) == 0) { "空列表案例失败" }
    check(qualifiedTotal(listOf(4)) == 4) { "阈值案例失败" }
    println("三项检查通过")
}`,
      "三项检查通过",
      "第一条筛出 4 和 7，和为 11；第二条筛空后求和为 0；第三条验证 >= 包含 4。只有三条条件全为真，程序才输出最终确认。",
      "错误：把 >= 4 改成 > 4 后只试 7 等明显大于阈值的样本，错误易逃过检查；正确：保留等于阈值的断言与空输入检查。",
      "重构计费、筛选或分析规则前固定住几条关键行为；改动后用同一批测试重跑。",
    ),
  ],
};
