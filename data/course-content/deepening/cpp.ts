import { section, type LessonTeaching } from "./types";

export const cppTeaching: LessonTeaching = {
  "cpp-01": [
    section("从源文件到可执行程序", "C++ 源码必须经工具链生成可执行文件。编译负责检查语法和类型并产生目标文件；链接把目标文件和程序所需的库组合起来，解决调用指向哪里的问题。启动可执行程序后，系统才从入口 main 开始执行。",
      "本地命令：g++ -std=c++17 -c main.cpp -o main.o 只生成目标文件；g++ main.o -o app 把它链接为程序（Windows 可写 -o app.exe）。在线运行会代为执行这两步。",
      String.raw`#include <iostream>

int main() {
    // 入口函数中的语句在运行阶段执行。
    std::cout << "程序已启动" << '\n';
    return 0;
}`,
      "程序已启动", "预处理时引入标准输出流声明；链接使 std::cout 实现可用。运行时 operator<< 把文字和换行送到标准输出，最后返回 0 给运行环境，表示程序正常退出。",
      "错误：看到 main.o 就直接尝试运行。更正：先链接得到 app 或 app.exe；目标文件只是中间产物。如果没有列出输入文件，先检查终端当前目录。",
      "在命令行构建项目时，先按错误所处阶段区分语法问题、缺少文件或库，以及运行期逻辑问题。"),
    section("声明约定与定义实现", "调用者需要先知道函数的名称、参数和返回类型，但函数体可以写在后面或另一个源文件。声明是约定，定义给出约定的实际实现。函数体和参数细节将在第六节展开。",
      "int batch_size(); 是无参数、返回 int 的函数声明；int batch_size() { return 6; } 是定义。声明末尾有分号，定义带花括号。",
      String.raw`#include <iostream>

// 先说明可以调用的接口。
int batch_size();

int main() {
    std::cout << batch_size() << '\n';
}

int batch_size() {
    return 6;
}`,
      "6", "编译 main 时只需声明就能检查调用；定义提供符号实现。运行 main 时跳到 batch_size，返回 6，输出后结束。",
      "错误：只保留声明和调用，删掉定义。编译可能仍能产生目标文件，但链接无法找到函数。更正：保留对应定义；若定义在另一个文件，把它编译后的目标文件一起链接。",
      "拆分多文件项目时，头文件放共享声明，源文件提供实现。定位未定义引用时先确认实现文件进入了构建。"),
  ],
  "cpp-02": [
    section("选择整数或浮点数", "类型决定可以存放的数据与参与的运算。整数适合计数，浮点数适合允许近似的比例和测量值。两个 int 相除时先按整数规则计算，再把结果赋给 double 也不会恢复小数部分。",
      "int count{7}; 用花括号初始化整数。static_cast<double>(count) 显式生成 double 值，不改变 count 本身；参与除法的一边为 double 时，另一整数操作数会转换后再运算。",
      String.raw`#include <iostream>

int main() {
    int completed{7};
    int batches{2};
    // 对比运算前转换与运算后保存。
    std::cout << completed / batches << '\n';
    std::cout << static_cast<double>(completed) / batches << '\n';
}`,
      "3\n3.5", "第一行用两个整数运算，7÷2 的小数部分被截去。第二行先把 7 转成浮点值，随后执行浮点除法，得到 3.5。",
      "错误：double average = completed / batches; 期待 3.5。更正：在除法前转换一个操作数；batches 来自外部时，先检查不为 0。",
      "计算每批平均件数或完成比例时用浮点除法；统计整箱数量时可能故意保留整数商。"),
    section("变量、字面量与只读对象", "字面量是直接写在源码里的值，例如 24 或 2.5。变量把某个类型的对象命名，普通变量可以修改；const 对象初始化后不能通过普通赋值改写。名字能说明单位和用途，比反复写裸数字更清楚。",
      "int used{5}; 是可修改对象。const int rack_limit{24}; 让 rack_limit 只读，24 是整数字面量；用 rack_limit - used 计算余量。",
      String.raw`#include <iostream>

int main() {
    const int rack_limit{24}; // 架位总数保持不变。
    int used{5};
    used = 8;                 // 占用量可以刷新。
    std::cout << rack_limit - used << '\n';
}`,
      "16", "起初 used 为 5，随后赋值为 8。rack_limit 一直是 24；最后计算 24−8，打印 16。",
      "错误：rack_limit = 30; 试图修改 const 对象，编译失败。更正：如果架位总数确实需要变化就使用普通变量；只读的配置仍用 const。",
      "固定容量、系数或协议上限可用 const 命名，实际使用量由普通变量更新。"),
    section("constexpr 与编译期计算", "const 限定对象只读，但初值仍可在运行时才知道。constexpr 对象的初值必须符合常量表达式要求，因此能用在标准数组长度等编译期场景。预处理宏只是替换记号，不是有类型、有作用域的只读对象。",
      "constexpr int per_tray{4}; 编译期已知；int slots[trays * per_tray]{}; 用常量表达式决定长度。const int occupied{live_count}; 也只读，但初值可能在运行时才得到。",
      String.raw`#include <iostream>

int main() {
    constexpr int trays{3};
    constexpr int per_tray{4};
    int slots[trays * per_tray]{}; // 编译器需要确定大小。
    int live_count{7};
    const int occupied{live_count};
    std::cout << sizeof(slots) / sizeof(slots[0]) << '\n';
    std::cout << occupied << '\n';
}`,
      "12\n7", "两个 constexpr 数相乘得 12，所以数组由 12 个 int 组成；总字节数除以一个元素的字节数得到 12。occupied 只读地保留 live_count 当时的 7。",
      "错误：把 constexpr int count{live_count}; 当成 const 的任意替代，live_count 不可用于该常量表达式。更正：只需只读时用 const，需要编译期值时提供符合常量表达式要求的初值。",
      "固定尺寸缓冲区用 constexpr；读取部署配置后只读地保存结果用 const。此处固定长度数组的索引规则在第四节展开。"),
    section("窄化时主动决定取舍", "从浮点转整数会舍去朝零方向的小数部分，且结果必须能由目标整数类型表示。花括号初始化能拒绝某些会丢失信息的隐式转换；显式转换也不是范围检查。",
      "int whole{static_cast<int>(weight)}; 显式选择截断。若要四舍五入可使用 <cmath> 的 std::round；外部输入须先验证范围和是否为有限值。",
      String.raw`#include <iostream>

int main() {
    double weight{8.75};
    // 本场景只统计已经凑满的单位。
    int whole{static_cast<int>(weight)};
    std::cout << whole << '\n';
    std::cout << weight - whole << '\n';
}`,
      "8\n0.75", "先舍弃 8.75 的小数部分得到 8，原 weight 保持 8.75；再用 8.75 减 8，得到剩余的 0.75。",
      "错误：int whole{weight}; 花括号不允许这一窄化。更正：明确截断或舍入策略，再检查可表示范围，最后显式转换。",
      "统计可完整包装的千克数时选截断；财务计算应优先用整数最小单位保存精确金额，而不是随意转换 double。"),
  ],
  "cpp-03": [
    section("if、else if 与边界顺序", "条件分支决定只执行哪一组语句。链式判断按书写顺序检查，命中一个分支后不再检查后面的分支。重叠区间要优先判断更严格的条件。",
      "if (condition) { ... } else if (other) { ... } else { ... }；>= 包含边界，> 不包含。用 == 比较，用 = 修改变量。",
      String.raw`#include <iostream>

int main() {
    const int temperature{30}; // 检查刚好到达高温阈值的情况。
    if (temperature >= 30) {
        std::cout << "高温" << '\n';
    } else if (temperature >= 18) {
        std::cout << "适中" << '\n';
    } else {
        std::cout << "偏冷" << '\n';
    }
}`,
      "高温", "temperature 刚好等于 30，第一项的 >= 为真，因此跳过下面两项。把温度换成 29 时，第一项为假、第二项为真。",
      "错误：先判断 temperature >= 18 再判断 temperature >= 30，高温也被第一个分支接住。更正：从高阈值向低阈值排列。",
      "分档计费、温度告警与评分时，用阈值前一项、阈值本身和后一项测试边界。"),
    section("for 按固定步长重复", "有明确起点、上限和步长时，可以把三者放在循环头部。", "for (初始化; 条件; 更新) 每轮先判断，执行循环体后再更新。",
      String.raw`#include <iostream>
int main() {
    // 每隔两个编号取一次样。
    for (int i{1}; i <= 6; i += 2) {
        std::cout << i << '\n';
    }
}`, "1\n3\n5", "i 从 1 开始，每轮增加 2；变为 7 时条件失败，不再打印。", "错误：将更新写成 i + 2，计算却不保存。改用 i += 2。", "间隔采样或隔行读取记录。"),
    section("continue 跳过当前一轮", "一个不符合条件的数不应影响后面的数据。continue 会跳过本轮余下语句，然后执行 for 的更新部分。", "if (应忽略) continue; 将筛选放在累加之前。",
      String.raw`#include <iostream>
int main() {
    int sum{0};
    for (int i{1}; i <= 6; ++i) {
        if (i % 2 != 0) continue; // 忽略奇数
        sum += i;
    }
    std::cout << sum << '\n';
}`, "12", "1、3、5 被跳过；2、4、6 依次使总数变成 2、6、12。", "错误：先累加再跳过。continue 不能撤销已发生的加法。", "忽略无效行后继续结算其他记录。"),
    section("break 在标记处停止", "遇到结束标记后不应再读后面的数。break 退出当前循环，而不是只忽略一项。", "if (达到终点) break; 跳到循环之后。",
      String.raw`#include <iostream>
int main() {
    int sum{0};
    for (int i{1}; i <= 6; ++i) {
        if (i == 5) break; // 标记不计入
        sum += i;
    }
    std::cout << sum << '\n';
}`, "10", "1 到 4 计入；5 触发退出，6 不再处理。", "错误：把 break 写成 continue，导致 6 仍被累计。", "读取批次数据，遇到结束标记立即收尾。"),
    section("while 先检查是否有任务", "执行次数随剩余数量变化时，让条件决定循环是否启动；首次条件不满足就一次也不执行。", "while (条件) { 更新状态; } 每轮开头都判断。",
      String.raw`#include <iostream>
int main() {
    int remaining{2};
    while (remaining > 0) {
        std::cout << remaining << '\n';
        --remaining; // 每轮领走一份
    }
    std::cout << "结束\n";
}`, "2\n1\n结束", "2 和 1 都大于零，递减到 0 即退出。", "若遗漏递减，条件一直为真；确保状态朝退出方向变化。", "处理剩余任务，队列最初为空就不处理。"),
    section("do-while 先做一次再判断", "检查工作本身必须执行一次时，把条件放在循环末尾。", "do { 语句; } while (条件); 末尾有分号。",
      String.raw`#include <iostream>
int main() {
    int checks{0};
    const int required{0};
    do {
        ++checks; // 至少检查一次
    } while (checks < required);
    std::cout << checks << '\n';
}`, "1", "第一次检查后 checks 已经是 1，不小于 0，随即退出。", "错误：把必须有元素才能执行的访问写进循环体。先确认首次执行本身安全。", "程序启动时至少刷新一次状态。"),
  ],
  "cpp-04": [
    section("固定长度与零基下标", "普通数组把同类型元素连续放在一起，声明后长度固定。第一个元素下标为 0，最后一个下标比长度小 1。赋值到某个下标只改变该位置。",
      "int bins[3]{4, 7, 2}; 创建 3 个 int；bins[1] 是第二个元素。std::size(bins) 获取原数组长度，需包含 <iterator>。",
      String.raw`#include <iostream>
#include <iterator>

int main() {
    int bins[3]{4, 7, 2};
    bins[1] = 9; // 更新第二个格子的数量。
    std::cout << std::size(bins) << '\n';
    std::cout << bins[0] << ' ' << bins[1] << ' ' << bins[2] << '\n';
}`,
      "3\n4 9 2", "初始化依次得到 4、7、2；索引 1 处改成 9，长度不变。std::size 只检查数组类型里的元素个数。",
      "错误：bins[3] 访问超过 3 个元素的数组。更正：只使用 0、1、2；读取用户给的索引前验证范围，也不要把指针当成带长度的数组。",
      "固定数量的档位、读数或棋盘格可以用数组；长度需要动态变化时，在第九节学习 vector。"),
    section("遍历与按引用修改", "范围 for 把遍历过程交给编译器，减少写错下标的机会。循环变量按值声明时修改的是副本；用 & 声明引用时，修改才会直接作用于原元素。",
      "for (int item : values) 复制每项；for (int& item : values) 给每项绑定别名。只读且不想复制复杂对象时可以用 const auto&。",
      String.raw`#include <iostream>

int main() {
    int values[]{2, 5, 8};
    // 引用使每次赋值都落到原数组。
    for (int& item : values) item += 1;
    for (int item : values) std::cout << item << '\n';
}`,
      "3\n6\n9", "第一个循环修改数组中的每个元素，分别从 2、5、8 变为 3、6、9。第二个循环只读取，按存放顺序输出三行。",
      "错误：for (int item : values) item += 1; 期待数组变化。更正：写 int& item；只读时反而应该避免通过引用修改。",
      "对一组传感器读数做原地校准用引用，汇总时只读遍历。"),
    section("字符数组结尾的空字符", "用字符串字面量初始化字符数组时，结尾还会存放一个值为零的字符，它标记文本结束。", "char tag[] = \"lab\"; sizeof(tag) 在这里统计整个数组的字节数。",
      String.raw`#include <iostream>
int main() {
    char tag[] = "lab";
    // 最后一个位置并非字母。
    std::cout << sizeof(tag) << ' ' << (tag[3] == '\0') << '\n';
}`, "4 1", "l、a、b 占前三个位置，第四个位置是空字符；比较成立打印 1。", "不要访问 tag[sizeof(tag)]，那是尾后位置。", "为接口预留字符缓冲区时计入终止符。"),
    section("std::string 在末尾追加文本", "需要改变内容长度时，可以让标准字符串管理存储，追加后再查询当前长度。", "name += 后缀; 对原字符串进行拼接，size() 不包含额外的结尾空字符。",
      String.raw`#include <iostream>
#include <string>
int main() {
    std::string name{"lab"};
    name += "-7"; // 只追加一次
    std::cout << name << ' ' << name.size() << '\n';
}`, "lab-7 5", "三个 ASCII 字符后紧接两个新字符，因此长度为 5。", "name + 后缀 只产生新结果。要保留变化，需要赋值或用 +=。", "为已有设备编号添加区域后缀。"),
  ],
  "cpp-05": [
    section("地址、指针与解引用", "指针对象保存一个能指向其他对象的值。保存地址并不会拷贝原对象；通过有效指针解引用后，可读取或修改被指向的对象。",
      "int* pointer{&volume}; 中 &volume 获取地址，int* 指针类型指向 int；表达式 *pointer 访问那个 int。声明中的 * 与表达式中的 * 含义不同。",
      String.raw`#include <iostream>

int main() {
    int volume{9};
    int* pointer{&volume};
    *pointer = 12; // 通过地址修改 volume。
    std::cout << volume << ' ' << *pointer << '\n';
}`,
      "12 12", "pointer 指向 volume，并未创建另一个 int 值。赋值经 *pointer 修改 volume，所以从名字和指针两条路径读到的都是 12。",
      "错误：写 pointer = 12; 把测量值当成地址。更正：改指向写 pointer = &另一个对象；改所指值写 *pointer = 12。",
      "需要指向某个现有对象或在多个候选对象中切换目标时，可用非拥有的指针表达。"),
    section("引用是已有对象的别名", "引用绑定已有对象后，通过这个名字赋值就是在改原对象。", "int& alias{original}; 这里 & 表明声明的是引用。",
      String.raw`#include <iostream>
int main() {
    int original{3};
    int& alias{original};
    alias += 2; // 直接改变 original
    std::cout << original << '\n';
}`, "5", "两个名字指向同一个整数，更新一次即可从原名读到新值。", "给引用赋另一个变量的值不会改变绑定。", "简化反复更新的字段名。"),
    section("空指针表示尚未选中对象", "选择可以缺失时，用 nullptr 表示没有地址，读取前必须确认有可用对象。", "int* selected = nullptr; if (selected) 成立时指针非空。",
      String.raw`#include <iostream>
int main() {
    int* selected = nullptr;
    // 在解引用之前检查选择。
    if (selected) std::cout << *selected << '\n';
    else std::cout << "未选择\n";
}`, "未选择", "空指针使条件为假，只执行 else，未发生解引用。", "非空不保证对象还活着；还要检查生命周期。", "记录可选的默认项。"),
    section("生命周期：地址不会延长对象寿命", "局部对象通常在离开定义所在的作用域时结束生命周期。把它的地址保存到外层变量并不能延长寿命；失效的旧地址即使不为空也不能访问。",
      "用 { ... } 创建内层作用域。把外部仍需使用的数据复制到外层对象，或者让拥有对象的作用域覆盖所有借用。",
      String.raw`#include <iostream>

int main() {
    int saved{0};
    {
        int reading{42};
        const int* view{&reading};
        saved = *view; // 在 reading 有效时按值保存。
    }
    std::cout << saved << '\n';
}`,
      "42", "内层 reading 存活时解引用并复制 42。离开花括号后 reading 及其局部指针退出作用域，外层 saved 仍保存自己的整数。",
      "错误：从函数返回局部对象地址，或在内层结束后使用之前借到的地址。更正：返回值的副本；只有拥有者活得足够长时，才返回借用。",
      "从临时解析缓冲区提取下一步所需的数值时保存值，不要把短命缓冲区地址保留到后续步骤。"),
  ],
  "cpp-06": [
    section("把输入与返回值写进签名", "函数把一次具体计算封装为可重复调用的接口：参数是输入，返回值交给调用者。普通值参数在函数内是独立对象，适合小型数值。",
      "int pages(int packs, int per_pack) { return packs * per_pack; } 的参数列表说明需要两个 int，返回类型说明结果也是 int。",
      String.raw`#include <iostream>

int pages(int packs, int per_pack) {
    return packs * per_pack; // 只计算，不负责打印。
}

int main() {
    std::cout << pages(3, 4) << '\n';
    std::cout << pages(0, 4) << '\n';
}`,
      "12\n0", "第一次调用把 3 和 4 分配给两个参数，乘积为 12；第二次 packs 为 0，返回 0。两次结果以独立的语句输出。",
      "错误：有值返回的函数漏掉某条路径上的 return。更正：保证每条正常结束的执行路径都返回约定类型的值。",
      "让计费函数只返回金额，调用者再决定显示、记录还是测试，便于复用和检查。"),
    section("用 const 引用读取字符串", "函数只查看数据时，const 引用避免复制整个对象，还能防止函数通过形参改写内容。", "const std::string& label 表示只读借用。",
      String.raw`#include <iostream>
#include <string>
std::size_t label_size(const std::string& label) {
    return label.size(); // 只读，不改写
}
int main() {
    const std::string label{"BOX"};
    std::cout << label_size(label) << '\n';
}`, "3", "函数读取原字符串的长度，返回三个 ASCII 字节的计数。", "尝试给 label 追加字符会被拒绝；如果需要生成新文本，先复制。", "校验标签长度而不修改输入。"),
    section("用普通引用修改调用者的数据", "如果函数职责就是原地更新，普通引用参数让调用者看见这次修改。", "void append_zone(std::string& label) 要求提供可修改的字符串对象。",
      String.raw`#include <iostream>
#include <string>
void append_zone(std::string& label) {
    label += "-A"; // 直接更新实参
}
int main() {
    std::string label{"BOX"};
    append_zone(label);
    std::cout << label << '\n';
}`, "BOX-A", "函数返回后打印的是调用前同一个字符串，内容已增加后缀。", "不能把只读对象传给需要改写它的引用参数。", "规范化一个可编辑的编号。"),
  ],
  "cpp-07": [
    section("结构体把相关字段组成一条记录", "当若干值共同表示同一个事物时，可以把它们放在结构体里。每个实例有自己的字段，避免用多组平行数组维护相同索引。",
      "struct Meter { int id; int reading; }; 声明类型，结尾有分号；Meter first{2, 14}; 按成员声明顺序初始化；first.reading 读取成员。",
      String.raw`#include <iostream>

struct Meter {
    int id;
    int reading;
};

int main() {
    Meter first{2, 14};
    Meter second{5, 9};
    first.reading += 3; // 仅修改第一条记录。
    std::cout << first.id << ':' << first.reading << '\n';
    std::cout << second.id << ':' << second.reading << '\n';
}`,
      "2:17\n5:9", "两个 Meter 是同类型的不同对象。first 的 reading 从 14 增至 17，second 中的 9 没有改变。",
      "错误：写 struct Meter 第一行，却忘了类型定义末尾的分号，编译器可能在下一行提示。更正：用 }; 结束类型定义，并按字段意义初始化。",
      "用一条记录表示尺码、数量与编号，可整体传参和存储，而不必保持多个数组同下标同步。"),
    section("类通过构造和成员函数维护规则", "对象不一定允许任意修改内部状态。类可把数据设成 private，通过 public 接口进行经过检查的操作。struct 与 class 的关键默认区别是成员访问：前者默认 public，后者默认 private。",
      "explicit Counter(int value) : value_{value} {} 使用初始化列表设置成员；int value() const 表示这个观察方法不会通过当前对象修改普通成员。",
      String.raw`#include <iostream>

class Counter {
    int value_;
public:
    explicit Counter(int value) : value_{value < 0 ? 0 : value} {}
    void add(int delta) {
        if (delta > 0) value_ += delta; // 仅接受正增量。
    }
    int value() const { return value_; }
};

int main() {
    Counter packets{-3};
    packets.add(4);
    packets.add(-2);
    std::cout << packets.value() << '\n';
}`,
      "4", "构造时把 -3 修正为 0，add(4) 把值变为 4，add(-2) 无效。最后只读方法返回 4。",
      "错误：直接写 packets.value_ = -8; 绕过计数规则，访问不允许。更正：通过公开成员函数提交变化，或者提供含合法性检查的专用方法。",
      "设备计数、库存状态、任务状态等都有业务约束，可把检查集中在类内，避免多处调用者各写一套。"),
  ],
  "cpp-08": [
    section("作用域退出自动清理", "RAII 把资源的使用期绑定到对象的生命周期：构造取得资源，析构释放资源。对局部对象而言，正常返回和异常栈展开都能触发析构，无需在每个出口重复写清理。",
      "类中的 ~Type() 是析构函数。示例用日志代表取得与释放；对象按作用域结束时调用析构。",
      String.raw`#include <iostream>

class Session {
public:
    Session() { std::cout << "占用会话" << '\n'; }
    ~Session() { std::cout << "归还会话" << '\n'; }
};

int main() {
    {
        Session session; // 会话跟随这个局部对象。
        std::cout << "处理记录" << '\n';
    }
    std::cout << "继续其他工作" << '\n';
}`,
      "占用会话\n处理记录\n归还会话\n继续其他工作", "进入内层后先构造 session，随后处理记录。内层结束必须先销毁 session，之后才执行外层的下一条语句。",
      "错误：在每个分支手写关闭，新增 return 时容易漏掉。更正：使用持有资源的标准类或析构时可靠释放的包装对象；析构函数不应抛出异常。",
      "文件流、容器和锁守卫都是常见 RAII 对象；把它们放在资源实际需要的最小作用域，让资源及时释放。"),
    section("用 unique_ptr 表达独享所有权", "unique_ptr 是一个拥有对象且负责销毁它的智能指针。它不能复制，因为两个独立持有者会让释放责任不清。移动能将这份责任交给另一个 unique_ptr。",
      "std::make_unique<int>(72) 创建一个持有 int 的 unique_ptr；std::move(owner) 允许转移所有权。移动后的 unique_ptr 为空。",
      String.raw`#include <iostream>
#include <memory>
#include <utility>

int main() {
    auto owner = std::make_unique<int>(72);
    auto next = std::move(owner); // 将销毁责任交给 next。
    std::cout << *next << '\n';
    std::cout << (owner ? "仍持有" : "已交接") << '\n';
}`,
      "72\n已交接", "make_unique 建立唯一持有者。移动后 next 持有原来的 72，owner 为空；当 next 离开作用域时，对象释放。",
      "错误：auto next = owner; 会尝试复制 unique_ptr，无法编译。更正：确实交接时用 std::move；仅查看对象时借用引用，不要移动。",
      "由工厂创建而后交给调用者管理的对象可返回 unique_ptr，调用者可以准确知道由谁负责生命周期。"),
  ],
  "cpp-09": [
    section("vector：按顺序维护可增长序列", "vector 像能调整长度的数组，按插入顺序保存元素。追加时容量不足可能重新分配内存，因此过去保存的元素引用或迭代器可能失效。",
      "std::vector<int> tasks{4, 6}; 创建两个元素；push_back(9) 尾部追加；size() 是元素数量，capacity() 是当前可容纳的数量。",
      String.raw`#include <iostream>
#include <vector>

int main() {
    std::vector<int> tasks{4, 6};
    tasks.push_back(9);
    // 追加之后再读取首尾，避免依赖旧引用。
    std::cout << tasks.size() << '\n';
    std::cout << tasks.front() << ' ' << tasks.back() << '\n';
}`,
      "3\n4 9", "添加 9 后，长度从 2 增至 3；原来第一项仍为 4，最后一项变成 9。",
      "错误：仅调用 reserve(3) 后就访问 tasks[2]。更正：reserve 预留空间但不创建元素，应先追加或 resize；front/back 前也要确认非空。",
      "按时间记录待办或保留提交顺序时选 vector，需要修改长度时按新位置重新取得引用。"),
    section("map：按键累计次数", "map 通过键寻找对应的值。对于 std::map<std::string,int>，下标遇到不存在的键会创建一项，整数值先成为 0。按键排序是 std::map 的特性，不等同于插入顺序。",
      "++counts[key]; 先取得或创建键对应的 int，再递增。find(key) 查找时不会插入，找不到会返回 end()。",
      String.raw`#include <iostream>
#include <map>
#include <string>

int main() {
    std::map<std::string, int> counts;
    const std::string labels[]{"B", "A", "B"};
    for (const std::string& label : labels) ++counts[label];
    // 按明确的键读取，不依赖遍历顺序。
    std::cout << counts.at("A") << ' ' << counts.at("B") << '\n';
    std::cout << (counts.find("C") == counts.end() ? "无记录" : "有记录") << '\n';
}`,
      "1 2\n无记录", "第一次见 B 时从 0 加到 1，A 从 0 加到 1，第二次 B 再加到 2。find(\"C\") 不创建 C，故得到无记录。",
      "错误：读取不存在的 counts[\"C\"] 后还认为容器未变。更正：只查是否存在用 find；已确定存在并要读取时用 at 或查询结果。",
      "按品类、日期或任务状态统计次数时，用键和值表达关系，而不是为每项预留连续整数下标。"),
    section("set：去重与成员查询", "set 存放唯一键，没有单独的值。重复插入不会增加元素个数，适合判断某项是否已见过。它按比较器的顺序组织键。",
      "std::set<int> seen; seen.insert(id) 添加键；seen.count(id) 对 set 返回 0 或 1；seen.size() 得到不同键数。",
      String.raw`#include <iostream>
#include <set>

int main() {
    std::set<int> seen;
    for (int badge : {8, 3, 8}) seen.insert(badge);
    // 8 重复出现，集合只保留一份。
    std::cout << seen.size() << '\n';
    std::cout << seen.count(8) << ' ' << seen.count(5) << '\n';
}`,
      "2\n1 0", "插入 8 和 3 后有两个键；第三次插入的 8 已存在。查找 8 命中，查找 5 未命中。",
      "错误：期待 set 保存两次 8 的出现次数。更正：只关心是否出现用 set；需要统计次数则用 map<键类型,int>。",
      "查重、记录已处理编号或收集独特标签时选 set，需要保留原始顺序与重复项则保留 vector。"),
  ],
  "cpp-10": [
    section("越界检查要发生在访问之前", "未定义行为指语言不再约束程序会发生什么；不能把「我的电脑上没有报错」当正确。vector 的 operator[] 不保证越界检查，at 对无效索引会抛出异常。这与数组越界不是同一件事。",
      "if (index < values.size()) 才使用 values[index]；values.at(index) 在越界时抛出 std::out_of_range。这里用 std::size_t 表示非负索引。",
      String.raw`#include <iostream>
#include <stdexcept>
#include <vector>

int main() {
    const std::vector<int> values{31, 46};
    try {
        // 用可检查的接口演示越界失败，不执行越界读取。
        std::cout << values.at(2) << '\n';
    } catch (const std::out_of_range&) {
        std::cout << "下标无效" << '\n';
    }
    std::cout << values.at(1) << '\n';
}`,
      "下标无效\n46", "长度为 2，索引 2 不合法；at 在访问前抛出异常，catch 打印固定提示。随后索引 1 合法，输出 46。",
      "错误：values[2] 访问超出范围，可能不报错但仍不合法。更正：先检查索引与长度，或按结果处理 at 抛出的异常。",
      "先用最小容器复现问题；本地工具链支持时可用 AddressSanitizer 辅助定位越界和某些已释放内存访问，它不能替代边界校验。"),
    section("有符号整数加法前检查上限", "有符号整数结果超出类型范围时，不能依赖回绕。检查要早于运算本身；计算完成后再对结果做范围比较已经晚了。",
      "std::numeric_limits<int>::max() 给出本环境 int 上限。当 increment 非负时，value > max - increment 表示 value + increment 将超上限。",
      String.raw`#include <iostream>
#include <limits>

int main() {
    const int max = std::numeric_limits<int>::max();
    int value = max - 2;
    const int increment{3};
    // 先判断，避免计算溢出的和。
    if (value > max - increment) {
        std::cout << "超出范围" << '\n';
    } else {
        std::cout << value + increment << '\n';
    }
}`,
      "超出范围", "value 比上限小 2，而增量为 3；于是它大于 max−3，走防护分支，不执行相加。",
      "错误：先算 value + increment 再比较 max。更正：由运算前的上下界推导安全条件；若增量可能为负，还要检查 min 方向。",
      "累计文件大小、计数或金额时预先定义允许的范围，超出后选择拒绝、换更宽类型或按业务明确处理。"),
  ],
  "cpp-11": [
    section("谓词与半开范围", "标准算法负责走遍范围，谓词只回答某个元素是否符合条件。半开范围包含 begin 所在位置，但不包含 end；对空容器，begin 与 end 相同，不调用谓词。",
      "std::count_if(first, last, [limit](int number) { return number <= limit; })；前两个参数选择范围，第三个参数提供返回真假值的规则。",
      String.raw`#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    const std::vector<int> sizes{4, 11, 7, 7};
    const int limit{7};
    const auto fits = std::count_if(sizes.begin(), sizes.end(),
        [limit](int number) { return number <= limit; });
    // 统计操作不会改写原序列。
    std::cout << fits << ' ' << sizes.front() << '\n';
}`,
      "3 4", "4 与两个 7 符合条件，11 不符合，故计数为 3。算法只读检查这些元素，第一个值依然为 4。",
      "错误：用 end() 指向最后一个真实元素并解引用，或由不同容器提供 begin/end。更正：从同一容器取半开范围，把 end() 仅作终点。",
      "按重量、大小或状态统计合格记录时，让算法管理遍历，规则只描述单条记录是否通过。"),
    section("按值捕获在创建时保存副本", "需要一条不受后续配置变化影响的规则时，可以在创建 lambda 时保存当前值。", "[offset](int x) { return x + offset; } 将 offset 的副本放入闭包。",
      String.raw`#include <iostream>
int main() {
    int offset{2};
    auto saved = [offset](int x) { return x + offset; };
    offset = 5; // 不影响已经保存的副本
    std::cout << saved(10) << '\n';
}`, "12", "lambda 创建时保存 2；外部变量后来改为 5，调用时仍加 2。", "不要把捕获时机错认成调用时机。", "保存当时的价格折扣规则。"),
    section("按引用捕获在调用时读取原对象", "规则需要看到最新值时，可以让 lambda 通过引用访问原对象。", "[&offset] 捕获外部 offset 的引用，不延长它的生命周期。",
      String.raw`#include <iostream>
int main() {
    int offset{2};
    auto live = [&offset](int x) { return x + offset; };
    offset = 5; // 调用时仍访问同一个对象
    std::cout << live(10) << '\n';
}`, "15", "调用发生在赋值之后，读取到的偏移量为 5。", "不要将捕获局部对象引用的 lambda 带出对象寿命范围后调用。", "在局部算法运行期间读取不断调整的阈值。"),
  ],
  "cpp-12": [
    section("可选结果不是数字真假", "optional 说明可能找不到一个正常结果。检查 optional 自身只表示里面有没有值，不是判断里面的数值是否为 0；零可以是有效结果。",
      "std::optional<int> 保存一个 int 或空状态；用 std::nullopt 明确表示空，if (result) 检查存在，确认后用 *result 访问值。",
      String.raw`#include <iostream>
#include <optional>

std::optional<int> available(int locker) {
    if (locker != 3) return std::nullopt;
    return 0; // 找到柜子，但当前可用数量恰好为零。
}

int main() {
    const auto found = available(3);
    const auto missing = available(8);
    if (found) std::cout << "存在：" << *found << '\n';
    if (!missing) std::cout << "未找到" << '\n';
}`,
      "存在：0\n未找到", "3 号柜实际找到，包含 0，因此进入第一个 if。8 号柜不存在，返回空状态，进入第二个 if。",
      "错误：用 0 兼作「没有结果」，调用者无法区分真实零和缺失。更正：返回 optional，明确判断外层状态。",
      "查物品库存、配置命中、记录位置时，允许「不存在」作为正常结果，不必把它当系统故障。"),
    section("value_or 与有原因的失败", "当缺失值可合理替代时，value_or 提供一个默认值；已有值则保留。若调用者必须分辨「没找到」「输入无效」等不同原因，只有有值和无值的 optional 不足以表达。",
      "result.value_or(fallback) 产生普通值。result.value() 在空状态下抛出 std::bad_optional_access；优先用存在检查或有业务意义的默认值。",
      String.raw`#include <iostream>
#include <optional>

int main() {
    const std::optional<int> user_limit = std::nullopt;
    const std::optional<int> explicit_zero{0};
    // 缺失才回落到 20，显式的 0 保留。
    std::cout << user_limit.value_or(20) << '\n';
    std::cout << explicit_zero.value_or(20) << '\n';
}`,
      "20\n0", "user_limit 为空，采用 20；explicit_zero 包含一个有效的零，所以第二行不会采用默认值。",
      "错误：无条件调用空 optional 的 value() 或解引用。更正：先检查状态，或合理地使用 value_or；不要用默认值吞掉真正需要上报的失败。",
      "用户没设置页面大小时可采用默认值；若设置来自损坏文件，另行返回错误原因，而不是假装它只是缺省。"),
  ],
};
