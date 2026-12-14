import { section, type LessonTeaching } from "./types";

// 规则依据：Java SE 17 语言规范与 Java SE 17 API；以下讲解与示例均为本站原创。
export const javaTeaching: LessonTeaching = {
  "java-01": [
    section(
      "源码、字节码和程序入口",
      "把食谱写在纸上并不等于做出了菜。Main.java 是源文件，javac 检查代码并产出 JVM 能识别的字节码；java 启动 JVM，再从入口方法执行代码。JDK 提供开发工具和运行能力，JRE 是运行所需环境的概念，JVM 是执行字节码的核心。",
      "本地先执行 javac Main.java，再执行 java Main。public static void main(String[] args) 是本课程使用的启动形式：public 允许启动器调用，static 无需先创建 Main 对象，void 表示没有返回值，args 接收命令行参数。",
      `public class Main {
    public static void main(String[] args) {
        // 字节码开始实际运行后，才会输出记录。
        System.out.println("开始处理");
        System.out.println("记录数：2");
    }
}`,
      "开始处理\n记录数：2",
      "程序进入 main，再由上到下执行两条 println。每次调用都写一行，结束 main 后程序退出。编译成功只表示程序可以启动，不会把这两行打印到终端。",
      "错误：java Main.class 把文件名当类名；正确：javac Main.java 后执行 java Main。在线执行无需自行输入这两条命令。",
      "看到报错时先区分“找不到启动类”“编译不通过”和“输出不符合要求”，避免还未运行便排查业务逻辑。",
    ),
    section(
      "一行输出和多行输出",
      "标准输出是程序交给终端或判题系统的文字。print 与 println 都能写出文字，区别是 println 写完会换行，因此可以先拼接同一行的标签和值，再结束该行。",
      "System.out.print(值) 不自动换行；System.out.println(值) 输出并换行。字符串由双引号包围，数字可以直接作为参数。",
      `public class Main {
    public static void main(String[] args) {
        // 标签和值在同一行，状态另起一行。
        System.out.print("剩余：");
        System.out.println(4);
        System.out.println("等待补货");
    }
}`,
      "剩余：4\n等待补货",
      "第一次写“剩余：”，光标仍在原行；第二次接着写 4 再换行；第三次在新行输出状态。输出能逐字符与预期比对。",
      "错误：把标签也改为 println，导致数字换到下一行；正确：标签用 print，写完完整记录时用 println。",
      "命令行库存表、学习练习和日志都要控制行边界；自动判题时不要额外打印交互提示。",
    ),
  ],
  "java-02": [
    section(
      "基本类型与整数除法",
      "变量类型决定能保存的数据以及运算遵循的规则。int 用来计数；double 可以表达带小数的商或估算值。同样是除号，两个整数相除会向零舍去小数部分。",
      "类型 名称 = 初始值；例如 int pieces = 7。使用 (double) pieces 把参与当前运算的这个值转成 double，至少一侧是 double 时执行浮点除法。",
      `public class Main {
    public static void main(String[] args) {
        int pieces = 7;
        int boxes = 2;
        // 一个算满盒数，另一个保留小数。
        System.out.println(pieces / boxes);
        System.out.println((double) pieces / boxes);
    }
}`,
      "3\n3.5",
      "7 和 2 都是 int 时，商为 3，余数没有进入结果；第二条先把 7 转成 7.0，除以 2 得 3.5。pieces 自身仍是 int，不会被强制转换永久改类型。",
      "错误：double mean = pieces / boxes，赋值时只能得到 3.0；正确：double mean = (double) pieces / boxes。",
      "装箱时满盒计数和按盒均摊使用的商不是同一个概念；货币精确结算应另选整数分或十进制类型。",
    ),
    section(
      "字面量、变量与 final",
      "源码里的 18 是整数字面量，直接表示一个值；变量名让这个值有业务含义。普通变量可替换当前值，用 final 则可以防止某个绑定在完成初始化后再次被赋值。",
      "final int MAX_SEATS = 18 固定整型变量；int occupied = 7 声明普通变量。Java 的 const 是保留字而非可用的常量声明关键字。",
      `public class Main {
    public static void main(String[] args) {
        final int MAX_SEATS = 18;
        int occupied = 7;
        // 新到一名乘客，只改已占座位数。
        occupied += 1;
        System.out.println(MAX_SEATS - occupied);
    }
}`,
      "10",
      "已占数量由 7 加至 8，总容量仍为 18；减法求出 10 个剩余座位。用有意义的常量名比在各处写同一个裸数字更容易维护。",
      "错误：MAX_SEATS = 20 试图重新赋值；正确：固定规则保留 final，需要变化的状态用普通变量。",
      "座位上限、列数或批次容量适合集中声明，防止不同分支对同一条规则用不同数字。",
    ),
    section(
      "final 引用不等于对象不变",
      "引用变量记住的是对象所在的位置，而不是把对象里的每项数据都冻结。final 引用不能改指向；如果对象本身可变，仍可以通过原引用修改其内容。",
      "final int[] stock = {4, 2} 固定数组引用。stock[0] = 5 改的是第一个元素，不是 stock 引用本身。数组的详细使用在后续章节展开。",
      `public class Main {
    public static void main(String[] args) {
        final int[] stock = {4, 2};
        // 盘点后修正第一项数量，数组并未换成另一份。
        stock[0] = 5;
        System.out.println(stock[0]);
    }
}`,
      "5",
      "初始化时 stock 指向包含 4、2 的数组；执行下标赋值后第一个位置改为 5，引用仍指向同一个数组。此时输出元素就是 5。",
      "错误：认定 final 会阻止 stock[0] = 5，或试图 stock = new int[]{5, 2}；正确：前者合法，后者重新绑定会被编译器拒绝。",
      "写配置对象时区分“不替换整个配置”与“其中字段不能改动”；后者需要对象自身的约束。",
    ),
  ],
  "java-03": [
    section(
      "有顺序的条件分支",
      "if 用布尔条件选择是否执行代码。带有多个 else if 的一条判断链只执行第一个满足条件的分支，所以把一般条件放在更严格规则之前可能吞掉后者。",
      "if (条件) { ... } else if (条件) { ... } else { ... }。>= 包含边界；else 不再接受另一个括号条件。",
      `public class Main {
    public static void main(String[] args) {
        int seats = 4;
        // 先判断缺货，再判断将要缺货。
        if (seats == 0) {
            System.out.println("已满");
        } else if (seats <= 4) {
            System.out.println("少量余位");
        } else {
            System.out.println("余位充足");
        }
    }
}`,
      "少量余位",
      "seats 是 4，所以与 0 相等的判断失败；4 <= 4 成立，打印少量余位。这个分支完成后不会继续执行 else。",
      "错误：把 seats <= 4 放在 seats == 0 前，0 会直接进入少量余位；正确：把更具体的 0 分支放前面。",
      "库存状态、考试成绩分档和票务余位通常需要先确定规则之间是否重叠。",
    ),
    section(
      "for 的起点、边界与步长",
      "当重复次数已知时，可用一条 for 把计数器的初始化、结束条件和下一步写在同一处。循环体里做的累计，与计数器自身的更新是两件事。",
      "for (int n = 1; n <= 3; n++) { ... } 先声明 n，每轮先判断条件，执行完循环体后再做 n++。n++ 等价于这一步给 n 加 1。",
      `public class Main {
    public static void main(String[] args) {
        int total = 0;
        // 三件物品的编号相加。
        for (int n = 1; n <= 3; n++) {
            total += n;
        }
        System.out.println(total);
    }
}`,
      "6",
      "n 从 1 开始，total 依次为 1、3、6；n 增至 4 时条件为假，停止循环后打印 6。",
      "错误：条件写作 n < 3，最后一件不会累计；正确：需要包含 3 时用 n <= 3。遍历从零开始的数组则通常用下标小于长度。",
      "累计分页数量或按编号产生工序时，先写出起点和终点是否包含，比猜 < 或 <= 更稳妥。",
    ),
    section(
      "while 与停止条件",
      "当只知道何时停止、不知道需要多少轮时，可以先判断条件再运行一轮。while 可能一轮也不执行；每轮应推动状态接近结束。",
      "while (条件) { 循环体 } 在判断为真时执行括号内的块。-- 放在变量后时用于这一行减一；本例只关心减完后的状态。",
      `public class Main {
    public static void main(String[] args) {
        int remaining = 5;
        // 每轮尽可能拿走两件，最后可能只剩一件。
        while (remaining > 0) {
            int taken = Math.min(2, remaining);
            remaining -= taken;
            System.out.println(remaining);
        }
    }
}`,
      "3\n1\n0",
      "剩余 5 时拿 2，余 3；再拿 2，余 1；最后 Math.min 取 1，正好减到 0。下一轮判断失败。",
      "错误：没更新 remaining，循环一直满足条件；正确：每轮扣除实际拿走数，并明确每次扣除至少 1。",
      "分批清理队列或消耗剩余额度时，最后一批往往小于正常批量。",
    ),
  ],
  "java-04": [
    section(
      "数组：位置固定的同类型容器",
      "数组把相同类型的一组值安排在连续编号的位置。它的长度在创建时固定，但非只读的元素可以更新。下标能快速定位，适合固定大小的日计数等记录。",
      "int[] counts = {2, 4, 1} 创建数组；counts[0] 读第一项，counts.length 读长度，length 在数组里不是方法。",
      `public class Main {
    public static void main(String[] args) {
        int[] counts = {2, 4, 1};
        // 更新中间位置，长度保持不变。
        counts[1] = 6;
        System.out.println(counts[1]);
        System.out.println(counts.length);
    }
}`,
      "6\n3",
      "初始下标是 0、1、2；把下标 1 的值 4 改为 6，数组内仍只有三个位置。",
      "错误：counts[counts.length] 试图访问下标 3；正确：最后一项是 counts[counts.length - 1]，读取之前确认数组不为空。",
      "一周每天的固定七格数据适合数组；内容数会伸缩时考虑 List。",
    ),
    section(
      "List：保持顺序、允许重复",
      "List 可按顺序查询元素，常见实现 ArrayList 还能增删。两个位置可保存相同值，在需要保存操作顺序或允许重复提交记录时不要先去重。",
      "List<String> names = new ArrayList<>() 声明字符串列表。add(值) 追加，get(下标) 读取，size() 给出元素数。",
      `import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<String> names = new ArrayList<>();
        // 同一项记录了两次，这里两条都保留。
        names.add("入口");
        names.add("入口");
        names.add("出口");
        System.out.println(names.get(1));
        System.out.println(names.size());
    }
}`,
      "入口\n3",
      "两个入口分别在下标 0 和 1，出口在下标 2。读下标 1 得到入口，总长度为 3。",
      "错误：List.of(\"入口\").add(\"出口\") 会引发 UnsupportedOperationException；正确：需增删时用 new ArrayList<>(List.of(\"入口\")) 等可变列表实现。",
      "按顺序保存两次点击、拖动后的项目清单或重复出现的页面浏览记录。",
    ),
    section(
      "Set：按值去重",
      "Set 关注某个值是否已经存在。对于字符串，比较的是内容相等，不是字符串出现了几次。不要默认所有 Set 都按插入顺序遍历。",
      "Set<String> seen = new LinkedHashSet<>() 创建保持插入顺序的集合；seen.add(值) 返回是否新增，contains(值) 判断是否已有。",
      `import java.util.LinkedHashSet;
import java.util.Set;

public class Main {
    public static void main(String[] args) {
        Set<String> seen = new LinkedHashSet<>();
        // 同一编号录入两次，只留下一个唯一项。
        System.out.println(seen.add("A1"));
        System.out.println(seen.add("A1"));
        System.out.println(seen.size());
    }
}`,
      "true\nfalse\n1",
      "第一次添加 A1 集合发生变化，返回 true。第二次相同值已存在，集合不变，返回 false。",
      "错误：seen.get(0) 试图像 List 一样按下标读；正确：使用 contains 检查成员，或按该集合的规则遍历。",
      "首次签到、标签去重、避免同一发送目标被重复处理。",
    ),
    section(
      "Map：用键定位值",
      "Map 将唯一的键映射到值。一项新写入使用已有键时会替换该键的旧值，不会多出一条同名记录。",
      "Map<String, Integer> counts = new HashMap<>()。put(键, 值) 存值；getOrDefault(键, 默认值) 在没有此键时返回默认值。",
      `import java.util.HashMap;
import java.util.Map;

public class Main {
    public static void main(String[] args) {
        Map<String, Integer> counts = new HashMap<>();
        // 把同一个货位的计数从 2 更新为 5。
        counts.put("A1", 2);
        counts.put("A1", 5);
        System.out.println(counts.get("A1"));
        System.out.println(counts.getOrDefault("B1", 0));
    }
}`,
      "5\n0",
      "第二次 put 把 A1 的值覆盖为 5；读取未知的 B1 时集合未发生改变，返回传入的缺省值 0。",
      "错误：int count = counts.get(\"B1\") 可能在把 null 拆箱为 int 时失败；正确：本例没有显式存 null，可用 getOrDefault(\"B1\", 0)。",
      "用商品编号找库存量、用课程 ID 找学习记录，比遍历每条记录来找一个键更直接。",
    ),
  ],
  "java-05": [
    section(
      "参数、实参和返回值",
      "方法为一段操作命名，调用者只需遵守参数类型与返回值的约定。参数是定义中的占位名；实参是调用时实际传进去的值。return 使方法结束，并把计算结果交还给调用者。",
      "static int subtotal(int unitPrice, int units) 中 static 允许在 main 中直接调用，int 是返回类型，括号内的两个 int 是参数。",
      `public class Main {
    public static void main(String[] args) {
        // 方法只计算；是否打印由调用者决定。
        int bill = subtotal(6, 3);
        System.out.println(bill);
    }

    static int subtotal(int unitPrice, int units) {
        return unitPrice * units;
    }
}`,
      "18",
      "调用时 6 绑定给 unitPrice，3 绑定给 units；相乘 18 被返回，main 将其存入 bill，再打印。两个参数只在该次调用的方法体中可用。",
      "错误：在返回类型为 int 的方法中只写 System.out.println(...)，没有 return；正确：返回需要复用的结果，在调用处选择打印。",
      "从订单流程抽出价格计算，可单独验证边界并在两种页面复用。",
    ),
    section(
      "重载：同名方法如何区分",
      "当同一操作支持不同参数形式时，Java 允许使用同一个方法名。编译器根据实参及参数表选择，单独改返回类型不能形成重载。",
      "total(int units) 与 total(int units, int unitPrice) 的参数数量不同，可以并存。total(3) 用一个参数版本，total(3, 4) 用两个参数版本。",
      `public class Main {
    public static void main(String[] args) {
        // 第一单采用默认单价；第二单传入自己的单价。
        System.out.println(total(3));
        System.out.println(total(3, 4));
    }

    static int total(int units) {
        return total(units, 2);
    }
    static int total(int units, int unitPrice) {
        return units * unitPrice;
    }
}`,
      "6\n12",
      "第一个调用转而调用 total(3, 2) 得 6；第二个调用直接使用 total(3, 4) 得 12。把共用乘法留在一个方法里，改计算规则时只有一处。",
      "错误：把 int total(int units) 和 double total(int units) 当成重载；正确：改变参数的数量或类型等参数签名。",
      "为常用选项提供默认行为，同时容许订单指定价格、折扣等级或单位。",
    ),
    section(
      "可变参数与空实参",
      "一项操作有时需要接收不固定数量的同类输入，例如加总从一组扫描取得的数量。可变参数在方法内部表现为数组，同时允许调用者不给任何值。",
      "int sum(int... counts) 声明可变参数，... 只能用于参数表最后一项。方法内可用增强 for 依次读取传到的各项。",
      `public class Main {
    public static void main(String[] args) {
        // 分别核对普通记录和没有记录的情况。
        System.out.println(sum(2, 5, 1));
        System.out.println(sum());
    }

    static int sum(int... counts) {
        int result = 0;
        for (int count : counts) {
            result += count;
        }
        return result;
    }
}`,
      "8\n0",
      "有三项时 result 从 0 依次到 2、7、8；sum() 收到长度为 0 的数组，循环不执行，保留 0。",
      "错误：int sum(int... counts, int limit) 将普通参数放在可变参数之后；正确：把普通参数放前面，例如 sum(int limit, int... counts)。",
      "统计若干行的小计时让调用代码简洁，同时应事先定义没有项目时的合法结果。",
    ),
  ],
  "java-06": [
    section(
      "类、实例与构造器",
      "类是一种描述状态与行为的模板，对象是创建出来的一份实例。构造器把刚创建的对象初始化到可使用的状态；相同的类可以同时拥有不同状态的多个实例。",
      "类名(参数) 是构造器，不写返回类型。new Counter(2) 创建对象并把 2 交给构造器；this.count 指向当前对象的字段。",
      `public class Main {
    public static void main(String[] args) {
        // 创建两个实例，改变其中一个不会改变另一个。
        Counter morning = new Counter(2);
        Counter evening = new Counter(5);
        morning.addOne();
        System.out.println(morning.value());
        System.out.println(evening.value());
    }

    static class Counter {
        private int count;
        Counter(int count) { this.count = count; }
        void addOne() { count++; }
        int value() { return count; }
    }
}`,
      "3\n5",
      "创建 morning 后它的 count 为 2，创建 evening 后后者为 5。执行 morning.addOne() 只增加 morning 的字段，因此输出分别为 3、5。",
      "错误：仅声明 Counter morning; 随后调用 morning.addOne()，局部变量尚未初始化；正确：先用 new Counter(...) 创建并赋值。",
      "独立建模两个订单、两份库存或多本笔记，而不是共享同一个全局变量。",
    ),
    section(
      "封装：让对象拒绝非法状态",
      "通过 private 隐藏可变字段，再提供带校验的方法，可以让更新状态的规则只写一次。调用者不需要知道字段的具体存储方式。",
      "private int stock 限制字段访问；boolean take(int amount) 用返回值表示此次操作是否接受。拒绝时先 return，不能先减再检查。",
      `public class Main {
    public static void main(String[] args) {
        Shelf shelf = new Shelf();
        // 货位只有 5 件，先拒绝 7，再取出 2。
        System.out.println(shelf.take(7));
        System.out.println(shelf.take(2));
        System.out.println(shelf.remaining());
    }

    static class Shelf {
        private int stock = 5;
        boolean take(int amount) {
            if (amount <= 0 || amount > stock) return false;
            stock -= amount;
            return true;
        }
        int remaining() { return stock; }
    }
}`,
      "false\ntrue\n3",
      "首次 take 数量超过 5，返回 false 且库存保持 5。第二次数量 2 合法，库存减至 3。",
      "错误：先扣 stock 后检查是否小于零，失败也留下非法数据；正确：先直接比较 amount 的有效范围，再修改。",
      "账户余额、会议余位、库存调整等场景中，让规则位于管理该状态的对象里。",
    ),
    section(
      "接口和继承：约定与复用不同",
      "接口写下调用者需要的方法约定，可由无关的不同类实现；类继承描述更具体的一种对象，可以继承已有行为并覆盖它。调用引用的类型写接口时，运行时使用实际对象的方法实现。",
      "interface Label { String text(); } 声明契约，implements 表示实现；extends 表示继承一个类。覆盖时 @Override 可帮助发现签名误写。",
      `public class Main {
    public static void main(String[] args) {
        // 变量只承诺提供标签，实例决定如何生成标签。
        Label item = new FastDelivery();
        System.out.println(item.text());
    }

    interface Label { String text(); }
    static class Delivery implements Label {
        @Override
        public String text() { return "普通件"; }
    }
    static class FastDelivery extends Delivery {
        @Override
        public String text() { return "加急件"; }
    }
}`,
      "加急件",
      "item 的声明类型是 Label，允许调用 text；它实际指向 FastDelivery，调用分派到子类覆盖后的 text，产生加急件。",
      "错误：把实现 text 写成不带 public 的方法，缩小了接口方法的可见范围；正确：用 public String text() 并加 @Override。",
      "不同打印机共享输出接口；同一种配送对象确有共同状态和行为时再考虑继承。",
    ),
  ],
  "java-07": [
    section(
      "捕获可恢复的格式错误",
      "把文本转换为整数时，格式不对是一类可以预料的失败。try 里的操作抛出异常后会跳过余下语句，在匹配的 catch 中决定如何反馈。捕获越具体，就越不容易把其他缺陷当成普通坏输入。",
      "try { Integer.parseInt(text); } catch (NumberFormatException error) { ... }。catch 参数只在此块可用；parseInt 会检查格式和 int 的取值范围。",
      `public class Main {
    public static void main(String[] args) {
        String[] inputs = {"12", "12x", "5"};
        // 某条记录有错，仍试着处理下一条。
        for (String input : inputs) {
            try {
                int value = Integer.parseInt(input);
                System.out.println(value);
            } catch (NumberFormatException error) {
                System.out.println("无效编号");
            }
        }
    }
}`,
      "12\n无效编号\n5",
      "12 正常产生整数并输出。遇到 12x 时 parseInt 抛出指定异常，输出无效编号，然后 for 进入最后一轮。文本 5 可以照常处理。",
      "错误：在循环外只放一个 try，第一条错误会让整个循环结束；正确：需要逐条容错时，在每轮对转换点做定向捕获。",
      "读取 CSV、表单、配置时区分单条坏数据和整个数据源不可用。",
    ),
    section(
      "throw 与 finally 的职责",
      "格式正确不代表符合业务规则。throw 用来主动拒绝无法处理的参数；finally 主要放清理工作，在通常的正常结束或抛异常两条路径上都会执行。",
      "throw new IllegalArgumentException(消息) 抛出参数错误。try/catch 后的 finally { ... } 放清理或阶段记录；不要在 finally 中通过 return 改写原结果。",
      `public class Main {
    public static void main(String[] args) {
        try {
            reserve(0);
        } catch (IllegalArgumentException error) {
            System.out.println(error.getMessage());
        } finally {
            // 成功和失败都要结束这一轮处理。
            System.out.println("本轮结束");
        }
    }

    static void reserve(int amount) {
        if (amount < 1) {
            throw new IllegalArgumentException("数量必须为正数");
        }
        System.out.println("已登记");
    }
}`,
      "数量必须为正数\n本轮结束",
      "reserve 收到 0 后抛出异常，所以不会执行已登记。调用者的 catch 读取中文提示，然后 finally 打印本轮结束。",
      "错误：捕获异常后一声不响，或在 finally 中 return 覆盖失败；正确：在 catch 依要求报告或继续抛出，finally 专注收尾。",
      "预约系统可以拒绝 0 个席位，但无论申请成功与否，都要结束本次操作计时。",
    ),
  ],
  "java-08": [
    section(
      "泛型方法用同一个 T 约束输入与输出",
      "泛型可以在不复制同一段逻辑的情况下，保持传入和返回的具体类型。T 在不同调用中可以代表不同类型；它不是必须转成 Object 才能使用的未知数据。",
      "static <T> T last(List<T> items) 中 <T> 声明类型参数，后面的 T 是返回类型。List<T> 表示列表元素也具有相同类型。",
      `import java.util.List;

public class Main {
    public static void main(String[] args) {
        // 调用者不需要手动把 Object 强制转换。
        String place = last(List.of("东区", "西区"));
        Integer score = last(List.of(7, 9));
        System.out.println(place);
        System.out.println(score);
    }

    static <T> T last(List<T> items) {
        return items.get(items.size() - 1);
    }
}`,
      "西区\n9",
      "第一次由 List<String> 推断 T 为 String，最后一项是西区；第二次 T 是 Integer，返回 9。本示例约定传入非空列表。",
      "错误：last(List.of()) 会访问 -1；正确：明确拒绝空列表，或在返回契约里用 Optional 表达没有最后一项。",
      "为多种类型的非空记录复用最后一项查询，又不把类型检查推迟到运行时。",
    ),
    section(
      "上界和只读方向",
      "List<Integer> 不能直接传给要求 List<Number> 的方法，因为后者理论上可能追加一个 Double。只需要读取数字时，可以用 extends 通配符声明元素是 Number 的某个子类型。",
      "List<? extends Number> 允许读取元素为 Number，于是可以调用 doubleValue()；元素具体子类型未知时，不能向它放入普通非 null 的 Number。",
      `import java.util.List;

public class Main {
    public static void main(String[] args) {
        // 两个列表元素类型不同，但都可读作 Number。
        System.out.println(total(List.of(2, 3)));
        System.out.println(total(List.of(1.5, 2.0)));
    }

    static double total(List<? extends Number> items) {
        double sum = 0;
        for (Number entry : items) {
            sum += entry.doubleValue();
        }
        return sum;
    }
}`,
      "5.0\n3.5",
      "第一组整数逐个转成 double 后求和 5.0；第二组求和 3.5。方法使用共有的 Number 接口，没有修改列表。",
      "错误：在 List<? extends Number> 上 add(1)；正确：只读时使用 extends，需写入 Integer 时选择 List<? super Integer> 或确定元素类型。",
      "为整数计数、浮点传感值或其他 Number 子类型设计统一的汇总接口。",
    ),
    section(
      "下界用于安全写入",
      "当一个方法只负责放入整数，不关心容器原本可存哪种更宽的类型，可以接受 Integer 或其父类型的列表。读取时却不能武断地认定元素都是整数。",
      "List<? super Integer> destination 接受 List<Integer>、List<Number> 或 List<Object> 等。add(整数) 安全；get 只保证可读为 Object。",
      `import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Number> entries = new ArrayList<>();
        entries.add(1.5);
        // 不改变原来的小数，只追加一个整数。
        appendCount(entries);
        System.out.println(entries);
    }

    static void appendCount(List<? super Integer> destination) {
        destination.add(4);
    }
}`,
      "[1.5, 4]",
      "entries 先保存 1.5。appendCount 追加 4，原来的小数仍在，顺序由 ArrayList 保证。",
      "错误：Integer first = destination.get(0)，首项可能本来就是 Double；正确：读取为 Object，或为读取另行定义更明确的类型契约。",
      "向已存在的指标列表合并特定种类的数据，而不强迫上层容器丢失其他类型。",
    ),
  ],
  "java-09": [
    section(
      "文件路径、内容和编码",
      "Path 只表示文件的位置，不等于已经读入内容。文件保存的是字节；读写文字要用一致的字符编码，尤其是包含中文的记录。",
      "Files.createTempFile(前缀, 后缀) 创建临时文件，Files.writeString(path, 文本, 字符集) 写文本，Files.readString(path, 字符集) 读取完整文本。本例用 UTF-8。",
      `import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;

public class Main {
    public static void main(String[] args) throws IOException {
        Path notes = Files.createTempFile("lesson-note-", ".txt");
        try {
            // 明确按 UTF-8 保存与读取中文。
            Files.writeString(notes, "已复核", StandardCharsets.UTF_8);
            System.out.println(Files.readString(notes, StandardCharsets.UTF_8));
        } finally {
            Files.deleteIfExists(notes);
        }
    }
}`,
      "已复核",
      "先得到一个临时路径并把三个字写进去，再用同一编码读回，标准输出得到相同文本。finally 清理由本示例创建的临时文件。",
      "错误：为了简单用不同编码读回中文，可能乱码或解码失败；正确：在读写两端明确采用相同字符集。I/O 失败仍须由调用者处理。",
      "小型独立配置或课程笔记适合一次读完；大型文件宜改用逐行或分块读取。",
    ),
    section(
      "逐行读取与自动关闭",
      "逐行读取无需一次把所有文本存进内存。到末尾时 readLine 返回 null；空行会返回空字符串，不能当成 EOF。用 try-with-resources 把读取资源的生命周期限制在一段代码中。",
      "try (BufferedReader reader = ...) { ... } 离开代码块时自动 close；循环条件使用 (line = reader.readLine()) != null，让最后一行没有换行也仍可读取。",
      `import java.io.BufferedReader;
import java.io.IOException;
import java.io.StringReader;

public class Main {
    public static void main(String[] args) throws IOException {
        // 用内存里的文字模拟三行记录，包含一个真正的空行。
        try (BufferedReader reader = new BufferedReader(new StringReader("A\\n\\nB"))) {
            int rows = 0;
            String line;
            while ((line = reader.readLine()) != null) {
                rows++;
            }
            System.out.println(rows);
        }
    }
}`,
      "3",
      "第一次取到 A，第二次取到空字符串，第三次取到 B；下一次才是 null。计数得到 3，读取器在离开 try 时关闭。",
      "错误：用 line.isEmpty() 作为文件结尾条件，会抛弃真实空行；正确：先判 null，只有业务要求忽略空行时才在循环里跳过。",
      "处理几十万行日志时逐条过滤和统计。换成 Files.newBufferedReader(path, UTF_8) 可读实际路径，资源管理方式相同。",
    ),
  ],
  "java-10": [
    section(
      "启动线程与等待线程完成",
      "线程是可以独立推进的一条执行路径。start 请求 JVM 让新线程开始，主线程和工作线程的先后次序通常不能靠观察猜测；join 提供了等待工作完成的明确位置。",
      "Thread worker = new Thread(任务) 创建线程，worker.start() 启动，worker.join() 等待。调用 run() 则只是当前线程的一次普通方法调用。",
      `public class Main {
    public static void main(String[] args) throws InterruptedException {
        Thread worker = new Thread(() -> {
            // 模拟一个只负责计算的小任务。
            System.out.println("工作结果：" + (3 * 4));
        });
        worker.start();
        worker.join();
        System.out.println("主流程结束");
    }
}`,
      "工作结果：12\n主流程结束",
      "工作线程计算 3×4 并输出；主线程到 join 后等它结束，再打印主流程结束。因此即使启动调度顺序改变，输出顺序仍确定。",
      "错误：用 Thread.sleep(固定毫秒) 猜测线程一定做完；正确：依工作模型使用 join 或等待明确的完成信号。",
      "准备彼此独立的数据时可并行获取，再等需要的部分全部就绪。",
    ),
    section(
      "同步保护共享计数",
      "两个线程都执行一次普通的 count++ 时，读取、加一、写回可能交错，导致更新丢失。synchronized 可以把同一对象上的相关操作保护在同一把锁下。",
      "synchronized void addOne() 先获取当前对象的监视器锁，再执行方法；对不同的实例，它们不是同一把锁。",
      `public class Main {
    public static void main(String[] args) throws InterruptedException {
        Counter counter = new Counter();
        // 两个工作线程操作同一份计数。
        Thread first = new Thread(counter::addOne);
        Thread second = new Thread(counter::addOne);
        first.start();
        second.start();
        first.join();
        second.join();
        System.out.println(counter.value());
    }

    static class Counter {
        private int count;
        synchronized void addOne() { count++; }
        synchronized int value() { return count; }
    }
}`,
      "2",
      "两个线程进入的是同一个对象的同步方法，所以两次 count++ 不会重叠；等两者都完成再读取，初始 0 加两次得到 2。",
      "错误：在每个线程里 new 一个独立锁却认为保护了同一份计数；正确：所有读写采用同一共享对象的同步约定。",
      "后台并行统计已处理请求时，需要明确哪份状态共享、哪把锁保护它。",
    ),
    section(
      "CompletableFuture：组合值而不是猜时间",
      "异步计算的值可能还没有产生，可以用 CompletableFuture 携带以后到达的结果。一条后续转换依赖前一步数据，不必为每一步手写等待和共享变量。",
      "supplyAsync(() -> 值) 启动求值，thenApply(值 -> 新值) 描述成功后的转换，join() 等待并取回结果。异常时 join 会抛出 CompletionException。",
      `import java.util.concurrent.CompletableFuture;

public class Main {
    public static void main(String[] args) {
        // 第一步准备数量，第二步计算费用。
        CompletableFuture<Integer> fee = CompletableFuture
            .supplyAsync(() -> 6)
            .thenApply(count -> count * 3);
        System.out.println(fee.join());
    }
}`,
      "18",
      "异步阶段产生 6，thenApply 在前一步成功后计算 18。main 只在需要打印最终值时等待。示例不依赖 thenApply 具体由哪个线程执行。",
      "错误：在 thenApply 中再次返回 future，却期望自动得到普通数值；正确：下一步返回新 future 时考虑 thenCompose，返回普通值用 thenApply。",
      "异步取得报价后再计算小计；放到应用中时也要设计超时、失败反馈和执行线程池。",
    ),
  ],
  "java-11": [
    section(
      "Lambda 由目标接口决定类型",
      "Lambda 是可传递的一段行为。它不是没有类型的函数：Java 根据接收它的函数式接口推断参数类型以及返回要求。",
      "IntUnaryOperator adjust = quantity -> quantity + 2，其中 quantity 是输入整数，箭头后的表达式是返回值，applyAsInt(值) 触发执行。",
      `import java.util.function.IntUnaryOperator;

public class Main {
    public static void main(String[] args) {
        // 把补货规则保存为行为，再应用于指定数量。
        IntUnaryOperator adjust = quantity -> quantity + 2;
        System.out.println(adjust.applyAsInt(5));
    }
}`,
      "7",
      "赋值只创建可以调用的行为，还未相加。applyAsInt 传入 5 后，表达式按规则得到 7，再由 println 打印。",
      "错误：单独写 var adjust = quantity -> quantity + 2，编译器缺少目标接口；正确：给出 IntUnaryOperator 等函数式接口类型。",
      "将阈值判断、价格调整等规则作为参数传给另一段处理流程。",
    ),
    section(
      "Stream 的筛选、变换和终止",
      "流是对数据的处理管道，不是另一个存储容器。filter 保留匹配项，map 逐项变换；这两步通常是惰性的，要到终止操作才消费数据。",
      "source.stream().filter(条件).map(转换).toList()；filter 的 Lambda 返回布尔值，map 的 Lambda 返回新元素，Java 17 支持 toList()。",
      `import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Integer> source = List.of(2, 5, 1, 4);
        // 只保留至少 4 的数量，并换算成双份。
        List<Integer> converted = source.stream()
            .filter(count -> count >= 4)
            .map(count -> count * 2)
            .toList();
        System.out.println(converted);
        System.out.println(source);
    }
}`,
      "[10, 8]\n[2, 5, 1, 4]",
      "原记录按顺序经过筛选，5 和 4 被保留，再分别变成 10 和 8。原 List 没有被修改，输出第二行仍是原数据。",
      "错误：依赖 filter 内打印来推动业务，或尝试再次消费已终止的 Stream；正确：让中间步骤专注处理值，需要再消费时从源数据创建新的流。",
      "挑选达标记录并换算单位，再把结果交给后续报表处理。",
    ),
  ],
  "java-12": [
    section(
      "缺失结果而不是 null 检查散落各处",
      "Optional 把“可能没有结果”表达在返回类型上；有值时装入非 null 的值，缺失时返回空 Optional。调用者必须决定缺失状态的实际含义。",
      "Optional.ofNullable(值) 接受 null；Optional.of(值) 只接受非 null；orElse(默认值) 在为空时取明确的替代值。",
      `import java.util.Optional;

public class Main {
    public static void main(String[] args) {
        // 区别成功查询和未找到两种结果。
        System.out.println(findRoom(2).orElse("尚未分配"));
        System.out.println(findRoom(3).orElse("尚未分配"));
    }

    static Optional<String> findRoom(int id) {
        String found = id == 2 ? "二层教室" : null;
        return Optional.ofNullable(found);
    }
}`,
      "二层教室\n尚未分配",
      "编号 2 找到二层教室，orElse 选择其中的值；编号 3 对应 null，包装得到空 Optional，因此使用缺省提示。",
      "错误：用 Optional.of(found) 包装可能为 null 的结果；正确：用 ofNullable，或者显式返回 Optional.empty()。",
      "查找选修课、缺席原因或配送信息时，让未找到成为可处理的结果。",
    ),
    section(
      "转换、过滤与延迟默认值",
      "Optional 中有值时可按步骤清洗，没有值时跳过转换。默认值本身如果需要耗时计算，不宜在方法调用前无条件求值。",
      "map(转换) 处理已有值，filter(条件) 过滤不合格的值。orElseGet(() -> 默认值) 等到为空才运行这个 Lambda；orElse(计算()) 的参数会先求值。",
      `import java.util.Optional;

public class Main {
    public static void main(String[] args) {
        // 清理空白，把空白项当成没有可显示的内容。
        Optional<String> label = Optional.of("  ")
            .map(String::trim)
            .filter(text -> !text.isEmpty());
        System.out.println(label.orElseGet(() -> "未填写"));
        System.out.println(Optional.of("已报名").orElseGet(() -> "未填写"));
    }
}`,
      "未填写\n已报名",
      "第一次 trim 后为空字符串，filter 变成空 Optional，运行默认分支；第二次已有有效标签，提供默认值的 Lambda 不执行。",
      "错误：对空 Optional 直接 get() 会抛 NoSuchElementException；正确：根据需求选 orElseGet、orElseThrow 或显式区分空值。",
      "处理可能缺失的昵称或描述，在有真实值时不发出不必要的后备查询。",
    ),
  ],
};
