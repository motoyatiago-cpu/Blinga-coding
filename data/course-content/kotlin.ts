import type { ContentSource, LessonSeed } from "./index";

const reviewedAt = "2026-12-11";
const version = "Kotlin/JVM 2.1.10";

function source(id: string, page: string, title: string): ContentSource {
  return {
    id,
    sourceName: "Kotlin Documentation — " + title,
    sourceUrl: "https://kotlinlang.org/docs/" + page + ".html",
    sourceRevision: "官方文档检索于 " + reviewedAt + "；课程采用 Kotlin/JVM 2.1.10 支持的特性",
    license: "Apache License 2.0",
    licenseUrl: "https://github.com/JetBrains/kotlin-web-site/blob/master/LICENSE",
    usageType: "fact_reference",
    modified: false,
    modificationSummary: "只核对语言规则和标准库行为；未复制或改编文档、示例或页面结构。",
    retrievedAt: reviewedAt,
    attribution: "JetBrains and Kotlin documentation contributors",
  };
}

export const kotlinSources: ContentSource[] = [
  source("kotlin-syntax", "basic-syntax", "Basic syntax overview"),
  source("kotlin-cli", "command-line", "Command-line compiler"),
  source("kotlin-numbers", "numbers", "Numbers"),
  source("kotlin-control-flow", "control-flow", "Conditions and loops"),
  source("kotlin-functions", "functions", "Functions"),
  source("kotlin-null-safety", "null-safety", "Null safety"),
  source("kotlin-collections", "collections-overview", "Collections overview"),
  source("kotlin-data-classes", "data-classes", "Data classes"),
  source("kotlin-interfaces", "interfaces", "Interfaces"),
  source("kotlin-exceptions", "exceptions", "Exception and error handling"),
  source("kotlin-lambdas", "lambdas", "Higher-order functions and lambdas"),
];

function lesson(seed: Omit<LessonSeed, "version" | "reviewedAt">): LessonSeed {
  return { ...seed, version, reviewedAt };
}

type Exercise = [title: string, prompt: string, verification: string];

function exercises(initial: Exercise, intermediate: Exercise, challenge: Exercise) {
  return [
    { level: "初级" as const, title: initial[0], prompt: initial[1], verification: initial[2] },
    { level: "进阶" as const, title: intermediate[0], prompt: intermediate[1], verification: intermediate[2] },
    { level: "挑战" as const, title: challenge[0], prompt: challenge[1], verification: challenge[2] },
  ];
}

