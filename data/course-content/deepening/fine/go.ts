import { micro, type FineLessons } from "./types";

export const goFine: FineLessons = {
  "go-01": {
    practice: [
      ["把记录数改成 7，给 main 末尾新增一行“已读记录”。", "启动、记录数 7、已读记录依次显示，整个程序只有一个入口。"],
      ["把编号改为 125，分别使用 %02d 和 %05d。", "%02d 不截断 125；%05d 打印 00125。"],
    ],
    more: [
      micro("多行注释不参与执行", "行内说明使用 //，跨行说明可使用块注释。引号内看起来像注释的字符仍是文本。", "// 说明；/* 跨行说明 */", String.raw`package main

import "fmt"

func main() {
    /*
       站点编号来自展示标签。
       这些说明不会输出。
    */
    fmt.Println("站点//北门") // 引号内的双斜杠仍显示
}`, "站点//北门", "main 调用 Println；注释不会作为语句执行，引号中的双斜杠正常保留。", "把文本改为 '检查/*完成*/' 所表示的内容，用双引号书写。", "只打印检查/*完成*/；块注释符号在字符串中没有特殊含义。"),
      micro("组装一段字符串再统一输出", "Sprintf 格式化产生字符串，Printf 将内容直接写到输出。在多处复用标签或输出前先验证时适合用 Sprintf。", "text := fmt.Sprintf(格式, 参数...)；fmt.Println(text)", String.raw`package main

import "fmt"

func main() {
    // 先拼好标签，然后给同一个标签加状态
    badge := fmt.Sprintf("%s-%03d", "北区", 5)
    fmt.Println(badge)
    fmt.Println(badge, "已入库")
}`, "北区-005\n北区-005 已入库", "Sprintf 不会自己打印；它返回北区-005，供后续两次 Println 使用。", "改用东区和 23，且编号占两位。", "只输出东区-23 与东区-23 已入库，没有第三行。"),
      micro("打印可见的引号和不可见字符", "调试文本时，%q 会以 Go 字符串字面量风格呈现引号和转义；%s 则直接显示字符串内容。", "fmt.Printf(\"%q\\n\", text)；%s 用于直接展示", String.raw`package main

import "fmt"

func main() {
    // 显式检查行尾换行和空格
    text := "A4 \n"
    fmt.Printf("%q\n", text)
}`, "\"A4 \\n\"", "显示结果包含外层引号，并用反斜杠和 n 表示原字符串带的换行。", "把格式改为 [%s] 并在右括号后另加一个 \\n。", "第一行开头显示 [A4，第二行只显示 ]；对比 %q 可定位隐藏换行。"),
      micro("区分包级声明和函数中执行的语句", "文件顶层声明函数、类型、变量或常量，但不能在那里写普通调用语句。程序从 main 进入，只有调用其他函数时才执行它们的函数体。", "const keyword = 值 在包级声明；func main() { … } 内写执行步骤", String.raw`package main

import "fmt"

const title = "借阅站"

func showTitle() {
    fmt.Println(title)
}

func main() {
    // 调用顺序决定输出顺序，与函数在文件中的位置不同
    fmt.Println("启动")
    showTitle()
}`, "启动\n借阅站", "showTitle 虽写在 main 前面，但它只在 main 发起调用时运行；两个函数都能读取包内常量。", "将 showTitle() 移到 main 的第一条语句，再试把该调用放到函数之外。", "第一版先显示借阅站，再显示启动；函数外放调用语句会编译报错。"),
      micro("分次写出一行预报", "需要逐步拼接终端提示时，Print 不会自动换行。最终用 Println 补上行末，就能明确控制哪部分在同一行。", "fmt.Print(text) 不自动换行；fmt.Println(text) 在末尾换行。", String.raw`package main

import "fmt"

func main() {
    // 把地点和到达提示写在同一行。
    fmt.Print("水站：")
    fmt.Println("还需 2 分钟")
}`, "水站：还需 2 分钟", "第一次写入后光标仍在同一行；第二次紧接前一段，并写入换行。", "把第一处改成 Println；确认在哪一处产生了换行。", "水站：与还需 2 分钟分别出现在两行。"),
    ],
  },
  "go-02": {
    practice: [
      ["再声明一个 string 型 label，用 %q 单独打印它。", "首行仍为 0 false；下一行显示 \"\"，说明 string 的零值是空字符串。"],
      ["分母仍为 2，把总量先改成 5，再改成 -5。", "分别得到 2 和 -2；整数商向零截断。"],
    ],
    more: [
      micro("常量不能重新赋值，未定型常量可按上下文使用", "const 适合稳定的配置值。不带显式类型的整数常量，在数值可表示时可以用于不同的数值类型。", "const name = 量；var value 目标类型 = name", String.raw`package main

import "fmt"

func main() {
    // 一个常量用于两种目标类型
    const batchSize = 8
    var count int = batchSize
    var weight float64 = batchSize
    fmt.Printf("%d %.1f\n", count, weight)
}`, "8 8.0", "batchSize 不占一个可重新赋值的变量位置；常量 8 分别按 int 和 float64 表示。", "保留原代码，添加 batchSize = 12 做编译错误实验。", "应出现不能向常量赋值的编译错误；需要更新时修改变量 count 或 weight。"),
      micro("区分块内短声明与重用外层变量", "用 := 在内层块重新声明同名值，会遮蔽外层名称。只想更新外层量时应直接用 =。", "内层 { name := value }；对现有变量使用 name = value", String.raw`package main

import "fmt"

func main() {
    count := 4
    {
        // 此处创建一个块内变量，不改外层 count
        count := 9
        fmt.Println(count)
    }
    fmt.Println(count)
}`, "9\n4", "内层变量的作用域到右花括号为止；出块后名字恢复指向外层值。", "把内层 := 改为 =。", "内外两行都打印 9。"),
      micro("UTF-8 字符串的字节与码点", "len(s) 返回字节数，文本中的一个 Unicode 码点可能占多个字节。按码点计数时用 utf8 包。码点数仍不等于用户看到的所有字形数。", "len(text)；utf8.RuneCountInString(text)；[]rune(text)；分别返回字节数、码点数、由码点组成的切片", String.raw`package main

import (
    "fmt"
    "unicode/utf8"
)

func main() {
    // 一个 ASCII 字符和一个三字节汉字
    text := "A雨"
    fmt.Println(len(text), utf8.RuneCountInString(text))
    fmt.Println(string([]rune(text)[1]))
}`, "4 2\n雨", "A 占一个字节，雨占三个；先转成码点切片，第二个码点才是完整的雨。", "把文本换成 '雨林C'，下标仍为 1。", "打印 7 3，第二行是林；直接用字节下标 1 取不到完整汉字。"),
      micro("数字文本需解析，不能直接强制转换", "来自表单的数字最初是字符串。Go 的数值类型转换不是解析器；将十进制字符串解析为 int 时必须检查返回错误。", "number, err := strconv.Atoi(text)；先检查 err 再使用 number", String.raw`package main

import (
    "fmt"
    "strconv"
)

func main() {
    for _, text := range []string{"007", "7.5"} {
        // 只接受可用 int 表示的十进制整数字符串
        number, err := strconv.Atoi(text)
        if err != nil {
            fmt.Println("不是整数")
            continue
        }
        fmt.Println(number + 1)
    }
}`, "8\n不是整数", "007 读作十进制 7；7.5 不是整数文本，错误值非 nil，因此不会访问该次计算结果。", "输入改为 \"-2\" 和 \" 7 \"；为第二项加 strings.TrimSpace 后复查。", "负数解析后加一输出 -1；带空格的输入先失败，去空格后输出 8。"),
      micro("短声明只在同一块中重用同名变量", "同一个块里，短声明可同时引入新名字和给已有名字赋值。左边至少要有一个新名字，重用的变量保持原类型。", "count, label := 3, \"样本\"；count 在本块已声明，label 是新名。", String.raw`package main

import "fmt"

func main() {
    count := 1
    // count 接受新值，label 在这一行才声明。
    count, label := 3, "样本"
    fmt.Println(count, label)
}`, "3 样本", "右侧两个值分别进入 count 和 label；不是重新定义第二个 count。只有更新时应使用 =。", "将 count, label := 改为 count, label =，保留其他行不变，观察诊断后恢复。", "label 尚未声明，普通赋值不能创建它；恢复 := 后输出 3 样本。"),
      micro("先转换操作数，再做浮点除法", "两个 int 相除后，丢掉的小数不能通过给结果换类型恢复。应先把两个数转成同一种浮点类型；另行确认分母符合业务要求。", "average := float64(total) / float64(count)；%.1f 只控制显示精度。", String.raw`package main

import "fmt"

func main() {
    total, count := 7, 2
    // 除法开始前，两个操作数都已经是 float64。
    average := float64(total) / float64(count)
    fmt.Printf("%.1f\n", average)
}`, "3.5", "转换发生于除法前，浮点商是 3.5；若对 total/count 的整数商转换，则只得到 3.0。", "改为 9 和 2，再将表达式换成 float64(total/count) 做对照。", "正确版本显示 4.5；错误顺序显示 4.0。"),
    ],
  },
  "go-03": {
    practice: [
      ["将 count 分别置为 0、7 和 8，看看哪一个值进入批量分支，并把判断边界写成一句话。", "0、7 不进入，8 进入批量处理；条件从 8 起包含边界。"],
      ["把样本改成 []int{2, 0, 5}，保留原来的索引与累加打印。", "依次为 1 2、2 2、3 7，0 不会让累加器清零。"],
      ["向状态列表加入“暂停”，并在 switch 添加单独的对应分支。", "暂停打印“等候恢复”，未知状态仍进入默认分支。"],
    ],
    more: [
      micro("使用 if 初始化语句限制作用域", "先取得值，再只在 if–else 内判断时，可以在 if 起始位置声明变量。它不会泄漏到后面的语句。", "if value := 表达式; value 比较 量 { … } else { … }", String.raw`package main

import "fmt"

func main() {
    occupied := 7
    // 空位变量只在这组 if 和 else 中使用
    if free := 10 - occupied; free < 4 {
        fmt.Println("紧张", free)
    } else {
        fmt.Println("充足", free)
    }
}`, "紧张 3", "初始化求得 free=3 后再判断；两个分支都能用 free，整个 if 结束后就不能直接访问它。", "将 occupied 改成 6；再在 if 外尝试引用 free。", "原正常程序打印充足 4；在 if 外引用会编译失败，因为 free 不在作用域中。"),
      micro("计数 for 每轮先比较、循环后步进", "计数式 for 依次初始化、检查条件、执行正文和步进。写出明确的起点和终点可以避免多跑一轮。", "for i := 初值; 条件; i++ { … }；i++ 每轮正文之后执行。", String.raw`package main

import "fmt"

func main() {
    for i := 1; i <= 3; i++ {
        // i 从一开始，恰好打印三项。
        fmt.Println("窗口", i)
    }
}`, "窗口 1\n窗口 2\n窗口 3", "进入第 3 轮前 i == 3，仍符合 <=；最后执行 i++ 变为 4，下次检查才退出。", "只将 i <= 3 改为 i < 3。", "只剩窗口 1、窗口 2；窗口 3 被排除。"),
      micro("用无表达式 switch 划分比较区间", "无表达式 switch 把每个 case 当布尔条件，依顺序选择第一个成立的情况。常用于多个互斥等级。", "switch { case 条件: …; default: … }", String.raw`package main

import "fmt"

func main() {
    for _, load := range []int{3, 6, 10} {
        // 较高阈值在前，低阈值不会提前抢走高负载
        switch {
        case load >= 10:
            fmt.Println("高")
        case load >= 6:
            fmt.Println("中")
        default:
            fmt.Println("低")
        }
    }
}`, "低\n中\n高", "load=10 同时满足两个条件，但只执行第一个成立的分支。", "把 case load >= 6 提到最前面。", "第三行变成中，说明覆盖范围较广的条件会挡住更特殊的分支。"),
      micro("使用只有条件的 for 构造重复过程", "Go 不提供单独的 while 关键字。只有条件的 for 会在每轮开始判断，第一次就为假则连一轮也不执行。", "for 条件 { … 更新条件相关变量 … }", String.raw`package main

import "fmt"

func main() {
    tickets := 5
    for tickets >= 2 {
        // 每次处理两张，减少剩余数量以逐步到达退出条件
        tickets -= 2
        fmt.Println("剩余", tickets)
    }
    fmt.Println("结束", tickets)
}`, "剩余 3\n剩余 1\n结束 1", "只剩 1 时，不足以进入下一轮；如果去掉减少语句，条件就会一直成立。", "分别改为初始 1 和初始 6，比较循环次数。", "初始 1 只输出结束 1；初始 6 依次输出剩余 4、剩余 2、剩余 0、结束 0。"),
      micro("continue：跳过无效读数，仍处理后续数据", "一条坏记录不必终止整批处理。continue 跳过当前轮的剩余语句，让下一轮继续。", "if count < 0 { continue }；把只处理合法项的逻辑放在该判断后面。", String.raw`package main

import "fmt"

func main() {
    for _, count := range []int{3, -1, 5} {
        if count < 0 {
            continue // 忽略坏记录，不终止后续读取。
        }
        fmt.Println(count)
    }
}`, "3\n5", "负数这一轮先命中 continue，跳过打印；接着仍读取 5。", "在样本末尾追加 -2 与 0。", "输出为 3、5、0；零是既定规则允许的普通读数。"),
      micro("break：遇到结束标志就停止读取", "如果某个值表示流结束，后面的数据不应继续参与。break 结束包含它的当前循环。", "if line == \"END\" { break }；该判断之后仅处理数据行。", String.raw`package main

import "fmt"

func main() {
    for _, line := range []string{"A4", "END", "B8"} {
        if line == "END" {
            break // 出现结束标志，不读取后面的记录。
        }
        fmt.Println(line)
    }
}`, "A4", "A4 先被打印；第二轮退出整个循环，因此 B8 不会被处理。", "将 break 错换成 continue，再用原输入对照。", "会多打印 B8；这里必须终止循环而不是只忽略 END。"),
    ],
  },
  "go-04": {
    practice: [
      ["追加到容量正好填满再多追加一项，打印每步 len 与 cap。", "第三项加入后长度和容量都是 3，第四项后长度是 4 且容量至少为 4；不应依赖扩容后的确切容量。"],
      ["把 view 修改的位置换为索引 1，并把新值设为 8。", "依次输出 [2 8 6]、[2 8]；view 与 raw 共用该位置。"],
      ["显式给西门登记 0 后再次双返回值查询。", "东西两门均显示 0 true；只有不存在的键获到 0 false。"],
      ["为 counts 写入键 C、值 3，再赋值 counts[\"A\"] = 4。", "输出固定为 A 4、B 2、C 3，每键恰好打印一次。"],
    ],
    more: [
      micro("定长数组赋值会复制元素", "数组类型包含元素个数。把只含数字的定长数组赋给另一个变量会复制所有元素，不同于切片共享后备数组。", "[长度]类型{…}；other := array", String.raw`package main

import "fmt"

func main() {
    first := [3]int{2, 4, 6}
    // 定长数组的赋值复制全部三个元素
    copyOfFirst := first
    copyOfFirst[0] = 9
    fmt.Println(first)
    fmt.Println(copyOfFirst)
}`, "[2 4 6]\n[9 4 6]", "两组数字存储在各自的数组值中。若数组元素是指针，则复制的是指针值，并非指向的对象。", "把数组字面量 [3]int 改写成切片字面量 []int，再执行。", "输出两行都变成 [9 4 6]，因为切片值的复制共享后备数组。"),
      micro("区分 nil 切片与非 nil 空切片", "两种空切片长度都为 0，也都可以 append。只有未指向初始化切片的 nil 情况满足 s == nil。", "var s []int；empty := []int{}；append(s, value)；未初始化切片为 nil，空字面量不是 nil；两者都支持追加", String.raw`package main

import "fmt"

func main() {
    var missing []int
    empty := []int{}
    // 两个变量都是零长度，但只有 missing 为 nil
    fmt.Println(len(missing), missing == nil)
    fmt.Println(len(empty), empty == nil)
    fmt.Println(append(missing, 4))
}`, "0 true\n0 false\n[4]", "nil 切片可以作为 append 的输入；append 返回可用的新切片。", "添加 missing = append(missing, 5)，再检查长度和 nil 状态。", "长度变为 1，nil 检查为 false；打印内容为 [5]。"),
      micro("用完整切片表达式限制 append 可复用的容量", "从原切片截取时容量有时延伸到原末尾。用第三个边界限制容量，避免 append 覆盖原切片尾部的后继元素。", "view := source[low:high:max]；len=high-low，cap=max-low；三个边界依次为起点、长度终点、容量上限", String.raw`package main

import "fmt"

func main() {
    numbers := []int{2, 4, 6}
    // 只允许视图复用前两个元素占有的容量
    prefix := numbers[:2:2]
    fmt.Println(len(prefix), cap(prefix))
    prefix = append(prefix, 9)
    fmt.Println(numbers, prefix)
}`, "2 2\n[2 4 6] [2 4 9]", "append 需要第三个位置，但视图容量只有二，所以分配新数组；未 append 之前的直接写仍可能共享。", "把 prefix 改成 numbers[:2] 后执行。", "原数组的第三项改成了 9，因为原切片仍有可用容量。"),
      micro("用 delete 撤销登记而不是把值设为零", "删除使键真正缺失。把值改为零保留该键，两种情况用逗号 ok 可以区别。", "delete(mapping, key)；value, ok := mapping[key]；delete 删除键；双返回值分别报告该键的值和是否存在", String.raw`package main

import "fmt"

func main() {
    counts := map[string]int{"甲": 1, "乙": 0}
    // 删除甲；删除不存在的丙不报错
    delete(counts, "甲")
    delete(counts, "丙")
    a, hasA := counts["甲"]
    b, hasB := counts["乙"]
    fmt.Println(a, hasA, b, hasB, len(counts))
}`, "0 false 0 true 1", "甲删除后缺失，乙登记的 0 继续保留；长度只计算存在的键。", "把 delete(counts, \"甲\") 改为 counts[\"甲\"] = 0。", "打印 0 true 0 true 2；零值没有替代删除。"),
      micro("nil map 能查询，写入前必须初始化", "声明一个不赋值的 map 得到 nil。读取缺失键与普通空 map 一样安全，但向 nil map 写入会引发运行时恐慌。", "var counts map[string]int；counts = make(map[string]int)；var 声明零值；make 创建可写的映射", String.raw`package main

import "fmt"

func main() {
    var counts map[string]int
    value, ok := counts["北门"]
    fmt.Println(value, ok)
    // 准备可写的映射后再保存数据
    counts = make(map[string]int)
    counts["北门"] = 4
    fmt.Println(counts["北门"], len(counts))
}`, "0 false\n4 1", "查询 nil map 得到整数零值与 false；make 创建实际的映射，随后才可写入新键。", "用 map[string]int{} 代替 make；再单独试删掉初始化语句。", "使用空字面量时输出相同；删除初始化后，第一行正常，写入时报 panic。"),
      micro("copy 复制到已分配长度的切片", "copy 把元素复制到目标切片。它不增长目标长度，复制数是源与目标长度中的较小者。对整数切片而言，复制后改原元素不会改目标。", "dst := make([]int, n)；copied := copy(dst, src)；n 取所需的目标长度。", String.raw`package main

import "fmt"

func main() {
    src := []int{2, 4, 6}
    // 只需要前两项；目标长度是二，不只是容量为二。
    snapshot := make([]int, 2)
    copied := copy(snapshot, src)
    src[0] = 9
    fmt.Println(copied, snapshot)
}`, "2 [2 4]", "copy 从源的起点复制两个整数。之后 src 改成 9，快照中的 2 不变。", "把目标改成 make([]int, 0, 2)，只预留容量然后直接 copy。", "返回 0，快照为 []；如果需要两项，恢复目标长度 2。"),
      micro("直接利用缺失键的零值累计次数", "整型 map 的缺失项读取为 0，正好可以用作次数起点。自增语句会为尚未出现的键写入第一个计数。", "counts := map[string]int{} 初始化空表；counts[key]++ 让该键的计数加一。", String.raw`package main

import "fmt"

func main() {
    counts := map[string]int{}
    // 采集项首次出现时，以零为起点加一。
    for _, id := range []string{"B", "A", "B"} {
        counts[id]++
    }
    fmt.Println(counts["A"], counts["B"])
}`, "1 2", "B 首次从 0 变成 1，下次变成 2。按固定键 A、B 读取使输出不依赖 map 自己的遍历次序。", "在样本末尾再追加 A 和 B 各一次。", "输出 2 3；不存在的 C 若单独读取为 0，但用逗号 ok 可确认它没有登记。"),
    ],
  },
  "go-05": {
    practice: [
      ["尝试 []int{9, 0} 与空切片，失败时改为输出“等待录入”。", "有记录时返回首项 9；空切片执行等待录入分支，不尝试索引。"],
      ["给 inspect 输入 0 和 3，打印错误是否匹配 errNoSample。", "0 仍匹配底层错误；3 不匹配，没有错误时应该只保留正常流程。"],
    ],
    more: [
      micro("可变参数与现有切片展开", "可变参数可以接受零个或多个同类型值。已有切片时用 … 将其作为这一组参数传入。", "func total(values ...int) int；total(values...)；声明中的 ... 接收若干参数；实参后的 ... 展开切片", String.raw`package main

import "fmt"

func total(values ...int) int {
    result := 0
    for _, value := range values {
        result += value
    }
    return result
}

func main() {
    // 将已有切片传给可变参数
    values := []int{2, 5}
    fmt.Println(total(), total(4, 1), total(values...))
}`, "0 5 7", "无参时循环不执行；逐个输入值和切片展开都可供 total 遍历。", "把 values 换成空的 []int，并给第二次调用额外加 3。", "新输出为 0 8 0；去掉 values 后的 ... 则参数类型不匹配。"),
      micro("函数返回错误时提前结束正常流程", "Go 通常在得到非 nil 错误后立即处理并退出当前流程。只在没有错误时读取计算值，避免把错误零值当作合法数据。", "value, err := compute(...)；if err != nil { … return … }；第二个结果是错误，非 nil 就处理后返回", String.raw`package main

import "fmt"

func perBox(items, boxes int) (int, error) {
    if boxes <= 0 {
        return 0, fmt.Errorf("箱数必须为正数")
    }
    return items / boxes, nil
}

func report(items, boxes int) {
    count, err := perBox(items, boxes)
    if err != nil {
        // 不使用错误路径返回的占位值
        fmt.Println(err)
        return
    }
    fmt.Println("每箱", count)
}

func main() {
    report(8, 0)
    report(8, 4)
}`, "箱数必须为正数\n每箱 2", "第一条检查在除法之前阻止除零，调用者只报告错误；第二条正常计算并打印。", "再调用 report(1, 4)。", "输出每箱 0，这是合法的整数商，与出错时不用的 0 不同。"),
      micro("用 errors.As 从错误链读取结构化信息", "需要根据自定义错误字段决定下一步时，可以用自定义类型和 errors.As，不依赖匹配报错文字。", "var target *CustomError；errors.As(err, &target)；传入目标变量的地址，匹配后将错误写入该变量", String.raw`package main

import (
    "errors"
    "fmt"
)

type LimitError struct{ Max int }

func (e *LimitError) Error() string { return "超出数量上限" }

func main() {
    // %w 包装后仍能查到具体错误类型
    err := fmt.Errorf("登记失败：%w", &LimitError{Max: 5})
    var limit *LimitError
    if errors.As(err, &limit) {
        fmt.Println("最多", limit.Max)
    }
}`, "最多 5", "As 沿 %w 形成的链向内寻找 *LimitError，匹配后把找到的指针写入 limit。", "将 Max 改为 7，然后另试只把外层 %w 换成 %v。", "第一次打印最多 7；第二次没有输出，因为 %v 只是格式化错误，没有保留错误链。"),
      micro("报错文字相同，不代表是同一个错误", "打印文本用于说明，业务分流则可依赖稳定错误变量的身份。两个 errors.New 即使传入相同字符串，也会创建不同错误值。", "known := errors.New(\"原因\")；errors.Is(got, known) 检查错误关系。", String.raw`package main

import (
    "errors"
    "fmt"
)

func main() {
    missing := errors.New("记录不存在")
    // 另建的错误使用相同说明，却不是同一个值。
    other := errors.New("记录不存在")
    fmt.Println(errors.Is(other, missing))
}`, "false", "errors.Is 不按 Error() 的字面文本搜索。两值分别创建，也没有包装关系，所以不会匹配。", "把 other 的初始化换成 fmt.Errorf(\"查找失败：%w\", missing)。", "匹配变为 true，即使外层错误的完整文本不再和 missing 一样。"),
    ],
  },
  "go-06": {
    practice: [
      ["创建 Progress{Station: \"西门\", Done: 2}，然后额外完成 3 项。", "最初显示西门 2，更新后完成数变为 5；省略 Done 时它才使用零值。"],
      ["将计数初始值改为 4，打印两次 c.Next() 的结果和最后一次读取的 c.Count。", "依次得到 5、5 与 4；每次 Next 收到的副本都来自未修改的原计数器。"],
    ],
    more: [
      micro("结构体字段的复制与共享引用", "结构体赋值会复制字段值。字符串字段可单独替换，但字段若是切片，复制后仍会共享它的后备数组。", "copyOfRecord := record；copyOfRecord.Field = value；赋值复制字段值，点号选择要替换的字段", String.raw`package main

import "fmt"

type Receipt struct {
    Label string
    Units []int
}

func main() {
    original := Receipt{Label: "原单", Units: []int{2, 3}}
    duplicate := original
    // 改字段与改切片的共享元素是两件事
    duplicate.Label = "副本"
    duplicate.Units[0] = 8
    fmt.Println(original.Label, original.Units)
    fmt.Println(duplicate.Label, duplicate.Units)
}`, "原单 [8 3]\n副本 [8 3]", "Label 在两个结构体中单独存在；两个 Units 字段复制了切片描述但指向同一后备数组。", "给 duplicate.Units 加一行 append([]int(nil), original.Units...) 获取独立内容，再改第 0 项。", "原单恢复为 [2 3]，副本仍为 [8 3]。"),
      micro("结构体嵌入暴露内层字段", "给一个结构体嵌入另一结构体类型，可通过简写访问内层成员。这仍是组合关系，不是继承。", "type Outer struct { Inner; Other 类型 }；outer.Inner.Field", String.raw`package main

import "fmt"

type Station struct{ Name string }

type Schedule struct {
    Station
    Hours int
}

func main() {
    // 内层类型仍是一个明确的字段
    plan := Schedule{Station: Station{Name: "北厅"}, Hours: 6}
    fmt.Println(plan.Name, plan.Station.Name, plan.Hours)
}`, "北厅 北厅 6", "没有重名成员时，plan.Name 是 plan.Station.Name 的简写；唯一的名字字段在 Station 中。", "给 Schedule 增加 Name string 字段并初始化为 '晚班'，保留原三项输出。", "结果变为晚班 北厅 6，外层同名字段优先，显式访问不受影响。"),
      micro("用可比较结构体作为复合键", "想按多个字段查询时，可将字段均可比较的结构体作 map 的键，比手工拼接分隔符更清晰。", "map[Key]Value；每个键字段都必须可比较", String.raw`package main

import "fmt"

type Key struct {
    Hall string
    Day  int
}

func main() {
    // 由地点和日期共同标识一条记录
    counts := map[Key]int{{Hall: "东厅", Day: 2}: 7}
    value, ok := counts[Key{Hall: "东厅", Day: 2}]
    fmt.Println(value, ok)
}`, "7 true", "两个字段同时相等时才取到同一键。切片、map 与函数值不能作为这个 key 类型的字段。", "查询改用 Day: 3；之后用同一个新键登记数量 0 再查询。", "没登记时是 0 false；登记后是 0 true。"),
      micro("指针接收者仍须先检查 nil", "Go 允许给 nil 指针调用指针接收者方法，但访问它的字段仍会恐慌。若 nil 具有合法业务含义，应在方法开头明确处理。", "func (item *T) Method() 返回类型 { if item == nil { … } }", String.raw`package main

import "fmt"

type Visit struct{ Day int }

func (v *Visit) Status() string {
    // 缺失记录不能直接读字段
    if v == nil {
        return "未登记"
    }
    return fmt.Sprintf("第 %d 天", v.Day)
}

func main() {
    var missing *Visit
    fmt.Println(missing.Status())
    fmt.Println((&Visit{Day: 2}).Status())
}`, "未登记\n第 2 天", "nil 分支在解引用前返回；实际存在的 Visit 才会读取 Day。", "把 missing 改成 &Visit{}，并将第二个 Day 改为 5。", "第一行变成第 0 天，第二行是第 5 天；存在的零值记录不等于未登记。"),
      micro("指针接收者更新原来的字段", "记录需要原地更新时，可用指针接收者引用调用者的结构体。对可取地址的变量，调用点允许省略显式取地址。", "func (c *Counter) Advance()；c.Advance() 对可取地址的 c 等同于 (&c).Advance()。", String.raw`package main

import "fmt"

type Counter struct {
    Count int
}

func (c *Counter) Advance() {
    c.Count++ // 经由接收者指针修改原计数器。
}

func main() {
    c := Counter{Count: 2}
    c.Advance()
    fmt.Println(c.Count)
}`, "3", "方法内的 c 指向 main 中的结构体；c.Count++ 把 2 改为 3。", "再调用一次 Advance；随后尝试把接收者类型改为 Counter 对比。", "指针接收者输出 4；值接收者只修改两次副本，原字段仍是 2。"),
    ],
  },
  "go-07": {
    practice: [
      ["把 Station 的名称改为南门，再实现一个返回“车辆：03”的 Labeler 类型。", "同一个展示函数可处理两者，分别打印站点：南门、车辆：03，无须知道具体类型。"],
      ["将标题改为“巡检记录”、Total 改为 0，并保留组合成员的 Show 方法。", "输出巡检记录和共 0 条；改动明细不会改变组合进来的标题功能。"],
      ["把 missing 初始化为真实的 &Item{} 再赋给 fromPointer；不改 notSet。", "missing 变为非 nil，fromPointer 仍非 nil；结果为 false、false、true。"],
    ],
    more: [
      micro("使用逗号 ok 安全地做类型断言", "接口中可能保存不同的具体值。双返回值断言让类型不符时能走可控分支，避免恐慌。", "value, ok := input.(ConcreteType)；ok 记录动态类型是否符合具体类型", String.raw`package main

import "fmt"

func main() {
    // any 能存不同类型，用 ok 判断取出的类型是否符合
    var value any = "北区"
    name, hasName := value.(string)
    _, hasCount := value.(int)
    fmt.Println(name, hasName, hasCount)
}`, "北区 true false", "string 断言成功得到北区；int 断言失败，但在双返回值形式下只是 ok 为 false。", "赋给 value 的具体值换成整数 7。", "string 断言失败得到空串与 false；int 断言为 true，取回的值为 7。"),
      micro("用类型 switch 为不同输入选择行为", "需要区分多种具体类型时，类型 switch 可以在各分支直接使用断言后的值。", "switch actual := input.(type) { case int: …; case nil: …; default: … }；.(type) 在类型分支中按动态类型匹配；nil 与默认分支可分别处理", String.raw`package main

import "fmt"

func describe(input any) string {
    switch actual := input.(type) {
    case int:
        return fmt.Sprintf("数量 %d", actual)
    case string:
        return "标签 " + actual
    case nil:
        return "未提供"
    default:
        return "其他类型"
    }
}

func main() {
    // 依类型选择可用的格式
    fmt.Println(describe(4))
    fmt.Println(describe("西区"))
    fmt.Println(describe(nil))
}`, "数量 4\n标签 西区\n未提供", "int 分支中 actual 是整数；string 分支中 actual 是字符串。裸 nil 接口进入 case nil。", "给 describe 新增一条 true；再新增 case bool 返回“是否启用”。", "未处理前进入其他类型；添加布尔分支后显示是否启用。"),
      micro("用显式赋值声明检查接口实现", "如果某类型必须满足某个接口，可以用包级空标识符赋值让编译器提前校验，无需构造可执行的运行路径。", "var _ Interface = (*Concrete)(nil)；_ 丢弃值；编译器仍检查右侧指针是否满足接口", String.raw`package main

import "fmt"

type Runner interface{ Count() int }
type Tray struct{ units int }

func (tray *Tray) Count() int { return tray.units }

// 只让编译器检查 *Tray 是否实现接口
var _ Runner = (*Tray)(nil)

func main() {
    var runner Runner = &Tray{units: 3}
    fmt.Println(runner.Count())
}`, "3", "检查用的空标识符不会被调用。Count 使用指针接收者，*Tray 满足 Runner；Tray 值的方法集不包含它。", "把检查右侧改成 Tray{}，不改实际赋给 runner 的代码。", "在检查行编译报错。改回 *Tray 或按实际语义采用值接收者才可以通过。"),
      micro("通过标准库的小接口替换输出目的地", "函数只需要写出数据时，可以接受 io.Writer，不必知道具体输出到终端、内存还是文件。测试时可传入内存缓冲区读取结果。", "func writeTo(dst io.Writer) error；fmt.Fprintln(dst, 字符串)", String.raw`package main

import (
    "bytes"
    "fmt"
    "io"
)

func writeTo(dst io.Writer) error {
    _, err := fmt.Fprintln(dst, "记录完成")
    return err
}

func main() {
    // 缓冲区也满足写入接口，不要求连接终端
    var output bytes.Buffer
    if err := writeTo(&output); err != nil {
        fmt.Println(err)
        return
    }
    fmt.Printf("%q\n", output.String())
}`, "\"记录完成\\n\"", "writeTo 只调用写入协议；最后读取缓冲区并显示换行，能确认真实写出的内容。", "给 writeTo 传入 os.Stdout，添加 os 导入并删除不再使用的缓冲区和 bytes 导入。", "调用函数会直接输出记录完成一行；不必改变 writeTo 的参数类型或函数体。"),
      micro("用函数类型实现单方法接口", "参数声明为接口时，实际传入的值只需提供约定的方法。为命名的函数类型定义方法后，简单的函数也能提供可替换的行为。", "type RateFunc func(int) int；为命名函数类型定义行为方法，将普通函数转换为 RateFunc。", String.raw`package main

import "fmt"

type Rate interface{ Cost(int) int }
type RateFunc func(int) int

func (f RateFunc) Cost(units int) int {
    return f(units)
}

func preview(rate Rate) int {
    return rate.Cost(4)
}

func main() {
    // 用简短的函数提供单价规则。
    perUnit := RateFunc(func(units int) int { return units * 3 })
    fmt.Println(preview(perUnit))
}`, "12", "RateFunc 拥有 Cost 方法，因此满足 Rate；preview 调用 Cost，方法再把参数交给函数值。", "传入固定收费的 RateFunc，令 func(int) int 的结果始终为 6。", "输出 6；preview 不需要知道收费细节。"),
    ],
  },
  "go-08": {
    practice: [
      ["把登记时的 step 改为 2，退出前设为 5。", "先打印正文 5，再打印登记时 2；保存的实参不会跟随 step 更新。"],
      ["在原示例中检查 WriteString 的写入长度，并在退出前用错误分支提前 return 做对照。", "正常路径长度等于写入内容字节数；成功打开文件后无论何种返回路径，登记的清理都继续执行。"],
    ],
    more: [
      micro("提前返回也会执行已经登记的 defer", "守卫条件可能让函数提前结束。若资源已经取得，应在检查取得成功后立即登记释放，让所有退出路径都经过清理。", "defer cleanup()；if 条件 { return }", String.raw`package main

import "fmt"

func handle(valid bool) {
    fmt.Println("打开临时会话")
    defer fmt.Println("关闭临时会话")
    if !valid {
        // 模拟数据不合格，提前结束
        fmt.Println("输入拒绝")
        return
    }
    fmt.Println("输入已保存")
}

func main() {
    handle(false)
}`, "打开临时会话\n输入拒绝\n关闭临时会话", "提前 return 只跳过保存；已登记的 defer 会在函数返回给 main 之前运行。", "执行 handle(true)，然后试验把 defer 移到 if 后面再执行 handle(false)。", "成功路径先保存再关闭；错误路径若根本未登记 defer 就不会关闭。"),
      micro("理解返回表达式和 defer 的先后", "用命名结果变量时，return 先将表达式写入结果变量，再执行 defer。延迟闭包看到的是已赋值的结果，甚至可以修改它。", "func f() (result int) { defer func(){ … }(); return 值 }", String.raw`package main

import "fmt"

func measured() (count int) {
    defer func() {
        // 这里读取的是 return 已写入的最终计数
        fmt.Println("离开函数前", count)
    }()
    count = 2
    return count + 3
}

func main() {
    fmt.Println("调用者", measured())
}`, "离开函数前 5\n调用者 5", "表达式 count+3 先求出 5，并写回命名返回量；随后才运行延迟闭包，最后调用者得到 5。", "将闭包中的打印改为 count++。", "最终只输出调用者 6；生产代码不宜无必要地改变返回量而隐藏执行顺序。"),
      micro("让循环中的资源每一轮都及时清理", "defer 属于所在函数，不属于循环的一轮。如果每轮都打开资源，在小函数里登记清理，避免等到整个循环结束。", "for { handle(item) }；在 handle 内 defer 清理", String.raw`package main

import "fmt"

func handle(label string) {
    fmt.Println("占用", label)
    defer fmt.Println("释放", label)
    // 用一条打印模拟处理这项资源
    fmt.Println("处理", label)
}

func main() {
    for _, label := range []string{"甲", "乙"} {
        handle(label)
    }
}`, "占用 甲\n处理 甲\n释放 甲\n占用 乙\n处理 乙\n释放 乙", "第一次调用结束就释放甲；循环重新调用才占用乙，两个资源不会累积在同一函数栈中。", "增加丙，然后将 handle 的函数体原样移到循环内比较。", "使用小函数时每项处理后立即释放；直接放在 main 循环中则最后按丙、乙、甲顺序释放。"),
      micro("获取资源失败时不注册清理", "打开或申请资源失败时，不一定有可调用的释放函数。先检查错误，只有成功获得资源后才登记清理。", "release, err := acquire(...)；if err != nil { return }；defer release()；错误分支提前返回；defer 只登记成功拿到的释放操作", String.raw`package main

import "fmt"

func reserve(available bool) (func(), error) {
    if !available {
        return nil, fmt.Errorf("没有可用名额")
    }
    return func() { fmt.Println("已释放名额") }, nil
}

func attempt(available bool) {
    release, err := reserve(available)
    if err != nil {
        fmt.Println(err)
        return
    }
    // 名额存在并且可以释放，才登记 defer
    defer release()
    fmt.Println("临时使用")
}

func main() {
    attempt(false)
    attempt(true)
}`, "没有可用名额\n临时使用\n已释放名额", "失败时 release 为 nil，函数提前返回；成功时登记能执行的释放操作，退出时只调用一次。", "添加第二次成功调用；作为错误实验，把 defer 语句放到检查 err 之前。", "正确版本各成功一次就释放一次；错误版最早的失败调用返回时尝试调用 nil 函数并 panic。"),
      micro("延迟闭包在执行时读取外部变量", "直接延迟调用会记住实参；没有实参的闭包则可以在真正执行时读取外层变量。用它记录函数退出前的状态。", "defer func() { fmt.Println(state) }()；调用末尾的 () 不能省略。", String.raw`package main

import "fmt"

func main() {
    state := "处理中"
    defer func() {
        fmt.Println(state) // 在回调执行时读取。
    }()
    state = "已完成"
}`, "已完成", "注册时只确定要运行的闭包。main 退出前执行闭包时，state 已变为已完成。", "改成 defer fmt.Println(state)，并保持最后的赋值。", "改版输出处理中，因为参数在登记时求值。"),
      micro("多次 defer 的执行顺序与登记相反", "后登记的延迟调用先运行。适合先取得外层资源、再取得内层资源的场合：退出时先释放依赖外层的内层资源。", "defer outerCleanup() 先登记，defer innerCleanup() 后登记；退出时先 innerCleanup。", String.raw`package main

import "fmt"

func main() {
    defer fmt.Println("关闭目录")
    defer fmt.Println("关闭目录里的文件")
    // 两个关闭动作都在正文完成后执行。
    fmt.Println("读取结束")
}`, "读取结束\n关闭目录里的文件\n关闭目录", "先打印正文。退出时取出最后登记的文件清理，随后才取出目录清理。", "在目录与文件之间再登记“关闭子目录”，观察关闭先后。", "关闭次序是文件、子目录、目录；正文仍是第一行。"),
    ],
  },
  "go-09": {
    practice: [
      ["修改工作例程任务，使它发送 9 的平方。", "主函数收到并打印 81；保持通过通道等待，不以 sleep 猜测完成时机。"],
      ["给原生产数据追加 4 再关闭通道。", "累加值依次为 2、7、11；只有读完并关闭才出现读取结束。"],
    ],
    more: [
      micro("有缓冲通道可以先排队再读取", "通道缓冲区有空位时，发送可立即将值入队；缓冲区满时，下一次发送仍需等待接收。", "make(chan T, 容量)；channel <- value；<-channel", String.raw`package main

import "fmt"

func main() {
    queue := make(chan int, 2)
    // 两次发送都不需要另启接收协程
    queue <- 4
    queue <- 7
    fmt.Println(<-queue)
    fmt.Println(<-queue)
}`, "4\n7", "先发送的值先被读到。两个值恰好占满容量，读取后才可以再从同一协程发送。", "将容量改为 1，移动第一次接收，让它发生在两次发送之间。", "仍输出 4 与 7；如果不移动接收，第二次发送会一直阻塞，示例报告死锁。"),
      micro("区分收到零值和关闭后的零值", "从已关闭的通道仍可取出先前缓冲的值；缓冲耗尽后，接收立即返回类型零值与 false。", "value, ok := <-channel；ok 表示这次确实收到值", String.raw`package main

import "fmt"

func main() {
    queue := make(chan int, 1)
    queue <- 0 // 这是实际传输的合法读数
    close(queue)
    first, hasFirst := <-queue
    last, hasLast := <-queue
    fmt.Println(first, hasFirst)
    fmt.Println(last, hasLast)
}`, "0 true\n0 false", "第一处的 0 来自真实发送，第二处是关闭并排空后自动返回的 int 零值。", "把发送值改为 6 并多接收一次。", "前两次变成 6 true 与 0 false；第三次仍立即返回 0 false。"),
      micro("用 select 和 default 做一次非阻塞检查", "select 发现接收操作不能立即完成时，可以选择执行 default，而不是等待。要做一次性快照时才用这种结构，不要空转轮询。", "select { case value := <-channel: …; default: … }；case 接收已就绪值；没有可执行的操作才走 default", String.raw`package main

import "fmt"

func main() {
    updates := make(chan string, 1)
    // 这里没有任何协程发送数据，立即走 default
    select {
    case value := <-updates:
        fmt.Println("更新", value)
    default:
        fmt.Println("暂无更新")
    }
}`, "暂无更新", "接收分支还未就绪时执行 default。关闭后接收立即就绪，若“关闭”和“收到空字符串”必须区分，应使用双返回值。", "在 select 前写 updates <- \"已就绪\"；第二版不发送而是 close(updates)，把接收改成双返回值。", "第一版输出更新 已就绪；第二版走接收分支，但收到空字符串且 ok 为 false。"),
      micro("等待多个协程完成后再使用结果", "WaitGroup 负责等待一组任务结束，任务各写入独立且已分配好的槽位时，可在 Wait 之后统一读取。", "wg.Add(n)；defer wg.Done()；wg.Wait()；先登记工作数；每项完成减一；等待计数归零", String.raw`package main

import (
    "fmt"
    "sync"
)

func main() {
    inputs := []int{2, 5, 8}
    output := make([]int, len(inputs))
    var wg sync.WaitGroup
    // 在启动工作前登记数量，各工作只写自己的槽位
    wg.Add(len(inputs))
    for i, value := range inputs {
        go func(index, number int) {
            defer wg.Done()
            output[index] = number * 2
        }(i, value)
    }
    wg.Wait()
    fmt.Println(output)
}`, "[4 10 16]", "完成顺序不保证相同，但顺序由输出槽位固定；Wait 后再统一读，避免同时读写。", "把 inputs 改成 []int{3, 1, 9, 7}，乘数改成 3。", "稳定打印 [9 3 27 21]；不要改成多个协程共同 append 同一切片。"),
      micro("为工作函数限制通道的读写方向", "函数只负责生产时，用只能发送的参数；只负责消费时，用只能接收的参数。同一个双向通道可以传给这两类函数。", "chan<- T 只发送；<-chan T 只接收；chan T 可双向使用", String.raw`package main

import "fmt"

func send(out chan<- int) {
    out <- 8
}

func receive(in <-chan int) int {
    return <-in
}

func main() {
    // 双向通道可传入方向更窄的参数
    queue := make(chan int, 1)
    send(queue)
    fmt.Println(receive(queue))
}`, "8", "缓冲区先存下一个值；发送端函数只能向其写入，接收函数只能读取。限定由编译器检查。", "把值改为 12；再尝试在 receive 中加入 in <- 4。", "正常版打印 12；接收函数尝试写入单向通道时编译失败。"),
      micro("用超时信号结束等待，而不是猜测任务多久", "对未必有结果的通道，可以同时等待工作结果和计时器。任一可执行分支被选中就有明确后续行为；如果两者同时就绪，不保证优先选择某一路。", "select { case result := <-results: …; case <-timer.C: … }；time.NewTimer 创建到期信号。", String.raw`package main

import (
    "fmt"
    "time"
)

func main() {
    results := make(chan int)
    // 没有生产者，只有计时器能解除等待。
    timer := time.NewTimer(5 * time.Millisecond)
    defer timer.Stop()
    select {
    case value := <-results:
        fmt.Println("收到", value)
    case <-timer.C:
        fmt.Println("等待超时")
    }
}`, "等待超时", "results 没有发送者。timer 到期后第二个 case 可执行，程序不会无限等待结果。", "在单独的对照里改为缓冲通道并先入队 7；移除计时器分支，验证已就绪的接收路径。", "原版显示等待超时；独立接收版显示收到 7。真正并发下还需考虑停止未完成的工作任务。"),
    ],
  },
  "go-10": {
    practice: [
      ["为原 clamp 增加 0 和 7 两行，分别期望 0 和 7。", "边界与中间值的新旧结果均为 true；把 7 的期望写为 8 时仅该行变 false。"],
      ["先保持 canStart 的 > 号并观察 4；再将条件改为 >= 4，新增输入 0、预期 false。", "修正前仅 4 的结果不匹配；修正后所有用例匹配，不打印失败报告。"],
    ],
    more: [
      micro("用名称和具体字段记录失败用例", "业务测试经常有相同值但不同意图。为测试用例命名，并打印输入、预期和实际值，比只输出真假更易复现问题。", "[]struct { name string; input int; want int }{…}；每行列出用例名、输入和预期结果", String.raw`package main

import "fmt"

func stored(count int) int {
    if count < 0 {
        return 0
    }
    return count
}

func main() {
    cases := []struct {
        name  string
        input int
        want  int
    }{
        {"负值归零", -2, 0},
        {"保留有货", 5, 5},
    }
    // 每个用例保留业务目的与可复现参数
    for _, tc := range cases {
        got := stored(tc.input)
        fmt.Printf("%s：输入 %d，得到 %d，预期 %d\n", tc.name, tc.input, got, tc.want)
    }
}`, "负值归零：输入 -2，得到 0，预期 0\n保留有货：输入 5，得到 5，预期 5", "表格集中定义输入和预期。打印例名与数值能说明是哪种业务情况出了问题。", "新增“空库存”输入 0、期望 0；仅在 got != tc.want 时输出失败。", "修订版没有失败行；把 stored 的负值返回改为 1，仅打印负值归零的失败。"),
      micro("测试切片内容时明确 nil 空切片约定", "某些场合只关心元素序列，此时 nil 和空切片是等价的；若接口区分“未提供”和“空列表”，检查应更严格。", "slices.Equal(a, b) 比较元素序列；a == nil 检查是否 nil", String.raw`package main

import (
    "fmt"
    "slices"
)

func main() {
    var omitted []int
    provided := []int{}
    // 分别检验元素规则和是否明确提供
    fmt.Println(slices.Equal(omitted, provided))
    fmt.Println(omitted == nil, provided == nil)
}`, "true\ntrue false", "两份切片都没有元素，所以 Equal 返回 true；nil 检查仍可区分两种状态。slices 属于 Go 1.21 起的标准库。", "将 provided 改成 []int{0}，再比较 []int{1, 2} 与 []int{2, 1}。", "两个元素序列比较均返回 false：真实的 0 不是缺少元素；Equal 也要求顺序相同。"),
      micro("用稳定错误值断言错误路径", "预期调用因特定业务规则失败时，测试用 errors.Is 检查错误身份；不要依赖可能随上下文变化的中文报错句子。", "errors.Is(gotErr, expected)；成功路径检查 gotErr == nil", String.raw`package main

import (
    "errors"
    "fmt"
)

var errNegative = errors.New("数量为负")

func validate(count int) error {
    if count < 0 {
        return fmt.Errorf("登记失败：%w", errNegative)
    }
    return nil
}

func main() {
    // 验证坏输入的错误类别和正常边界
    fmt.Println(errors.Is(validate(-1), errNegative))
    fmt.Println(validate(0) == nil)
}`, "true\ntrue", "错误包装提供更多上下文但不改变类别；0 恰好是合法边界。", "把规则改成不允许零，条件改成 count <= 0。把错误变量和消息更新为“数量必须为正”。", "负数仍匹配指定错误；0 的成功断言变成 false，增加 1 则成功。"),
      micro("把在线示例转成本地可重复运行的测试", "直接运行程序会调用 main；本地 go test 会寻找测试文件中的 Test 函数。给每个测试保留明确输入和预期，通过 t.Errorf 报告不匹配。", "本地将本例另存为 stock_test.go，执行 go test stock_test.go；在线可直接运行 main", String.raw`package main

import (
    "fmt"
    "testing"
)

func capStock(amount int) int {
    if amount > 7 {
        return 7
    }
    return amount
}

func TestCapStock(t *testing.T) {
    // 超出上限时，仍只保留七件
    if got := capStock(8); got != 7 {
        t.Errorf("输入 8：实际 %d，预期 7", got)
    }
}

func main() {
    fmt.Println(capStock(8))
}`, "7", "在线运行入口打印 7；本地作为单独的 *_test.go 文件运行时，Go 执行 TestCapStock，不调用 main，成功时显示 ok 与耗时。", "在本地给 TestCapStock 加恰好等于上限的用例 7；再故意让 capStock 不截断 8，运行 go test。", "正确版通过；故意破坏后测试报告输入 8：实际 8，预期 7，退出状态为非零。"),
      micro("用子测试名筛选一条边界用例", "标准库 testing 允许在测试中用 t.Run 给用例命名。网页仍只运行普通入口；本地建测试文件才能运行真正的子测试。", "t.Run(name, func(t *testing.T) { … })；本地可用 go test main_test.go -run '^TestIsFull/at_limit$' -v。", String.raw`package main

import (
    "fmt"
    "testing"
)

func isFull(count, limit int) bool {
    return count >= limit
}

// 在本地保存为 main_test.go 时，go test 识别 TestIsFull。
func TestIsFull(t *testing.T) {
    t.Run("at_limit", func(t *testing.T) {
        if !isFull(4, 4) {
            t.Fatal("数量达到上限时应视为已满")
        }
    })
}

func main() {
    // 在线运行只核对业务函数，不会执行上面的测试入口。
    fmt.Println(isFull(4, 4))
}`, "true", "普通运行调用 isFull。使用 go test 才会打印 TestIsFull/at_limit，断言失败时可从名字直达场景。", "在本地把代码保存为 main_test.go，并把 >= 改成 >；分别运行在线版本和列出的测试命令。", "普通入口显示 false；go test 的 TestIsFull/at_limit 单独失败，提示达到上限应判满。"),
    ],
  },
};
