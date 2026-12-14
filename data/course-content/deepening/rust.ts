import { section, type LessonTeaching } from "./types";

export const rustTeaching: LessonTeaching = {
  "rust-01": [
    section("入口、编译与启动是三件事", "Rust 源码不能直接当成操作系统程序运行。rustc 先检查源码、生成机器可执行文件；启动生成的程序时，程序从 main 中的第一条语句开始。编译期报错意味着这次还没有执行 main。",
      "fn main() { ... } 声明无参数的入口。可把源码保存为 main.rs，本地先执行 rustc --edition 2021 main.rs，再运行 ./main（Windows 为 .\\main.exe）。在线实训会处理编译与启动。",
      String.raw`fn main() {
    // 第一条打印发生在程序启动之后。
    println!("观测开始");
    println!("观测结束");
}`,
      "观测开始\n观测结束", "编译成功后启动，代码自上而下执行两次 println!，分别写入一行。编辑源码但不重新编译时，旧可执行文件并不会自动改变。",
      "错误：把 main 拼作 Main 或省略 fn。更正：保持 fn main() 拼写；出现找不到入口等编译错误时先核对函数声明与文件路径。",
      "修改实验脚本后，对照输出首行确认启动的是刚编译的程序，而不是此前留在目录中的旧版本。"),
    section("占位符、print! 与换行", "宏 println! 打印后补换行，print! 不补。使用格式字符串可以把文字标签和数据拼到同一行，不必先手动把数字转成字符串。",
      "print!(\"编号 {}\", 4); 把 4 填到 {}；println!(\"，数量 {}\", 9); 续写并换行。",
      String.raw`fn main() {
    print!("记录 {}，", 4);
    // 这一条补足同一行并结束该行。
    println!("数量 {}", 9);
}`,
      "记录 4，数量 9", "第一次打印只有半行；第二次在其后接上数量并换行。这两个宏的差异是是否自动补上行末换行。",
      "错误：println!(\"编号 {}\", 4, 9); 参数数与占位符不匹配。更正：给每个普通占位符匹配一个参数，不需要的参数删掉。",
      "日志可同时输出位置和数量；自动检查时应确认空格、标点及换行对应约定。"),
  ],
  "rust-02": [
    section("用 mut 允许给同一个绑定赋值", "let 把一个名字绑定到值。默认不能重新赋值；如果需要累计或更新，先用 let mut 明确表示允许修改。",
      "let mut items = 2; items += 3; 对当前绑定进行同类型更新。",
      String.raw`fn main() {
    let mut items = 2;
    items += 3; // 同一个可变绑定从 2 变成 5。
    println!("{}", items);
}`,
      "5", "items 以 2 初始化。+= 在同一个绑定上更新其值为 5，没有创建第二个名字。",
      "错误：let items = 2; items += 3; 会被拒绝。更正：确实是同一状态更新时用 let mut；只想产生另一阶段的数据时使用另一个绑定。",
      "累加循环次数需要 mut；处理同一份输入的不同阶段时，可以用新名称或同名遮蔽保持结果只读。"),
    section("类型标注、布尔条件与范围检查", "有符号整数可表示负数，无符号整数从零开始。不同整数类型不会为一般算术自动统一；外部数值进入更小的类型时要检查，不应期待截断等于校验。",
      "let raw: i32 = 250; 冒号标注类型。u8 的范围是 0 到 255；if (0..=255).contains(&raw) 使用 bool 条件，确认范围后才 raw as u8。",
      String.raw`fn main() {
    let raw: i32 = 250;
    // 先确认输入适用于 8 位无符号字段。
    if (0..=255).contains(&raw) {
        let channel = raw as u8;
        println!("{}", channel);
    }
}`,
      "250", "250 是 i32 落在允许区间的整数，判断为真。显式转换得到数值仍为 250 的 u8。把输入换成 −1 或 256，判断为假，不会执行转换与输出。",
      "错误：把 raw as u8 当作拒绝非法值；它不会因 256 不能表示而报告失败。更正：检查范围，或后续学习 TryFrom/TryInto 时用可失败转换。",
      "传给指定字节宽度的协议字段、颜色通道或硬件寄存器前，先验证输入。"),
    section("const 与运行时只读绑定", "let 的只读限制针对绑定，不保证初值能在编译期得到。const 需要显式类型和可在编译时求值的初始化式，适合表达编译期常量，例如参与数组长度计算的值。",
      "const CELLS: usize = 6; 声明带类型的常量；let cells = CELLS - 2; 建立不可重新赋值的本地绑定。数组写作 [初始值; 长度]。",
      String.raw`fn main() {
    const CELLS: usize = 6;
    let inventory = [0; CELLS]; // 长度由编译期常量确定。
    let usable = inventory.len() - 2;
    println!("{} {}", inventory.len(), usable);
}`,
      "6 4", "编译器已知 CELLS 为 6，数组由六个 0 组成。运行时 len() 返回 6，扣掉保留的两个位置得到 4。",
      "错误：把 let size = get_count(); 的 size 当成数组类型里的编译期长度。更正：固定长度需要常量表达式；运行时长度用第九节的 Vec。",
      "静态协议尺寸、固定上限可用 const，运行时读取后但无需重新赋值的配置用 let。"),
  ],
  "rust-03": [
    section("if 可以计算一个值", "条件只有 true 和 false 两种结果，Rust 不把普通整数当成真假。if 与 else 的分支可以分别产生值，合并为同一个表达式；两侧的类型要兼容。",
      "let tag = if level >= 3 { \"复查\" } else { \"通过\" };。分支末尾的表达式没有分号，它就是分支的值。",
      String.raw`fn main() {
    let level = 3;
    // 根据边界值选择一个标签。
    let tag = if level >= 3 { "复查" } else { "通过" };
    println!("{}", tag);
}`,
      "复查", "level 正好是 3，满足 >=。第一个分支产生字符串片段，第二个分支不执行；tag 拿到第一个分支的值。",
      "错误：写 if level { ... }，整数不是 bool；或在期望值的分支末尾加分号，导致该分支变成 ()。更正：用比较产生 bool，且末项保留值。",
      "根据参数选择显示标签、阈值或费率时，用 if 表达式可直接得到一个结果。"),
    section("范围 for：明确是否遍历末项", "for 从可遍历对象依次取出元素。a..b 排除 b，a..=b 包含 b。先确定区间两端的含义，避免在最后一项上出现偏差。",
      "for n in 1..=3 { ... } 从 1 遍历到 3，包含端点。",
      String.raw`fn main() {
    for shelf in 1..=3 {
        // 三号架也有标签，所以使用包含末端的范围。
        println!("架位 {}", shelf);
    }
}`,
      "架位 1\n架位 2\n架位 3", "范围交给 for，每轮绑定一个新的 shelf；最后一个值确实为 3，循环不会输出架位 4。",
      "错误：用 1..3 期待遍历到 3。更正：需要端点就用 ..=；访问以长度为界的下标时，则通常采用 0..len。",
      "批量输出连续编号时包含最后一号；遍历从 0 起的数组下标时排除长度值。"),
    section("while 用状态控制是否继续", "当次数不是预先给出的固定范围，而是由剩余量决定时，可以用 while。条件为假时循环结束；要确保循环内推动状态接近结束条件。",
      "while remaining > 0 { remaining -= 1; } 在进入每轮前检查；如果一开始为 0，就执行零轮。",
      String.raw`fn main() {
    let mut remaining = 3;
    let mut completed = 0;
    while remaining > 0 {
        remaining -= 1; // 每轮处理一份。
        completed += 1;
    }
    println!("{} {}", remaining, completed);
}`,
      "0 3", "每轮把一项从 remaining 转到 completed，状态依次是 (2,1)、(1,2)、(0,3)。下次判断为假，输出最终状态。",
      "错误：循环体只增加 completed，不改变判断所用的 remaining，会一直执行。更正：把推进状态的动作写到能经过的路径上。",
      "消费剩余批次、按目标状态重试或轮询时，写清状态更新和最大次数。"),
  ],
  "rust-04": [
    section("参数与尾表达式返回结果", "给一段计算命名能使它在多处复用。函数签名说明输入类型和返回类型，函数体最后不加分号的表达式就是正常返回值。调用不会自动打印返回值。",
      "fn tickets(groups: i32, per_group: i32) -> i32 { groups * per_group }；fn 定义函数，参数用 名称: 类型，-> 指明返回类型。",
      String.raw`fn tickets(groups: i32, per_group: i32) -> i32 {
    groups * per_group // 尾表达式的值返回给调用者。
}

fn main() {
    println!("{}", tickets(4, 6));
    println!("{}", tickets(0, 6));
}`,
      "24\n0", "第一次返回 4×6 为 24，第二次返回 0×6 为 0。两次调用都只计算；是外层 println! 写出了数值。",
      "错误：把函数体最后写成 groups * per_group;，产生 () 而不符合 i32。更正：去掉分号或改成 return groups * per_group;。",
      "把票价、长度换算或容量计算写成返回值函数，能从不同页面调用并单独验证。"),
    section("提前 return 保护后面的计算", "前置条件不满足时，可以提前给出约定结果，避免进入不能安全执行的计算。这样的判断也叫守卫条件。真实失败原因较多时，第八节会用 Result 代替特殊数字。",
      "if bags <= 0 { return 0; } 明确结束函数；条件没有命中时，才运行后续除法。",
      String.raw`fn per_bag(items: i32, bags: i32) -> i32 {
    if bags <= 0 { return 0; } // 本例规定无袋时均分数为零。
    items / bags
}

fn main() {
    println!("{}", per_bag(13, 4));
    println!("{}", per_bag(13, 0));
}`,
      "3\n0", "13 与 4 是整数，计算整份数得到 3，余数不参与返回。第二次 bags 为 0，直接返回 0，不进行除法。",
      "错误：先执行 items / bags，再判断 bags 是否为零，会先触发除零。更正：在除法前守卫；若 0 本身也代表正常结果，要用明确的状态表达差异。",
      "计算均值、配额或单价时先拒绝无效分母，测试正常、恰好在界限和无效三条路径。"),
  ],
  "rust-05": [
    section("String 移动转移释放责任", "String 拥有可变长度的文本缓冲区。把它赋给新绑定通常转移所有权而非另复制一份文本；旧绑定不能再用来访问这个值。这样只有当前所有者负责最终释放资源。",
      "let second = first; 对这里的 String 发生移动。当 second 离开作用域，String 清理它拥有的资源。",
      String.raw`fn main() {
    let first = String::from("待归档");
    let mut second = first; // 文本的所有权移到 second。
    second.push_str("：完成");
    println!("{}", second);
}`,
      "待归档：完成", "String 从 first 移到 second，second 被声明为可变，可以追加文字。输出当前所有者里的内容，缓冲区仍由一个所有者负责。",
      "错误：移动后再写 println!(\"{}\", first);，编译器拒绝访问已移动的值。更正：后续使用 second；只需要查看时，在下一节用引用借用。",
      "把待处理文本交给归档流程后，调用方不再负责它；通过参数类型能明确表示移交。"),
    section("Copy 类型在赋值时保留原值", "i32 等 Copy 类型在赋值时保留原值，并给新绑定一份数据。之后更新新绑定不会改动旧绑定。",
      "let mut b = a; 若 a 为 i32，发生复制而不是移动。b 的可变性独立于 a。",
      String.raw`fn main() {
    let a: i32 = 12;
    let mut b = a;
    b += 1; // 只改变复制到 b 的值。
    println!("{} {}", a, b);
}`,
      "12 13", "a 赋给 b 后两个整数都可读；b 自增后 a 仍为 12。这个例子的结论适用于 Copy 类型，不表示所有赋值都复制数据。",
      "错误：把同一写法用于拥有缓冲区的 String，并且再读取旧名字。更正：先区分类型；String 的持有者交接或显式克隆应按需要选择。",
      "以原始数量为基准做单次模拟加量，不改最初登记值。"),
    section("函数参数取所有权，返回值可再次交接", "把 String 传给按值接收的函数会把所有权交给形参。函数可以消费它，也可以通过返回值把所有权交回调用者；这与把引用传入不同。",
      "fn stamp(mut text: String) -> String { ... text } 按值获取可修改的 String，末尾表达式把它移入返回值。",
      String.raw`fn stamp(mut text: String) -> String {
    text.push_str("✓");
    text // 返回时交接处理后的 String。
}

fn main() {
    let request = String::from("签收");
    let confirmed = stamp(request);
    println!("{}", confirmed);
}`,
      "签收✓", "调用时 request 移到 text。text 被追加并随返回值移到 confirmed；此时可用的是 confirmed，而不是最初的 request。",
      "错误：把 stamp(request) 的返回值无视，又想读取 request。更正：绑定返回值；如果函数只需要读，改接口为借用。",
      "多阶段数据处理用返回值交接更新后的拥有对象，避免同时保留已移交的旧绑定。"),
  ],
  "rust-06": [
    section("共享借用不夺走所有权", "共享引用让函数读取现有值，而不接手释放责任。字符串读取函数常接收 &str，既可接收字面量，也可读一个 String 的文本视图。",
      "fn report(text: &str) -> usize { text.len() }；调用 report(&memo) 时，&String 可以转换为 &str。len() 统计 UTF-8 字节而不是中文字符个数。",
      String.raw`fn report(text: &str) -> usize {
    text.len()
}

fn main() {
    let memo = String::from("plan-6");
    // 借给 report 读取，memo 仍然是所有者。
    println!("{}", report(&memo));
    println!("{}", memo);
}`,
      "6\nplan-6", "ASCII 文本 plan-6 有六个字节。report 返回长度，借用结束后，main 仍可打印原 String。",
      "错误：仅为统计长度却让函数接收 String，调用时会移动它。更正：不需要接管文本就把参数设成 &str。",
      "验证、统计和日志预览往往只需读文本，用共享引用避免复制或移动整块数据。"),
    section("独占可变借用修改原值", "可变引用让函数修改一个仍由别人拥有的对象。在相关借用仍有效时，不能同时使用与它冲突的共享或可变引用。读完再改，或缩小借用范围，可让意图清楚。",
      "fn append_label(text: &mut String) 接收可变引用；调用者声明 let mut name，再传 &mut name。",
      String.raw`fn append_label(text: &mut String) {
    text.push_str("-ok"); // 修改借来的 String，不移动所有权。
}

fn main() {
    let mut name = String::from("采样");
    let before = &name;
    println!("{}", before);
    append_label(&mut name);
    println!("{}", name);
}`,
      "采样\n采样-ok", "先经共享引用打印「采样」；before 不再使用后，可以临时借给 append_label 修改。函数返回后 main 打印更新后的原对象。",
      "错误：如果在 append_label(&mut name) 之后还有 println!(\"{}\", before)，两个借用会冲突。更正：先用完 before，再借用修改，或先复制确实要保留的旧文本。",
      "给数据添加校验标志时用可变借用；观察原记录的代码先完成读取，再进行写入。"),
    section("借用数值数组的一段", "数组切片是已有元素的一段视图，不复制元素。范围从起点开始，到终点之前结束；新切片的第一个位置总是从 0 算起。",
      "let middle = &numbers[1..3]; 借用原数组下标 1、2 两项。",
      String.raw`fn main() {
    let numbers = [8, 13, 21, 34];
    let middle = &numbers[1..3]; // 包括 1 和 2，不包括 3。
    println!("{} {}", middle[0], middle[1]);
}`,
      "13 21", "middle[0] 读取 numbers[1]，middle[1] 读取 numbers[2]。两项仍由原数组保管。",
      "错误：把原下标 2 当成 middle 的下标 2，超出这份两项切片。更正：按切片长度访问；范围来自外部时用 numbers.get(start..end) 检查。",
      "只读处理一批采样中的固定区间，不必创建新的数组。"),
  ],
  "rust-07": [
    section("结构体让相关数据保持在一起", "结构体用具名字段把属于同一个对象的值放在一起。字段名说明值的含义，读写时不必记忆元组位置，同一类型的多个实例分别保存自己的状态。",
      "struct Reading { station: u32, value: i32 } 定义两个字段；Reading { station: 4, value: 20 } 构造实例；record.value 读写 value。",
      String.raw`struct Reading {
    station: u32,
    value: i32,
}

fn main() {
    let mut record = Reading { station: 4, value: 20 };
    // 只校准读数，不改记录所属站点。
    record.value += 2;
    println!("站点 {}：{}", record.station, record.value);
}`,
      "站点 4：22", "构造时给两个字段各自赋值。record 是可变绑定，value 从 20 改成 22，station 仍为 4。",
      "错误：省略必填字段，或用不匹配的类型给某字段赋值。更正：按字段清单写全，使用正确的值类型；如果允许缺失，明确使用 Option。",
      "数据记录既有标识又有测量值时，用一条结构体记录能保证两个字段共同传递和更新。"),
    section("枚举表示互斥的业务状态", "枚举表示「当前恰好是其中一种」。每个变体能携带自己的数据，处理时只从所匹配的变体读取数据，避免多个布尔字段组合出不可能的状态。",
      "enum Job { Queued, Finished(u32) }。用 Job::Finished(3) 构造带数值的变体；match job { Job::Queued => ..., Job::Finished(count) => ... } 拆出对应数据。",
      String.raw`enum Job {
    Queued,
    Finished(u32),
}

fn describe(job: Job) {
    match job {
        Job::Queued => println!("排队中"),
        Job::Finished(count) => println!("完成 {} 项", count),
    }
}

fn main() {
    describe(Job::Queued);
    // 已完成状态才有处理数量。
    describe(Job::Finished(3));
}`,
      "排队中\n完成 3 项", "Queued 不带数据，第一条规则只打印提示。Finished(3) 命中第二条规则并绑定 count 为 3，打印对应结果。",
      "错误：只为 Finished 写分支，不处理 Queued，match 不完整。更正：同时写出其他状态；用通配符前要确认它不会掩盖需要单独处理的新状态。",
      "用枚举表达订单进度、读取状态或设备模式，让不同状态持有各自必要的字段。"),
    section("Option 明确区分缺失与零", "Option<T> 把「可能没有结果」写在类型里。Some(value) 表示取到了有效值，包括 0；None 表示缺失。调用者不必猜测特殊数字的含义。",
      "fn lookup(id: u32) -> Option<u32>；用 Some(0) 包住有效整数；match result { Some(quantity) => ..., None => ... } 处理两条路径。",
      String.raw`fn lookup(id: u32) -> Option<u32> {
    if id == 2 { Some(0) } else { None }
}

fn main() {
    for id in [2, 9].iter().copied() {
        // 记录存在不等于库存大于零。
        match lookup(id) {
            Some(quantity) => println!("剩余 {}", quantity),
            None => println!("记录缺失"),
        }
    }
}`,
      "剩余 0\n记录缺失", "编号 2 命中，数量虽然为 0，仍走 Some。编号 9 没记录，从 None 分支输出缺失提示。",
      "错误：对不确定存在的结果直接调用 unwrap()，遇到 None 会中断。更正：用 match 或 if let；缺省值不丢失业务区别时才用 unwrap_or。",
      "搜索库存、获取最近一次读数或读取可选配置时，用 Option 把正常缺失与现存值区分开。"),
  ],
  "rust-08": [
    section("Result 同时保留成功值与失败原因", "遇到可恢复的错误，调用者通常需要知道为什么失败。Result<T,E> 与 Option 的差别在于 Err 携带原因，程序可以决定重试、提示或报告，而不是丢掉细节。",
      "fn parse_level(raw: &str) -> Result<u8, &'static str>。Ok(level) 携带成功值；Err(\"...\") 携带固定提示。parse::<u8>() 表示按 8 位无符号整数解析。",
      String.raw`fn parse_level(raw: &str) -> Result<u8, &'static str> {
    match raw.parse::<u8>() {
        Ok(level) if level <= 10 => Ok(level),
        Ok(_) => Err("等级不能超过 10"),
        Err(_) => Err("需要非负整数"),
    }
}

fn main() {
    // 分别验证成功、业务范围错误和格式错误。
    for input in ["7", "12", "x"].iter() {
        match parse_level(input) {
            Ok(level) => println!("等级 {}", level),
            Err(message) => println!("{}", message),
        }
    }
}`,
      "等级 7\n等级不能超过 10\n需要非负整数", "7 先成功解析并通过上限判断；12 可以解析为 u8，但违反业务约束；x 无法解释为 u8，命中解析错误。",
      "错误：parse::<u8>().unwrap() 会把预期的用户输入错误变成程序中断。更正：先匹配 Result，再按失败类型给出上下文说明。",
      "用户输入、文件头字段与配置读取都可能失败，保留可区分的原因有助于定位数据问题。"),
    section("问号把失败交给调用者", "连续做几步可失败操作时，每步都手写 match 会使正常路径难读。? 在 Ok 时取出值继续执行，在 Err 时提前从当前函数返回可转换的错误。",
      "let offset = parse_delta(raw)?; 用在返回兼容 Result 的函数中。这里各步骤的错误类型相同，失败原因原样返回。",
      String.raw`fn parse_delta(raw: &str) -> Result<i32, &'static str> {
    raw.parse::<i32>().map_err(|_| "增量格式错误")
}

fn apply(base: i32, raw: &str) -> Result<i32, &'static str> {
    let delta = parse_delta(raw)?; // 无效时立刻返回，不做相加。
    base.checked_add(delta).ok_or("结果超出范围")
}

fn main() {
    for raw in ["5", "x"].iter() {
        match apply(10, raw) {
            Ok(value) => println!("{}", value),
            Err(message) => println!("{}", message),
        }
    }
}`,
      "15\n增量格式错误", "字符串 5 成功转换为整数，? 解出 5，checked_add 得到 15。x 转成 Err，? 提前返回，随后由 main 负责输出消息。",
      "错误：把 ? 写进返回普通 i32 的函数，或不处理 checked_add 的空状态。更正：让签名明确返回 Result，并用 ok_or 把可能的溢出变成错误。",
      "读取、验证、转换多步串联时，用 ? 逐层传回失败，由最了解用户场景的一层决定如何提示。"),
  ],
  "rust-09": [
    section("Vec：用 push 从尾部追加", "Vec<T> 是同类型元素的有序、可增长序列。push 把一个元素放在当前最后一项之后，长度相应增加。",
      "let mut values = vec![5, 13]; values.push(21); values.len() 返回元素数。",
      String.raw`fn main() {
    let mut values = vec![5, 13];
    values.push(21); // 追加后长度变为三。
    println!("{:?}，共 {} 项", values, values.len());
}`,
      "[5, 13, 21]，共 3 项", "追加得到 [5, 13, 21]，len 返回 3；push 不会交换原来的两个元素。",
      "错误：试图用 values[2] = 21 将新元素写到当前尾部之外。更正：已有位置可用下标更新；新增元素使用 push。之后用新的 len 判断有效下标。",
      "将收到的事件按到达顺序加入日志，旧事件顺序不变。"),
    section("filter 只保留通过条件的项", "filter 为每项判定是否保留，不会改变该项的值。它本身返回仍待消费的迭代器；本例用 for 依次将筛选结果取出来。",
      "numbers.iter().copied().filter(|n| *n >= 10)；copied 从借用中复制整数，filter 的判定仍接收对当前整数的引用。",
      String.raw`fn main() {
    let numbers = vec![12, 3, 15];
    // 只观察哪些值达标；暂不改变数值或求和。
    for value in numbers.iter().copied().filter(|n| *n >= 10) {
        println!("{}", value);
    }
}`,
      "12\n15", "for 请求元素时，filter 对 12、3、15 分别测试。3 不符合条件，原数列仍有 3；打印的 12、15 不被转换。",
      "错误：把门槛条件写进 map，得到一系列 true/false 而非保留的数值。更正：只想选项时用 filter。",
      "只读取达到维护阈值的测量项，便于先核对规则再做汇总。"),
    section("iter_mut 经由可变引用修改原元素", "iter_mut 逐项给出可变引用，不接管向量的所有权。在循环内解引用并写入，改动留在原向量中。",
      "for item in values.iter_mut() { *item += 1; }；向量绑定需要允许可变借用。",
      String.raw`fn main() {
    let mut values = vec![6, 10];
    for item in values.iter_mut() {
        *item += 1; // 解引用后更新对应的元素。
    }
    println!("{:?}", values);
}`,
      "[7, 11]", "每次循环只借用当前元素，分别把 6 与 10 调到 7 与 11。借用结束后，main 仍可读取原向量。",
      "错误：改为 iter() 后经共享引用写入。更正：更新原值用 iter_mut()；只读则用 iter()。",
      "为原记录加上统一校准量；保留同一个向量以便其他步骤继续使用。"),
  ],
  "rust-10": [
    section("断言检验契约而不是只看打印", "测试检查输入与结果是否满足约定。assert_eq! 在不相等时中断并显示差异；一次覆盖临界值两侧，比只运行一个正常数据更能发现分支条件写错。",
      "assert_eq!(actual, expected); 第一项是代码计算值，第二项是根据规则独立写出的预期。不应用同一条待测公式计算预期。",
      String.raw`fn fee(items: u32) -> u32 {
    if items >= 5 { 0 } else { 3 }
}

fn main() {
    // 免运费从五件开始：测门槛前、门槛上以及门槛后。
    assert_eq!(fee(4), 3);
    assert_eq!(fee(5), 0);
    assert_eq!(fee(6), 0);
    println!("三项边界检查通过");
}`,
      "三项边界检查通过", "4 件仍需支付 3；5 与 6 件命中免运费。断言都通过，才打印提示；若把 >= 写成 >，第二条断言就会失败。",
      "错误：assert_eq!(fee(5), fee(5)); 比较同一个计算不能发现费率错误。更正：从明确的业务规则写出独立预期值。",
      "对折扣门槛、分页边界或容量限制，至少验证临界点前一项、该项与后一项；断言适合测试，不替代面向用户的错误处理。"),
    section("测试函数与普通入口分离", "在项目里，测试由测试运行器收集和执行，不必在正常启动时打印测试报告。小型纯计算最适合写成独立函数，再用 #[test] 覆盖边界行为。",
      "#[cfg(test)] 使模块仅在测试构建中编译；#[test] 标记测试函数。单文件本地可用 rustc --test main.rs 后运行产物；Cargo 工程用 cargo test。网页运行示例走普通 main。",
      String.raw`fn remaining(total: u32, used: u32) -> u32 {
    total.saturating_sub(used)
}

fn main() {
    println!("剩余 {}", remaining(10, 7));
}

#[cfg(test)]
mod tests {
    #[test]
    fn exhausted_capacity_stays_at_zero() {
        // 已用数量异常超标时，剩余量仍按零处理。
        assert_eq!(super::remaining(10, 11), 0);
    }
}`,
      "剩余 3", "普通构建只从 main 开始，10 减 7 后输出 3。测试构建则检查 10 减 11 的饱和减法得到 0，而不是低于无符号下限；测试运行器另有自己的报告。",
      "错误：直接用 rustc main.rs，以为执行过 #[test]。更正：使用 rustc --test 或 cargo test，明确区分业务输出与测试报告。",
      "把计费、配额或转换逻辑从界面拆成小函数，再用独立测试组织典型和异常输入，避免手工重复点页面。"),
  ],
};
