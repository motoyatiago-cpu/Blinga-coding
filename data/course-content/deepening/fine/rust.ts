import { micro, type FineLessons } from "./types";

export const rustFine: FineLessons = {
  "rust-01": {
    practice: [
      ["在两次打印之间新增一行「测量中」，先运行旧产物，再重新编译运行。", "旧产物仍只打印开始/结束；重新编译后的三行依次为观测开始、测量中、观测结束。在线环境重新运行即重新编译。"],
      ["把两处数据改为记录 7、数量 0，分别尝试将第一处 print! 改成 println!、改回 print!。", "第一版换成两行；改回后同一行打印记录 7，数量 0。"],
    ],
    more: [
      micro("用编号指定输出参数顺序", "同一份数据有时需要重复出现，或按不同顺序显示。带编号的格式占位符可以指定参数位置，从 0 开始。", "println!(\"{1}：{0}\", count, name); {0} 为第一个参数，{1} 为第二个。",
        String.raw`fn main() {
    // 传入顺序与显示顺序不同。
    println!("{1}：{0} 张（{1}组）", 7, "东区");
}`, "东区：7 张（东区组）", "两处 {1} 都取「东区」；{0} 取整数 7，无需传入第二份东区。", "改成参数 12 与「北区」，只让名称出现在行首一次。", "输出「北区：12 张」。没有未使用的格式参数。"),
      micro("使用 Debug 格式查看组合值", "普通 {} 面向直接显示；数组等组合值常不支持这种格式。初步检查结构时使用 {:?}，可读到元素排列，而不是手工分项打印。", "println!(\"{:?}\", items); 其中 :? 指定 Debug 格式。",
        String.raw`fn main() {
    // 调试输出展示组合值的形状。
    let room = (3, "东");
    println!("{:?}", room);
}`, "(3, \"东\")", "数字直接显示，字符串由 Debug 格式附加双引号，两个值一同保留在圆括号内。", "把元组改成 (5, \"南\", true)，仍只用一个占位符。", "打印 (5, \"南\", true)；末项显示小写 true。"),
      micro("format! 构造文本但不直接打印", "当文本还要保存、拼接或发给别的代码时，使用 format! 得到 String；println! 的作用是把格式化结果写到标准输出。", "let label = format!(\"{}-{:03}\", section, number); {:03} 给数字补零至至少三位。",
        String.raw`fn main() {
    let label = format!("架位-{:03}", 8);
    println!("准备完毕"); // 构造 label 本身没有写出任何一行。
    println!("{}", label);
}`, "准备完毕\n架位-008", "首先在内存形成「架位-008」，然后由两次 println! 按顺序输出。宽度是下限，不会截断更长的数字。", "只把 8 改成 1240，并新增一行使用同一 label。", "输出准备完毕，之后连续两行架位-1240，末尾的 0 不被截去。"),
      micro("用双花括号显示字面花括号", "格式字符串把花括号当成参数标记。若输出本身需要包含花括号，必须把左、右花括号各写两次。", "println!(\"{{标签}}\") 逐字输出一对花括号；普通的 {} 仍为占位符。",
        String.raw`fn main() {
    // 外层花括号是文字，里面的 {} 才填入数据。
    println!("{{编号：{}}}", 6);
}`, "{编号：6}", "宏在编译时读格式。头尾各有一个转义的花括号，内侧占位符接收数字 6。", "将标签换成「批次」，数据用 12；再试删除最外层的一只左花括号。", "正确时显示 {批次：12}；删一个左括号后格式串匹配失败，需成对转义。"),
    ],
  },
  "rust-02": {
    practice: [
      ["从 4 开始，加 5 后打印，并另试删去 mut。", "可变版本输出 9；删去 mut 后编译失败，因为 += 需要更新原变量。"],
      ["把范围检查包装成两条分支，对 −1、0、255、256 分别输出整数或「无效」。", "按顺序得到无效、0、255、无效；只有中间两项才执行转换。"],
      ["把 CELLS 改为 9，用 6 填充数组、保留三个位置，并输出长度、可用数量与最后一项。", "依次为 9、6、6。数组长度与最后一项的值是不同概念。"],
    ],
    more: [
      micro("数字字面量可直接标记类型", "数字后缀在声明处指明类型，避免小字面量先被推断到其他类型。相加的两个整数通常必须同类型；不要寄望自动提升到较宽类型。", "let width = 9u16; 与 let width: u16 = 9; 都把 width 设为 u16。",
        String.raw`fn main() {
    let batches = 3u16;
    let per_batch = 12u16;
    // 两个乘数均为 u16。
    let total = batches * per_batch;
    println!("{}", total);
}`, "36", "类型由后缀明确决定，本例数值 36 在 u16 范围内。更大的乘法仍需留意溢出。", "只把 per_batch 的后缀改成 u8 查看编译提示，再用 u16::from(per_batch) 恢复正确乘法。", "未转换时类型不匹配；安全扩大 u8 后仍输出 36。"),
      micro("char、字符数与 UTF-8 字节数", "单引号是一个 Unicode 标量值；双引号是文本。文本 .len() 计 UTF-8 字节，.chars().count() 计标量值，两者不一定相同，也不一定等于用户眼中的可见字符个数。", "'海' 是 char；\"海A\" 是 &str；'海'.len_utf8() 得到它在 UTF-8 中的字节数。",
        String.raw`fn main() {
    let tag = '海';
    let text = "海A";
    // 同样两项文字，字节数和字符数不同。
    println!("{} {} {}", tag.len_utf8(), text.len(), text.chars().count());
}`, "3 4 2", "单个「海」占 3 字节，ASCII 字母 A 占 1 字节；文本共 4 字节、2 个标量值。", "把文本改为「海风AB」，tag 改为 'A'。", "输出 1 8 4，ASCII 单字符占 1 字节。"),
      micro("给元组的元素起名字", "元组按固定位置将不同类型的少量值组合在一起。解构可直接取出成员，比在后续反复使用位置更直观。", "let (count, active) = (8, true); 若只取第一项，可写 let (count, _) = pair;",
        String.raw`fn main() {
    let cell = (8, true);
    // 解构把一格的数量与启用状态分别命名。
    let (count, enabled) = cell;
    println!("{} {}", count, enabled);
}`, "8 true", "第一个元素绑定到 count，第二个绑定到 enabled；两个值的类型分别推断。", "交换元组中 8 和 true 的先后，同时改写解构，保持输出顺序不变。", "输出仍是 8 true；解构顺序与元组位置一致，打印顺序独立。"),
      micro("同名 let 建立新的绑定", "遮蔽允许同一个名字在后续代码中表示新阶段的结果。不同于赋值，新绑定甚至可以保存另一种类型。", "let active = active >= 3; 右侧先读旧 active，左侧再绑定新的布尔值。",
        String.raw`fn main() {
    let active = 4;
    // 将原来的整数转换为后续只需要的布尔状态。
    let active = active >= 3;
    println!("{}", active);
}`, "true", "右侧使用旧的整数 4 比较阈值，结果 true 被写入新绑定。后面再引用 active，得到的是布尔值。", "把原始 4 改成 2，并尝试把第二行声明改成对同名变量的普通赋值。", "新 let 的版本显示 false；普通赋值不能把 bool 写到整数变量。"),
    ],
  },
  "rust-03": {
    practice: [
      ["让 level 依次取 2、3、4，沿用 >= 3 的分支并逐项显示标签。", "依次输出通过、复查、复查；3 本身进入复查分支。"],
      ["把范围改为 2..=4，再改为 2..4 分别执行。", "第一版显示架位 2、3、4；第二版排除末项，仅显示架位 2、3。"],
      ["每轮最多处理两份：remaining=5 时允许最后只处理一份；仍打印剩余量和累计处理份数。", "三轮分别处理 2、2、1，最后输出 0 5。另测 0 时为 0 0。"],
    ],
    more: [
      micro("loop 可通过 break 交回计算结果", "loop 没有进入前判断，适合先做一次工作再决定是否结束。带值的 break 可让整个 loop 表达式产生一个结果。", "let result = loop { if done { break value; } }; 不能在普通 while 中用 break value。",
        String.raw`fn main() {
    let mut level = 1;
    let first_full = loop {
        level *= 2; // 每轮把容量翻倍。
        if level >= 9 { break level; }
    };
    println!("{}", first_full);
}`, "16", "容量依次为 2、4、8、16，到 16 首次达到门槛并返回。需要保证至少一条路径能终止。", "把门槛改为 8 与 17，各运行一次。", "分别得到 8 与 32；正好等于门槛时无需再翻倍。"),
      micro("给外层循环标注跳出目标", "无标签 break 默认只退出最内层。如果在二维扫描中已经确定结果，给外层循环起标签可以一次结束两层。", "'rows: for ... 在外层循环前加标签；break 'rows 指定退出该层。",
        String.raw`fn main() {
    'rows: for row in 1..=3 {
        for col in 1..=3 {
            if row + col == 4 {
                println!("{} {}", row, col);
                break 'rows; // 只报告第一个命中。
            }
        }
    }
}`, "1 3", "第 1 行的第 3 列命中，break 'rows 连外层也结束，不会再打印第 2、3 行的命中点。", "先把目标和改为 5，再把外层标签 break 改为普通 break 对照。", "带标签只输出 2 3；不带标签继续到第 3 行，另输出 3 2。"),
      micro("match 按顺序匹配值与区间", "多种取值可用 match 表达，编译器要求分支覆盖全部可能。命中的是第一条符合模式的分支，_ 用来兜底。", "match n { 0 => ... , 1..=3 => ... , _ => ... }；匹配范围包含两端。",
        String.raw`fn main() {
    let count = 3;
    let tag = match count {
        0 => "空批次",
        1..=3 => "小批次",
        _ => "其他批次",
    };
    println!("{}", tag); // 3 在小批次范围内。
}`, "小批次", "0 只匹配第一种，3 命中包含端点的范围；未归类值走兜底。", "依次测试 0、1、4，仍保留所有分支。", "得到空批次、小批次、其他批次。"),
      micro("continue 跳过无效行之后仍处理下一行", "跳过某一项并不退出循环。适合遗漏有瑕疵的单条记录，而保留后面有效的记录。", "if !id.starts_with(\"S-\") { continue; }；合法记录的处理语句写在后面。",
        String.raw`fn main() {
    for id in ["S-1", "?", "S-2"].iter() {
        if !id.starts_with("S-") {
            continue; // 只忽略当前这一行。
        }
        println!("{}", id);
    }
}`, "S-1\nS-2", "第二项不以 S- 开头，结束本轮，但还会读取第三项。", "插入一项空字符串和一项 S-3。", "空字符串不会打印，S-3 与其他合法编号都按输入顺序输出。"),
      micro("break 遇到哨兵后停止遍历", "某些协议以显式标志代表结束。读到标志后使用 break，不应继续使用该标志之后的值。", "if id == \"END\" { break; }；迭代器中尚未访问的项不会再进入循环体。",
        String.raw`fn main() {
    for &id in ["北门", "END", "西门"].iter() {
        if id == "END" {
            break; // 后续不属于这段有效记录。
        }
        println!("{}", id);
    }
}`, "北门", "第二项匹配结束标志，退出整个循环，不打印西门。", "把 END 放到首项后执行；再改为 continue 检查差异。", "break 版没有输出；continue 版会输出后续两扇门。"),
    ],
  },
  "rust-04": {
    practice: [
      ["调用 tickets 计算两组数据 (2,9) 和 (1,7)，把结果相加后只打印一次。", "输出 25；函数本身不打印 18 和 7，也不改变传入的参数。"],
      ["依次调用 per_bag(15, 4)、per_bag(15, -2)、per_bag(2, 3)，说明两个 0 的原因。", "输出 3、0、0。负袋数由守卫直接返回；2÷3 在有效计算中也得到整数份数 0。"],
    ],
    more: [
      micro("带分号语句与块的尾表达式", "Rust 的块可先准备局部数据，再用尾表达式产生值。尾表达式加分号后，其值被丢弃，块会返回 ()。", "let price = { let old = 12; old - 2 }; 块内 old 在右花括号以外不可用。",
        String.raw`fn main() {
    let final_price = {
        let base = 18;
        let coupon = 4;
        base - coupon // 作为整块的值。
    };
    println!("{}", final_price);
}`, "14", "在块中算出 18−4，结果写入 final_price；base 与 coupon 不会泄漏到外层。", "添加整数手续费 2，先扣优惠再加手续费；另试尾表达式加分号并用原 {} 输出。", "正确版本输出 16；带分号时得到 ()，不能用普通 {} 直接格式化它。"),
      micro("只做动作的函数默认返回 ()", "函数可以只触发动作而不交回计算结果。省略返回类型时等于返回 ()，通常称为单元值。", "fn announce(count: i32) { ... }；无返回内容的路径可用 return;。",
        String.raw`fn announce(count: i32) {
    if count == 0 { return; } // 空批次不发通知。
    println!("新增 {} 项", count);
}
fn main() {
    announce(0);
    announce(2);
    println!("整理结束");
}`, "新增 2 项\n整理结束", "第一次调用无输出就返回；第二次发出通知，再由 main 正常继续。", "改成 count <= 0 时都无通知，分别传入 −1、1、3。", "依次输出新增 1 项、新增 3 项、整理结束，不出现负数量。"),
      micro("调用顺序与参数顺序是两回事", "函数声明可以写在 main 后。调用位置不要求源码上先出现声明；然而传入参数的顺序必须与签名一致，特别是两个形参同类型时。", "remaining(total: i32, used: i32) 与调用 remaining(9, 4) 按位置对应。",
        String.raw`fn main() {
    println!("{}", remaining(9, 4));
    println!("{}", remaining(4, 9));
}
fn remaining(total: i32, used: i32) -> i32 {
    // 两个参数同类型，位置却不能随意交换。
    total - used
}`, "5\n-5", "第一个参数为总量，第二项从总量中扣减；编译器不会因为参数顺序在业务上不合理就拒绝。", "用总量 20、已用 14 调用一次；再误把实参反过来观察差异。", "正确为 6；颠倒时是 −6，说明应给实参取有含义的名称。"),
      micro("把同签名的小函数当成参数", "相同的计算流程可调用不同的规则。函数指针类型写清参数和结果的类型，调用点决定使用哪条规则。", "fn(i32) -> i32 是一个接受 i32 并返回 i32 的函数指针类型。",
        String.raw`fn evaluate(units: i32, rule: fn(i32) -> i32) -> i32 {
    rule(units)
}

fn double(units: i32) -> i32 {
    units * 2
}

fn main() {
    // 复用 evaluate，在调用位置决定规则函数。
    let amount = evaluate(6, double);
    println!("{}", amount);
}`, "12", "evaluate 收到函数 double 作为 rule，将 6 交给它并把结果返回。函数参数中写 double，不加调用括号。", "另写一个返回 units + 3 的规则函数，传给 evaluate 计算同样的 6。", "输出 9；evaluate 的逻辑和签名保持不变。"),
    ],
  },
  "rust-05": {
    practice: [
      ["把字符串从 first 移到 second，再移到 archived；只在 archived 上追加「（只读）」并打印。", "输出待归档（只读）；先前两个绑定不再是可以打印 String 的所有者。"],
      ["令 a 初始值为 8，复制给可变 b 后加 3，再只打印 a 和 b。", "输出 8 11；若改为给 b 直接赋 0，则输出 8 0。"],
      ["分别实现取 String 并返回它的加前缀函数与原 stamp，令同一份文本先加「已接收：」再盖章。", "先后用返回值交接，最终输出已接收：签收✓。"],
    ],
    more: [
      micro("退出内层作用域时释放拥有值", "名字只在声明它的作用域里有效。Rust 在值的当前所有者离开作用域时清理尚未移走的值。本例的小类型仅为观察清理时刻。", "{ let item = Notice(...); ... }；Drop::drop 用于观察自动销毁，不应手动调用它。",
        String.raw`struct Notice(&'static str);
impl Drop for Notice {
    fn drop(&mut self) {
        println!("释放 {}", self.0);
    }
}
fn main() {
    {
        let _card = Notice("工作票");
        println!("使用中");
    } // _card 在这里结束，编译器自动安排清理。
    println!("已离开内层");
}`, "使用中\n释放 工作票\n已离开内层", "尽管名字以 _ 开头，_card 仍是绑定并拥有值；离开内层时才清理。_ 本身是通配符，不是绑定。", "在 _card 后新增 _folder = Notice(\"文件夹\")，确认清理次序。", "使用中后先释放文件夹，再释放工作票，然后才打印已离开内层。"),
      micro("移动一个字段不一定移动整个元组", "对元组中的 String 字段单独取值可以只移动这个字段。仍存在的整数成员可以使用，但不能再把包含已移动成员的整个元组当成完整值。", "let text = entry.0; 若 .0 是 String，发生移动；.1 可在仍有效时单独读取。",
        String.raw`fn main() {
    let entry = (String::from("前台"), 6);
    let label = entry.0; // 只移交文本成员。
    println!("{} {}", label, entry.1);
}`, "前台 6", "文本移动到 label，整数成员仍可读；把 entry 整体交给打印则会触及已经搬走的内容。", "让元组携带第三项布尔值，移走文本后只打印另两项。", "例如 (\"前台\" 的 String, 6, true) 输出 6 true；不读取已移动的 .0。"),
      micro("显式 clone 文本以保留原稿", "String 赋值通常移动所有权。如果确实要持有两段相同但将独立编辑的文本，用 clone 创建副本；只借来读不需要复制。", "let mut draft = original.clone(); draft.push_str(后缀);",
        String.raw`fn main() {
    let original = String::from("原稿");
    let mut draft = original.clone(); // 此处需要两个独立的 String。
    draft.push_str("（校验中）");
    println!("{}", original);
    println!("{}", draft);
}`, "原稿\n原稿（校验中）", "clone 保留了 original 的所有权，并交给 draft 新的 String。对 draft 追加内容不影响 original。", "把后缀改成「（已核对）」，再试用 let mut draft = original 执行原输出代码。", "clone 版本分别输出原稿和原稿（已核对）；直接移动版本无法再打印 original。"),
    ],
  },
  "rust-06": {
    practice: [
      ["将 memo 改为「茶-8」，保持 report 按字节计数，再补一句打印 .chars().count() 比较。", "report 输出 5，原字符串仍为茶-8，字符计数为 3。"],
      ["让追加函数按参数选择后缀，先共享借用打印原文，然后分别追加「-甲」与「-乙」。", "原始行是采样，最终是采样-甲-乙；读完第一次借用才开始修改。"],
      ["把 middle 的范围改成 0..2。再尝试读取 middle[2] 之前先比较该下标和 middle.len()。", "两项是 8 13；下标 2 已不小于长度，应在访问前判定为无效。"],
    ],
    more: [
      micro("把可变切片拆成不重叠的两段", "对同一数组同时建立两个任意可变借用，编译器不会凭人眼认为下标分离。split_at_mut 直接产出前后互不重叠的两段，可同时修改。", "let (left, right) = values.split_at_mut(mid); mid 可等于长度，但不能超出。",
        String.raw`fn main() {
    let mut values = [1, 2, 3, 4];
    let (left, right) = values.split_at_mut(2);
    // 两段不共享任何元素。
    left[0] += 10;
    right[0] += 20;
    println!("{:?}", values);
}`, "[11, 2, 23, 4]", "左段下标 0 对应原数组第 0 项，右段下标 0 对应原第 2 项；两次修改不冲突。", "改为从位置 3 拆分，更新 left[2] 与 right[0]，增量分别为 10 和 20。", "输出 [1, 2, 13, 24]；左段有效下标 2，右段唯一的下标是 0。"),
      micro("标注返回引用借自哪个参数", "生命周期标记描述引用的有效期关系，不会延长值本身的寿命。返回值来自第一个参数时，可用同一标记连接这两处，第二个参数无需拥有相同的有效期。", "fn choose<'a>(title: &'a str, caption: &str) -> &'a str，'a 把返回值与 title 相联系。",
        String.raw`fn main_title<'a>(title: &'a str, temporary: &str) -> &'a str {
    println!("附注：{}", temporary);
    title // 返回借自 title 的视图。
}
fn main() {
    let saved = String::from("潮位记录");
    let chosen;
    {
        let brief = String::from("仅预览");
        chosen = main_title(&saved, &brief);
    }
    println!("{}", chosen);
}`, "附注：仅预览\n潮位记录", "短命的 brief 只需要活过函数调用；chosen 借的是外层仍存在的 saved，因此可以在 brief 离开后读取。", "改用外层文本「日照记录」「新的附注」，保留内外作用域；另试令函数直接返回 temporary。", "正常输出附注：新的附注、日照记录；直接返回 temporary 与签名的生命周期关系不符。"),
      micro("借用返回值不能来自即将销毁的本地文本", "返回局部 String 的引用会留下悬垂引用，Rust 不允许。需要把刚创建的文本交给调用者时，直接返回拥有的 String。", "fn label(n: u32) -> String { format!(...) } 按值返回，调用者取得所有权，可再借用。",
        String.raw`fn label(shelf: u32) -> String {
    let text = format!("架位 {}", shelf);
    text // 移交新建文本的所有权。
}
fn main() {
    let owned = label(4);
    let view: &str = &owned;
    println!("{}", view);
}`, "架位 4", "text 移入 owned 后由调用者释放；借用它建立的 view 不负责释放，不能比 owned 更久。", "改为生成「层 2 / 架位 5」，再用 .starts_with(\"层\") 检查调用者借来的视图。", "输出文本为层 2 / 架位 5；检查结果为 true。"),
      micro("用 str.get 安全检查 UTF-8 切片边界", "字符串切片的范围以字节计数，而且两端必须是合法的字符边界。get 在任一边界无效时返回 None，不会直接触发 panic。", "text.get(start..end) 尝试借用文本片段；unwrap_or(提示) 为 None 提供备用文本。",
        String.raw`fn main() {
    let label = "晴天";
    // 第一个汉字恰好占三个 UTF-8 字节。
    println!("{}", label.get(0..3).unwrap_or("边界无效"));
    println!("{}", label.get(0..1).unwrap_or("边界无效"));
}`, "晴\n边界无效", "0 与 3 是字符边界，所以第一段可读；1 切进了「晴」的编码中间，第二段不会产生片段。", "把文本改为「微风A」，分别检查 3..6 与 1..4 两个范围。", "依次是风、边界无效；已知的字节边界不能不加检查地套用到任意文本。"),
    ],
  },
  "rust-07": {
    practice: [
      ["创建站点 3 初值 17、站点 8 初值 19 两个 Reading，只给后一个加 4，逐个打印。", "输出站点 3：17 和站点 8：23；更新一个实例不会改变另一个。"],
      ["给 Job 增加 Failed(&'static str) 与对应分支；依次处理排队、失败原因「缺少输入」、完成 0。", "输出排队中、失败：缺少输入、完成 0 项；失败原因只从对应变体取。"],
      ["使 lookup(3) 返回 Some(5)，分别查编号 2、4、3。", "依次输出剩余 0、记录缺失、剩余 5，None 不等于 Some(0)。"],
    ],
    more: [
      micro("字段简写和更新语法", "当变量名与字段名一致，可以只写一次名字。结构体更新表达式可覆盖个别字段，其他字段从现有实例取得；遇到非 Copy 字段时可能发生移动。", "Area { length, ..base } 用同名 length，其他字段由 base 补齐。",
        String.raw`struct Area {
    length: u32,
    width: u32,
}
fn main() {
    let base = Area { length: 7, width: 3 };
    let length = 9;
    // 只替换长度，宽度是可复制整数。
    let next = Area { length, ..base };
    println!("{} {}", next.length * next.width, base.length * base.width);
}`, "27 21", "next 的长为 9、宽为 3；base 的整数被复制并非移走，因此仍能独立计算。", "把更新字段改为 width，让宽度为 5、不显式写 length。", "输出 35 21；新实例沿用长度 7。"),
      micro("if let 提取一个关注的变体", "只对一种状态做操作时，if let 可只写想匹配的模式。仍需给缺失提供提示时补上 else；多个互斥状态一般用 match 更完整。", "if let Some(value) = optional { ... } else { ... } 中的 value 只在匹配块内有效。",
        String.raw`fn describe(limit: Option<u32>) {
    if let Some(value) = limit {
        println!("配额 {}", value);
    } else {
        println!("没有配置");
    }
}
fn main() {
    // 零仍是一项明确的配置。
    describe(Some(0));
    describe(None);
}`, "配额 0\n没有配置", "有配置时提取 value，即使 value 为 0 也照常打印；缺失走 else。", "增加有效配额 12，把配额存在时输出改成翻倍。", "Some(0) 与 Some(12) 分别输出配额 0、配额 24；None 仍显示没有配置。"),
      micro("元组结构体用类型区分相同形状的数据", "经纬或单位字段可能都由同一种数值表示，但在业务上不能混用。给单个数据套上不同的元组结构体，编译期就能区分。", "struct Meters(u32); Meters(15) 构造对应类型；value.0 取出唯一字段。",
        String.raw`struct Meters(u32);
struct Seconds(u32);
fn distance(value: Meters) -> u32 {
    value.0 // 本函数只能接收距离。
}
fn main() {
    let route = Meters(15);
    let time = Seconds(3);
    println!("{} 米 / {} 秒", distance(route), time.0);
}`, "15 米 / 3 秒", "两种类型都包 u32，但 Seconds 不能传给 distance；类型区分比只靠变量名更可靠。", "用 Meters(24) 和 Seconds(8) 打印，再单独试把 Seconds(8) 传进 distance。", "正确版本输出 24 米 / 8 秒；替换成 Seconds(8) 时出现类型不匹配。"),
      micro("在实现块中为结构体定义查询方法", "同一组数据可有多条查询规则。通过 impl 把规则和结构体放在同一个接口下，方法的 &self 表示只借用当前实例。", "impl Reading { fn increased(&self) -> bool { … } }；用 object.increased() 调用。",
        String.raw`struct Reading {
    before: i32,
    after: i32,
}

impl Reading {
    fn increased(&self) -> bool {
        self.after > self.before // 只查询，不改动任何字段。
    }
}

fn main() {
    let reading = Reading { before: 8, after: 11 };
    println!("{}", reading.increased());
}`, "true", "点号调用把 reading 的共享借用交给 &self。比较 11 和 8 得到 true，原结构体继续由 main 持有。", "把 after 改为 8，再增加同一对象的第二次调用。", "两次都为 false；调用不修改字段，也不移动 reading。"),
    ],
  },
  "rust-08": {
    practice: [
      ["把输入改成 \"0\"、\"10\"、\"11\"、\"-2\"，验证解析范围与业务范围。", "依次得到等级 0、等级 10、等级不能超过 10、需要非负整数。"],
      ["测试 apply(i32::MAX, \"0\")、apply(i32::MAX, \"1\") 与 apply(6, \"x\")。", "正常项得到 i32 最大值，第二项报告结果超出范围，第三项报告增量格式错误。"],
    ],
    more: [
      micro("ok_or 给缺失数据补上原因", "Option 只描述有无。如果输入缺失需要告知调用者为什么失败，可用 ok_or 转成 Result，让缺失变成有说明的错误。", "candidate.ok_or(\"缺少字段\")；Some(v) 变为 Ok(v)，None 变为 Err 并携带提示。",
        String.raw`fn temperature(value: Option<i32>) -> Result<i32, &'static str> {
    value.ok_or("缺少温度") // 温度 0 不代表缺失。
}
fn main() {
    for item in [Some(0), None].iter().copied() {
        match temperature(item) {
            Ok(value) => println!("记录 {} 度", value),
            Err(message) => println!("{}", message),
        }
    }
}`, "记录 0 度\n缺少温度", "0 被正常交给 Ok；缺失项附上固定语义。若构造失败原因成本高，可再了解惰性版本 ok_or_else。", "将数据扩充为 [Some(-4), None, Some(18)]，保留结果类型并检查三条路径。", "依次输出记录 -4 度、缺少温度、记录 18 度。"),
      micro("map 只改变成功值", "对 Result 用 map，可转换成功值而保留错误。若需要改变错误或给错误增加上下文，应另用 map_err，不能混淆两条路径。", "result.map(|n| n * 2) 将 Ok 中的 n 翻倍，Err 不进入闭包。",
        String.raw`fn doubled(raw: &str) -> Result<i32, &'static str> {
    let parsed = raw.parse::<i16>().map_err(|_| "格式不可读");
    // i16 转 i32 后翻倍，结果不会超出该 i32 类型范围。
    parsed.map(|n| i32::from(n) * 2)
}
fn main() {
    for raw in ["12", "bad"].iter() {
        match doubled(raw) {
            Ok(value) => println!("{}", value),
            Err(message) => println!("{}", message),
        }
    }
}`, "24\n格式不可读", "可解析数据的成功值被转换；bad 在解析后是 Err，map 不调用乘法，而是保留出错说明。", "用 \"-20\" 与 \"32768\" 测试，并保留 i16 输入约束。", "前者输出 -40；后者超出 i16 上限，仍输出格式不可读，不是乘法错误。"),
      micro("用枚举区分可恢复错误", "仅用文本描述错误时，调用者容易靠比较提示语决定下一步。用枚举表示错误类别，调用者可稳定地匹配类别再决定提示。", "enum InputError { Empty, Negative }；函数返回 Result<T, InputError>。",
        String.raw`enum InputError { Empty, Negative }
fn validate(count: Option<i32>) -> Result<i32, InputError> {
    let n = count.ok_or(InputError::Empty)?;
    if n < 0 { return Err(InputError::Negative); }
    Ok(n)
}
fn main() {
    for count in [None, Some(-1), Some(3)].iter().copied() {
        // 每种错误都接入独立的提示。
        match validate(count) {
            Ok(n) => println!("件数 {}", n),
            Err(InputError::Empty) => println!("请填写件数"),
            Err(InputError::Negative) => println!("件数不能为负"),
        }
    }
}`, "请填写件数\n件数不能为负\n件数 3", "缺失由问号提前上报，负数返回另一种错误；显示文字由调用端决定，可改措辞而不改错误类别。", "把验证规则改为必须为正数，让 -1 与 0 共享一种错误，同时测试 Some(1)。", "None 显示请填写件数，-1 和 0 显示件数必须大于零，1 显示件数 1。"),
      micro("map_err 只给失败分支增加上下文", "Result 的 map_err 不处理正常数据。需要告诉用户哪个输入失败时，可以在不改变成功数据类型的情况下替换错误信息。", "result.map_err(|error| format!(\"上下文：{}\", error))；本例只保留自定义的稳定说明。",
        String.raw`fn count(raw: &str) -> Result<u8, String> {
    // 把解析失败改为带输入信息的中文提示。
    raw.parse::<u8>().map_err(|_| format!("件数无效：{}", raw))
}

fn main() {
    for raw in ["12", "另约"].iter() {
        match count(raw) {
            Ok(n) => println!("{}", n),
            Err(message) => println!("{}", message),
        }
    }
}`, "12\n件数无效：另约", "12 的解析成功值没有经过闭包；另约 解析失败，得到新构造的 String 错误说明。", "改用 0 与 256 测试 u8 的边界。", "输出 0、件数无效：256；零是正常值，256 超出该整数类型范围。"),
    ],
  },
  "rust-09": {
    practice: [
      ["从空 Vec 起步，顺序追加 0 和 2，保留最后一行输出。", "输出 [0, 2]，共 2 项；两项仍按追加次序排列。"],
      ["使用 [8, 10, 4, 14]，改为只保留严格大于 10 的项。", "只打印 14；边界 10 在使用 > 时被排除。"],
      ["把初值设为 2、5、8，并令迭代体通过 *item 就地乘 3。", "打印 [6, 15, 24]；退出循环后原向量仍可读取。"],
    ],
    more: [
      micro("enumerate 同时给出位置和值", "当遍历需要一并显示序号，可用 enumerate 自动产出从 0 开始的位置与值，不必手动维护计数器。", "for (i, item) in collection.iter().enumerate()；展示给用户的一基行号可用 i + 1。",
        String.raw`fn main() {
    let entries = ["开始", "完成"];
    for (i, entry) in entries.iter().enumerate() {
        // 内部位置从 0 开始，显示顺序从 1 开始。
        println!("第 {} 项：{}", i + 1, entry);
    }
}`, "第 1 项：开始\n第 2 项：完成", "第一个元组携带 0 与第一条引用；加 1 只影响显示，不更改程序内部下标。", "在两项之间插入「复核」，同时让序号从 10 开始显示。", "输出第 10 项：开始、第 11 项：复核、第 12 项：完成。"),
      micro("zip 配对到较短序列结束", "zip 逐项合并两个迭代器，给出左右值组成的元组；任一侧结束即停止。若长度不同不应悄悄丢数据，应先比较长度。", "left.iter().zip(right.iter())；若有完整性要求，先比较 left.len() 与 right.len()。",
        String.raw`fn main() {
    let stations = ["东门", "西门", "南门"];
    let open_slots = [3, 5];
    // zip 只产出可一一对应的两项。
    for (name, slots) in stations.iter().zip(open_slots.iter()) {
        println!("{} {}", name, slots);
    }
}`, "东门 3\n西门 5", "南门没有对应数量，因此不产生第三条。如果漏配是错误，就在 zip 前检查。", "增加一个长度校验分支：两边不等时只打印「数量不匹配」。再加上南门的 0 个空位得到正确结果。", "未补空位时仅打印数量不匹配；补完后输出东门 3、西门 5、南门 0。"),
      micro("collect 把惰性计算变成实际集合", "map、filter 会形成一个可逐项求值的迭代流程，不会直接改变原序列。如果后面要重复读取转换结果，可以 collect 成新的 Vec。", "let output: Vec<i32> = input.iter().map(transform).collect(); 注明目标类型。",
        String.raw`fn main() {
    let offsets = [3, 1, 0];
    // 生成独立向量，原数组继续可读。
    let actual: Vec<i32> = offsets.iter().map(|n| 20 + *n).collect();
    println!("{:?}", actual);
    println!("{:?}", offsets);
}`, "[23, 21, 20]\n[3, 1, 0]", "collect 推动迭代并按顺序保存转换结果。闭包通过 *n 读原数字，没有写回原数组。", "只收录非零偏移结果，并把基数改为 10。", "新向量为 [13, 11]，原数组仍为 [3, 1, 0]。"),
      micro("get 查询下标并保留缺项信息", "向量下标来自外部输入时，get 返回 Option。存在且值恰好为零与不存在不是一回事，不要收到结果就立刻用默认零覆盖缺失状态。", "values.get(i) 返回 Option<&T>；match 分开处理 Some 和 None。",
        String.raw`fn main() {
    let counts = vec![0, 9];
    for &index in [0, 2].iter() {
        match counts.get(index) {
            Some(count) => println!("数量 {}", count),
            None => println!("没有这行"), // 缺失不能伪装为零件。
        }
    }
}`, "数量 0\n没有这行", "0 号位置确实存在，值为 0；2 已经等于长度，get 返回 None。", "把第二个查询下标改为 1。", "第二行变成数量 9；这说明下标 1 是两项向量的最后一个合法下标。"),
      micro("pop 取走末项，空向量返回 None", "最后加入的项目可以先移走。pop 返回拥有的末项，并缩短向量；如果没有末项，返回 None。", "let last = values.pop();；Some(value) 表示删除成功，None 表示原来已为空。",
        String.raw`fn main() {
    let mut notes = vec![String::from("复核")];
    // pop 同时获取文本并将它从原列表移除。
    println!("{:?}", notes.pop());
    println!("{:?}", notes.pop());
}`, "Some(\"复核\")\nNone", "第一次弹出 String 后长度变为 0。第二次无内容可以移走，返回 None，而不是空字符串。", "在 vec! 末尾加入 String::from(\"归档\") 并保留两次 pop。", "依次输出 Some(\"归档\") 和 Some(\"复核\")；若再弹一次才是 None。"),
      micro("map 为每项推导一个对应值", "map 产出的项与输入一一对应。与筛选不同，它改变的是投影后的值，不改变项数；新结果的元素类型还可以不同。", "values.iter().map(|value| 表达式) 逐项推导结果；for 推动迭代消费。",
        String.raw`fn main() {
    let seats = [0, 6];
    // 把座位数变成布尔状态，但没有过滤掉任何一项。
    let statuses = seats.iter().map(|count| *count > 0);
    for status in statuses {
        println!("{}", status);
    }
}`, "false\ntrue", "第一个整数 0 对应 false，第二个整数 6 对应 true；两项都保留。", "增加座位数 1，改为计算是否至少有 2 席。", "依次输出 false、true、false；有 1 席也会产生一个状态。"),
      micro("sum 消费数值迭代器并得到总量", "sum 请求每个输入数字，最后只交回一个合计。整数项为空时合计为零，不会从输入读取一个不存在的第一项。", "let total: i32 = values.iter().sum(); 用输出类型说明要得到哪一种合计。",
        String.raw`fn main() {
    let subtotals = vec![6i32, 4, 1];
    // 只读取原值来求合计，向量仍由本函数拥有。
    let total: i32 = subtotals.iter().sum();
    println!("{}", total);
}`, "11", "sum 按项合计为 6+4+1。iter 交给它的是元素引用，没有移交 Vec；总量很大时仍要选足够宽的类型或检查溢出。", "把 subtotals 改成 Vec::<i32>::new()。", "输出 0，表示没有任何项参与相加。"),
      micro("向 Vec 的 into_iter 移交所有权", "若接下来的处理需要持有每个元素，而不是临时借用，向量可把全部元素转移到消费迭代器。不能在消费后继续使用原绑定。", "let entries = items.into_iter(); 对 Vec<String> 得到拥有 String 的迭代器。",
        String.raw`fn submit(label: String) {
    println!("录入 {}", label);
}

fn main() {
    let items = vec![String::from("甲"), String::from("乙")];
    for label in items.into_iter() {
        submit(label); // 每条 String 的所有权单独交给处理函数。
    }
}`, "录入 甲\n录入 乙", "整个 Vec 先交给迭代器；每次获得的 label 都是自身拥有文本的 String，不需要逐项 clone。", "添加一项「丙」，再试把 into_iter() 改成 iter()。", "正常版另输出录入 丙；iter 版只有 &String，与 submit 所需的 String 不匹配。"),
    ],
  },
  "rust-10": {
    practice: [
      ["将免运费门槛改为 4、不免邮时收费 5；先添加对 3、4、5 的断言，再修改实现。", "约定输出为 5、0、0 的三条断言都应通过；只改断言不改旧实现时至少一项失败。"],
      ["在原测试模块添加「使用量等于总量」与「总量等于零」的测试；分别普通运行和测试构建。", "普通运行仍输出剩余 3；测试运行器报告原测试和新增两项均通过。"],
    ],
    more: [
      micro("assert! 附上业务上下文", "assert! 检查的是布尔条件，失败时可带自定义消息，帮助判断是哪个输入、哪条契约不满足。它不属于处理正常用户输入错误的机制。", "assert!(condition, \"输入 {} 不在约定范围\", input); 正常时不显示消息。",
        String.raw`fn main() {
    let available = 3;
    let requested = 2;
    // 成功继续，失败信息会附带请求和库存数字。
    assert!(requested <= available, "请求 {}，库存 {}", requested, available);
    println!("数量检查通过");
}`, "数量检查通过", "2 不大于 3，因此断言通过；如果契约不满足，程序在提示语前 panic，并报告自定义消息。", "分别把 requested 改为 3 与 4，观察正常边界与预期失败。", "3 时打印数量检查通过；4 时终止，错误包含请求 4，库存 3。将失败输入恢复后再运行。"),
      micro("表驱动检查为每组输入保留独立预期", "多项测试共享同一个断言结构时，可整理成输入与期望值组成的表。每一项应根据规则给出独立预期，而不是用待测函数再算一次。", "for &(input, expected) in cases.iter() 从表中借用并拆出一对值；断言 f(input) 等于 expected。",
        String.raw`fn seats(per_row: u32, rows: u32) -> u32 {
    per_row * rows
}
fn main() {
    let cases = [((0, 5), 0), ((1, 3), 3), ((4, 2), 8)];
    // 明确写出实际输入以及约定中的答案。
    for &((per_row, rows), expected) in cases.iter() {
        assert_eq!(seats(per_row, rows), expected, "每排 {}、共 {} 排", per_row, rows);
    }
    println!("{} 组通过", cases.len());
}`, "3 组通过", "三个独立用例包含空座位、单列和多行多列；失败消息帮助定位具体参数。", "追加「每排 7 个但共有 0 排」和「两排各 6 个」。", "两项预期为 0 和 12；若全部通过，最终输出 5 组通过。"),
      micro("should_panic 只用于明确要求的异常契约", "若某个错误用法按接口约定必须 panic，可用测试验证这一约定。expected 指定消息片段，帮助避免把其他错误误当成目标错误。", "#[test] #[should_panic(expected = \"分组不能为空\")]；用 rustc --test 或 cargo test 而不是普通运行。",
        String.raw`fn first(group: &[u8]) -> u8 {
    assert!(!group.is_empty(), "分组不能为空");
    group[0]
}
fn main() {
    // 正常启动只演示有效输入。
    println!("第一组 {}", first(&[7, 8]));
}
#[test]
#[should_panic(expected = "分组不能为空")]
fn empty_group_reports_the_contract() {
    first(&[]);
}`, "第一组 7", "普通入口给非空分组；测试入口给空切片，只有 panic 且消息包含指定片段时这个测试才算通过。", "正常输入改为 &[4]；另在测试中把空切片临时改成 &[4]，再运行测试构建。", "普通运行输出第一组 4；改测试输入后它应失败，因为这次没有发生预期的 panic。恢复空切片后测试通过。"),
      micro("测试可返回 Result 以报告准备阶段失败", "测试有时需要先解析准备数据。测试函数返回 Result 时可用 ? 将准备阶段的错误报告成测试失败，避免在准备失败后继续断言。", "fn 用例() -> Result<(), E>；用 ? 处理 Result，成功时明确返回 Ok(())。",
        String.raw`fn parse_slots(raw: &str) -> Result<u8, std::num::ParseIntError> {
    raw.parse()
}

fn main() {
    // 普通运行展示业务结果；带 --test 的编译才会执行下面的测试。
    match parse_slots("3") {
        Ok(slots) => println!("座位 {}", slots),
        Err(_) => println!("座位格式无效"),
    }
}

#[test]
fn small_capacity_is_valid() -> Result<(), std::num::ParseIntError> {
    let slots = parse_slots("3")?;
    assert_eq!(slots, 3);
    Ok(())
}`, "座位 3", "普通入口显示解析后的数值。测试入口遇到 Err 会直接将该测试标为失败，遇到 Ok 才检查其值。", "仅在测试函数中把输入改为「未登记」，用 rustc --test 编译执行。", "普通 main 仍显示座位 3；测试构建中该测试失败，且报告 ParseIntError，不会走到数值断言。"),
    ],
  },
};
