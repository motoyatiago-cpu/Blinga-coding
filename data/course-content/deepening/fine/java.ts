import { micro, type FineLessons } from "./types";

function program(body: string, members = "", imports = ""): string {
  const indent = (value: string, spaces: string) =>
    value.split("\n").map((line) => line ? spaces + line : "").join("\n");
  return (imports ? imports + "\n\n" : "") +
    "public class Main {\n    public static void main(String[] args) {\n" +
    indent(body, "        ") + "\n    }" +
    (members ? "\n\n" + indent(members, "    ") : "") + "\n}";
}

export const javaFine: FineLessons = {
  "java-01": {
    practice: [
      ["在原示例末尾再加一行日志：记录完成；保留前两行。", "依次得到三行：开始处理、记录数：2、记录完成。"],
      ["把第一个 print 改成 println，不改变其他行。", "原先的同一行被拆开，依次输出「剩余：」「4」「等待补货」。"],
    ],
    more: [
      micro("main 的参数可以为空", "启动时没有传入参数，args 是空数组而不是 null。要读首项，先检查是否存在。",
        "public static void main(String[] args) 中，args.length 是参数个数，args[0] 是首项。",
        program(`// 站内不传参，因此先提供默认值。
System.out.println(firstOrDefault(args));
System.out.println(firstOrDefault(new String[]{"东区"}));`,
          `static String firstOrDefault(String[] values) {
    return values.length == 0 ? "默认区域" : values[0];
}`),
        "默认区域\n东区", "第一次为空数组，选择默认值；第二次直接传入带有东区的数组。",
        "将模拟数组内容改成「西区」「北区」，继续只读取首项。", "两行依次是「默认区域」「西区」，不会读到北区。"),
      micro("静态方法可以直接由入口调用", "JVM 执行静态入口时无需先创建 Main 实例。入口可把具体步骤交给另一个静态方法。",
        "用 static void step() 定义类级方法，入口用 step() 调用。方法写在类体内，不写进 main 的花括号中。",
        program(`// 先运行一个独立步骤，再回到主流程。
step();
System.out.println("入口结束");`,
          `static void step() {
    System.out.println("执行检查");
}`),
        "执行检查\n入口结束", "入口执行到 step() 先打印检查信息，步骤返回后打印结束。",
        "在 step() 前打印「入口开始」，再在入口结束前调用第二次 step()。", "输出四行：入口开始、执行检查、执行检查、入口结束。"),
      micro("源码会忽略注释但不会忽略字符串", "注释供人阅读；字符串中的相同符号是字符内容，不会把剩余一行当成注释。",
        "// 从当前位置到行尾是注释；引号里面的 // 仍属于字符串。",
        program(`// 这一行不会输出。
System.out.println("A//B");
// 下面才是第二次调用。
System.out.println("结束");`),
        "A//B\n结束", "两条注释没有运行效果。引号内的两个斜线原样输出。",
        "用行首 // 注释掉第一条 println，让第二条保留。", "只输出「结束」，不出现空的第一行。"),
      micro("用占位符指定输出位置", "报表中有多项数据时，可以先写好一句话，再按顺序填入值。",
        "System.out.printf 中 %s 放文字，%d 放十进制整数，%n 换行。占位符数量和参数类型要匹配。",
        program(`// 小组名称在前，人数在后。
System.out.printf("%s组：%d人%n", "星光", 4);`), "星光组：4人",
        "先把星光填到 %s，再把整数 4 填到 %d。末尾的 %n 不需要额外参数。",
        "改用「晨读」和人数 8，再在人数后补一个座位数 10 的占位符。", "可得到「晨读组：8人，共10座」。"),
    ],
  },
  "java-02": {
    practice: [
      ["把 pieces 改成 9、boxes 改成 4，保留两种计算方式。", "依次输出 2、2.25；多余的小数位只在第一种计算中被舍去。"],
      ["把 occupied 初值改为 17，再保留 += 1。", "最后输出 0；MAX_SEATS 的值不变。"],
      ["保留 final int[] 声明，把数组下标 1 改成 8，再改为打印下标 1。", "输出 8。尝试 stock = new int[]{...} 时应得到不能再次赋值的编译错误。"],
    ],
    more: [
      micro("先把操作数提升为 long 再相加", "接收变量是 long 并不保证右侧按 long 运算。至少一个操作数先是 long，避免两个 int 已经产生溢出。",
        "整数字面量后加 L，或用 (long) value。下划线可分隔数字位，不改变数值。",
        program(`int a = 2_000_000_000;
int b = 500_000_000;
// 左侧操作数先转换，之后才执行加法。
long total = (long) a + b;
System.out.println(total);`), "2500000000",
        "两个值各自能放进 int，和无法放进 int。先提升 a，整个加法成为 long 运算。",
        "把 b 改成 1_000_000_000；额外打印一个 long wrong = a + b 作为对照。", "正确行是 3000000000；对照行是 -1294967296，说明赋值前就溢出了。"),
      micro("char 运算不是字符串拼接", "char 表示一个 UTF-16 代码单元，可以参与整数运算；参与字符串相加时才拼接显示字符。",
        "单引号写 char，双引号写 String。对 char 做数值加法后，如果确定结果可表示，可显式转回 char。",
        program(`char mark = 'A';
// 直接相加得到数，转回 char 才显示字母。
System.out.println(mark + 1);
System.out.println((char) (mark + 1));
System.out.println("" + mark + 1);`), "66\nB\nA1",
        "A 的代码单元值为 65；数值加法得到 66。第三行从空字符串开始，两个加号都做拼接。",
        "把 mark 改成 'C'，把每行中的 1 改成 2。", "得到三行：69、E、C2。"),
      micro("从小数取整数部分", "把范围内的有限小数转换成 int 会去掉小数部分，并非四舍五入。",
        "(int) value 生成整数结果，不改写原变量。",
        program(`double delta = -3.9;
// 看负数更容易辨认截断方向。
System.out.println((int) delta);`), "-3",
        "从 -3.9 朝零截断得到 -3，不是向下取整的 -4。",
        "把 delta 换成 3.9，再试 -0.6。", "分别得到 3 和 0。"),
      micro("从 long 转 int 时检查范围", "转换计数时不希望超出范围的值悄悄变成另一个数。",
        "Math.toIntExact(value) 转换 long；超范围会抛出算术异常。后面的异常章节会解释 catch。",
        program(`long count = 3_000_000_000L;
// 超范围就报告，不使用错误的计数。
try {
    System.out.println(Math.toIntExact(count));
} catch (ArithmeticException error) {
    System.out.println("超出整数范围");
}`), "超出整数范围",
        "30 亿超过 int 的最大值 2147483647，方法无法给出结果，转而执行 catch 中的输出。",
        "将 count 依次设为 2_147_483_647L 和 2_147_483_648L。", "前者输出 2147483647，后者提示超出整数范围。"),
      micro("用 equals 比较字符串的文字", "两个字符串可能来自不同来源，内容却完全相同。== 比较引用，不能用来判断表单或文件读到的文字是不是某个标签。",
        "expected.equals(actual) 比较内容；如果 expected 确定非空，这样调用也可安全处理实际值为 null 的情况。",
        program(`// 显式创建新对象，避免字符串常量复用导致误解。
String expected = "复核";
String actual = new String("复核");
System.out.println(expected == actual);
System.out.println(expected.equals(actual));`), "false\ntrue",
        "actual 是另一对象，引用比较为 false；equals 逐字比较相同内容，得到 true。",
        "让 actual 从 new String(\"复核\") 改为 null，保留两种比较。", "两行都是 false；以非空的 expected 为接收者，不出现空指针异常。"),
      micro("自动拆箱前先处理包装类型的 null", "Integer 可以表明一个数缺失，int 不能。把空 Integer 当成 int 使用时，会因自动拆箱抛出空指针异常。",
        "Integer count 可以是 null；count == null ? 默认值 : count 先选择值，非空分支才拆箱。",
        program(`// 空值先回退为 0，再进行整数加法。
Integer reported = null;
int result = reported == null ? 0 : reported;
System.out.println(result + 2);`), "2",
        "条件为真，计算 0，不会读取 null 的整数值。result 已是 int，之后正常计算。",
        "把 reported 改成 3 运行；再恢复 null 并把条件表达式换成直接赋值 int result = reported。", "第一次输出 5；第二次会在赋值语句抛出 NullPointerException。"),
    ],
  },
  "java-03": {
    practice: [
      ["把 seats 分别设为 0 和 5，各运行一次。", "0 时仅打印「已满」，5 时仅打印「余位充足」。"],
      ["把循环改成 1 到 5，令步长为 2。", "访问 1、3、5，合计输出 9。"],
      ["剩余量从 6 开始，把每轮上限改为 4。", "逐轮输出 2、0；最后一轮只拿走 2，不会计出负数。"],
    ],
    more: [
      micro("先验证边界再访问元素", "用逻辑与连接条件时，左侧为假不会执行右侧。把安全条件放左边，右边就不用冒险读取越界位置。",
        "&& 从左向右短路；数组有效下标满足 index >= 0 && index < data.length。",
        program(`int[] ages = {12, 20};
int index = 2;
// 长度检查不过时不读取 ages[index]。
boolean eligible = index >= 0 && index < ages.length && ages[index] >= 18;
System.out.println(eligible);`), "false",
        "下标 2 等于长度，不满足第二项条件；第三项完全不执行，所以不会抛出越界错误。",
        "先把 index 改成 1，再单独改成 -1。", "1 时得到 true；-1 时得到 false，均不抛异常。"),
      micro("switch 箭头匹配一个分支", "当一个状态只有一条对应规则时，switch 表达式可以直接产生结果。箭头分支匹配后不会落到下一分支。",
        "switch (value) { case 1 -> ...; default -> ...; } 中，default 覆盖其他值，整个表达式可被赋给变量。",
        program(`int day = 2;
// 用表达式统一给结果赋值。
String name = switch (day) {
    case 1 -> "周一";
    case 2 -> "周二";
    default -> "其他";
};
System.out.println(name);`), "周二",
        "只匹配 case 2，其字符串成为 switch 表达式的结果。",
        "添加 case 3 -> \"周三\"，然后分别用 3 与 9 测试。", "3 输出「周三」，9 输出「其他」。"),
      micro("continue 只跳过当前一轮", "某些读数无效，不影响检查后续读数。",
        "在 for 中执行 continue，会跳过本轮剩余语句，转到循环更新步骤。",
        program(`// 三个编号中，第二个无效。
for (int id = 1; id <= 3; id++) {
    if (id == 2) continue;
    System.out.println(id);
}`), "1\n3",
        "编号 2 命中条件，不会执行打印；更新为 3 后仍能输出。",
        "让所有奇数编号跳过，循环结束编号改为 5。", "只输出 2 和 4，各一行。"),
      micro("break 直接结束本层循环", "找到目标就能停止搜索，不必继续读后面的编号。",
        "在循环体中执行 break 后，转到当前循环之后的第一条语句。",
        program(`// 找到编号 2 后，不再检查编号 3。
for (int id = 1; id <= 3; id++) {
    System.out.println(id);
    if (id == 2) break;
}
System.out.println("结束");`), "1\n2\n结束",
        "打印编号发生在判断之前，因此 2 会显示；随后循环结束，没有第三轮。",
        "把判断放到打印之前，仍以 2 为停止标记。", "只看到 1 和「结束」，不会继续到 3。"),
    ],
  },
  "java-04": {
    practice: [
      ["把更新下标从 1 改成 0、值改成 9，同时打印下标 0。", "两行是 9、3；更新元素并不改变数组长度。"],
      ["在末尾添加「入口」，依次打印最后一项和 size()。", "两行是「入口」和 4，重复值保留。"],
      ["把第二次 add 的参数改成 A2，然后再添加一次 A1 并打印第三次结果。", "三次 add 分别得到 true、true、false；最终 size() 是 2。"],
      ["最后在打印前为 B1 写入 3，保留 A1 的两次 put。", "两行是 5、3；A1 更新后的值与 B1 相互独立。"],
    ],
    more: [
      micro("set 替换已有位置", "修正一项不应改变列表长度。",
        "list.set(index, value) 返回被替换的旧值；下标必须小于 size()。",
        program(`var colors = new java.util.ArrayList<>(java.util.List.of("红", "蓝"));
// 修改第二项并查看旧值。
System.out.println(colors.set(1, "绿"));
System.out.println(colors);`), "蓝\n[红, 绿]",
        "位置 1 原来是蓝，返回旧值后，列表的两个位置依次是红和绿。",
        "改成替换第一个位置为黄。", "返回红，列表变为 [黄, 蓝]，长度仍为 2。"),
      micro("add 在指定下标插入", "插入新选项时保留原选项，让它以及后面的元素右移。",
        "list.add(index, value) 允许 index 等于 size()，此时就是末尾插入。",
        program(`var colors = new java.util.ArrayList<>(java.util.List.of("红", "蓝"));
// 在两种颜色之间插入黄色。
colors.add(1, "黄");
System.out.println(colors);`), "[红, 黄, 蓝]",
        "位置 1 给新元素黄，原来的蓝移到位置 2。",
        "把插入下标改为 colors.size()。", "输出 [红, 蓝, 黄]，原来两项的下标不变。"),
      micro("remove(int) 按下标删除", "只知道要撤销第几条记录时，可以按位置删。",
        "remove(1) 选择 int 重载，返回被删元素，下标从 0 开始。",
        program(`var numbers = new java.util.ArrayList<>(java.util.List.of(4, 8, 1, 9));
// 按位置删除第二项，而不是删除数字 1。
System.out.println(numbers.remove(1));
System.out.println(numbers);`), "8\n[4, 1, 9]",
        "第 2 个元素是 8；后面的元素依次前移，1 仍在列表中。",
        "删除最后一项，使用 size() 算出下标。", "被删值是 9，列表剩下 [4, 8, 1]。"),
      micro("remove(Object) 按值删除", "按编号找记录时，传入 Integer 对象，避免被解释为位置。",
        "remove(Integer.valueOf(1)) 删除第一个匹配值，返回是否成功。",
        program(`var numbers = new java.util.ArrayList<>(java.util.List.of(4, 8, 1, 9));
// 这里的 1 是查找值。
System.out.println(numbers.remove(Integer.valueOf(1)));
System.out.println(numbers);`), "true\n[4, 8, 9]",
        "值 1 出现在下标 2，因此删掉第三项；true 表示找到了匹配值。",
        "把查找值换成 7。", "返回 false，列表仍为 [4, 8, 1, 9]。"),
      micro("Map 区分没有键和现有键的空值", "允许 null 值的映射中，get 取不到值可能有两种原因。containsKey 测的是是否登记了键。",
        "get(key) 取值；containsKey(key) 判断键存在；getOrDefault 只在键缺失时用默认值。",
        program(`var labels = new java.util.HashMap<String, String>();
// 位置登记过，标签尚未填写。
labels.put("A1", null);
System.out.println(labels.containsKey("A1"));
System.out.println(labels.getOrDefault("A1", "缺失"));
System.out.println(labels.getOrDefault("B2", "缺失"));`), "true\nnull\n缺失",
        "A1 的键已经登记，值仍是 null；只有 B2 这个未登记的键会使用默认值。",
        "把 A1 的值改为「空架」，并为 B2 登记 null。", "三行依次为 true、空架、null。"),
      micro("遍历数组时改局部变量不会写回", "增强 for 每轮把元素值交给临时变量。对 int 临时变量赋值，只影响本轮副本，不改数组位置。",
        "for (int value : array) 读取；要改元素，用 for (int i=0; i<array.length; i++) 和 array[i] 赋值。",
        program(`int[] scores = {3, 5};
// 将副本加一，没有给数组元素赋值。
for (int value : scores) {
    value++;
}
System.out.println(java.util.Arrays.toString(scores));`), "[3, 5]",
        "value 先后得到两个元素的副本，循环体中没有写入 scores[i]，所以数组保持原样。",
        "改用带下标的 for，让每个 scores[i] 自增。", "打印 [4, 6]。"),
      micro("自定义哈希键要同时定义相等和哈希", "把仓库号和货位号一起当成一个键时，两次创建但内容相同的键应能找到同一条记录。哈希容器要求相等对象有相同哈希值。",
        "record ShelfKey(String room, int slot) {} 会依据组成字段生成 equals 和 hashCode。手写类时必须一并遵守这两个契约。",
        program(`// 写入和查询使用不同实例，但两者字段相同。
var counts = new java.util.HashMap<ShelfKey, Integer>();
var stored = new ShelfKey("北仓", 2);
var query = new ShelfKey("北仓", 2);
counts.put(stored, 8);
System.out.println(stored == query);
System.out.println(stored.equals(query));
System.out.println(counts.getOrDefault(query, 0));`, `record ShelfKey(String room, int slot) {}`), "false\ntrue\n8",
        "== 发现它们不是同一个对象；equals 比较相同字段。哈希值也相同，所以查询找到已登记的 8。不要修改普通键对象中参与相等比较的字段。",
        "只把查询对象的 slot 改成 3，不改变写入操作。", "依次输出 false、false、0。"),
      micro("List.of 不支持修改，复制后才能编辑", "编译器看到 List 类型时允许调用 add，但具体实现可能拒绝修改。想修改固定名单，应创建独立可变列表。",
        "List.of(...) 创建不可修改列表；new ArrayList<>(原列表) 建可修改的浅复制。",
        program(`// 保留原始名单，另创建编辑稿。
var original = java.util.List.of("前台", "库房");
var edited = new java.util.ArrayList<>(original);
edited.set(0, "服务台");
edited.add("后门");
System.out.println(original);
System.out.println(edited);`), "[前台, 库房]\n[服务台, 库房, 后门]",
        "编辑稿替换位置 0、追加后门。两个列表的结构独立，原始名单未改变；如果元素是可变对象，不意味着元素也被深复制。",
        "将 edited 的追加改为「出口」；另试把 add 调用换成 original.add(\"出口\")。", "编辑稿的末项为出口；直接修改原始名单会抛 UnsupportedOperationException。"),
      micro("遍历时通过迭代器安全删除", "边遍历边直接修改列表结构，可能使正在使用的迭代器失效。可用正在遍历的迭代器删除刚读到的位置。",
        "iterator.hasNext() 检查下一项，iterator.next() 取值，iterator.remove() 删除最近一次 next 取出的元素。示例用支持删除的 ArrayList。",
        program(`// 只移除已完成的 0，不在遍历中调用列表本身的 remove。
var pending = new java.util.ArrayList<>(java.util.List.of(0, 3, 0, 5));
for (var it = pending.iterator(); it.hasNext(); ) {
    if (it.next() == 0) {
        it.remove();
    }
}
System.out.println(pending);`), "[3, 5]",
        "迭代器自己维护位置，删除每个读到的 0 后仍能接着读。不能在一次 next 之后对同一项连续 remove 两次。",
        "改成删除小于 4 的数据，并在原列表末尾加 1。", "结果只保留 [5]。"),
    ],
  },
  "java-05": {
    practice: [
      ["用 subtotal(8, 4) 计算并打印，在 main 中另算减去 5 的优惠价。", "若分两行打印原价与优惠价，应得到 32、27。"],
      ["只把默认单价从 2 改成 5，然后运行原来的两次调用。", "默认调用输出 15，自选单价的调用仍输出 12。"],
      ["补上 sum(-2, 6) 并打印，同时保留空参数测试。", "前两行仍是 8、0，新行是 4。"],
    ],
    more: [
      micro("基本类型实参按值传递", "方法收到的是实参的值副本。修改形参不会改变调用处的变量；要接收新值需要使用返回结果。",
        "方法参数 int count 是方法内局部变量。调用 saved = f(saved) 由调用处显式接收新值。",
        program(`int saved = 4;
// 调用但不接收结果，原变量保持不变。
next(saved);
System.out.println(saved);`,
          `static int next(int count) {
    count++;
    return count;
}`), "4",
        "next 只增加它自己的 count，main 丢弃返回值，所以 saved 保持 4。",
        "把调用改为 saved = next(saved)，再运行。", "输出从 4 变成 5。"),
      micro("引用也按值传递，改元素不是改引用", "方法复制传入的引用，两个引用都能访问同一对象；给形参重新赋值只让局部引用改指向。",
        "data[0] = value 修改共享数组；data = new int[]{...} 只重设本方法的 data。",
        program(`int[] inventory = {6};
// 现有数组内容可由两个引用共同观察。
update(inventory);
System.out.println(inventory[0]);`,
          `static void update(int[] data) {
    data[0] -= 2;
    data = new int[]{99};
}`), "4",
        "先通过形参访问原数组，把元素改成 4。随后只把形参指向新数组，main 仍拿着原数组。",
        "把更新方法里的两条语句对调。", "输出 6；减法作用在新数组，不再改变 inventory。"),
      micro("提前 return 保护后续运算", "对于空输入或非法参数，先返回约定结果可以避免无意义或不安全的计算。",
        "用 if (...) return value; 终止当前方法。非 void 方法所有可到达的返回路径需要值。",
        program(`// 分母为零时不执行后续整数除法。
System.out.println(ratio(9, 0));
System.out.println(ratio(9, 2));`,
          `static int ratio(int a, int b) {
    if (b == 0) return -1;
    return a / b;
}`), "-1\n4",
        "第一组命中保护条件并返回 -1；第二组继续向下，整数除法给出 4。",
        "如果业务只接收正分母，将保护条件改为 b <= 0，再把第二组分母改为 -2。", "两行都得到约定的失败值 -1。"),
      micro("方法内声明的变量只在局部可见", "两个方法可以各自保存同名局部变量，不会互相覆盖。",
        "方法体中的变量从声明处起在所在代码块内使用。",
        program(`int count = 2;
// 调用另一个方法，不改变当前方法的 count。
showCount();
System.out.println(count);`, `static void showCount() {
    int count = 7;
    System.out.println(count);
}`), "7\n2",
        "先进入 showCount，读到它自己的 7；返回 main，原来保存的 2 没变。",
        "把 showCount 中的 count 改成 12，再调用两次这个方法后输出 main 的 count。", "共调用两次时，依次显示 12、12、2。"),
    ],
  },
  "java-06": {
    practice: [
      ["给 evening 也调用一次 addOne()，先不改 morning 的调用。", "依次输出 3、6，每个对象只增加自己的计数。"],
      ["保持第一次 take(7)，第二次改成 take(5)。", "三行是 false、true、0，恰好取光库存合法。"],
      ["把 Label item 的实际对象换成 new Delivery()，保留接口类型。", "输出「普通件」，调用语句仍是 item.text()。"],
    ],
    more: [
      micro("组合：把一个能力作为对象的成员", "如果对象需要使用标签生成能力，本身不一定也是标签生成器。通过组合保存接口成员，调用流程和格式规则可以分开变化。",
        "构造器接收 Label 规则并保存到 private final Label；调用成员的方法，而不是继承一个具体实现。",
        program(`// 同一个输出流程，只替换采用的标签规则。
var printer = new TicketPrinter(new AreaLabel("北区"));
System.out.println(printer.print(7));
System.out.println(new TicketPrinter(new AreaLabel("南区")).print(7));`, `interface Label {
    String format(int id);
}

record AreaLabel(String name) implements Label {
    @Override
    public String format(int id) { return name + "-" + id; }
}

static class TicketPrinter {
    private final Label label;
    TicketPrinter(Label label) { this.label = label; }
    String print(int id) { return "票号：" + label.format(id); }
}`), "票号：北区-7\n票号：南区-7",
        "TicketPrinter 持有一个 Label；AreaLabel 是该能力的一种实现。换掉传入的对象，就能替换输出中的区域，不用修改打印流程。",
        "把第二个区域换为「东区」、编号改为 3，不修改 TicketPrinter。", "第一行仍是票号：北区-7；第二行变为票号：东区-3。"),
      micro("this 解开字段和参数的同名冲突", "进入构造器后，直接写同名标识符优先读参数。this.name 才明确指向当前实例的字段。",
        "this.field = field 中，左侧是字段，右侧是形参。不能在静态方法中直接使用 this。",
        program(`// 每个对象记录自己构造时得到的标签。
var box = new Box("样本 1");
System.out.println(box.label);`,
          `static class Box {
    private String label;
    Box(String label) { this.label = label; }
}`), "样本 1",
        "拥有该实例的构造器把形参文本存入实例字段。",
        "把 this.label = label 误改成 label = label，并尝试运行。", "打印 null；对象字段没有赋值。恢复 this.label 后恢复「样本 1」。"),
      micro("static 字段在同一个类的实例之间共享", "实例字段随对象分开保存；静态字段和类关联。同一个类的两个实例更新的是同一份静态计数。",
        "声明 static int created 后，可用 类名.created 访问；构造器可以修改此字段。",
        program(`// 两次创建都会增加同一份总数。
new Ticket();
new Ticket();
System.out.println(Ticket.created);`,
          `static class Ticket {
    static int created;
    Ticket() { created++; }
}`), "2",
        "初始化时 created 为 0。每运行一次构造器增加 1，两次总共得到 2。",
        "添加第三次 new Ticket()，且在创建之前打印一次 Ticket.created。", "两行分别为 0、3。"),
      micro("构造器使用 this(...) 转给另一构造器", "多个构造入口共享同一套初始化时，用 this(...) 调用同类另一构造器，避免复制字段赋值。",
        "在 Java 17，this(...) 必须是构造器内的第一条语句，参数决定匹配哪个版本。",
        program(`// 默认和指定包裹起始数量都走同一处赋值。
System.out.println(new Bundle().units);
System.out.println(new Bundle(6).units);`,
          `static class Bundle {
    final int units;
    Bundle() { this(2); }
    Bundle(int units) { this.units = units; }
}`), "2\n6",
        "无参构造器转给带 int 的版本并传 2，第二次调用直接给 6。",
        "只把无参构造器的默认值改成 4，再运行。", "打印 4、6，显式指定 6 的调用不受影响。"),
      micro("实现接口：先规定调用方式", "调用者只需要知道对象能执行什么操作，无需知道它属于哪个类。",
        "implements 实现接口。实现方法必须满足接口约定的参数、返回类型与可见性。",
        program(`// 变量以接口类型使用对象。
Printer printer = new TagPrinter();
System.out.println(printer.label(6));`, `interface Printer { String label(int id); }

static class TagPrinter implements Printer {
    @Override
    public String label(int id) { return "货架" + id; }
}`), "货架6",
        "编译时按 Printer 检查 label 调用，实际执行的是 TagPrinter 的方法。",
        "把输出规则改为返回「编号-」加上编号。", "调用不变，得到编号-6。"),
      micro("使用 extends 继承已有方法", "子类可以直接使用继承自父类的可见实例方法。",
        "class Child extends Parent 声明继承；子类不必重新写出所有方法。",
        program(`// 子类实例直接调用父类定义的方法。
Express item = new Express();
System.out.println(item.charge());`, `static class Delivery {
    int charge() { return 5; }
}

static class Express extends Delivery {}`), "5",
        "Express 没有重新定义 charge，因此复用了 Delivery 的收费规则。",
        "在 Express 中加上 @Override int charge() { return 8; }。", "再次调用得到 8，父类的默认规则仍为 5。"),
    ],
  },
  "java-07": {
    practice: [
      ["把输入改为 {\"8x\", \"9\", \" 10 \"}，保持 parseInt 不做 trim。", "逐行输出「无效编号」「9」「无效编号」；失败不妨碍下一条。"],
      ["改为 reserve(2)，保留异常捕获和 finally。", "输出「已登记」和「本轮结束」，没有异常提示。"],
    ],
    more: [
      micro("throws 声明受检异常可能交给调用者", "受检异常须被捕获或出现在方法签名中。throw 真正抛异常，throws 只说明方法可能抛异常。",
        "方法末尾写 throws IOException，调用处可用 catch (IOException e) 处理。",
        program(`// 调用处决定如何处理读取失败。
try {
    System.out.println(read(false));
} catch (java.io.IOException e) {
    System.out.println("读取失败：" + e.getMessage());
}`,
          `static String read(boolean ready) throws java.io.IOException {
    if (!ready) throw new java.io.IOException("未就绪");
    return "已读";
}`), "读取失败：未就绪",
        "受检异常离开 read 到达 main 的 catch；未产生正常结果。",
        "调用 read(true)，再临时删掉 catch 及 try 外壳，不给 main 加 throws。", "正常调用输出「已读」；删掉处理后即使传 true，编译器仍要求处理 IOException。"),
      micro("同一 try 中按从具体到宽泛捕获", "异常对象落进第一条兼容类型的 catch。子类捕获应排在父类前面，否则子类分支永远不可达。",
        "NumberFormatException 是 IllegalArgumentException 的子类，安排在更一般的 catch 前。",
        program(`// 文本格式错误使用更具体的提示。
try {
    Integer.parseInt("箱 2");
} catch (NumberFormatException e) {
    System.out.println("编号格式不正确");
} catch (IllegalArgumentException e) {
    System.out.println("其他参数错误");
}`), "编号格式不正确",
        "解析抛出 NumberFormatException，先被具体分支匹配，不会再执行下一条 catch。",
        "交换两条 catch 的先后顺序并验证编译。", "编译失败，提示 NumberFormatException 已被捕获或对应分支不可达；恢复原顺序后正常。"),
      micro("退出 try-with-resources 时自动关闭", "只要进入了管理资源的 try，退出时就会尝试关闭资源。这样不必在正常及异常路径分别写清理。",
        "try (Resource value = ...) { ... } 要求资源实现 AutoCloseable，可定义 close()。",
        program(`// 用打印展示关闭顺序，不创建文件。
try (var box = new Box()) {
    System.out.println("使用");
}
System.out.println("完成");`,
          `static class Box implements AutoCloseable {
    @Override public void close() { System.out.println("释放"); }
}`), "使用\n释放\n完成",
        "语句块先打印使用，出来时自动运行 close，最后才能打印完成。",
        "在 try 末尾抛出 IllegalStateException，在 try 后的 catch 中打印「捕获」。", "顺序为使用、释放、捕获、完成。"),
      micro("finally 在方法返回前执行", "即使已经走到 return，退出 try 前仍要执行 finally。",
        "try { return 值; } finally { 收尾; }。不要在收尾代码中另写 return 覆盖结果。",
        program(`// 等方法结束后，才能打印它的返回值。
System.out.println(read());`, `static int read() {
    try {
        return 7;
    } finally {
        System.out.println("关闭记录");
    }
}`), "关闭记录\n7",
        "先确定待返回值 7，随后打印关闭记录，最后调用方取得 7 并输出。",
        "在 return 前加一句打印「准备返回」。", "顺序是准备返回、关闭记录、7。"),
    ],
  },
  "java-08": {
    practice: [
      ["分别在构造地名和数字的 List.of 的末尾增加参数「南区」和 12，不对生成后的列表调用 add。", "两次最后项分别是「南区」和 12，不需要强制类型转换。"],
      ["给第二个 List.of 新增实参 3.25，保留首次整数调用。", "两行变成 5.0、6.75。"],
      ["使用 List<Object> 代替 List<Number>，把 entries.add(1.5) 改为添加文本元素「开头」，再让 appendCount 写入。", "打印 [开头, 4]；调用仍在下界约束内。"],
    ],
    more: [
      micro("相同上界的两个容器类型并不相等", "即使 Integer 是 Number 的子类型，List<Integer> 也不是 List<Number>，否则后者可以写入小数，破坏前者的元素约定。",
        "需要另一种可写容器时，用 new ArrayList<Number>(整数集合) 复制元素。",
        program(`var integers = java.util.List.of(1, 2);
// 复制到允许保存多种 Number 的新列表。
var numbers = new java.util.ArrayList<Number>(integers);
numbers.add(2.5);
System.out.println(numbers);
System.out.println(integers);`), "[1, 2, 2.5]\n[1, 2]",
        "复制后的列表可以追加 Double；原列表依然只包含两个整数。",
        "额外追加 3L 到 numbers 并再打印。", "新列表是 [1, 2, 2.5, 3]，原列表仍是 [1, 2]。"),
      micro("给类型参数上界获得可调用的方法", "声明了上界的方法可以调用该上界提供的接口方法，又能保留推断出的具体参数类型。",
        "static <T extends Comparable<T>> T larger(T a, T b) 用上界保证 compareTo 可用。",
        program(`// 两次调用分别以整数和字符串实例化 T。
System.out.println(larger(7, 4));
System.out.println(larger("A2", "B1"));`,
          `static <T extends Comparable<T>> T larger(T a, T b) {
    return a.compareTo(b) >= 0 ? a : b;
}`), "7\nB1",
        "第一次比较整数得到 7；第二次按字符串顺序，B1 位于 A2 之后。",
        "把字符串改为 A31 和 A9，并预测是按数字还是按字符串排序。", "第二行输出 A9；比较先遇到字符 '3' 与 '9'，不把后缀当数值。"),
      micro("类型擦除：类型实参不成为不同运行时类", "类型实参主要让编译器检查读写。同一个普通泛型类，不会仅因为实参从 String 改成 Integer 就生成另一份运行时类。",
        "new ArrayList<String>() 和 new ArrayList<Integer>() 的 getClass() 都得到 ArrayList；可用 instanceof List<?>，不能用 instanceof List<String> 去辨认元素类型。",
        program(`// 比较具体运行时类，再分别按编译器已知的类型取值。
var labels = new java.util.ArrayList<String>();
var counts = new java.util.ArrayList<Integer>();
labels.add("北区");
counts.add(5);
System.out.println(labels.getClass().equals(counts.getClass()));
System.out.println(labels.get(0));
System.out.println(counts.get(0) + 1);`), "true\n北区\n6",
        "两个变量的运行时对象同属 ArrayList，但编译器仍能在各自的 get 调用中区分读出的元素类型。运行时类相同不代表两个列表可以互相赋值。",
        "把 counts 元素改为 9，随后另试添加 counts.add(\"不是整数\")。", "正常运行输出 true、北区、10；增加字符串后被编译器拒绝。"),
      micro("泛型类在创建时选定元素类型", "同一个包装类可以保存不同类型的值，不必把取出的对象强制转换。",
        "class Box<T> 声明类型参数；Box<String> 把其中的 T 固定为 String。",
        program(`// 从这个容器取出的一定按字符串来检查。
Box<String> box = new Box<>("007");
System.out.println(box.value.length());`, `static class Box<T> {
    final T value;
    Box(T value) { this.value = value; }
}`), "3",
        "构造时保存文本而非整数，两个前导零仍然保留，长度为 3。",
        "将类型改为 Box<Integer>，初始值改为 7，输出改成 box.value + 1。", "得到 8；若还调用 length() 则会编译失败。"),
    ],
  },
  "java-09": {
    practice: [
      ["把写入文本改为「第一行\\n第二行」并保持 UTF-8。", "终端分两行显示「第一行」「第二行」，临时文件仍在 finally 删除。"],
      ["把模拟内容改成 \"A\\n\\n\\nB\"，再分别统计总行数和空行数。", "总行数 4、空行数 2。readLine() 返回空串计为空行，null 只表示结束。"],
    ],
    more: [
      micro("用 resolve 拼出路径而不访问磁盘", "Path 表示位置，创建 Path 不会自动创建文件。resolve 把相对名称接到基路径。",
        "Path.of(\"reports\") 生成路径；base.resolve(\"day.txt\") 追加名称；getFileName 只提取最后部分。",
        program(`var base = java.nio.file.Path.of("reports");
// 不依赖 Windows 或 Linux 的整条路径显示。
var target = base.resolve("day.txt");
System.out.println(target.getParent().getFileName());
System.out.println(target.getFileName());`), "reports\nday.txt",
        "父目录的末段是 reports，被指向的文件名是 day.txt；只处理路径字符串，没有打开文件。",
        "先用 base.resolve(\"weekly\") 形成嵌套目录，再 resolve(\"day.txt\")。", "依次输出 weekly、day.txt。"),
      micro("readLine 的空行和文件结束不同", "读到空行得到长度为 0 的字符串；没有任何下一行才等于 null。",
        "BufferedReader.readLine() 去掉行终止符。先用 == null 检查流末尾，再看 isEmpty()。",
        program(String.raw`// 内存里有一条空行和一条带内容的行。
try (var reader = new java.io.BufferedReader(new java.io.StringReader("\nA"))) {
    System.out.println(reader.readLine().isEmpty());
    System.out.println(reader.readLine());
    System.out.println(reader.readLine() == null);
} catch (java.io.IOException e) {
    throw new java.io.UncheckedIOException(e);
}`), "true\nA\ntrue",
        "首次读出空字符串，第二行是 A，第三次已经没有数据，所以检测为 null。",
        "把输入换成 \"A\\n\\n\"，维持现有三次读取。", "三次分别打印 false、一个空行、true。"),
      micro("文本长度和 UTF-8 字节数不能互换", "写文件时传输的是编码后的字节。String.length() 是 UTF-16 代码单元数，不等于 UTF-8 体积。",
        "text.getBytes(StandardCharsets.UTF_8) 取得编码后字节数组，bytes.length 返回字节数。",
        program(`String text = "A中";
// ASCII 字母只占一字节，示例汉字占三字节。
byte[] bytes = text.getBytes(java.nio.charset.StandardCharsets.UTF_8);
System.out.println(text.length());
System.out.println(bytes.length);`), "2\n4",
        "字符串中两个字符各一个 UTF-16 单元；UTF-8 下 A 与中合计占四字节。",
        "把文本换成「中文A」，再比较两个长度。", "分别得到 3 和 7；不是通过乘以固定系数换算。"),
      micro("规范化路径中的多余层级", "拼接目录后常出现当前目录和上一级目录的记号，可以先整理路径形式。",
        "Path.normalize() 按路径结构处理 . 和可抵消的 ..；不读取磁盘，也不解析符号链接。",
        program(`// 只打印最后一段，避免系统分隔符差异。
Path path = Path.of("记录", "临时", "..", "周报", ".");
System.out.println(path.normalize().getFileName());`, ``, `import java.nio.file.Path;`), "周报",
        "临时和 .. 配对抵消，末尾的 . 被消去，最后一段是周报。",
        "将末尾的 . 换成 ..。", "周报被抵消，最后一段变成记录。"),
    ],
  },
  "java-10": {
    practice: [
      ["把工作线程里的乘法换成 4 * 5，取消改变输出顺序的其他尝试。", "打印「工作结果：20」后才有「主流程结束」。"],
      ["每个线程分别调用 addOne 两次，仍在打印前 join 两个线程。", "打印 4；所有更新完成后再读取计数。"],
      ["把 supplyAsync 的返回改为 8，thenApply 的倍率改为 5。", "join 得到并打印 40。"],
    ],
    more: [
      micro("直接 run 不会新建线程", "Thread.run 是普通调用，仍在调用线程执行；start 会启动并在新线程调用同一个 Runnable。",
        "使用 Thread.currentThread() 判断当前执行线程；join 等待由 start 启动的线程结束。",
        program(`Thread caller = Thread.currentThread();
var job = new Thread(() -> {
    // 输出是否仍在调用入口的线程。
    System.out.println(Thread.currentThread() == caller);
});
job.run();
job.start();
try {
    job.join();
} catch (InterruptedException e) {
    Thread.currentThread().interrupt();
}`), "true\nfalse",
        "run 在 caller 当场执行；start 才创建不同于 caller 的执行线程。",
        "删除直接调用 job.run() 的一行，同时保留 start 与 join。", "只输出 false。"),
      micro("AtomicInteger 的自增是一项原子操作", "普通的 n++ 包含读取、计算和写回。多个线程更新同一计数时，原子计数类能避免部分操作覆盖其他结果。",
        "new AtomicInteger(初值) 创建原子整数，incrementAndGet() 完成一次原子自增。",
        program(`var count = new java.util.concurrent.atomic.AtomicInteger(5);
// 两个线程各更新一次，等待它们都结束。
var first = new Thread(count::incrementAndGet);
var second = new Thread(count::incrementAndGet);
first.start();
second.start();
try {
    first.join();
    second.join();
} catch (InterruptedException e) {
    Thread.currentThread().interrupt();
}
System.out.println(count.get());`), "7",
        "不依赖哪个线程先执行，两个原子增加都保留；等待完成后从 5 变成了 7。",
        "把初值改成 100，第二个线程改为连续执行两次 incrementAndGet()。", "最终值为 103；中间顺序不是验收条件。"),
      micro("把任务交给线程池并通过 Future 取结果", "把任务提交给线程池后，可用 Future 等待结果，而不是自行猜任务要执行多久。所有任务提交结束后需要关闭线程池。",
        "Executors.newSingleThreadExecutor() 建单线程池；submit(Callable) 返回 Future；get() 等待并取得值；shutdown() 不再接收新任务。",
        program(`// 线程池运行计算，调用者等到结果后再输出。
var pool = java.util.concurrent.Executors.newSingleThreadExecutor();
try {
    var total = pool.submit(() -> 4 * 3);
    System.out.println("费用：" + total.get());
} catch (InterruptedException error) {
    Thread.currentThread().interrupt();
} catch (java.util.concurrent.ExecutionException error) {
    System.out.println("任务失败");
} finally {
    pool.shutdown();
}`), "费用：12",
        "任务返回 12；get() 要等任务完成才成功返回，任务内部出错会由 ExecutionException 包装。finally 用于确保不遗漏 shutdown。",
        "把任务改成 7 * 2；再单独用一个总是抛 IllegalStateException 的代码块替换计算。", "第一次输出费用：14；第二次输出任务失败且程序结束。"),
      micro("已完成的任务可以立即取值", "测试后续业务时，不必为了构造一个已有结果而真的启动后台线程。",
        "CompletableFuture.completedFuture(value) 创建已正常完成的任务；join() 读取它的结果。",
        program(`// 用已经准备好的结果验证展示逻辑。
CompletableFuture<Integer> stock = CompletableFuture.completedFuture(6);
System.out.println(stock.join());`, ``, `import java.util.concurrent.CompletableFuture;`), "6",
        "创建时就保存了整数 6，读取时没有未完成的工作需要等待。",
        "把值改为 0，执行 join() 前打印 stock.isDone()。", "先输出 true，再输出 0；是否完成与值是否为零无关。"),
    ],
  },
  "java-11": {
    practice: [
      ["将 Lambda 改为 quantity -> quantity * 3，把输入改成 4。", "applyAsInt 得到 12。"],
      ["把筛选条件改为 count > 4，并将 map 中的倍率设为 3。", "结果只包含 15，即 [15]；原列表仍为 [2, 5, 1, 4]。"],
    ],
    more: [
      micro("distinct 保留顺序流中的首次出现", "distinct 删除与已遇到元素相等的值。有遇见顺序的流中，保留的是第一次出现。",
        "list.stream().distinct().toList()：distinct 是中间操作，toList 是终止操作。",
        program(`// 去重后的代码仍遵守首次登记的顺序。
var labels = java.util.List.of("B", "A", "B", "C", "A");
System.out.println(labels.stream().distinct().toList());`), "[B, A, C]",
        "B、A 首次保留，第二次 B 跳过，第一次 C 保留，最后一项 A 跳过。",
        "在源列表最前面加入 C，然后再运行。", "结果变成 [C, B, A]。"),
      micro("findFirst 找到首个通过筛选的元素", "findFirst 不是找最大值。它从有顺序的流中取得首个结果，如果没有则返回空 Optional。",
        "stream.filter(predicate).findFirst().orElse(兜底) 可免去对空结果直接 get。",
        program(`// 找规定阈值之上的第一条，而不是最大条。
var levels = java.util.List.of(2, 8, 9, 3);
System.out.println(levels.stream().filter(n -> n > 5).findFirst().orElse(0));`), "8",
        "过滤先跳过 2，遇到 8 时得到第一项；后面的 9 并不替换它。",
        "把条件改为 n > 10，保持默认值 0。", "找不到任何值，打印 0。"),
      micro("mapToInt 生成可直接合计的数值流", "对对象中的整数属性合计时，可以把对象流转成 IntStream 再求和。空流的 sum() 为 0。",
        "mapToInt(元素 -> 整数) 得到整数流；sum() 是终止操作。",
        program(`// 只合计每个词的字符单元数。
var words = java.util.List.of("go", "java");
int total = words.stream().mapToInt(String::length).sum();
System.out.println(total);`), "6",
        "两个单词分别映射到 2 和 4，sum 将它们加为 6。",
        "将列表明确写为 java.util.List.<String>of()，仍对空列表求和。", "输出 0；没有可供映射的源元素。"),
      micro("filter 只决定保留哪些元素", "选出达标项时，不需要改变每个数本身。",
        "filter 接收返回布尔值的条件；toList() 触发处理并收集保留下来的元素。",
        program(`// 只保留达标数值。
var values = java.util.List.of(2, 5, 1, 4);
System.out.println(values.stream().filter(n -> n >= 4).toList());`), "[5, 4]",
        "按顺序检查四项，5 和 4 为真，仍以原值进入结果。",
        "把条件改成严格大于 4。", "只剩 [5]，边界值 4 被排除。"),
      micro("map 让每个元素产生一个新值", "换算单位时要处理所有值，不应筛掉较小的数。",
        "map 接收转换函数，toList() 收集逐项得到的结果。",
        program(`// 每段分钟数都换算成秒。
var minutes = java.util.List.of(2, 5, 1);
System.out.println(minutes.stream().map(n -> n * 60).toList());`), "[120, 300, 60]",
        "三项各乘 60，输出长度仍为三，原列表没有改变。",
        "将转换改为 n + \" 分钟\"。", "结果变为 [2 分钟, 5 分钟, 1 分钟]，元素类型改为字符串。"),
    ],
  },
  "java-12": {
    practice: [
      ["把 findRoom(3) 调用改为 findRoom(2)，同时把第二个默认文本换成「没有教室」。", "两次都打印「二层教室」；非空值不会被兜底覆盖。"],
      ["首个 Optional 的文本换为 \"  复核  \"，保留 trim 和 filter。", "首行打印去空格的「复核」，第二行仍是「已报名」。"],
    ],
    more: [
      micro("Optional.of 拒绝 null，ofNullable 接受缺失", "确定非空时可用 of，不确定时用 ofNullable 把 null 转换成空结果。空结果与空字符串不是同一状态。",
        "Optional.ofNullable(value) 构造；isPresent() 判断其中是否有值。",
        program(`// 空文本作为非空对象，仍然是一个有效值。
System.out.println(java.util.Optional.ofNullable(null).isPresent());
System.out.println(java.util.Optional.of("").isPresent());`), "false\ntrue",
        "null 被表示为缺失；空字符串对象存在，所以第二个结果为 true。",
        "将第一条改成 Optional.of(null).isPresent() 作为错误试验。", "程序在第一条抛出 NullPointerException；正常场景应恢复 ofNullable。"),
      micro("orElse 的实参会先求值", "普通参数在调用前就计算，即使 Optional 有内容。orElseGet 传的是供应函数，只有缺失时调用。",
        "maybe.orElse(defaultValue()) 总会执行 defaultValue；maybe.orElseGet(Main::defaultValue) 按需执行。",
        program(`// 比较两种写法对兜底方法的调用次数。
var stored = java.util.Optional.of("已有");
System.out.println(stored.orElse(fallback()));
System.out.println(stored.orElseGet(Main::fallback));`,
          `static String fallback() {
    System.out.println("创建兜底");
    return "默认";
}`), "创建兜底\n已有\n已有",
        "第一条先计算 fallback()；第二条有现成值，不调用供应函数。",
        "把 stored 改为 java.util.Optional.<String>empty() 后再运行。", "两次都要兜底，依次打印「创建兜底」「默认」「创建兜底」「默认」。"),
      micro("用 flatMap 连接两个可能缺失的步骤", "若转换操作自己返回 Optional，使用 map 会形成双层包裹；flatMap 让缺失继续保持一层。",
        "source.flatMap(value -> maybeResult(value)) 接收 Optional 返回值，不能返回裸 null。",
        program(`// 先找到代号，再尝试由代号查名称。
var code = java.util.Optional.of("C");
var name = code.flatMap(Main::lookup);
System.out.println(name.orElse("未知"));`,
          `static java.util.Optional<String> lookup(String code) {
    return code.equals("A") ? java.util.Optional.of("东区") : java.util.Optional.empty();
}`), "未知",
        "代号 C 存在，但转换没有对应名称，flatMap 得到空 Optional，最后使用兜底。",
        "把代号换成 A，然后把查找实现改为在非 A 时返回空。", "A 输出「东区」；恢复 C 时输出「未知」，一直无需解开两层 Optional。"),
      micro("Optional.map 转换存在的值", "查询有结果时才需要整理文字；缺失时没有待转换的内容。",
        "map(String::trim) 表示对已有字符串调用 trim，返回新的 Optional。",
        program(`// 只移除两边的空格。
var label = java.util.Optional.of("  领用  ");
System.out.println(label.map(String::trim).orElse("未登记"));`), "领用",
        "先得到去掉空格的文本，再从结果中取出领用；默认文字未被采用。",
        "将初始化换为 java.util.Optional.<String>empty()。", "转换被跳过，输出未登记。"),
      micro("Optional.filter 让不合格的值变为缺失", "某些结果虽然存在，但达不到使用条件。",
        "filter(条件) 遇到不满足条件的值时返回空 Optional。",
        program(`// 零表示没有可订座位。
var seats = java.util.Optional.of(0);
System.out.println(seats.filter(n -> n > 0).isPresent());`), "false",
        "原先装有整数 0，检查失败后变为空结果，isPresent() 为假。",
        "测试 1 个空位，再将条件改为至少 2 个。", "依次得到 true 和 false。"),
    ],
  },
};
