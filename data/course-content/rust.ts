import type { ContentSource, LessonSeed } from "./index";

const reviewedAt = "2026-12-11";
const version = "Rust 1.85.0";

const rustBook = (id: string, chapter: string, name: string): ContentSource => ({
  id: `rust-${id}`,
  sourceName: `The Rust Programming Language · ${name}`,
  sourceUrl: `https://doc.rust-lang.org/book/${chapter}.html`,
  sourceRevision: "官方在线滚动版（2026-12-11 查阅）；课程语法审阅目标 Rust 1.85.0",
  license: "MIT OR Apache-2.0",
  licenseUrl: "https://github.com/rust-lang/book#license",
  usageType: "fact_reference",
  modified: false,
  modificationSummary: "仅核对 Rust 的语言规则；课程讲解、示例、输出和练习独立编写。",
  retrievedAt: reviewedAt,
  attribution: "Steve Klabnik, Carol Nichols, Chris Krycho, and the Rust Community",
});

export const rustSources: ContentSource[] = [
  rustBook("hello", "ch01-02-hello-world", "Hello, World!"),
  rustBook("bindings", "ch03-01-variables-and-mutability", "Variables and Mutability"),
  rustBook("types", "ch03-02-data-types", "Data Types"),
  rustBook("flow", "ch03-05-control-flow", "Control Flow"),
  rustBook("functions", "ch03-03-how-functions-work", "Functions"),
  rustBook("ownership", "ch04-01-what-is-ownership", "What Is Ownership?"),
  rustBook("borrowing", "ch04-02-references-and-borrowing", "References and Borrowing"),
  rustBook("slices", "ch04-03-slices", "The Slice Type"),
  rustBook("structs", "ch05-01-defining-structs", "Defining and Instantiating Structs"),
  rustBook("enums", "ch06-01-defining-an-enum", "Defining an Enum"),
  rustBook("result", "ch09-02-recoverable-errors-with-result", "Recoverable Errors with Result"),
  rustBook("vectors", "ch08-01-vectors", "Storing Lists of Values with Vectors"),
  rustBook("iterators", "ch13-02-iterators", "Processing a Series of Items with Iterators"),
  rustBook("tests", "ch11-01-writing-tests", "How to Write Tests"),
];

