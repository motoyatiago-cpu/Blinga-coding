import { micro, type FineLessons } from "./types";

export const cppFine: FineLessons = {
  "cpp-01": {
    practice: [
      ["把入口内的提示改成「准备」和「结束」两行，分别放在 return 之前。", "先编译再启动，依序输出「准备」「结束」；退出状态仍是 0。"],
      ["保留入口上方的声明，把入口后的 batch_size 实现改为返回 9。然后临时删掉定义，再试着编译链接。", "有定义时输出 9；只留声明时调用仍可通过编译，但最终链接找不到实现。"],
    ],
    more: [
      micro("换行符与语句结束是两件事", "分号告诉编译器一条语句结束，不会让屏幕上的文字换行。要让两次输出各占一行，必须写入换行符。", "std::cout << 内容; 追加输出；'\\n' 是一个换行字符。",
        String.raw`#include <iostream>
int main() {
    std::cout << "A"; // 分号不会另起一行
    std::cout << "B" << '\n';
    std::cout << "C\n";
}`, "AB\nC", "两次写入共享同一行，直到 B 后的换行才切换到下一行。", "在 A 后追加换行符，保留三条输出语句。", "共三行，依次为 A、B、C。"),
      micro("头文件给出库名称的声明", "标准库功能不是关键字；在使用它之前，引入相应头文件让编译器知道名字和类型。", "#include <string> 引入 std::string 的库声明；不要依赖其他头文件碰巧间接引入它。",
        String.raw`#include <iostream>
#include <string>
int main() {
    // 显式引入字符串和输出各自需要的头文件。
    const std::string message{"ready"};
    std::cout << message.size() << '\n';
}`, "5", "构造字符串后，size 读出其五个 ASCII 字符所占的五个字节。", "只改 message 为 waiting，保留头文件。", "输出 7。"),
      micro("std:: 用来指明命名空间", "不同作用域可以有同名函数。写限定名称能准确选中目标，避免把库名和自定义名混用。", "namespace 名称 { ... } 定义命名空间；名称::函数() 指定查找范围。",
        String.raw`#include <iostream>
namespace backup { int version() { return 2; } }
int version() { return 7; }
int main() {
    // 分别调用两处同名函数。
    std::cout << backup::version() << ' ' << ::version() << '\n';
}`, "2 7", "备用版本来自 backup；前置 :: 明确要求在全局作用域查找，得到 7。", "只把 backup 里的返回值改成 4。", "输出 4 7，第二个值不变。"),
      micro("编译标准是工具链的选择", "编译器版本和被启用的语言标准不是同一件事。C++17 课程使用 -std=c++17 检查源码，而不是依赖命令默认值。", "__cplusplus 是编译器提供的宏；C++17 的值至少为 201703L。条件编译只保留命中的代码分支。",
        String.raw`#include <iostream>
int main() {
    // 查看本次编译实际启用的标准。
#if __cplusplus >= 201703L
    std::cout << "支持本课标准\n";
#else
    std::cout << "请启用 C++17\n";
#endif
}`, "支持本课标准", "在 C++17 模式下，预处理阶段保留第一条输出语句，另一条不会编译到程序中。", "在本机分别用 g++ -std=c++14 和 g++ -std=c++17 编译同一源码，比较输出。", "C++14 提示「请启用 C++17」；C++17 提示「支持本课标准」。"),
    ],
  },
  "cpp-02": {
    practice: [
      ["把 completed 改成 9、batches 改成 4，再比较两次除法。", "第一行 2，第二行 2.25；只有运算前转换保留了小数。"],
      ["架位仍是 24，把 used 的第二次赋值改为 11，再算剩余架位。", "输出 13；不能把 rack_limit 改值当作更新占用量。"],
      ["将 trays 改成 5，per_tray 保持 4，把 live_count 改成 9。", "数组元素数为 20，第二行只读快照仍保留 9。"],
      ["把 weight 改成 10.5，维持「只计整单位」的规则。", "第一行 10，第二行 0.5，原浮点数不会被转换式改写。"],
    ],
    more: [
      micro("余数运算单独算出拆箱后的零头", "整除只回答能装满多少箱，% 则保留剩余件数。这里把总数限定为非负整数，箱容量必须是正整数。", "总数 % 每箱容量；两个操作数都是整数。",
        String.raw`#include <iostream>
int main() {
    const int items{23};
    const int capacity{6};
    // 只关心装不满一箱的件数。
    std::cout << items % capacity << '\n';
}`, "5", "23 减去 3 个 6 后剩 5。若整好分完，结果就是 0。", "依次用 24 和 25 件试算，每箱容量不变。", "结果是 0 和 1，绝不是已装满的箱数。"),
      micro("有符号数量与无符号长度比较", "负数不能代表有效下标；把负数直接转成无符号会得到一个大的非负值。先判负，再把合法数转成容器长度使用的类型。", "requested >= 0 && static_cast<std::size_t>(requested) < length；左侧为假时右侧不执行。",
        String.raw`#include <cstddef>
#include <iostream>
int main() {
    const int requested{-1};
    const std::size_t length{3};
    // 只有非负下标才参与长度比较。
    const bool valid = requested >= 0 && static_cast<std::size_t>(requested) < length;
    std::cout << (valid ? "有效" : "无效") << '\n';
}`, "无效", "负数首先被挡在类型转换之前，最终显示无效。", "依次用 2、3、-3 替换 requested 并分别运行。", "依次得到「有效」「无效」「无效」。"),
      micro("数字字面量的后缀与 auto 推导", "auto 根据初始化表达式推导类型，不替你把整数计算换成浮点计算。后缀告诉编译器应把这个字面量视为什么类型。", "2.0 默认 double；2.0f 是 float；2LL 是 long long。decltype(量) 让编译器给出声明类型。",
        String.raw`#include <iostream>
#include <type_traits>
int main() {
    // 两个看起来数值相近的字面量可以具有不同类型。
    auto mass = 2.0f;
    auto count = 2LL;
    std::cout << std::boolalpha
              << std::is_same_v<decltype(mass), float> << ' '
              << std::is_same_v<decltype(count), long long> << '\n';
}`, "true true", "mass 从 f 后缀得到 float；count 从 LL 后缀得到 long long，两项类型核对都通过。", "只去掉 2.0f 的 f 后缀，不改检查类型的语句。", "输出 false true。"),
      micro("字符与布尔值不靠拼写相同判断", "单引号是字符值；双引号构成包含结尾空字符的字符串字面量。布尔量可以存放比较结论，而不是把比较结果当文本。", "char zone{'B'}; bool open = zone == 'B'; std::boolalpha 改变布尔值的输出格式。",
        String.raw`#include <iostream>
int main() {
    // 用一个字符标记货架，再用布尔量记录是否选中。
    const char zone{'B'};
    const bool selected = zone == 'B';
    std::cout << zone << ' ' << std::boolalpha << selected << '\n';
}`, "B true", "zone 中是一个字符；相等比较生成 true，boolalpha 让它按单词而不是数字 1 显示。", "把 zone 改成 'C'，匹配规则仍是 'B'。", "输出 C false。"),
      micro("用 const 表达计算中的固定量", "圆周率近似值不会随半径变化，用带类型的只读对象表达这个约束。半径可以来自每次输入，面积随它变化。格式化输出控制显示精度，不改变原计算。", "const double pi = 3.14159; double area = pi * radius * radius; std::fixed 配合 std::setprecision(4) 显示四位小数。",
        String.raw`#include <iomanip>
#include <iostream>
int main() {
    const double pi = 3.14159;
    double radius = 6.0;
    // 固定 pi，半径可按实际输入替换。
    double area = pi * radius * radius;
    std::cout << std::fixed << std::setprecision(4) << area << '\n';
}`, "113.0972", "半径平方为 36，面积约为 113.09724，按四位小数显示为 113.0972。输出格式不改变 area 的存储值。", "改用半径 2.0，并把输出改为三位小数。", "输出 12.566；如果尝试重新赋值给 pi，应被拒绝。"),
      micro("#define 文本替换不同于 const 对象", "对象式宏在编译前替换记号，不具有普通变量的类型和作用域规则；把表达式直接放进宏里容易改变运算优先级。固定值优先使用有类型、能限定范围的 const 或 constexpr。", "#define RAW 2 + 3 中 RAW 被替换为 2 + 3；const int safe = 2 + 3; 则保存计算结果。",
        String.raw`#include <iostream>
#define RAW 2 + 3
int main() {
    const int safe = 2 + 3;
    // 左侧用于观察宏展开后的优先级；其他业务避免这种宏。
    std::cout << RAW * 4 << ' ' << safe * 4 << '\n';
}
#undef RAW`, "14 20", "宏展开后计算 2 + 3 * 4 得 14；safe 已存储 5，乘 4 得 20。", "只把宏的替换文本改成 (2 + 3)，重新运行。", "输出 20 20；加括号解决本例优先级差异，但不会让宏成为有类型对象。"),
    ],
  },
  "cpp-03": {
    practice: [
      ["依次将 temperature 设为 17、18、29、30，验证两个温度边界。", "分类依次是「偏冷」「适中」「适中」「高温」。"],
      ["把起点改为 2。", "依次打印 2、4、6，等于上限仍可执行。"],
      ["只改跳过条件，让程序只累加奇数。", "跳过 i % 2 == 0 的数，结果 9。"],
      ["在 break 后、累加前加上跳过奇数的判断。", "只加 2 和 4，结果为 6；停止标记不能先被跳过。"],
      ["将 remaining 初始化为 0。", "只看到「结束」，没有数字行。"],
      ["依次令 required 为 1 和 3。", "分别执行 1 次和 3 次。"],
    ],
    more: [
      micro("switch 的 default 与 break", "少量精确的选项可用 switch。case 没有自动停止；执行到 break 才退出该 switch。default 为未匹配的选项提供处理。", "switch (整数或枚举) { case 常量: 语句; break; default: 语句; }。",
        String.raw`#include <iostream>
int main() {
    const int action{2};
    // 每个确定指令只触发一项处理。
    switch (action) {
        case 1: std::cout << "查询\n"; break;
        case 2: std::cout << "保存\n"; break;
        default: std::cout << "未知指令\n";
    }
}`, "保存", "只有 case 2 命中，输出后 break 防止继续走到默认分支。", "用 9 替换 action，再恢复 2 但临时删除 case 2 最后的 break，观察顺序。", "9 只有「未知指令」；删除 break 后是「保存」再「未知指令」。"),
      micro("短路条件先问能否计算", "&& 从左到右判定，左侧为假就不算右侧。把安全前提放左侧，可以避免零除或读取还没确认有效的对象。", "divisor != 0 && total / divisor > 2；若改为 ||，停止条件不同（左边为真时才停止）。",
        String.raw`#include <iostream>
int main() {
    const int total{12};
    const int divisor{0};
    // 分母验证必须在除法之前。
    if (divisor != 0 && total / divisor > 2) std::cout << "达标\n";
    else std::cout << "未达标或不能计算\n";
}`, "未达标或不能计算", "左侧为假，右侧除法不执行，程序安全到达 else。", "分别将 divisor 设为 3 和 6，保持其他代码不变。", "分母 3 走「达标」；分母 6 的商为 2，走「未达标或不能计算」。"),
      micro("嵌套循环的 break 只退出最近一层", "在分组数据里，停止当前组搜索不等于停止整个程序。内层 break 之后外层仍能处理下一组。", "外层 for 管组号，内层 for 管组内位置；内层循环体的 break 只影响内层。",
        String.raw`#include <iostream>
int main() {
    // 每组见到标记 2 后，继续处理下一组。
    for (int group{1}; group <= 2; ++group) {
        for (int item{1}; item <= 3; ++item) {
            if (item == 2) break;
            std::cout << group << ':' << item << '\n';
        }
    }
}`, "1:1\n2:1", "第一组刚打印 1:1 就在位置 2 停下；第二组从自己的位置 1 重新开始。", "把停止标记改成 3，保持组数不变。", "四行依次为 1:1、1:2、2:1、2:2。"),
    ],
  },
  "cpp-04": {
    practice: [
      ["把数组第二个位置改成 6、最后一个改成 0，长度保持不变。", "长度仍是 3；第二行是 4 6 0。"],
      ["把第一个循环的 int& 改成 int，其余不动，再比较两遍输出。", "按值修改只动副本，第二次运行输出 2、5、8，而不是 3、6、9。"],
      ["换成 note，并同步调整检查的下标。", "输出 5 1，终止符在下标 4。"],
      ["先追加 -7，再追加 -A。", "得到 lab-7-A 7。"],
    ],
    more: [
      micro("数组只给部分初始值时发生什么", "花括号初始化数组时，未列出的 int 元素被初始化为零，不是随机值。「给了几个初始值」与「数组有几项」不同。", "int totals[4]{7, 2}; 创建四项，前两项来自显式初始值。",
        String.raw`#include <iostream>
int main() {
    const int totals[4]{7, 2};
    // 查看每个初始化后的元素。
    for (int value : totals) std::cout << value << '\n';
}`, "7\n2\n0\n0", "初始列表按顺序设置位置 0、1；其余两个位置都是零。", "保留四项数组，只用 {6} 初始化。", "依序输出 6、0、0、0。"),
      micro("安全地取出字符串的一段", "substr 创建一个新的字符串。它的第二个参数是长度，不是结束下标；如果起点合法但剩余字符不足，会截到末尾。", "text.substr(pos, count) 中 pos 按零基字节位置取；本例只用 ASCII，避免按字节切开 UTF-8。",
        String.raw`#include <iostream>
#include <string>
int main() {
    const std::string key{"AB-249"};
    // 从连字符后取两位编号。
    const auto prefix = key.substr(3, 2);
    std::cout << prefix << ' ' << key.substr(5, 8) << '\n';
}`, "24 9", "下标 3、4 是 2 和 4；从下标 5 到末尾只有一个字符，所以第二段只是 9。", "把第一段的开始位置改成 4，长度仍是 2。", "输出 49 9；注意不是从 4 取到下标 2。"),
      micro("find 返回的位置与 npos", "找不到片段时，find 返回特殊值 npos，而不是下标 0。不要将查找结果直接放进 if：在开头找到恰好返回 0。", "auto pos = text.find(目标); 用 pos != std::string::npos 判断是否找到。",
        String.raw`#include <iostream>
#include <string>
int main() {
    const std::string name{"rack-17"};
    // 开头匹配也是成功匹配。
    const auto pos = name.find("rack");
    if (pos != std::string::npos) std::cout << pos << '\n';
    else std::cout << "找不到\n";
}`, "0", "rack 出现在第一个位置，find 返回 0；0 与 npos 不等，进入成功分支。", "依次搜索连字符与不存在的下划线。", "分别输出 4 和「找不到」。"),
    ],
  },
  "cpp-05": {
    practice: [
      ["不用变量名 volume，通过 pointer 给原来的数值加 4，替换示例里的直接赋 12。", "原变量与解引用都变成 13，输出 13 13。"],
      ["去掉引用符号，让 alias 保存副本。", "原值输出 3，副本才是 5。"],
      ["先定义 int original{3}; 再让 selected 指向它。", "输出 3；即使 original 改成 0 也能打印 0。"],
      ["另建外层变量 double_saved，把 reading 的两倍在内层保存出去；不把 view 本身保存到外面。", "块外输出 84；没有读取已经销毁的 reading。"],
    ],
    more: [
      micro("const int* 限制经由指针改值", "指向 const 的指针可以改指向，但不允许经这个指针修改被指对象。即使原对象本身可改，这条访问路径仍然只读。", "const int* view = &first; 可以写 view = &second; 不能写 *view = 8;。",
        String.raw`#include <iostream>
int main() {
    int first{3}, second{7};
    const int* view = &first;
    std::cout << *view << '\n';
    // 改指针保存的地址，不改 first。
    view = &second;
    std::cout << *view << ' ' << first << '\n';
}`, "3\n7 3", "最初视图读到 first；之后它改指向 second，first 自身没改变。", "让 view 指向 second 之后，直接将 second 改为 11，再输出第二行。", "第一行仍是 3；第二行是 11 3，说明限制的是经 view 改值，不是禁止原变量变化。"),
      micro("int* const 固定指针本身", "固定指针保存的地址不可变；如果被指向的对象可写，仍能通过它修改。把 const 放在星号后，约束的是指针对象本身。", "int* const slot = &count; 可以写 *slot += 2; 不能把 slot 改指向另一个对象。",
        String.raw`#include <iostream>
int main() {
    int count{5};
    int* const slot = &count;
    // 地址固定，地址位置上的数值仍可更新。
    *slot += 2;
    std::cout << count << '\n';
}`, "7", "slot 固定指向 count；先经解引用改值，随后直接读取 count 也得到 7。", "把增量改成 4，再在核对之后尝试令 slot 等于 nullptr。", "正常修改版输出 9；尝试给 slot 重新赋值的版本在编译期被拒绝。"),
      micro("数组内移动指针按元素计算", "对同一个数组内的元素指针加 1，移动到下一项，而不是向后一个字节。末尾后一位可作终点，不可解引用。", "const int* first = bins; *(first + i) 对应 bins[i]；本例 i 必须处于数组索引范围。",
        String.raw`#include <iostream>
int main() {
    const int bins[]{4, 8, 12};
    const int* first = bins;
    // 只在同一个数组中移动两项。
    const int* third = first + 2;
    std::cout << *third << ' ' << (third - first) << '\n';
}`, "12 2", "first + 2 指向第三项，解引用得 12；同数组的指针距离按元素计为 2。", "把偏移改成 1，同时把变量名换成 second。", "输出 8 1；不要尝试解引用 first + 3。"),
    ],
  },
  "cpp-06": {
    practice: [
      ["新增调用 pages(5, 3) 并打印；让函数只算值，不增加内部输出。", "新的输出行是 15，原调用结果不变。"],
      ["传入空字符串。", "长度为 0，调用者的字符串仍为空。"],
      ["去掉参数类型里的 &，保留调用不变。", "输出 BOX，因为被更新的只是副本。"],
    ],
    more: [
      micro("重载按参数类型选实现", "同名函数可有不同参数列表。调用时编译器根据传入参数选择匹配版本；不能仅靠返回类型区分重载。", "int unit(int) 与 double unit(double) 参数类型不同；3 是 int，3.5 是 double。",
        String.raw`#include <iostream>
int unit(int input) { return input + 1; }
double unit(double input) { return input + 0.5; }
int main() {
    // 不同实参类型选择不同实现。
    std::cout << unit(3) << ' ' << unit(3.5) << '\n';
}`, "4 4", "第一次走整数版加 1；第二次走浮点版加 0.5，虽然最终值碰巧相同。", "把第二次调用的 3.5 改为 3.0，再与第一次比较。", "输出 4 3.5；写了小数点的 3.0 仍走 double 版本。"),
      micro("省略参数才使用默认值", "默认实参用于调用时少传一个尾部参数。传了 0 并不表示省略，也不会触发默认值。", "int cost(int count, int unit_price = 6)；cost(2) 相当于传入默认单价。",
        String.raw`#include <iostream>
int cost(int count, int unit_price = 6) {
    // 单价由调用方式决定。
    return count * unit_price;
}
int main() {
    std::cout << cost(2) << ' ' << cost(2, 0) << '\n';
}`, "12 0", "第一次未提供单价所以用 6；第二次明确用 0，不会再读默认值。", "把默认单价改为 8，再追加一个提供单价 5、数量 3 的调用。", "原两项改成 16 0；追加调用得到 15。"),
      micro("void 表示不交回一个值", "有些函数做一件动作，例如展示消息；调用者不应把没有返回值的调用用于算术。void 函数仍可以用 return; 提前结束。", "void show_count(int count)；return; 不带表达式，直接结束当前调用。",
        String.raw`#include <iostream>
void show_count(int count) {
    // 负数不产生业务输出。
    if (count < 0) return;
    std::cout << "件数：" << count << '\n';
}
int main() {
    show_count(-1);
    show_count(4);
}`, "件数：4", "第一次返回到调用者，没有执行打印；第二次才把合法数量显示出来。", "在 main 再加 show_count(0)，并改为让 0 也直接返回。", "追加的 0 不产生新行；仍只看到「件数：4」。"),
      micro("按值返回局部对象", "局部对象在函数退出时生命周期结束，不能把它的引用或地址交给调用者继续使用。需要返回新建的值时，用对象类型作为返回类型，让调用者接收结果。", "std::string make_name() 返回拥有的字符串；不要改成 std::string& 来返回局部名字。",
        String.raw`#include <iostream>
#include <string>
std::string make_name(int number) {
    // 按值交出结果，调用者不借用本地变量。
    std::string label = "架位-" + std::to_string(number);
    return label;
}
int main() {
    std::string stored = make_name(7);
    stored += "-已登记";
    std::cout << stored << '\n';
}`, "架位-7-已登记", "make_name 完成后，本地 label 不再供访问；stored 是按值返回所得到的可用结果。编译器能优化拷贝，但不改变此接口的按值语义。", "用 make_name 创建架位 2 和架位 5 两个结果，给后者追加「-预留」。", "分别输出架位-2 和架位-5-预留，前者不受后者修改影响。"),
    ],
  },
  "cpp-07": {
    practice: [
      ["把两块表初始化为 7 号表读数 20、8 号表读数 23，只让第二块读数减少 4。", "输出 7:20 和 8:19。修改一块表不会更动另一块表。"],
      ["用 2 创建 Counter，依次调用 add(6)、add(0)、add(-8)、add(1)。", "只有正增量生效，最后输出 9。"],
    ],
    more: [
      micro("只读成员函数如何服务只读对象", "查询不应偷偷修改对象。把 const 写在参数列表后，表示能通过只读对象调用这个成员函数。", "int value() const { return n; } 的 const 约束本次调用中的对象访问。",
        String.raw`#include <iostream>
struct Ticket {
    int number;
    int value() const { return number; } // 只取编号
};
int main() {
    const Ticket ticket{42};
    std::cout << ticket.value() << '\n';
}`, "42", "只读票据可以调用 value，因为它承诺不改普通字段。", "删除 value() 后的 const 观察报错，再恢复它并把编号改为 0。", "删除后不能对只读对象调用该方法，恢复后输出 0。"),
      micro("成员默认值与部分初始化", "成员声明可以附带默认值。对简单结构体使用花括号时，显式提供的值优先，未提供的成员使用声明处的默认值。", "struct Settings { int width = 8; int height = 6; }; Settings screen{12}; 只为第一个成员 width 传入值，其余按声明初始化。",
        String.raw`#include <iostream>
struct Settings {
    int width = 8;
    int height = 6;
};
int main() {
    // 只覆盖第一个成员。
    Settings screen{12};
    std::cout << screen.width << ' ' << screen.height << '\n';
}`, "12 6", "12 写入 width，未指定 height，所以它读到默认的 6。", "再创建 Settings spare{} 与 Settings square{10, 10}，分别打印宽高。", "备用设置输出 8 6，方形设置输出 10 10。"),
      micro("用初始化列表设置只读成员", "构造函数体开始前，对象的成员已经完成初始化。const 成员需要在这个阶段得到值，不能在函数体中赋值。", "Packet(int id) : id_(id) {}；冒号后的 id_(id) 直接初始化成员。",
        String.raw`#include <iostream>
class Packet {
    const int id_;
public:
    explicit Packet(int id) : id_(id) {}
    int id() const { return id_; }
};
int main() {
    const Packet packet{31};  // 创建后不改变编号。
    std::cout << packet.id() << '\n';
}`, "31", "花括号把 31 交给构造函数，初始化列表直接给 id_ 写入初值；const 成员函数可以读取 const 对象。", "创建两个只读 Packet，编号分别为 7 和 12，逐个打印编号。", "依次输出 7、12；两个对象各有自己的 id_。"),
      micro("explicit 防止意外转换", "如果某个类型代表特定单位，不应让裸整数在函数参数里自动变成它。explicit 单参数构造函数要求调用者有意识地构造对象。", "explicit Minutes(int value)；show(Minutes{15}) 是显式构造。",
        String.raw`#include <iostream>
struct Minutes {
    int value;
    // 把单位写到调用处。
    explicit Minutes(int n) : value(n) {}
};
void show(Minutes m) { std::cout << m.value << " 分钟\n"; }
int main() { show(Minutes{15}); }`, "15 分钟", "Minutes{15} 先建对象，再传给 show；写 show(15) 会被编译器拒绝。", "再打印一项 30 分钟；单独尝试把调用改成 show(30)，观察后恢复。", "正确调用追加 30 分钟；去掉单位构造时编译报参数类型不匹配。"),
      micro("组合表示对象拥有部件", "风扇有一个电机，风扇不是一种电机。这类 has-a 关系用成员对象表达，外层对象创建和销毁时，成员随其生命周期管理。", "struct Fan { Motor motor; }; Fan floor{{3}} 的内层花括号初始化 Motor 成员。",
        String.raw`#include <iostream>
struct Motor { int speed; };
struct Fan { Motor motor; };
int main() {
    Fan floor{{3}};
    Fan desk{{1}};
    // 更新的是落地扇自己的电机。
    floor.motor.speed += 2;
    std::cout << floor.motor.speed << ' ' << desk.motor.speed << '\n';
}`, "5 1", "每个 Fan 各自包含 Motor；floor 的 speed 增为 5，不影响 desk 的电机。", "增加 Fan wall{{4}}，调整其转速为 2，并打印三台风扇的转速。", "结果按 floor、desk、wall 顺序为 5 1 2；只变动 wall 时其他对象不动。"),
    ],
  },
  "cpp-08": {
    practice: [
      ["把原会话外层包进另一层 Session：先建立外层，再进入内层并打印「同步文件」。内层退出后打印「检查状态」。", "按顺序得到占用会话、占用会话、同步文件、归还会话、检查状态、归还会话；若原 main 的「继续其他工作」保留，应最后输出。"],
      ["把交接的整数换成 64，移动后先打印旧指针是否为空，再通过新指针把资源加 5 并打印。", "旧指针为空输出 1，新指针解引用输出 69；不要解引用旧指针。"],
    ],
    more: [
      micro("get 取出观察用指针，不转让资源", "有时只想把资源交给现有函数暂时读取。get 取出底层指针，销毁责任仍由智能指针承担。", "owner.get() 不会清空 owner，也不会延长资源寿命。",
        String.raw`#include <iostream>
#include <memory>
int main() {
    auto owner = std::make_unique<int>(41);
    const int* view = owner.get(); // 仅在所有者有效时使用
    *owner += 1;
    std::cout << *view << '\n';
}`, "42", "指针引用的是同一个整数，不是值的快照。作用域结束后资源由 owner 释放。", "在读取前把更新改成乘以 2，不手工释放 view。", "输出 82；如果提前 reset 了 owner，就不能继续解引用 view。"),
      micro("同一作用域逆序释放", "自动对象通常在退出作用域时销毁；同一作用域内，后构造的对象先销毁。后一项若依赖前一项资源，这个顺序让依赖先结束。", "构造时准备资源，析构函数写成 ~Guard()；让对象声明顺序体现依赖。",
        String.raw`#include <iostream>
struct Guard {
    const char* name;
    ~Guard() { std::cout << "释放 " << name << '\n'; }
};
int main() {
    Guard storage{"存储"};
    Guard cache{"缓存"};
    // 缓存先于其依赖的存储释放。
    std::cout << "结束工作\n";
}`, "结束工作\n释放 缓存\n释放 存储", "第二个 Guard 先析构，随后第一个 Guard 析构。资源不需要在调用处手动清理。", "在两个 Guard 后声明 Guard draft{\"草稿\"} 并再次运行。", "输出结束工作，然后依次释放草稿、缓存、存储。"),
      micro("reset 提前释放独占资源", "unique_ptr 自带自动清理。若某项资源不用等到作用域结束，可调用 reset() 立即销毁所持对象并把指针置空。", "auto owner = std::make_unique<Resource>(); owner.reset(); if (!owner) ... 通过 !owner 判断是否已置空。",
        String.raw`#include <iostream>
#include <memory>
struct Resource {
    ~Resource() { std::cout << "已归还镜头\n"; }
};
int main() {
    auto lens = std::make_unique<Resource>();
    lens.reset();  // 当前就归还，不等 main 结束。
    std::cout << "可借新镜头：" << !lens << '\n';
}`, "已归还镜头\n可借新镜头：1", "reset 先调用析构，之后 lens 不再持有对象；退出 main 时不会再次归还。", "把 lens.reset() 移到最后一条输出语句后，再运行。", "先输出可借新镜头：0，再输出已归还镜头，且「已归还镜头」只出现一次。"),
      micro("共享所有权在最后一位持有者退出后释放", "shared_ptr 的副本指向同一个对象，共享所有权；当最后一个共享持有者释放时才回收。同一资源只有一个持有者时优先考虑 unique_ptr。", "auto a = std::make_shared<T>(); auto b = a; 复制智能指针不复制所指对象。",
        String.raw`#include <iostream>
#include <memory>
struct Palette {
    ~Palette() { std::cout << "回收调色盘\n"; }
};
int main() {
    auto first = std::make_shared<Palette>();
    auto second = first;
    first.reset(); // 第二个持有者仍保留对象。
    std::cout << "仍被使用：" << static_cast<bool>(second) << '\n';
    second.reset();
    std::cout << "两边均已释放\n";
}`, "仍被使用：1\n回收调色盘\n两边均已释放", "first 退出共享时不会析构；second 退出时才回收。借用它的裸指针不能代替所有权。", "再让 third = second；在打印「两边均已释放」前改成先打印「第三位仍持有」再 reset third。", "回收消息出现在第三位仍持有之后、两边均已释放之前，且只出现一次。"),
    ],
  },
  "cpp-09": {
    practice: [
      ["初始 vector 放 2、5，再依次 push_back(7)、push_back(0)，打印 size、front 和 back。", "输出 4 和 2 0。即使末项是 0，它仍算一个元素。"],
      ["输入顺序改成 C、A、C、B、A，分别按 A、B、C 查统计，再用 find 查 D。", "A=2、B=1、C=2；D 显示无记录。"],
      ["改用 4、1、4、1、7 构建集合；打印大小，并检查 1 和 6。", "输出 3 和 1 0，重复值不扩大集合大小。"],
    ],
    more: [
      micro("pop_back 单独移除尾元素", "需要撤销最后一次入队的项目时，用 pop_back 缩短序列。空 vector 没有末项，不可直接删除。", "if (!v.empty()) v.pop_back(); 返回类型为 void。",
        String.raw`#include <iostream>
#include <vector>
int main() {
    std::vector<int> tasks{4, 6, 9};
    if (!tasks.empty()) tasks.pop_back(); // 撤销最后一项
    std::cout << tasks.size() << '\n';
}`, "2", "9 被移除，4 和 6 保持原顺序。pop_back 只删除，不返回被删的值。", "换成空 vector 再试。", "删除步骤被跳过，输出 0。"),
      micro("用 find 查询，不创建缺失的键", "只想检查是否有记录时，非只读 map 的下标访问可能增加新条目。使用 find 可以让查询不改变数据。", "auto it = 表.find(键); 先比较 it 与表.end()，再读 it->second。",
        String.raw`#include <iostream>
#include <map>
int main() {
    std::map<int, int> seats{{3, 0}};
    auto it = seats.find(4);
    if (it != seats.end()) std::cout << it->second;
    else std::cout << "未登记"; // 不创建新记录
    std::cout << ' ' << seats.size() << '\n';
}`, "未登记 1", "4 不存在，find 返回尾后位置，表中仍只有一项。", "查询 3 而不是 4。", "得到 0 1。零是已登记的真实值，不等于缺失。"),
      micro("预留容量不等于添加元素", "size() 是已经存在的元素个数，capacity() 是目前可以容纳的个数。reserve 只预留空间，resize 才会改变元素数量；reserve 后仍不能访问空容器的首元素。", "values.reserve(8); values.resize(2, 5); 用 size() 判断有效下标。",
        String.raw`#include <iostream>
#include <vector>
int main() {
    std::vector<int> values;
    values.reserve(8);
    std::cout << values.size() << '\n';
    values.resize(2, 5);  // 新增两个值为 5 的元素。
    std::cout << values.size() << ' ' << values.at(1) << '\n';
}`, "0\n2 5", "reserve 后没有元素；resize 在原本空的范围中创建两个 5。容量可能高于请求量，不能据此推断元素个数。", "先把 reserve 参数改为 30，再把 resize 改成 (3, 4)，并打印最后一个元素。", "首行仍是 0，第二行变成 3 4。"),
      micro("erase 返回被删位置的下一站", "删除 vector 中一个元素后，后续元素要前移。旧的迭代器可能失效，继续遍历应使用 erase 的返回值，且先确认它不是 end()。", "auto next = values.erase(values.begin() + index); if (next != values.end()) ... 只有 next 未到结束位置时才读取下一项。",
        String.raw`#include <iostream>
#include <vector>
int main() {
    std::vector<int> stops{3, 5, 8};
    auto next = stops.erase(stops.begin() + 1);
    // 使用 erase 返回的新位置。
    if (next != stops.end()) std::cout << *next << '\n';
    else std::cout << "没有下一站\n";
    std::cout << stops.size() << '\n';
}`, "8\n2", "删除中间的 5 后，8 移到该位置；删除最后一个元素时返回 end()，不可解引用。", "把要删除的下标改成 2，并保留 end() 判断。", "输出没有下一站，然后输出 2；无效迭代器不会被解引用。"),
      micro("map 与 unordered_map 的顺序承诺不同", "map 按比较规则维护键顺序，适合有序输出。unordered_map 用哈希查找，不承诺遍历顺序；输出哈希表的学习示例应使用明确的键查找，不按位置检查结果。", "std::map<Key, Value> 是有序键值表；std::unordered_map<Key, Value> 是无序键值表；两者都有 find。",
        String.raw`#include <iostream>
#include <map>
#include <string>
#include <unordered_map>
int main() {
    const std::map<std::string, int> sorted{{"B", 9}, {"A", 4}};
    const std::unordered_map<std::string, int> hashed{{"B", 9}, {"A", 4}};
    std::cout << sorted.begin()->first << '\n'; // 默认比较下，A 排在 B 前。
    const auto found = hashed.find("B");
    if (found != hashed.end()) std::cout << found->second << '\n';
}`, "A\n9", "有序表第一个键一定是 A；哈希表通过 B 查到 9，整个示例不依赖哈希桶顺序。", "给两个表同时加入键 AA 对应 8；打印有序表的全部键，并用哈希表查询 AA。", "默认顺序为 A、AA、B；哈希查找结果为 8，不能要求哈希表遍历顺序与之相同。"),
    ],
  },
  "cpp-10": {
    practice: [
      ["按顺序用 at 读取下标 0、3、1，每次各自处理 std::out_of_range。", "依次输出 31、下标无效、46；一次失败不会中止后续检查。"],
      ["检查从 int 最大值减 2 出发分别增加 2、3，不要先执行加法再判断。", "增加 2 等于 int 最大值，增加 3 显示超出范围；两次检查独立使用原基数。"],
    ],
    more: [
      micro("除法也要排除无法表示的商", "整数除法除了除数为零，还要注意最小负整数除以 -1。在常见的二进制补码 int 上，正数范围不足以保存这个商。", "先用 std::numeric_limits<int>::min() 和 max() 判断边界，再决定是否允许执行除法。",
        String.raw`#include <iostream>
#include <limits>
int main() {
    const int value = std::numeric_limits<int>::min();
    const int divisor{-1};
    // 只对安全的最大值取负，避免直接对最小值取负。
    if (divisor == 0 || (divisor == -1 && value < -std::numeric_limits<int>::max())) {
        std::cout << "不能计算\n";
    } else {
        std::cout << value / divisor << '\n';
    }
}`, "不能计算", "本课常用的补码环境中，最小值比最大值取负还小 1，保护条件成立。分支不会实际执行危险的除法。", "改为普通变量 value = -12、divisor = -1，再单独用除数 0 检查。", "分别显示 12 和「不能计算」。"),
      micro("先初始化，再读取与累加", "普通局部整数如果没有初始化，就没有可用的初值。累加器用 {} 可以明确从零起步；不要依赖偶然看来是 0 的内存。", "int total{}; 是零初始化；int total; 后直接 total += 3 是错误用法。",
        String.raw`#include <iostream>
int main() {
    int total{};  // 累加从明确的零开始。
    total += 6;
    total += 3;
    std::cout << total << '\n';
}`, "9", "第一步为 total 写入 0，才依次加 6、3。只展示正确程序，不运行读取未初始化值的反例。", "把初值改为 5，同时把增量改为 2 和 4。", "结果是 11；计算顺序为 5→7→11。"),
      micro("先校验有符号下标，再转换类型", "用户输入的负数不是数组下标。把负数转成 size_t 会按无符号规则转换成大值；不要让这个转换掩盖非法输入。", "if (i >= 0 && static_cast<std::size_t>(i) < items.size()) ... 先验证下标不是负数，再比较容器长度。",
        String.raw`#include <cstddef>
#include <iostream>
#include <vector>
void report(const std::vector<int>& items, int i) {
    // 左侧不合格时，不执行右侧转换。
    if (i >= 0 && static_cast<std::size_t>(i) < items.size()) {
        std::cout << items[static_cast<std::size_t>(i)] << '\n';
    } else std::cout << "无效位置\n";
}
int main() {
    const std::vector<int> boxes{60, 70};
    report(boxes, -1);
    report(boxes, 1);
}`, "无效位置\n70", "先排除负数，再拿无符号位置同 size() 比；合法范围是从 0 到 size() 的前一位。", "在原两次调用后追加下标 2 和 0。", "追加部分依次输出无效位置、60；等于 size() 也越界。"),
      micro("保存索引而不是旧元素地址", "vector 增长时可能重新分配存储，导致过去保存的元素指针、引用或迭代器失效。纯追加不改变旧元素的索引，可以在追加后按有效索引重新访问。", "std::size_t index = 0; values.push_back(x); 然后重新取 values.at(index)。",
        String.raw`#include <cstddef>
#include <iostream>
#include <vector>
int main() {
    std::vector<int> readings{54};
    const std::size_t first = 0;
    readings.push_back(72); // 可能搬移内部存储。
    readings.push_back(80);
    std::cout << readings.at(first) << ' ' << readings.back() << '\n';
}`, "54 80", "追加不改变元素顺序；读取时由容器根据索引查找当前位置，不依赖追加前的地址。若执行插入或删除则还须重新核对索引。", "把初始元素改为 54、36，保存第二项索引，追加 88 后输出保存项和最后一项。", "输出 36 88；保存项仍对应原第二个元素。"),
    ],
  },
  "cpp-11": {
    practice: [
      ["把通过阈值调整为至少 8，在向量末尾增加 8 和 14，继续显示通过数和总数。", "原数据 4、11、7、7 加上 8、14：输出 3 6。"],
      ["把 offset = 5 移到创建 saved 之前。", "输出 15，因为捕获发生在创建时。"],
      ["在第一次调用后令 offset 为 -1，再次调用 live(10)。", "第二次输出 9，不用重新创建 lambda。"],
    ],
    more: [
      micro("排序比较器用严格先后", "比较器只在左项应排在右项之前时返回 true。两项相等时必须返回 false：使用 <= 会错误地认为同一项应该排在自己前面。", "std::sort(items.begin(), items.end(), [](int a, int b) { return a > b; }); 此比较器令较大的项排在前面。",
        String.raw`#include <algorithm>
#include <iostream>
#include <vector>
int main() {
    std::vector<int> times{6, 3, 6, 9};
    // 严格按较大值优先排序。
    std::sort(times.begin(), times.end(), [](int a, int b) { return a > b; });
    std::cout << times[0] << ' ' << times[1] << ' ' << times[2] << ' ' << times[3] << '\n';
}`, "9 6 6 3", "两个 6 互不排在对方之前；排序后仍保留两份 6。", "把比较器改成升序并追加一个 0，循环打印完整序列。", "顺序为 0、3、6、6、9，仍重复两个 6。"),
      micro("find_if 查第一项并判断缺失", "find_if 需要一个布尔判断函数，沿顺序返回第一个满足条件的元素位置；若没有，返回传入的结束迭代器。", "auto it = std::find_if(xs.begin(), xs.end(), predicate); 判断 it != xs.end() 后取 *it。",
        String.raw`#include <algorithm>
#include <iostream>
#include <vector>
int main() {
    const std::vector<int> levels{2, 11, 8, 14};
    const auto first = std::find_if(levels.begin(), levels.end(),
        [](int level) { return level >= 8; });
    // 第一项满足即可，不挑最接近阈值的项。
    if (first != levels.end()) std::cout << *first << '\n';
    else std::cout << "未找到\n";
}`, "11", "2 不匹配，11 匹配后立即返回，不再检查更接近阈值的 8。", "分别将阈值改成 14 和 15，各运行一次。", "达到 14 时输出 14；要求达到 15 时输出未找到。"),
      micro("transform 将每项转换成新数据", "transform 为每个输入元素调用一次转换函数，将结果写到输出位置；转换和筛选不同，输入输出是一一对应的。", "std::transform(in.begin(), in.end(), std::back_inserter(out), convert); 前两项定义输入范围，后两项定义写入位置与转换函数。",
        String.raw`#include <algorithm>
#include <iostream>
#include <iterator>
#include <vector>
int main() {
    const std::vector<int> lengths{2, 7, 0};
    std::vector<int> meters;
    // 将每段的十米单位换算为米。
    std::transform(lengths.begin(), lengths.end(), std::back_inserter(meters),
        [](int units) { return units * 10; });
    std::cout << meters[0] << ' ' << meters[1] << ' ' << meters[2] << '\n';
}`, "20 70 0", "back_inserter 将每次计算追加到新容器；原容器不变，值为 0 的项也保留下来。", "让输入包含 4、1、0，每个单位改成 25 米。", "目标序列是 100 25 0；原长度序列仍是 4、1、0。"),
    ],
  },
  "cpp-12": {
    practice: [
      ["为编号 4 新增一笔数量 6 的记录，按 4、8、3 的顺序查询。", "依次输出存在：6、未找到、存在：0；缺失与真实的 0 不混用。"],
      ["给三项缺失、0、18 分别用 value_or(7) 得到显示值。", "依次输出 7、0、18，回退只作用于缺失项。"],
    ],
    more: [
      micro("has_value 判断记录存在", "optional 的布尔状态表示是否有值，不表示其中装的值为真。optional<bool> 装着 false 时仍有记录。", "if (setting.has_value()) { ... } 判断记录存在；再读 *setting 判断开关。",
        String.raw`#include <iostream>
#include <optional>
void show(std::optional<bool> setting) {
    // 缺失、关、开是三个不同状态。
    if (!setting) std::cout << "未设置\n";
    else std::cout << (*setting ? "开启\n" : "关闭\n");
}
int main() {
    show(false);
    show(std::nullopt);
    show(true);
}`, "关闭\n未设置\n开启", "show(false) 构造了有内容的 optional，所以进入第二个分支，再根据其内容显示关闭。", "从空的 optional<bool> 开始，依次打印其状态、赋值 true 后状态、赋值 false 后状态。", "依次输出未设置、开启、关闭。"),
      micro("emplace 在空位置构造值", "起初没有数据时保留空状态，收到参数后再在 optional 内部创建对象。", "item.emplace(构造参数...) 将实参直接交给内部类型的构造函数。",
        String.raw`#include <iostream>
#include <optional>
#include <string>
int main() {
    std::optional<std::string> tag;
    tag.emplace(3, 'A'); // 构造三个相同字符组成的字符串
    std::cout << *tag << '\n';
}`, "AAA", "刚声明时 tag 为空。成功构造后才能用 *tag 读取内容；已有值时 emplace 会替换旧对象。", "把参数改成 2 和 'B'。", "输出 BB，不会附加在 AAA 后面。"),
      micro("reset 让可选值重新缺失", "清空记录时，要与写入合法的 0 区分。reset 会销毁当前持有的对象并变成空状态。", "item.reset(); 之后须重新检查是否有值。",
        String.raw`#include <iostream>
#include <optional>
int main() {
    std::optional<int> count{0};
    count.reset(); // 撤销登记，不是把计数改为零
    std::cout << std::boolalpha << count.has_value() << '\n';
}`, "false", "最初有值 0，清除后不再持有任何整数。", "把 reset 替换为 count = 0;。", "输出 true，说明写入 0 后仍有记录。"),
      micro("if 内初始化让临时值限于局部", "只在判断与分支内部用到的查询结果，可以写成 if 初始化语句，避免重复查询或让临时变量泄漏到后续逻辑。", "if (auto result = lookup(key); result) { ... } else { ... } 使用 C++17。",
        String.raw`#include <iostream>
#include <optional>
std::optional<int> seats(int room) {
    if (room == 3) return 0;
    return std::nullopt;
}
int main() {
    const int room = 3;
    // 查询一次，结果的名字仅在 if/else 中有效。
    if (auto open = seats(room); open) std::cout << "剩余：" << *open << '\n';
    else std::cout << "房间无记录\n";
}`, "剩余：0", "分号左边初始化变量；右边判断是否有值。出现了 0 说明查询到了记录。", "让房间 4 返回 2，分别测试 4 和 5。", "输入 4 显示剩余：2；改成 5 显示房间无记录。"),
      micro("空 optional 调用 value 会抛出异常", "value() 是要求必须存在的访问方式：空值时抛出 bad_optional_access。一般缺失是正常情况时先判断或使用 value_or，不要依赖异常处理日常分支。", "try { slot.value(); } catch (const std::bad_optional_access&) { ... } 演示空值时的受控失败。",
        String.raw`#include <iostream>
#include <optional>
void report(std::optional<int> seat) {
    try {
        const int value = seat.value();
        std::cout << "编号：" << value << '\n';
    } catch (const std::bad_optional_access&) {
        std::cout << "没有座位编号\n"; // 仅为了展示 value 的异常行为。
    }
}
int main() {
    report(8);
    report(std::nullopt);
}`, "编号：8\n没有座位编号", "第一个获取成功，第二个由 value() 发出异常并被捕获。不可把空的 optional 改用 *seat 当作安全替代。", "加入 report(0) 验证零不抛异常，再用 has_value 来区分正常和空值。", "追加输出编号：0；改为显式检查后，已有的三项表现保持一致。"),
    ],
  },
};