export const kotlinSeeds: LessonSeed[] = [
  lesson({
    id: "kotlin-01",
    topic: "JVM 与第一个程序",
    title: "从 Kotlin 源文件到 JVM 输出",
    category: "运行环境",
    desc: "从入口、编译和标准输出理解 Kotlin/JVM 程序，分清代码没有编译与程序没有按预期运行。",
    code: `fun main() {
    val station = "north"
    val packages = 3
    println("station=$station")
    println("packages=$packages")
}`,
    output: "station=north\npackages=3",
    objectives: ["说明 Kotlin 源码、编译器与 JVM 的职责", "从 main 入口逐行追踪两次输出", "根据编译消息或实际输出缩小问题范围"],
    prerequisites: ["会在实训区复制、编辑并运行一段代码；无需安装 IDE。"],
    mentalModel: "把编译器看成将源码转换为可执行形态的翻译器，JVM 是执行翻译结果的运行环境。println 则把观测值写入标准输出，判题比较的是输出文本。",
    conceptTitles: ["编译与运行", "程序入口", "字符串模板和标准输出"],
    concepts: [
      "Kotlin/JVM 编译器先检查语法与类型，再生成 JVM 字节码。安装 Kotlin 编译器和 Java 后，可把示例保存为 Main.kt，执行 kotlinc Main.kt -include-runtime -d main.jar 再执行 java -jar main.jar；网页实训会代为执行。",
      "顶层 fun main() 是示例的入口，花括号中的语句按顺序执行。声明 station 不会自动显示值，只有执行输出语句时才可见。",
      "字符串模板中的 $station 插入变量的值；println 会添加行尾。把标签写进输出便于观察，但参加自动判题时应遵守题目要求的精确格式。",
    ],
    explanation: [
      "程序进入 main 后先创建两个局部量：字符串 station 保存 north，整数 packages 保存 3。第一处模板变成 station=north 并换行，第二次才写出 packages=3。代码中变量名称和输出标签恰好相同，不过两者并无绑定：改变量名时只需同步修改模板引用，不必改标签。",
      "能编译却没有正确答案时，先比较输出格式，而不是重写业务代码。把第二个 println 换成 print，内容不变但最后的换行不同；把第一个换成 print，两条结果会粘在一行。编译失败时则应先找第一条诊断，程序此时还没执行到任何一行输出。",
    ],
    steps: ["从 fun main() 的左花括号进入代码块。", "把模板中的 $station 替换为 north 并输出第一行。", "把 $packages 替换为 3 并输出第二行。"],
    errors: ["将入口写成 fun Main()，编译后找不到需要执行的 main。", "把 packages 拼成 packageCount，模板引用了不存在的名称。", "两次调用 print，输出缺少两条记录之间的换行。"],
    fixes: ["函数名区分大小写，恢复顶层 fun main()。", "对照声明和模板中的单词，统一使用 packages。", "对每一条需要独立显示的记录调用 println。"],
    debugging: ["先只保留第一条 println 试跑，确认入口和运行环境正常。", "恢复第二条后逐行读取标准输出，空格、等号和实际换行也算内容。编译器警告属于诊断信息，不等于程序写入的标准输出。"],
    exercises: exercises(
      ["打印站点清单", "声明站点 north 和 3 件包裹，在 main 中用两个带标签的 println 输出。", "逐行得到 station=north 和 packages=3。"],
      ["固定输出结构", "将站点改为 west、包裹改为 0，增加 delivered=0 一行，通过模板输出三条记录。", "依次得到 station=west、packages=0 和 delivered=0，各占一行。"],
      ["验证换行行为", "先预测把两个 println 都换成 print 的结果，再用显式换行恢复两行。", "第一版两条记录在同一行；第二版恢复 station=north 和 packages=3 两行内容。"],
    ),
    summaryPoints: ["先编译才有可运行的 JVM 程序。", "main 负责入口，println 明确决定对外可见输出。"],
    sourceRefs: ["kotlin-syntax", "kotlin-cli"],
  }),
  lesson({
    id: "kotlin-02",
    topic: "变量与数值类型",
    title: "val、var 与不会自动补上的小数",
    category: "基础语法",
    desc: "用分装统计练习类型推断、可重新赋值、显式数值转换与整数除法。",
    code: `fun main() {
    val perTray: Int = 4
    var items = 13
    items += 2

    val fullTrays = items / perTray
    val left = items % perTray
    val exact = items.toDouble() / perTray

    println("full=$fullTrays left=$left")
    println("exact=$exact")
}`,
    output: "full=3 left=3\nexact=3.75",
    objectives: ["按是否需要重新赋值选择 val 或 var", "区分 Int 商、余数与 Double 比值", "在除法执行之前完成类型转换"],
    prerequisites: ["会在 main 内定义变量并输出值，了解除法和余数。"],
    mentalModel: "val 锁定变量的绑定，var 允许换值；数字的类型则选择计算规则。已经丢掉的小数位不能靠事后改标签找回来。",
    conceptTitles: ["绑定和类型推断", "商与余数", "显式转换"],
    concepts: [
      "var items = 13 由字面量推断为 Int，后续可以赋另一个 Int。val perTray: Int 只允许初始化一次；val 不表示引用到的任何对象都不可修改。",
      "两个 Int 相除得到向零截断的整数结果；% 返回余数。对本节的非负件数，原数量等于商乘每盘容量再加余数。",
      "在赋值或传参时不靠 Int 自动拓宽为 Double；使用 toDouble()。做小数除法时，至少一个操作数应当在除法前是浮点数。",
    ],
    explanation: [
      "items 执行 += 2 后变为 15，容量一直是 4。整数运算的结果是 3 个满盘和 3 件剩余，代回 3 × 4 + 3 可检查计算。exact 求的是同一批物品折合的盘数，左操作数先成为 Double，计算 15.0 除以 4 得到 3.75。",
      "先想清楚结果要表达满盘数还是比例，二者需要不同类型。把 exact 写成 (items / perTray).toDouble() 只能得到 3.0，因为整数除法先完成。现实数据如果允许容量为 0，要在两种除法之前明确拒绝它，不应根据 3.75 的这一组样例推断所有输入都可用。",
    ],
    steps: ["给 perTray 设固定值，给 items 累加 2。", "分别计算整数商、余数，用它们恢复总件数。", "让左操作数先转成 Double，再算并输出比值。"],
    errors: ["用 val 声明 items 又调用 +=，导致重新赋值编译失败。", "写 val exact: Double = items / perTray，右边仍是 Int。", "把 perTray 设为 0 后执行整数除法。"],
    fixes: ["只把确实要重新赋值的 items 改为 var。", "在运算前先执行 items.toDouble()，让除法产生 Double。", "明确只接受每盘容量大于 0，遇到非法容量先终止或返回错误。"],
    debugging: ["记录 items 和 perTray 的值，再检查相乘加余数是否恢复原数量。", "并排打印 items.toDouble() / perTray 与 (items / perTray).toDouble()，定位转换的时机。"],
    exercises: exercises(
      ["计算满盘和余数", "记录 13 件物品，再补入 2 件；每盘 4 件，先计算整数商和余数，再计算小数比值。", "依次输出 full=3 left=3 和 exact=3.75。"],
      ["测试恰好装满和不足一盘", "分别让总件数为 16 和 1，容量都是 4，比较两个结果的含义。", "16 件得到 full=4 left=0、exact=4.0；1 件得到 full=0 left=1、exact=0.25。"],
      ["容量边界", "在除法前检查非法容量，非正值时打印 invalid capacity 并退出。", "容量 0 只输出 invalid capacity；容量 4 保持原始两行。"],
    ),
    summaryPoints: ["优先使用 val，仅在要改变绑定时用 var。", "除法结果取决于操作数类型；需要小数时先转换。"],
    sourceRefs: ["kotlin-syntax", "kotlin-numbers"],
  }),
  lesson({
    id: "kotlin-03",
    topic: "条件与循环",
    title: "用 when 分类，用 for 处理连续编号",
    category: "流程控制",
    desc: "通过值班编号的循环理解包含边界的范围、分支顺序与可验证的特殊情况。",
    code: `fun main() {
    for (slot in 1..6) {
        val duty = when {
            slot == 6 -> "handover"
            slot % 2 == 0 -> "review"
            else -> "prepare"
        }
        println("$slot:$duty")
    }
}`,
    output: "1:prepare\n2:review\n3:prepare\n4:review\n5:prepare\n6:handover",
    objectives: ["根据起点和终点选择正确的循环范围", "解释 when 如何返回首个匹配分支的值", "用边界和重叠条件验证分支顺序"],
    prerequisites: ["理解布尔检查、整数余数以及变量初始化。"],
    mentalModel: "循环负责把编号逐个送到分类器；when 从上到下试条件，找到第一条适用规则就停止。更具体的规则应该在更宽泛的规则之前。",
    conceptTitles: ["包含终点的范围", "有顺序的分支", "表达式的返回值"],
    concepts: [
      "1..6 表示从 1 到 6，包含两端；1 until 6 不包含 6。for 每次绑定一个编号，不需要在循环体里手动加一。",
      "不带主题值的 when 使用布尔条件。6 同时满足第一个条件和偶数条件，因此条件顺序会影响它的分类。",
      "这里的 when 不是只执行动作，而是为 val duty 产生一个字符串；else 为前面没匹配的编号提供值。",
    ],
    explanation: [
      "取 slot=1：不是交接编号，也不是偶数，落到 else 得到 prepare。取 slot=2：不满足交接条件，但余数为 0，所以得到 review。走到末尾 6 时，第一条已经命中 handover，偶数条件不会再测试。输出六行，顺序与范围一致。",
      "如果把偶数分支移到第一条，1 至 5 不变，恰好只有 6 的分类错误。这个例子说明不能只测普通编号；需要特意覆盖同时满足两条规则的值。编号列表只是逐个映射时不用在外部声明可变下标；如果要跳过数据，可以用明确条件或 continue，而不是手改循环变量。",
    ],
    steps: ["枚举范围两端，确认包含 1 和 6。", "按从特殊到一般的顺序写出 when 分支。", "对普通奇数、普通偶数和重叠点分别核对 duty 的值。"],
    errors: ["写 1 until 6，误以为 6 也执行。", "把偶数分支写在交接分支之前，6 被提前分类。", "移除 else，仍试图让不穷尽的 when 提供 duty。"],
    fixes: ["需要包含终点时使用 1..6。", "优先判断 slot == 6，再判断普遍的偶数规则。", "为没有命中显式条件的值提供 else 分支。"],
    debugging: ["输出每个 slot 和 duty，先确认循环执行了几次，再检查分类。", "重点手算 slot=6；切换分支顺序后只应改变这一个点。"],
    exercises: exercises(
      ["安排六个值班时段", "遍历 1 到 6：6 为 handover，其余偶数为 review，剩下的为 prepare；每行输出编号和分类。", "依次输出 1:prepare、2:review、3:prepare、4:review、5:prepare、6:handover，各占一行。"],
      ["单独安排首个时段", "给 slot=1 新增 setup 分类，其他规则不变；再试着将循环范围改为 1..4。", "更换规则后只有第一行变为 1:setup；缩短范围后共有四行，最后一行为 4:review。"],
      ["检查无任务", "把首尾编号设为变量，允许空范围；为空时提示 no slots。", "开始 4、结束 3 时只输出 no slots；1 到 6 保持六条原结果。"],
    ),
    summaryPoints: ["循环范围决定哪些值会进入处理。", "when 的首个命中优先；用重叠输入验证分支顺序。"],
    sourceRefs: ["kotlin-control-flow"],
  }),
  lesson({
    id: "kotlin-04",
    topic: "函数与参数",
    title: "拆出可复用的计算：函数、默认参数与返回值",
    category: "代码组织",
    desc: "用一条计费规则把输入、计算和显示拆开，练习默认值、命名参数以及边界检查的位置。",
    code: `fun ticketTotal(seats: Int, centsPerSeat: Int = 650): Int {
    return seats * centsPerSeat
}

fun main() {
    val normal = ticketTotal(3)
    val featured = ticketTotal(centsPerSeat = 800, seats = 2)
    println("normal=$normal")
    println("featured=$featured")
}`,
    output: "normal=1950\nfeatured=1600",
    objectives: ["读懂函数签名中的名称、参数和返回类型", "在调用时使用默认值或显式命名参数", "区分返回结果与输出副作用"],
    prerequisites: ["会声明 Int 类型和调用 println，理解整数乘法。"],
    mentalModel: "函数把参数槽上的输入变成结果。调用者可以交给它实际值，也可以让带默认值的参数采用预设；函数不用知道结果是直接显示还是交给下一步。",
    conceptTitles: ["参数与返回类型", "默认值与命名参数", "计算与显示分离"],
    concepts: [
      "冒号后的 Int 指定参数或返回类型。return 把计算出的值交回调用者；参数在函数体内不能重新赋值。",
      "省略 centsPerSeat 才采用 650。两个参数都用名称时可以像示例一样换顺序，名称使整数值 800 和 2 的含义清楚。",
      "金额用整数分表示，示例只做小范围的整数乘法；真实计费应该限制数量和单价并考虑溢出。",
    ],
    explanation: [
      "第一次调用只传 3 个座位，单价取默认的 650 分，返回 1950。第二次虽然先写 centsPerSeat，但名称已将 800 放进单价槽、2 放进座位槽，所以返回 1600。打印发生在 main，不是 ticketTotal 的工作；单独调用函数不会产生额外一行。",
      "如果以后把总价用于累计而不是显示，函数本身不用修改。对小课堂例子可以假设输入合法；若接收真实表单，应在可信边界拒绝负数量或负单价，并根据上限选择 Long 或明确的溢出策略。默认值只帮助省略常用参数，不负责验证输入。",
    ],
    steps: ["在函数签名确定输入单位为座位数和分，输出为分。", "比较默认单价调用与按名称指定单价的调用。", "先保存返回值，再在 main 决定显示格式。"],
    errors: ["把两个 Int 参数的位置写反，编译成功但答案错误。", "把 return 写成 println，函数没有按签名返回 Int。", "把默认单价理解为固定常量，错误忽略显式传入的单价。"],
    fixes: ["对容易混淆的同类型参数使用 seats = 和 centsPerSeat =。", "在函数里 return 乘积，在调用处再用 println。", "直接使用 centsPerSeat 参数；调用未提供值时才使用默认值。"],
    debugging: ["分别检查默认值和显式价格，避免只测默认参数。", "对 0 个座位、1 个座位和多个座位列出手算结果后再比较。"],
    exercises: exercises(
      ["使用两种票价", "实现 ticketTotal，默认每座 650 分；分别计算 3 个普通座位和每座 800 分的 2 个座位。", "依次输出 normal=1950 和 featured=1600。"],
      ["自定义单价", "用命名参数算 4 个座位、每座 525 分，再用默认单价测 0 个座位。", "自定义价格得到 2100 分，交换命名参数书写顺序不变；0 个座位费用为 0。"],
      ["对非法参数做校验", "约定数量和单价不得为负，写出校验并分别检查合法/非法输入。", "0 个座位允许且结果 0；负座位数或负单价明确报错，不返回负的费用。"],
    ),
    summaryPoints: ["默认参数节省重复输入，命名参数说明值的角色。", "返回计算结果而非直接打印，更容易复用和测试。"],
    sourceRefs: ["kotlin-functions"],
  }),
  lesson({
    id: "kotlin-05",
    topic: "可空类型与空安全",
    title: "区分缺失和空字符串：Kotlin 的空安全",
    category: "类型系统",
    desc: "用取件备注区分缺失、有空白和有内容这三种情况，练习可空类型、安全调用与回退。",
    code: `fun pickupLabel(note: String?): String {
    val clean = note?.trim() ?: return "unassigned"
    return if (clean.isEmpty()) "blank" else clean
}

fun main() {
    println(pickupLabel(null))
    println(pickupLabel("   "))
    println(pickupLabel("  shelf-A  "))
}`,
    output: "unassigned\nblank\nshelf-A",
    objectives: ["区分 String 和 String? 的可表示值", "使用安全调用和 Elvis 运算符选择回退", "用 null、空白、有内容三个输入验证语义"],
    prerequisites: ["能读懂函数、return 与 if，了解字符串与空字符串。"],
    mentalModel: "可空值像一盒可能没有东西的输入，先检查盒子再加工。加工后变成空字符串，是另一种状态，不等同于盒子一开始就是空的。",
    conceptTitles: ["可空类型", "安全调用与 Elvis", "缺失和空值的意义"],
    concepts: [
      "String? 能表示 null，也能表示任意 String（包括空字符串）；String 不接受 null。对可空接收者直接调用 trim 无法通过类型检查。",
      "note?.trim() 只有在 note 非 null 时才调用 trim；?: 右边只在左边为 null 时求值。此处的 return 会退出函数，后续 clean 就是非空的 String。",
      "trim 去掉两端空白。空白文本 trim 后得到的是实际存在的空字符串，不会触发 Elvis；是否与 null 合并，应由需求决定。",
    ],
    explanation: [
      "第一条 null 不执行 trim，Elvis 右侧直接返回 unassigned，不进入 if。第二条有一个字符串，即使 trim 后为空，它也通过 Elvis 并被 isEmpty 分类为 blank。第三条去除边缘空白得到 shelf-A，直接作为结果返回。",
      "这三组输入如果都用 !!，缺失值会变成空指针异常；如果一律回退为同一个标签，又会丢失「提供了备注但内容为空」的信息。先决定用户要不要区分这两种情况，再选择何时归一化。把清洗后的值存在局部 val，也避免对同一个来源反复取值和清洗。",
    ],
    steps: ["用 String? 标明备注允许缺失。", "安全清洗备注；如果缺失就返回 unassigned。", "将清洗后的空字符串与正常文本分别分类。"],
    errors: ["对 note 调用 note.trim()，忽略它可能为 null。", "使用 note!!.trim()，空输入导致异常。", "以为 ?: 同时匹配空字符串，遗漏 blank 分支。"],
    fixes: ["使用 ?. 只在接收者不为空时调用 trim。", "用显式回退或判空代替无根据的非空断言。", "在清洗后用 isEmpty 分支表达空字符串的含义。"],
    debugging: ["测试 null、空字符串、全空白和含内容的字符串，确认各类是否该合并。", "打印时给字符串两端加边界标识，例如 [ ]，确认末尾空白有没有清洗。"],
    exercises: exercises(
      ["分类三条备注", "实现 pickupLabel，依次处理 null、三个空格和带两端空格的 shelf-A。", "依次输出 unassigned、blank、shelf-A 各一行。"],
      ["统一回退", "需求改成缺失或清洗后为空都显示 unassigned。", "null、空字符串和全空格都显示 unassigned；有内容的原样清洗。"],
      ["只清洗一次", "添加函数接收可空的货架编号，去除两端空白后，空值回退为 pending，其他值加上 shelf: 前缀。", "输入 null 和空白得 pending；输入 ' A-2 ' 得 shelf:A-2，不保留多余空格。"],
    ),
    summaryPoints: ["用类型表示缺失，用 ?. 和 ?: 明确处理缺失。", "null 与空字符串不同；只有需求要求时才合并。"],
    sourceRefs: ["kotlin-null-safety"],
  }),
  lesson({
    id: "kotlin-06",
    topic: "列表、集合与映射",
    title: "选对容器：把记录列表变成数量表",
    category: "数据组织",
    desc: "从列表中读取重复货位，使用映射累计次数并按固定顺序输出，顺带区分集合的用途。",
    code: `fun main() {
    val scans = listOf("B2", "A1", "B2", "C3", "A1")
    val counts = mutableMapOf<String, Int>()

    for (shelf in scans) {
        val previous = counts[shelf] ?: 0
        counts[shelf] = previous + 1
    }

    for (shelf in counts.keys.sorted()) {
        val count = counts[shelf]
        println("$shelf=$count")
    }
}`,
    output: "A1=2\nB2=2\nC3=1",
    objectives: ["根据顺序、去重、按键查询选择容器", "掌握读改写计数及缺失键回退", "显式排序输出而不是依赖映射迭代细节"],
    prerequisites: ["了解可空值和 ?:、for 循环、Int 加法。"],
    mentalModel: "List 是按顺序保存每次扫描的流水账，Set 只回答出现过哪些货架，Map 给每个货架维护一条计数。输入的重复正好是统计所需信息。",
    conceptTitles: ["List、Set、Map", "只读接口与可变接口", "缺失键和稳定输出"],
    concepts: [
      "List 保留顺序和重复项；Set 用于唯一元素；Map 用唯一的键查找值。把 scans 转成 Set 再统计会丢失重复扫描。",
      "listOf 提供只读 List 接口，不等于对任意底层共享对象做深度不可变保证。counts 的 val 绑定不变，但 mutableMapOf 允许更新键对应的值。",
      "查不存在的键返回 null；本例只保存非空 Int，因此可以把 null 当作尚未计数。sorted() 给输出提供明确的字典序。",
    ],
    explanation: [
      "第一次看到 B2 时找不到旧计数，previous 取 0，存回 1；遇到第二个 B2 时读到 1 并存回 2。A1 同样出现两次，而 C3 只出现一次。遍历 counts.keys.sorted() 时，访问顺序变成 A1、B2、C3，统计本身不依赖输出顺序。",
      "排序放在统计之后，排序的是不同货架编号，不用整理全部扫描记录。如果业务需要还原每条扫描的历史顺序，就仍保留 List；Map 是对它的汇总。把只读和可变容器分开也能避免一边读取历史一边改动同一份数据。",
    ],
    steps: ["保留所有重复的扫描记录，创建空的计数映射。", "逐条读取旧值，缺失时从 0 开始，再把加一结果写回。", "将键排序后按键查询计数并打印，核对计数之和。"],
    errors: ["先对 scans 去重再统计，每个计数都会变成 1。", "用 mapOf 建空表却尝试用 counts[shelf] 赋值。", "误用固定初始值 1 或漏写回去，导致首条统计偏大或不增长。"],
    fixes: ["遍历保留重复的 List，或用现成计数函数读原始记录。", "需要累加时用 mutableMapOf 建立局部可变表。", "缺失键回退到 0；把 previous + 1 明确写回同一个键。"],
    debugging: ["追踪重复键第一次和第二次出现时 previous 的值。", "最后把所有 counts.values 相加，应等于原始列表长度；空列表两边均为 0。"],
    exercises: exercises(
      ["统计五次扫描", "用映射统计 B2、A1、B2、C3、A1，并按货架编号输出。", "依次输出 A1=2、B2=2、C3=1，各占一行。"],
      ["只显示重复键", "追加 B2 与 D4，保留完整统计，但只输出至少出现两次的货架。", "只显示 A1=2、B2=3；原数据只显示 A1=2、B2=2。"],
      ["输出扫描总数", "保留逐货架统计，再打印 total= 加上计数总和。空列表使用 emptyList<String>()。", "原数据最后输出 total=5；空输入只输出 total=0。"],
    ),
    summaryPoints: ["容器的选择取决于要保留的信息和访问方式。", "读、改、写每个计数，再按明确顺序产生输出。"],
    sourceRefs: ["kotlin-collections", "kotlin-null-safety"],
  }),
  lesson({
    id: "kotlin-07",
    topic: "数据类与对象",
    title: "用数据类表达快照：构造、相等和 copy",
    category: "面向对象",
    desc: "用配送状态快照建模，区分状态变化、值相等和两个变量是否指向同一对象。",
    code: `data class Delivery(val code: String, val shelf: String)

fun main() {
    val original = Delivery(code = "P17", shelf = "A1")
    val moved = original.copy(shelf = "B2")
    val matching = Delivery(code = "P17", shelf = "B2")

    println(original)
    println(moved)
    println(moved == matching)
    println(moved === matching)
}`,
    output: "Delivery(code=P17, shelf=A1)\nDelivery(code=P17, shelf=B2)\ntrue\nfalse",
    objectives: ["用主构造参数描述值对象", "用 copy 表达局部变化并保留原快照", "比较结构相等与引用相等"],
    prerequisites: ["理解 val、命名参数、函数返回值。"],
    mentalModel: "数据类是有固定字段的记录。更新状态时可以创建一张新快照；字段写着相同内容的两张快照可以相等，但仍然是两张不同的记录。",
    conceptTitles: ["主构造器属性", "值相等与引用相等", "copy 的浅复制"],
    concepts: [
      "数据类会为主构造器里的属性提供标准的 equals、hashCode、toString 与 copy 等行为。类体里额外声明的属性不参与默认生成的这套值比较。",
      "此例的 == 比较两个 Delivery 的字段，=== 检查是否同一对象。调用构造器建立的 matching 与 copy 创建的 moved 是两个对象。",
      "copy 默认使用原对象各属性，并只替换显式指定的属性。它是浅复制：如果字段是可变列表，原对象和副本可能共享这份列表。",
    ],
    explanation: [
      "original 是 P17 在 A1 的初始快照；copy 仅替换 shelf 生成位于 B2 的 moved，原记录的 A1 不受影响。另一次构造把相同的 P17 和 B2 放进 matching，因此内容比较得 true。两个对象分别创建，引用比较得 false。",
      "数据类适合描述快照、参数和结果，因为比较时关注的是记录的值。但对象仍可能持有可变状态：如果你以后给 Delivery 加一份可变事件列表，copy 不会递归复制事件列表，直接修改可能让旧快照也变。真正需要独立快照时，应避免共享可变属性，或按业务需要显式复制。",
    ],
    steps: ["声明两个只读主构造器属性。", "生成一条新快照并打印原对象确认未被改变。", "用独立构造的 matching 对比两种相等关系。"],
    errors: ["直接给 original.shelf 赋值，属性是 val。", "用 === 判断两份快照是否内容一致。", "把参与比较的重要字段放在类体中，以为默认 equals 会包含它。"],
    fixes: ["用 copy(shelf = 新值) 建新快照。", "比较内容用 ==；仅在明确关心对象身份时使用 ===。", "需参与默认值比较的字段放进主构造器。"],
    debugging: ["在变化前后同时打印 original 和 moved，观察哪一条被改。", "创建字段相同但独立构造的对象，同时验证 == 和 ===。"],
    exercises: exercises(
      ["打印迁移前后快照", "创建 P17 在 A1 的快照，再复制一份迁到 B2；与独立创建的同值快照做两种相等比较。", "依次输出 Delivery(code=P17, shelf=A1)、Delivery(code=P17, shelf=B2)、true、false，各占一行。"],
      ["测试相等的边界", "创建与 moved 同货架但编号不同的记录；另将 original 复制到货架 C3。", "第一组 == 为 false；C3 的副本仍为 P17，且原始货架仍是 A1。"],
      ["看清浅复制", "为数据类主构造器增加可变事件列表，复制后给原列表加事件，再显式传入一份独立列表比较。", "默认副本会看见新增事件；使用 toMutableList() 建立的列表副本不增加该事件。"],
    ),
    summaryPoints: ["数据类默认按主构造器的字段做值比较。", "copy 保留未指定的字段；可变属性需注意引用共享。"],
    sourceRefs: ["kotlin-data-classes"],
  }),
  lesson({
    id: "kotlin-08",
    topic: "接口与组合",
    title: "为规则留出替换点：接口、实现和组合",
    category: "面向对象",
    desc: "让一段估价流程接收不同计费规则，在不改工作流程的情况下更换计算策略。",
    code: `interface FeeRule {
    fun fee(weightGrams: Int): Int
}

class LocalFee : FeeRule {
    override fun fee(weightGrams: Int): Int = 300
}

class ExpressFee : FeeRule {
    override fun fee(weightGrams: Int): Int = 500 + weightGrams / 10
}

fun quote(rule: FeeRule, weightGrams: Int): Int {
    return rule.fee(weightGrams)
}

fun main() {
    println(quote(LocalFee(), 240))
    println(quote(ExpressFee(), 240))
}`,
    output: "300\n524",
    objectives: ["用接口规定一组可替换实现的共同签名", "通过 override 提供实现", "让调用代码依赖规则而非具体规则类型"],
    prerequisites: ["会定义函数、读懂类构造和整数除法。"],
    mentalModel: "工作台只认同一种插口：交给规则重量，就拿到费用。换一个规则相当于换一个用同样方式连接的部件，不必把工作台拆开重写。",
    conceptTitles: ["接口约定", "实现和动态分派", "通过组合减少耦合"],
    concepts: [
      "FeeRule 规定输入使用克，输出使用分；方法签名声明形状，而单位和有效范围仍需文档或校验来表达。",
      "类使用冒号声明实现接口，override 提供匹配的方法。quote 根据实际传入的实现调用 fee，不需要手写类型判断。",
      "将规则作为参数传入是组合的一种方式。只有一个简单分支时直接写函数往往足够，有多个可替换实现时接口才更有价值。",
    ],
    explanation: [
      "quote 的两次参数重量相同，但第一条传入的 LocalFee 不看重量，直接返回 300。第二条传入 ExpressFee，于是计算 500 + 240 / 10，整数除法得到 24，最终 524。quote 并没有保存本地或加急的算法，不需要随着新增规则增长。",
      "编译器只能保证规则实现采用同样的参数和返回类型，不能阻止某实现错误地将公斤当克。需要共享的重量校验，可以在 quote 统一做；对包含阈值的规则，则应该用边界测试明确何时加费。例如 249 克和 250 克会走到相差一分的结果。",
    ],
    steps: ["用 FeeRule 定义调用者所需的方法与单位。", "分别实现固定费用和按重量递增的费用。", "将两个实现传入同一个 quote，核算相同重量的两个答案。"],
    errors: ["实现方法漏写 override。", "在 quote 里识别具体类名后重新计算费用。", "把 240 克换成 0.24 公斤后仍按克传给实现。"],
    fixes: ["确保方法名、参数和返回类型与接口一致，并添加 override。", "让 quote 只调用 rule.fee；新增规则时增加实现。", "在边界统一转成整数克，测试两个实现的单位。"],
    debugging: ["固定重量只更换实现，隔离规则效果；固定规则再改变重量，验证阈值。", "比较 ExpressFee 在 249 与 250 克的返回值，检验整数分段是否符合预期。"],
    exercises: exercises(
      ["比较两种计费规则", "实现本地固定 300 分、加急 500 分加每足 10 克 1 分，通过同一个 quote 函数估算 240 克。", "第一行 300，第二行 524。"],
      ["新增优惠计费", "添加固定 200 分的 PromoFee 实现，不改 quote；将三次报价的重量改为 500 克。", "按本地、加急、优惠的顺序分别产生 300、550、200。"],
      ["统一重量边界", "给 quote 增加输入校验，允许 0 克，拒绝负重量。", "LocalFee 和 ExpressFee 对 0 克仍返回既定基础费；负重量在调用规则前被拒绝。"],
    ),
    summaryPoints: ["接口约定可调用的能力，但不自动表达业务单位和边界。", "调用方依赖接口，规则可由各实现独立变化。"],
    sourceRefs: ["kotlin-interfaces", "kotlin-functions"],
  }),
  lesson({
    id: "kotlin-09",
    topic: "输入校验与异常",
    title: "接收不可信文本：解析、校验和定点捕获",
    category: "健壮性",
    desc: "把无法解析的输入与能解析但不符合业务规则的输入分开处理，避免将程序错误都包装成同一条消息。",
    code: `fun requireValidBatch(size: Int): Int {
    require(size in 1..40) { "batch must be 1 to 40" }
    return size
}

fun describeBatch(raw: String): String {
    val size = raw.trim().toIntOrNull() ?: return "not an integer"
    return try {
        val valid = requireValidBatch(size)
        "accepted=$valid"
    } catch (error: IllegalArgumentException) {
        "out of range"
    }
}

fun main() {
    println(describeBatch(" 12 "))
    println(describeBatch("twelve"))
    println(describeBatch("0"))
}`,
    output: "accepted=12\nnot an integer\nout of range",
    objectives: ["区分 Int 解析失败与范围校验失败", "理解 require 抛出的异常及其类型", "在应用边界将一种可预期异常转换为可读结果"],
    prerequisites: ["理解函数、可空值、安全回退和包含两端的整数范围。"],
    mentalModel: "入口有两道关卡：第一道把文本解释为 Int，第二道判断这个数字是不是允许的批次数量。两道关卡应向使用者报告不同原因。",
    conceptTitles: ["解析让失败显式化", "用 require 表达参数约束", "try-catch 是一个表达式"],
    concepts: [
      "trim 去掉边缘空白；toIntOrNull 在格式不合法或数值不适合存入 Int 时返回 null，不抛出解析异常。业务上不接受 0 不代表 0 解析失败。",
      "require 检查调用者提供的参数，条件为假时抛 IllegalArgumentException。它适合在函数边界表达参数契约，不应代替类型设计。",
      "try 正常时使用其代码块最后的值，匹配 catch 时则使用 catch 的最后值。此处只在校验附近捕获预期的异常类型，不把所有异常都吞掉。",
    ],
    explanation: [
      "输入 ' 12 ' 先去空白，成功转成 12，且 12 落在 1 至 40 内，生成 accepted=12。twelve 得到 null，并在 try 之前直接返回 not an integer。0 是合法整数，但 require 检查失败，执行对应 catch，结果为 out of range。",
      "非法输入是常见情况，因此表单也可以用直接的范围条件返回提示；本节保留 require 是为了让同一个校验函数被其他调用方调用时也不接受错误参数。捕获区越宽，越可能把无关错误当作范围错误。若业务要求区分超大整数和非数字，toIntOrNull 单独无法区分两者，应改用能表达所需范围的解析与结果类型。",
    ],
    steps: ["清洗字符串并尝试解析为 Int，解析失败立即返回。", "在 requireValidBatch 中限制 1 到 40，边界包含两端。", "在交互入口附近将 IllegalArgumentException 转换为 out of range。"],
    errors: ["调用 toInt() 后不处理错误文本，非数字输入使程序退出。", "把 0 当作解析失败，混淆输入格式与业务范围。", "捕获 Exception 并返回同一条提示，掩盖意料之外的问题。"],
    fixes: ["可预期的文本解析失败使用 toIntOrNull 加明确回退。", "先验证 Int 可表示性，再判定是否在 1..40。", "缩小 try 区域，并只捕获校验已知会抛出的异常类型。"],
    debugging: ["分别测试空文本、负数、0、1、40、41 以及超出 Int 上限的文本。", "出现异常时按调用栈确定实际抛出点，不要仅凭最后显示的消息猜原因。"],
    exercises: exercises(
      ["验证三条输入路径", "用 describeBatch 分别接收 ' 12 '、'twelve' 与 '0'，为合法、无法解析、超出范围设计不同结果。", "依次输出 accepted=12、not an integer、out of range，每条单独一行。"],
      ["测试值域边界", "对 1、40、41、一个空文本和一个超出 Int 上限的数字文本调用函数。", "1 和 40 被接受；41 超出范围；后两者都无法解析为 Int。"],
      ["比较两套错误处理", "另写一个版本用 if 直接报告范围错误，无需抛异常；与原版本逐项比较。", "两版对原有与边界输入的结果都一致。"],
    ),
    summaryPoints: ["解析和值域校验解决不同问题。", "捕获已知异常并说明原因，保留意外错误的诊断。"],
    sourceRefs: ["kotlin-exceptions", "kotlin-null-safety"],
  }),
  lesson({
    id: "kotlin-10",
    topic: "高阶函数与小型测试",
    title: "组合 filter、map 和 sum，用 check 验证",
    category: "进阶实践",
    desc: "把测量值筛选、转换和求和拆成三步；理解 Lambda 与空集合结果，并用断言检查边界。",
    code: `fun billableUnits(minutes: List<Int>, minimum: Int): Int {
    return minutes
        .filter { it >= minimum }
        .map { duration -> duration * 2 }
        .sum()
}

fun main() {
    val total = billableUnits(listOf(3, 12, 8, 20), 10)
    check(total == 64) { "wrong total: $total" }
    check(billableUnits(emptyList(), 10) == 0) { "empty list must total zero" }
    check(billableUnits(listOf(10), 10) == 20) { "threshold must be inclusive" }

    println("units=$total")
    println("checks=ok")
}`,
    output: "units=64\nchecks=ok",
    objectives: ["分清 filter 的布尔结果与 map 的映射结果", "追踪每个阶段的列表并解释空集合总和", "用 check 验证正常、边界与空输入"],
    prerequisites: ["会读集合、函数、整数运算和范围判断；不需要安装测试框架。"],
    mentalModel: "流水线先决定哪条记录留下，再换算留下记录的单位，最后汇总。每一站有固定职责；检查某个阶段比猜最终答案更快。",
    conceptTitles: ["把行为作为参数", "筛选、转换与汇总", "用小检查固定行为"],
    concepts: [
      "高阶函数接受函数作为参数或返回函数。filter 的 Lambda 给每个原始元素一个布尔值；只有一个参数时，可用 it 引用它。",
      "map 将保留的每项映射为新的值，此例使用可读的参数名 duration。sum 汇总得到一个 Int；空 Int 集合总和为 0。",
      "check 接受期望成立的条件。通过时不输出，失败时抛 IllegalStateException，并用提供的消息解释哪条行为错了。",
    ],
    explanation: [
      "当 minimum=10，filter 从 3、12、8、20 中只保留 12、20。随后 map 乘以 2，得到 24、40；sum 得 64。检查先核对这条普通路径，再用空列表核对总和为 0，最后验证恰好 10 这条记录也要计费。",
      "把 map 放在 filter 之前会偷偷改变比较单位：原本不满 10 的 8 分钟变成 16 单位，就可能被误保留。短列表适合这种逐步表达；List 的 filter 与 map 通常会创建中间列表，大量数据可在测量清楚后考虑一次遍历或序列。先固定行为再优化，避免让边界悄悄变化。",
    ],
    steps: ["用原始分钟数做 >= minimum 的筛选。", "只把入选时长从分钟乘以 2 转换为单位数。", "汇总并执行三条 check，检查都通过后才输出成功信息。"],
    errors: ["筛选写成 > minimum，等于 10 的合法记录被丢掉。", "在换算之后才筛选，比较的已经不是原始分钟。", "只检查普通数据，空列表或阈值错误不容易被发现。"],
    fixes: ["用 >= 保留刚好达到门槛的记录。", "在 filter 中先比较原始分钟，再用 map 转换。", "让空输入与恰好等于门槛的边界各有一条独立 check。"],
    debugging: ["临时把 filter 与 map 结果保存到变量，分别查看 [12, 20] 和 [24, 40]。", "故意把 >= 换成 > 并运行，确认是真正的阈值检查捉住行为差异；验证后恢复。"],
    exercises: exercises(
      ["实现计费流水线", "筛选示例时长，将入选时长乘二并求和；同时保留总和、空集合、刚好等于门槛的三条检查。", "检查全通过并依次打印 units=64 和 checks=ok，中间不输出调试信息。"],
      ["先写边界检查", "额外检查 9 分钟不计入、11 分钟换算为 22；再测试一个全部被筛掉的列表。", "期望分别为 0、22、0，且既有三条检查仍通过。"],
      ["与单次遍历对照", "写一个只循环一次的函数，保留相同阈值和换算规则，与流水线实现比较。", "普通、空、恰好达到门槛以及全部不符合的四组数据应完全一致。"],
    ),
    summaryPoints: ["先筛选、后换算，明确每个阶段的单位。", "用普通用例、空集和临界值固定行为，再优化实现。"],
    sourceRefs: ["kotlin-lambdas", "kotlin-collections", "kotlin-exceptions"],
  }),
];