export const rustSeeds: LessonSeed[] = [
  {
    id: "rust-01", topic: "编译、运行与输出", title: "从源码到第一个 Rust 程序", category: "基础入门",
    desc: "用一张观测记录认识 main、编译器、可执行文件和 println!，学会把报错定位到编译、运行或输出三个阶段。",
    version, reviewedAt, sourceRefs: ["rust-hello"],
    objectives: ["分清编译命令、运行命令和输出内容", "使用 main 组织一个可执行的单文件程序", "用 println! 输出固定文字和带占位符的一行数据"],
    prerequisites: ["能在学习工作台输入和运行代码", "本地验证时需要安装 Rust 工具链；在线示例不需要本地安装"],
    mentalModel: "把源码看作作业单，编译器先核对它并生成可执行程序。只有运行这个程序，作业单上的打印动作才会发生。",
    conceptTitles: ["源码与可执行程序", "程序从 main 开始", "把结果写到标准输出"],
    concepts: ["rustc main.rs 读取以 .rs 结尾的源码，编译成功后才产生本机可执行文件。Cargo 是项目构建、依赖与测试的管理工具；单文件示例不必创建 Cargo 项目。", "fn main() 定义入口。花括号内的语句在程序启动后依次执行；这里使用分号结束两条 println! 调用。", "println! 末尾的感叹号表示宏调用。格式字符串中的 {} 是插入点，每个插入点匹配一个后续值；每次调用都会追加换行。"],
    code: `fn main() {
    println!("Moon Lab");
    println!("Samples: {}", 3);
}`,
    output: "Moon Lab\nSamples: 3",
    explanation: ["第一行打印实验室名称；第二次调用把数字 3 填到 {} 的位置。编译成功并不会产生这两行文字，只有启动刚生成的程序才会看到结果。", "程序只打印确定的数据，所以每次运行的结果都应该相同。判题会比较实际输出：除了内容，也要留意大小写、空格和两行的先后顺序。"],
    steps: ["确认整个程序只有一个 main 入口。", "在线运行；本地可执行 rustc main.rs，然后在 PowerShell 运行 .\\main.exe，在 macOS 或 Linux 运行 ./main。", "逐行核对 Moon Lab 和 Samples: 3，确保没有额外提示行。"],
    errors: ["把 println! 写成 println，编译器找不到同名函数。", "格式字符串有一个 {}，却没有提供要填入的值。", "在本地只执行了 rustc main.rs，看到终端安静就认为程序没有输出。"],
    fixes: ["保留宏名末尾的 !。", "为每个普通 {} 补一个值；想显示字面花括号时用 {{ 和 }}。", "编译成功后再执行生成的程序。"],
    debugging: ["保留 fn main()，暂时只留一条打印；确认能运行后再恢复第二行。", "编译错误先看第一条提示的文件、行、列，再检查这一行及前一行的括号和分号。"],
    exercises: [
      { level: "初级", title: "打印观测记录", prompt: "写出单文件 main 程序。第一行打印实验室名称 Moon Lab，第二行用 {} 插入样本数 3。", verification: "恰好输出两行：第一行 Moon Lab，第二行 Samples: 3。" },
      { level: "进阶", title: "同一行记录两项信息", prompt: "手动运行拓展：先只将样本数改成 7，再用两个 {} 依次打印观测站编号 4 和样本数 7。", verification: "第二行先得到 Samples: 7，再得到 Station 4: 7 samples；两个数字不能对调。" },
      { level: "挑战", title: "区分编译与运行", prompt: "在本地先编译带合法打印语句的代码，再故意删去格式参数，观察错误后修复；没有本地工具时在工作台比较两次状态。", verification: "能说明一次是编译失败、另一次是程序运行后的输出，并恢复预期两行。" },
    ],
    summaryPoints: ["源码经编译后生成可运行程序。", "main 是入口，println! 写标准输出。", "定位问题时先辨别编译是否成功，再核对运行结果。"],
  },
  {
    id: "rust-02", topic: "变量绑定与数据类型", title: "变量、可变性与类型选择", category: "基础语法",
    desc: "用一次补货计算区分不可变绑定、原地重新赋值和同名遮蔽，并理解整数边界与布尔值。",
    version, reviewedAt, sourceRefs: ["rust-bindings", "rust-types"],
    objectives: ["判断绑定何时应为可变", "区分赋值修改和 let 同名遮蔽", "按字段含义选择整数、布尔或字符串类型"],
    prerequisites: ["认识 main 和 println!", "能理解简单加法和比较"],
    mentalModel: "绑定像贴在数据上的标签：mut 允许把同一标签指向该类型的新值，重新写 let 则是贴一张同名新标签，原标签在当前作用域内被遮住。",
    conceptTitles: ["默认不可变", "数据类型表达约束", "同名遮蔽是新绑定"],
    concepts: ["let 创建绑定，默认不允许重新赋值；只有状态需要变动时才加 mut。const 必须声明类型，值能在编译期求出，适合定义明确的常量。", "u16 是 16 位无符号整数，不能表示负数；i32 是 32 位有符号整数。比较得到 bool，不能把整数当作条件。有符号和无符号的数不能直接任意混合运算。", "在同一块内再次 let name 会遮蔽原绑定，允许新绑定有不同的类型。对 mut 变量赋值则要保持原类型，不是同一回事。"],
    code: `fn main() {
    let mut stock: u16 = 8;
    let delivery: u16 = 5;
    stock += delivery;
    let ready = stock >= 10;
    let shelf = "A3";
    let shelf = format!("Shelf {}", shelf);
    println!("{}: {}; ready={}", shelf, stock, ready);
}`,
    output: "Shelf A3: 13; ready=true",
    explanation: ["stock 起初为 8，补货时加上同类型的 5；ready 比较更新后的 13 与阈值 10。先写更新再写比较很重要，否则 ready 只记录更新前的结果，不会自动重新计算。", "第一个 shelf 指向字符串字面量，第二个是 format! 创建的 String。新标签沿用 shelf 这个名字，但并没有把旧绑定的类型改掉；如果两种值都要用，给它们起不同名字会更清楚。"],
    steps: ["给需要变化的库存绑定加 mut，给入库数量保留不可变绑定。", "相加后检查阈值，用 bool 保存比较结果。", "给货架编号加显示前缀，最后用三个占位符按序输出。"],
    errors: ["去掉 stock 的 mut 后仍使用 +=。", "尝试把负数赋给 u16，或在库存是 0 时直接做减法。", "把 let shelf = format!(...) 改成给原 shelf 赋值，触发类型不匹配。"],
    fixes: ["确实需要重新赋值时声明 let mut；只计算一次可以用新的不可变绑定。", "外部库存变化先校验范围；可以用 checked_add / checked_sub 检测溢出，不要依赖构建模式。", "用新的 let 或分别命名 shelf_id 和 shelf_label。"],
    debugging: ["将库存拆成补货前、补货后、是否达标三个值分别打印，确认比较的时机。", "让编辑器显示推断类型或加一条类型标注，定位是数值范围还是字符串类型不匹配。"],
    exercises: [
      { level: "初级", title: "整理补货状态", prompt: "将货架 A3 的库存设为 8，用可变绑定补货 5 件，然后检查库存是否达到 10 件。", verification: "输出 Shelf A3: 13; ready=true。" },
      { level: "进阶", title: "验证入库阈值与出库边界", prompt: "手动运行拓展：分别补 1 件和 2 件；再尝试新增扣减量，不够时保留库存。", verification: "补货后分别为 9、10，ready 分别为 false、true；库存 3 扣 3 得 0，扣 4 时库存保持 3。" },
      { level: "挑战", title: "验证数值边界", prompt: "用 checked_add 接收补货结果，显式处理溢出不更新的情况。", verification: "库存 65534 补 1 得到 65535；补 2 时报告溢出且库存仍是 65534。" },
    ],
    summaryPoints: ["只将需要重新赋值的绑定标记为 mut。", "整数位宽和符号决定可表示范围。", "同名 let 创建新绑定，赋值不会改变绑定的类型。"],
  },
  {
    id: "rust-03", topic: "条件与循环", title: "用条件和循环筛选观测数据", category: "基础语法",
    desc: "用数值数组练习 for、布尔条件、continue、break，按执行顺序推导计数和求和。",
    version, reviewedAt, sourceRefs: ["rust-flow"],
    objectives: ["用 for 依次访问固定序列中的数据", "准确区分 continue 与 break", "用 if 表达式给结果选择标签"],
    prerequisites: ["认识 let mut 与布尔比较", "知道数组可以存放多个同类型值"],
    mentalModel: "循环像逐条读取检查单：continue 是跳过当前行，break 是合上整张单，两者都不会执行当前循环体剩余的语句。",
    conceptTitles: ["条件必须是布尔值", "序列遍历与提前退出", "表达式可以产生值"],
    concepts: ["if 需要 bool；可以用 value < 0 表示无效读数，不能像部分语言那样把非零整数当成 true。", "for value in readings.iter() 每轮得到元素引用；写 for &value in ... 给本轮复制出整数。continue 只跳到下一轮，break 结束当前循环。", "if 的两个分支可以产生相同类型的值，用 let label = if ... { ... } else { ... }; 接收。循环后的判断嘱咐的是整体状态，而非单条数据。"],
    code: `fn main() {
    let readings = [12, -1, 8, 99, 15];
    let mut total = 0;
    let mut count = 0;
    for &value in readings.iter() {
        if value == 99 {
            break;
        }
        if value < 0 {
            continue;
        }
        total += value;
        count += 1;
    }
    let label = if count > 0 { "accepted" } else { "empty" };
    println!("{}: {} readings, total={}", label, count, total);
}`,
    output: "accepted: 2 readings, total=20",
    explanation: ["处理 12 后计数是 1、总和是 12；-1 因为无效而略过。8 把计数推到 2、总和推到 20。99 在累加前命中停止分支，后面的 15 根本不会被访问。", "终止码是数据格式的一部分，不是普通读数。如果 99 也可能代表真实测量值，就不应该继续用同一个整数承担两种含义；后续会用枚举把两种情况分开。"],
    steps: ["使用 .iter() 遍历读数，用 &value 模式取得可复制的整数。", "先检查终止码，再跳过负读数；只有通过检查才更新两个累计值。", "遍历结束后根据 count 选标签，以同一格式输出。"],
    errors: ["把 continue 写成 break，遇到 -1 后也停止，漏掉 8。", "先将读数加进总和再判断终止码，把 99 算了进去。", "写 if count {...}，把整数当作布尔值。"],
    fixes: ["无效单项使用 continue，整批结束才使用 break。", "按优先级先处理终止码与无效值，再修改状态。", "写清条件 count > 0，并保证 if 和 else 产生同类型值。"],
    debugging: ["手写一张读数、分支、计数、总和的跟踪表，再和打印结果比较。", "单独跑 [99, 12] 和 [-1, 0]，确认提前停止和合法的零值都按设定处理。"],
    exercises: [
      { level: "初级", title: "筛选一批读数", prompt: "遍历 [12, -1, 8, 99, 15]，跳过负数、遇 99 停止，统计有效读数和总和。", verification: "输出 accepted: 2 readings, total=20。" },
      { level: "进阶", title: "增加无效读数计数", prompt: "手动运行拓展：把 99 提到 8 前确认提前停止，再统计终止码之前的负数个数。", verification: "提前停止时只有 12 被计入；[-2, 5, -1, 99, -3] 的有效数为 1、总和 5、无效数为 2。" },
      { level: "挑战", title: "安全求平均读数", prompt: "在非空时计算浮点平均值并保留一位小数，空数据输出 empty；仍要尊重终止码。", verification: "[2, 3, 99] 平均 2.5；[-1, 99] 输出 empty，不除零。" },
    ],
    summaryPoints: ["用明确布尔表达式描述分支。", "continue 跳过一项，break 终止整个当前循环。", "把输入有效性检查放在状态更新之前。"],
  },
  {
    id: "rust-04", topic: "函数与返回表达式", title: "用函数封装租借费用计算", category: "基础语法",
    desc: "把计价规则从输出代码拆开，认识显式参数类型、函数签名、提前返回与尾表达式。",
    version, reviewedAt, sourceRefs: ["rust-functions"],
    objectives: ["写出有参数和返回类型的 fn 定义", "分清尾表达式与以分号结尾的语句", "通过刚好到阈值和超出阈值的样例验证函数"],
    prerequisites: ["熟悉整数、if 和 println!", "知道函数的输入与输出可以分开考虑"],
    mentalModel: "把函数看作只接受约定规格的计算器：传入天数和费率，取回一笔金额；显示什么交给调用者决定。",
    conceptTitles: ["函数签名描述契约", "尾表达式就是函数值", "边界判断放在运算前"],
    concepts: ["fn rental_fee(days: u32, daily_rate: u32) -> u32 把两个输入与一个结果写在签名里。参数都必须标明类型。", "函数块末尾不带分号的表达式会产生返回值；加分号会把结果丢掉。提前结束时用 return value;，后续代码不会执行。", "u32 不能表示负结果，days - 2 必须等确定 days > 2 才做。当前示例使用小额数据；接收任意金额时还应考虑乘法溢出。"],
    code: `fn rental_fee(days: u32, daily_rate: u32) -> u32 {
    if days <= 2 {
        return 0;
    }
    (days - 2) * daily_rate
}

fn main() {
    let first = rental_fee(2, 6);
    let second = rental_fee(5, 6);
    println!("Fees: {}, {}", first, second);
}`,
    output: "Fees: 0, 18",
    explanation: ["前两天免费：rental_fee(2, 6) 在条件成立时立即返回 0；rental_fee(5, 6) 不走提前返回，末尾的乘法表达式将 3 × 6 的结果返回给 second。main 负责选择格式，不需要知道公式细节。", "费用以整数表示可以避免浮点舍入。如果未来要接收大额输入，先确定金额单位及最大值；超范围该报告错误还是拒绝预约，要由函数契约明确。"],
    steps: ["定义收费函数的两个 u32 参数和 u32 结果。", "在做无符号减法之前处理免费天数。", "让收费分支的乘法作为尾表达式，然后在 main 调用两个边界样例。"],
    errors: ["计算表达式末尾误加分号，函数返回类型变成 ()。", "在做 days <= 2 判断之前就计算 days - 2。", "在函数里打印金额但未返回，调用者无法复用计算结果。"],
    fixes: ["移除尾表达式的分号，或使用显式 return amount;。", "先验证范围再减，或使用明确表达业务规则的 saturating_sub。", "让收费函数返回金额，把打印留给 main。"],
    debugging: ["对 0、2、3、5 天分别写出手算结果，尤其检查费用从哪一天开始。", "如果编译提示 expected u32, found ()，查看末行是否多了分号或漏写返回表达式。"],
    exercises: [
      { level: "初级", title: "计算两笔设备租金", prompt: "写出前两天免费的计价函数，计算每天收费 6、分别租 2 天和 5 天的两笔费用。", verification: "输出 Fees: 0, 18。" },
      { level: "进阶", title: "支持不同免费天数", prompt: "手动运行拓展：先加一个租 3 天的调用，再增加 free_days 参数。", verification: "原规则的租 3 天收费 6；租 4 天、每天 6、免费 1 天收费 18，免费 4 天或 5 天收费 0。" },
      { level: "挑战", title: "封顶计价", prompt: "增加最高收费参数，计算时先把两个乘数转为 u64，再限制金额不超过上限。", verification: "10 天、免费 2 天、费率 6、上限 25 得 25；用 u32 最大费率也不应在乘法阶段溢出。" },
    ],
    summaryPoints: ["函数签名提供调用契约。", "尾表达式不带分号，return 可提前结束。", "计算和显示分开，并用阈值两侧的样例验证。"],
  },
  {
    id: "rust-05", topic: "所有权、移动与复制", title: "谁负责保管数据：认识所有权", category: "核心能力",
    desc: "观察 String 交给函数后如何移动，理解整数复制、显式克隆和离开作用域后的清理。",
    version, reviewedAt, sourceRefs: ["rust-ownership"],
    objectives: ["按代码顺序追踪 String 的所有者", "区分移动、Copy 和显式 clone", "知道何时让函数接管值，何时为下一节的借用留空间"],
    prerequisites: ["能读懂变量绑定与函数签名", "能区分字符串字面量与 String"],
    mentalModel: "所有权像保管钥匙：可以把唯一的钥匙交给别人，交出后不能再用原钥匙；有些小值像编号纸条，交给别人的是一份独立副本。",
    conceptTitles: ["移动转移使用权", "Copy 不转移原绑定", "需要两份才克隆"],
    concepts: ["String 管理可增长的字符串缓冲区。把 String 传给接收 String 的函数会移动所有权，旧绑定不能再读；函数结束时，其仍持有的字符串资源会被清理。", "整数等实现 Copy 的类型按值传参后，调用方仍可使用原绑定。类型体积小不等于一定实现 Copy，应按类型规则判断。", "String::clone 会创建独立副本，通常需要分配和复制字符串内容。若函数只读取，不应为了避免移动就无条件克隆；下一节会用引用解决。"],
    code: `fn archive(label: String, shelf: u32) {
    println!("Archived {} on shelf {}", label, shelf);
}

fn main() {
    let label = String::from("seed-box");
    let shelf = 4;
    archive(label, shelf);
    println!("Next shelf: {}", shelf + 1);
}`,
    output: "Archived seed-box on shelf 4\nNext shelf: 5",
    explanation: ["archive(label, shelf) 同时传了两种值：label 的所有权移入函数参数，shelf 的整数值被复制到参数中。因此归档完成后，main 可以用 shelf 算出 5，但已经不能再使用原来的 label。", "对于明确需要接管数据的操作，按值参数能在函数签名中说明这一点。这里 archive 只是教学用的打印演示；真实需求如果只是检查标签，借用比移动或者克隆更合适。"],
    steps: ["在 main 创建堆分配的 String 与一个整数货架号。", "标记调用处两个参数的行为：字符串移动，整数复制。", "函数返回后只再次使用仍然有效的整数绑定。"],
    errors: ["调用 archive 后尝试再打印 label，出现借用了已移动值的错误。", "认为 let other = label 会创建两份独立 String。", "给 label 加 mut 就以为可以让移动后的原值继续使用。"],
    fixes: ["让最后一次访问发生在移动之前；否则改变接口只借用，或明确需要副本时用 clone。", "若确实需要两个独立值，写 let other = label.clone()；如果只需要读取视图，则使用引用。", "区分可重新赋值与是否拥有当前值：mut 不会取消移动。"],
    debugging: ["用箭头画出 String 从 main 的 label 移到 archive 的 label，找到第一次移动所在行。", "分别测试 archive(label, shelf) 和 archive(label.clone(), shelf)，确认原标签是否仍然可打印。"],
    exercises: [
      { level: "初级", title: "移交标签与复制货架号", prompt: "创建 String 标签 seed-box 与货架号 4，按值传给 archive，然后在 main 用货架号计算下一个货架。", verification: "第一行 Archived seed-box on shelf 4，第二行 Next shelf: 5。" },
      { level: "进阶", title: "定位移动并保留独立副本", prompt: "手动运行拓展：先试着在调用后读取已经移动的 label，观察诊断；确实需要原标签时才改为归档副本。", verification: "直接读取时编译器报告已移动；归档副本仍打印 seed-box，原标签可以随后显示 seed-box (kept)。" },
      { level: "挑战", title: "重新取得所有权", prompt: "让 archive 在打印后返回其拥有的 String，main 用一个新绑定接收并打印。", verification: "只创建一份 String、不使用 clone；归档后仍能通过新绑定打印原内容。" },
    ],
    summaryPoints: ["String 按值传递会移动所有权。", "Copy 值按值传递后可继续使用原绑定。", "复制堆资源要显式决定；只读操作通常适合借用。"],
  },
  {
    id: "rust-06", topic: "借用与切片", title: "只借不拿：引用、切片和可变借用", category: "核心能力",
    desc: "从临时读取标签前缀到修改字符串，用引用表达只读或写入权限，避免复制以及悬垂引用。",
    version, reviewedAt, sourceRefs: ["rust-borrowing", "rust-slices"],
    objectives: ["用 &str 参数接受字符串字面量或 String 的视图", "用 &mut String 明确表达原地修改", "避免在旧切片仍被使用时修改原字符串"],
    prerequisites: ["理解 String 的所有权与移动", "能调用返回字符串或整数的函数"],
    mentalModel: "切片像仍夹在书里的书签，只标出原书的一段，并不复印。读者可以同时看内容；修改内容的借用需要独占，要等相关已存在的读取结束。",
    conceptTitles: ["&str 是 UTF-8 的借用视图", "可变借用要求独占", "字符串边界按字节而非字符"],
    concepts: ["&str 借用一段 UTF-8 文本而不取得所有权。String 可借用为 &str；字符串字面量本身就是 &str。只读文本参数优先接收 &str，可接受更多调用形式。", "&mut String 允许原地修改。在同一段有效使用范围内，不能同时用一个可变引用和另一个引用访问同一值。借用通常在最后一次使用后结束，不总要等到块结束。", "split_once('-') 按真实分隔符得到两个切片，不需要手算字节下标。Rust 的字符串切片若用数值范围，端点必须在 UTF-8 边界且不越界。"],
    code: `fn room(tag: &str) -> &str {
    match tag.split_once('-') {
        Some((prefix, _)) => prefix,
        None => tag,
    }
}

fn mark_checked(tag: &mut String) {
    tag.push_str(" / checked");
}

fn main() {
    let mut tag = String::from("lab-07");
    let prefix = room(&tag);
    println!("Room: {}", prefix);
    mark_checked(&mut tag);
    println!("Tag: {}", tag);
}`,
    output: "Room: lab\nTag: lab-07 / checked",
    explanation: ["room 收到的不是标签所有权，而是借用。分隔符存在时取 lab；如果没有分隔符就返回完整输入。prefix 只在第一条 println! 使用，随后 main 就可以把 tag 可变地借给 mark_checked。", "把 prefix 移到最后再打印会改变借用的有效范围：如果扩展字符串时发生重新分配，旧切片可能无效。编译器会在运行前拒绝这样的代码，避免读取已经失效的数据。"],
    steps: ["用 &tag 建立读取借用，让 room 返回原字符串中的一段。", "先使用该切片，确保后面不再需要它。", "用 &mut tag 调用修改函数，再从原所有者处显示更新后的内容。"],
    errors: ["尚需读取 prefix 时，先调用 mark_checked 修改 tag。", "用 &tag[..1] 取中文或其他多字节字符的第一个字符。", "返回函数内临时创建的 String 的 &str，原数据会在函数结束时销毁。"],
    fixes: ["先完成读取再修改；业务确实要保留文本快照时，把切片转为 String。", "按分隔符解析，或用 chars / char_indices 找字符边界。", "返回输入的切片，或返回拥有所有权的 String。"],
    debugging: ["圈出 prefix 最后一次出现的位置，判断它是否与 &mut 借用重叠。", "换用 东区-07 测试，检查逻辑是否错误地假定每个字符只有一个字节。"],
    exercises: [
      { level: "初级", title: "借用并更新标签", prompt: "从 lab-07 借用前缀 lab，打印后再可变借用其 String，追加 / checked 标记。", verification: "第一行 Room: lab，第二行 Tag: lab-07 / checked。" },
      { level: "进阶", title: "覆盖分隔符和多字节标签", prompt: "手动运行拓展：输入 storage、东区-07 和 -07。为第三种空前缀编写清晰的兜底规则。", verification: "storage 得到 storage，东区-07 得到 东区，-07 按约定兜底；修改后的标签依然完整。" },
      { level: "挑战", title: "保留修改前的快照", prompt: "保留原字符串一段独立的显示文本，让 println! 可以放到修改之后；说明这跟借用的成本差异。", verification: "修改后仍显示旧前缀 lab；新标签完整显示；能指出哪一行分配了 String。" },
    ],
    summaryPoints: ["&str 适合不修改的文本参数。", "结束有关读取后再做独占修改。", "处理 UTF-8 时不要把字节位置当字符位置。"],
  },
  {
    id: "rust-07", topic: "结构体、枚举和 Option", title: "给业务状态建模：struct、enum 与 Option", category: "核心能力",
    desc: "用借阅模型把实体属性、有限状态和可选值分开，避免用任意文本或特殊数字表示缺失。",
    version, reviewedAt, sourceRefs: ["rust-structs", "rust-enums"],
    objectives: ["把同时存在的命名字段放进 struct", "用枚举描述互斥状态，并用 match 穷尽分支", "用 Option<u8> 表示可能没有数据"],
    prerequisites: ["会写函数和匹配 Option 的基本分支", "理解借用与可复制整数"],
    mentalModel: "结构体像有多格的表单，字段同时存在；枚举像状态卡，一次只选一个版本，可以让不同版本携带不同的信息。",
    conceptTitles: ["struct 表示一组字段", "enum 表示互斥的状态", "Option 区分无数据与零"],
    concepts: ["struct Loan 中有物品名称和状态两个字段，构造一笔借阅时填齐这些字段。示例里的名称使用 &'static str，因为它来自字符串字面量；动态输入通常更适合拥有的 String。", "State::Available 不需要附加数据，State::Borrowed(u8) 必须携带剩余天数。match &loan.state 借用状态，匹配会拆开对应分支，并要求覆盖所有情况。", "Option<u8> 有 None 和 Some(days)。Some(0) 表示借阅存在、剩余 0 天，与根本没有借出的 None 含义不同。"],
    code: `enum State {
    Available,
    Borrowed(u8),
}

struct Loan {
    item: &'static str,
    state: State,
}

fn due_in(loan: &Loan) -> Option<u8> {
    match &loan.state {
        State::Available => None,
        State::Borrowed(days) => Some(*days),
    }
}

fn main() {
    let items = [
        Loan { item: "tripod", state: State::Borrowed(0) },
        Loan { item: "lamp", state: State::Available },
    ];
    for loan in items.iter() {
        match due_in(loan) {
            Some(days) => println!("{}: {} days left", loan.item, days),
            None => println!("{}: available", loan.item),
        }
    }
}`,
    output: "tripod: 0 days left\nlamp: available",
    explanation: ["第一件物品处于 Borrowed(0)；匹配时 days 是借出的 u8 引用，用 *days 复制出值，再包装为 Some(0)。第二件物品是 Available，函数直接返回 None。main 依据外层 Option 决定如何显示。", "如果改用 0 作为“未借出”的约定，就会丢失“今天应归还”的信息。在这个两状态模型里，Option 是合适的查询结果；如果业务还要区分遗失、维修或归还中，就不该把这些状态全压成 None。"],
    steps: ["定义 State 和 Loan，让不同借阅状态具备恰当字段。", "在 due_in 内借用状态，通过 *days 取得可复制的剩余天数。", "在 main 分别处理 Some 和 None，对照今天到期与可借两种输出。"],
    errors: ["把两种状态都用 0 表示，导致可借物品被标为到期。", "match 漏掉 State::Available，导致匹配不完整。", "对查询借用数据使用 unwrap，遇到可借物品时程序终止。"],
    fixes: ["分别使用 None 和 Some(0)。", "明确列出需要不同解释的所有变体；新增变体后检查所有匹配点。", "使用 match 或 if let，并为没有剩余天数的情况定义输出。"],
    debugging: ["列出可借、当天归还、将来归还三条输入，检查输出能否区分。", "有 missing pattern 提示时，从错误里的未覆盖状态回到业务规则，先想清显示含义再加分支。"],
    exercises: [
      { level: "初级", title: "区分零天和未借出", prompt: "用结构体与枚举储存 tripod（剩余 0 天）和 lamp（可借），通过 Option 区分并打印这两种情况。", verification: "第一行 tripod: 0 days left，第二行 lamp: available。" },
      { level: "进阶", title: "区分当天到期", prompt: "手动运行拓展：先验证非零剩余天数，再用 Some(0) 为今天到期单独显示 due today。", verification: "tripod 剩余 3 天显示 3 days left、剩余 0 天显示 due today；lamp 保持 available。" },
      { level: "挑战", title: "建模维修状态", prompt: "增加 State::Maintenance，设计一个能保留三种状态的显示函数，而不是把维修项显示为可借。", verification: "可借、借出 0 天、维修分别得到三个不同结果，所有变体都被显式处理。" },
    ],
    summaryPoints: ["结构体组织属性，枚举区分状态。", "匹配时尽量让每个状态的行为清楚可见。", "Some(0) 不等于 None。"],
  },
  {
    id: "rust-08", topic: "Result 与错误传播", title: "把失败写进类型：Result 与问号运算符", category: "核心能力",
    desc: "区分输入解析失败与数值超出业务范围，让调用者决定如何报告错误并继续处理其他输入。",
    version, reviewedAt, sourceRefs: ["rust-result"],
    objectives: ["设计 Result 的成功值和错误值", "识别 ? 在成功或失败时分别做什么", "用正常、格式错误和超范围三条样例验证流程"],
    prerequisites: ["熟悉 Option 与 match", "会阅读带返回类型的函数定义"],
    mentalModel: "一道流程进站检查：格式过关才检查业务范围，任何一站发出失败单就返回调用者；成功值不需要由调用者猜测。",
    conceptTitles: ["Option 与 Result 的不同用途", "用 ? 提取成功值或返回错误", "先解析，再验证业务规则"],
    concepts: ["Result<T, E> 用 Ok 携带结果、Err 携带错误信息。没有数据可以用 Option；需要知道失败原因时更适合 Result。", "parse::<u16>() 的错误类型不是本例返回的 &'static str，因此先用 map_err 把解析错误转换成自己的提示，再用 ? 取得 u16 或提前返回 Err。", "例如 13 能表示为 u16，但不符合 1 至 12 个座位的业务范围；0 也解析成功却无效。输入格式与业务取值是两个独立校验层。"],
    code: `fn seat_count(text: &str) -> Result<u16, &'static str> {
    let seats = text.trim().parse::<u16>().map_err(|_| "invalid number")?;
    if seats == 0 || seats > 12 {
        return Err("out of range");
    }
    Ok(seats)
}

fn main() {
    for &input in [" 6 ", "many", "13"].iter() {
        match seat_count(input) {
            Ok(seats) => println!("Reserved: {}", seats),
            Err(reason) => println!("Rejected: {}", reason),
        }
    }
}`,
    output: "Reserved: 6\nRejected: invalid number\nRejected: out of range",
    explanation: ["带空格的 6 被 trim 后解析成功，范围验证也通过。many 在 parse 阶段失败，? 让函数立即返回 invalid number；13 通过了格式解析，直到范围判断才返回 out of range。", "失败返回的是一个可匹配的普通值，并没有让整个程序停止。这里用短字符串作为错误，便于入门；当调用者需要针对不同错误采取程序化措施时，用枚举错误比比较提示文本更稳妥。"],
    steps: ["清理输入两端空格，解析为无符号整数。", "在 ? 前统一解析错误类型，再检查成功值是否在约定范围内。", "在 main 为每条输入匹配 Ok 或 Err，继续处理下一条。"],
    errors: ["在返回 u16 的函数里直接对 Result 使用 ?，没有可返回的错误通道。", "用 unwrap 解析用户文本，遇到字母就触发 panic。", "把 13 以解析成功为由当成可预订数量，遗漏业务范围。"],
    fixes: ["把函数签名改为合适的 Result，或在函数内显式处理失败。", "保留 parse 的 Result，用 map_err + ? 或 match 传播与显示错误。", "在 Ok 之前校验 1 至 12 的限制，并测试两侧。"],
    debugging: ["用 0、1、12、13 检验范围，用空白和非数字检验解析。", "如果输入 -1 或 65536，不会到范围判断：当前选择 u16，这两项会在解析阶段失败。"],
    exercises: [
      { level: "初级", title: "验证三笔座位申请", prompt: "用 Result 处理输入 \" 6 \"、\"many\"、\"13\"，验证合法数量必须是 1 至 12，分别报告解析错误和范围错误。", verification: "按顺序输出 Reserved: 6、Rejected: invalid number、Rejected: out of range，各占一行。" },
      { level: "进阶", title: "覆盖座位边界和空输入", prompt: "手动运行拓展：验证 0、1、12、13，再检测 trim 后是否为空，加入提示 empty input。", verification: "1、12 成功，0、13 范围错误，空或纯空白提示 empty input；many 仍提示 invalid number。" },
      { level: "挑战", title: "将错误变为枚举", prompt: "创建 Empty、InvalidNumber、OutOfRange 三个错误变体，在 main 匹配错误并打印。", verification: "函数不返回提示字符串；四组输入的输出仍保持通俗清楚。" },
    ],
    summaryPoints: ["Result 把失败通道写进类型。", "? 成功时给出值，失败时提前返回。", "解析成功不等于满足业务限制。"],
  },
  {
    id: "rust-09", topic: "Vec 与迭代器", title: "整理一组数据：向量与迭代器", category: "进阶实践",
    desc: "用 Vec 保存可变长度的同类型数据，用惰性迭代器筛选、转换、汇总，并追踪引用与拥有的数据。",
    version, reviewedAt, sourceRefs: ["rust-vectors", "rust-iterators"],
    objectives: ["使用 Vec、push、get 管理可增长的序列", "解释 iter、filter、map 与 collect 的执行顺序", "在不移动原始 Vec 的前提下产生一组独立结果"],
    prerequisites: ["会用数组和 for 遍历", "理解借用、Option 与函数表达式"],
    mentalModel: "迭代器像一条按需运行的整理流水线：先把筛选和变换规则串起来，最后有人接收结果，数据才沿流水线流动。",
    conceptTitles: ["Vec 的长度可以变化", "筛选和映射是惰性的", "明确处理引用还是值"],
    concepts: ["Vec<T> 存同类型元素，push 可以追加元素。get(index) 在越界时返回 None，而使用方括号下标越界会触发 panic。", "filter 保留满足条件的元素，map 把每一项转换为新值；适配器只描述计算，collect、sum 或 for 才会消费迭代器并推动计算。", "iter() 借用向量并得到元素引用；copied() 为实现 Copy 的元素产生独立值。即使接着 collect 保留新结果，旧向量依旧拥有原数据。"],
    code: `fn main() {
    let mut times: Vec<u32> = vec![9, 12, 5];
    times.push(14);
    let overtime: Vec<u32> = times.iter().copied()
        .filter(|time| *time > 10)
        .map(|time| time - 10)
        .collect();
    let total: u32 = overtime.iter().sum();
    println!("Overtime: {:?}; total={}", overtime, total);
    println!("Original entries: {}", times.len());
}`,
    output: "Overtime: [2, 4]; total=6\nOriginal entries: 4",
    explanation: ["times 加上 14 以后有四项；collect 拉动流水线时，9、5 不满足超过 10 的条件，12 和 14 分别变成超出的 2 和 4。总和计算只读取 overtime，而末行的 4 是原始记录的数量，不是筛选后的条数。", "这里刻意收集成 Vec，因为需要同时显示每项超时和累计值。如果只关心总数，可以直接用 sum 消费 map 后的迭代器，省去一次集合分配。filter 接收元素引用，即使 copied 之后也仍需在条件中 *time。"],
    steps: ["追加一条记录，得到 [9, 12, 5, 14]。", "从共享借用迭代器复制整数，先过滤掉不大于 10 的记录，再减去阈值。", "收集结果并求和，最后核对原来的向量长度仍然为 4。"],
    errors: ["先对所有 u32 减 10，再筛选，较小的项可能下溢。", "为了只读又要保留 times，却改用 times.into_iter()，导致移动。", "用 times[9] 读取可能不存在的条目，程序因越界终止。"],
    fixes: ["先检查 > 10，再对通过条件的值做减法。", "用 iter() 保留原集合；对可复制类型按需加 copied()。", "用 times.get(9) 与 match 明确处理缺失。"],
    debugging: ["拆成先保留有效原值、再映射的两步，确认遗漏发生在哪个阶段。", "单独验证 10（不应入列表）、11（应为 1）和空列表。"],
    exercises: [
      { level: "初级", title: "汇总超时分钟", prompt: "向 [9, 12, 5] 追加 14，取出大于 10 的项并减去 10；输出超时列表、总计和原始数量。", verification: "第一行 Overtime: [2, 4]; total=6，第二行 Original entries: 4。" },
      { level: "进阶", title: "只算总计", prompt: "手动运行拓展：将 14 改为恰好 10，再移除结果向量，直接对过滤和映射后的迭代器 sum。", verification: "追加 10 时总计 2；原始数据总计 6；没有超时记录或输入为空时都得到 0。" },
      { level: "挑战", title: "保留原始记录编号", prompt: "用 enumerate 先记录原始索引，再选择超时项和计算超时值；显示编号时从 1 开始。", verification: "[9, 12, 5, 14] 的编号及超时值分别为 (2, 2)、(4, 4)，不是 (1, 2)、(2, 4)。" },
    ],
    summaryPoints: ["Vec 可增长；不确定位置用 get。", "filter 和 map 惰性执行，消费迭代器才会推进。", "只读用 iter，接管元素才考虑 into_iter。"],
  },
  {
    id: "rust-10", topic: "单元测试与边界验证", title: "用单元测试为计费边界兜底", category: "进阶实践",
    desc: "把可重复验证的业务规则放入纯函数，通过 #[test]、assert_eq! 和精心选择的输入锁定边界。",
    version, reviewedAt, sourceRefs: ["rust-tests"],
    objectives: ["把可独立验证的逻辑从 main 中抽取出来", "知道运行 main 与运行测试工具是两条路径", "为免费边界和计费区间边界分别设计测试"],
    prerequisites: ["能定义带参数与返回值的函数", "理解无符号整数和简单布尔运算"],
    mentalModel: "输出演示说明程序看起来怎么运行；单元测试把预先算好的结果写成可重复检查，像给函数的承诺装一把尺子。",
    conceptTitles: ["将逻辑与打印分离", "测试由专用入口运行", "边界要成对测试"],
    concepts: ["可独立测试的免费停车规则函数只根据 minutes 返回应收费用，不直接读输入或打印。相同参数应得到相同结果。", "#[cfg(test)] 让测试模块只在测试构建中加入；#[test] 由测试工具发现。在线运行本例仅执行 main；本地可用 rustc --test main.rs，再执行生成的测试程序；Cargo 项目用 cargo test。", "前 15 分钟免费，超出后每满或不足 30 分钟都计为一个收费单位。测试 15/16、45/46 这几组相邻点，比只测典型输入更容易发现边界差一的错误。"],
    code: `fn parking_fee(minutes: u32) -> u32 {
    let extra = minutes.saturating_sub(15);
    extra.div_ceil(30) * 2
}

fn main() {
    println!("15 min: {}", parking_fee(15));
    println!("46 min: {}", parking_fee(46));
}

#[cfg(test)]
mod tests {
    use super::parking_fee;

    #[test]
    fn free_period_and_first_minute() {
        assert_eq!(parking_fee(0), 0);
        assert_eq!(parking_fee(15), 0);
        assert_eq!(parking_fee(16), 2);
    }

    #[test]
    fn second_billing_block() {
        assert_eq!(parking_fee(45), 2);
        assert_eq!(parking_fee(46), 4);
    }
}`,
    output: "15 min: 0\n46 min: 4",
    explanation: ["15 分钟的超时值是 0，向上取整后仍为 0；46 分钟减去免费时长得到 31，再向上取整得到两个收费单位。每单位 2，所以返回 4。saturating_sub 把不足 15 分钟的超时值固定为 0，正好表达业务含义。", "在线预期输出只核对 main 的两行，不代表内部单元测试已经运行。测试构建还会覆盖 0、16、45 三个情况；如果把 div_ceil 换成整数除法，刚越过边界的测试会失败。"],
    steps: ["用 saturating_sub 只保留超时分钟，用 Rust 1.85 支持的 div_ceil 按 30 分钟向上取整。", "在线运行 main 核对示例；本地用 rustc --test main.rs -o parking_tests.exe 后运行 .\\parking_tests.exe（类 Unix 系统用 -o parking_tests 后执行 ./parking_tests）。", "看测试失败的位置和左右值，确认是区间边界还是收费单价有误。"],
    errors: ["只运行 main，就认为 #[test] 中的断言已经执行。", "将向上取整改成整除，导致 16 分钟仍免费。", "写 minutes - 15，在 minutes 小于 15 时下溢。"],
    fixes: ["分别运行正常构建和测试构建，明确两类输出。", "用 div_ceil 并测试首个和第二个收费区间的起始点。", "先判断免费条件，或通过 saturating_sub 让免费时长的超时值为 0。"],
    debugging: ["先把具体输入、预期和实际结果写出，再看扣除免费时长与取整这两步。", "故意把取整公式改错一次观察测试失败，然后修复；确认测试真的能抓住问题。"],
    exercises: [
      { level: "初级", title: "验证两笔停车费用", prompt: "把前 15 分钟免费、每个后续 30 分钟区间收费 2 的规则单独写成函数，main 显示 15 与 46 分钟的费用。", verification: "第一行 15 min: 0，第二行 46 min: 4；单元测试需要另行运行，普通判题只比较这两行。" },
      { level: "进阶", title: "验证第三段边界和长时间停留", prompt: "手动运行拓展：增加 75、76 分钟的边界测试，再用 u32::MAX 测大输入。", verification: "75 分钟收费 4，76 分钟收费 6，u32::MAX 输入费用为 286331152；不得用先加 29 再除的方式计算向上取整。" },
      { level: "挑战", title: "计费规则参数化", prompt: "把免费时长、计费区间和单价作为参数；区间为 0 时不要除法，用 Result 返回错误。", verification: "原条件下原测试仍成立；免费 10 分钟、每 20 分钟收费 3 时，30 分钟为 3，31 分钟为 6，区间为 0 时返回 Err。" },
    ],
    summaryPoints: ["可单独运行的计算逻辑更容易验证。", "普通运行与测试运行有各自的入口。", "针对同一阈值分别测等于、刚小于和刚超出。"],
  },
];
