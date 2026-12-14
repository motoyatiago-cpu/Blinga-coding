import { section, type LessonTeaching } from "./types";

export const goTeaching: LessonTeaching = {
  "go-01": [
    section(
      "从 main 入口开始执行",
      "可执行 Go 程序从 main 包中的 main 函数开始。将程序入口与普通函数区分，可以理解为什么只定义一个函数不会使它自动运行。",
      "package main 声明可执行程序的包；import \"fmt\" 导入格式化标准库；func main() 后的花括号包含程序入口语句。",
      `package main

import "fmt"

func main() {
	// 两条语句按写出顺序执行
	fmt.Println("观测站已启动")
	fmt.Println("记录数", 3)
}`,
      "观测站已启动\n记录数 3",
      "启动时进入 main，第一次 Println 打印状态并换行，第二次将字符串与整数用空格分隔，结束时再次换行。只写 main 的声明不会凭空产生输出。",
      "错误：导入 fmt 却写 println 来打印，fmt 没有被使用，编译器会报告未使用导入。正确：使用 fmt.Println，或删除不需要的 import。",
      "命令行工具通常在 main 里读取输入、组织任务并明确输出状态。",
    ),
    section(
      "格式化输出与本地编译运行",
      "显示给人看的文字和给程序比较的文本都要保持格式稳定。Printf 通过占位符固定参数的位置和表现，区别于自动分隔的 Println。",
      "fmt.Printf(\"%s:%d\\\\n\", 文本, 整数) 中 %s 对应字符串，%d 对应十进制整数；Printf 不会自动换行。go run main.go 编译后执行；go build main.go 只生成可执行文件。",
      `package main

import "fmt"

func main() {
	// 格式字符串决定标点、参数位置与换行
	fmt.Printf("%s:%02d\\n", "站点", 7)
	fmt.Println("检查结束")
}`,
      "站点:07\n检查结束",
      "%s 插入「站点」，%02d 把整数 7 以至少两位输出，不足用 0 补齐。格式字符串里的换行让「检查结束」另起一行。",
      "错误：把只运行 go build 当成执行程序并期待看到两行输出。正确：用 go run，或在构建成功后运行生成的可执行文件。",
      "在本地与在线运行对比结果时，可用固定格式显示设备编号、步骤号或记录数。",
    ),
  ],
  "go-02": [
    section(
      "var 的零值",
      "Go 为未显式初始化的变量提供其类型的零值。计数从 0 开始，布尔标志从 false 开始，不需要先写一条赋值语句。",
      "var 名称 类型；没有初始值时，int 的零值是 0，bool 的零值是 false。",
      `package main

import "fmt"

func main() {
	// 未初始化时，计数为零，就绪标志为假
	var count int
	var ready bool
	fmt.Println(count, ready)
}`,
      "0 false",
      "Println 依次读取 count 和 ready。它们分别持有类型定义的零值；这与从外部系统查询到的数据不是一回事。",
      "错误：把零值当成已登记的业务结果。正确：需要区分未登记与已登记为零时，另用布尔值等状态表示是否登记。",
      "统计器、状态开关和空字符串用零值便可表达尚未处理，但业务中仍要区分「没有值」和「真实的零」。",
    ),
    section(
      "整数除法只取整份",
      "整数除法的商向零截断。它适合算整份数量，不适合直接算平均值。",
      "a / b 在 a、b 同为 int 时得到整数商；b 不能为 0。",
      `package main

import "fmt"

func main() {
	total, count := 7, 2
	// 这里只有整数除法，结果没有小数部分
	fmt.Println(total / count)
}`,
      "3",
      "7 除以 2 能分出 3 个整份。若总量为 -7，商为 -3：截断方向是向零，不是统一向下取整。",
      "错误：期待 7 / 2 在两个整数操作数下输出 3.5。正确：需要小数时用下文示例的浮点除法；分母来自用户输入时先排除零。",
      "计算还能发放多少个整包时用整数商；剩余零散数量可再单独用余数计算。",
    ),
  ],
  "go-03": [
    section(
      "条件分支与独立边界",
      "if 根据布尔条件选择执行路径。两个阈值都可能为真时，应先处理更窄范围，或明确写出互斥条件。",
      "if 条件 { ... } else if 条件 { ... } else { ... }；条件必须是 bool，不需要圆括号，分支体必须有花括号。",
      `package main

import "fmt"

func main() {
	// 刚好达到高档门槛也要进入高档
	count := 8
	if count >= 8 {
		fmt.Println("批量处理")
	} else if count > 0 {
		fmt.Println("逐条处理")
	} else {
		fmt.Println("没有数据")
	}
}`,
      "批量处理",
      "8 同时满足 count >= 8 与 count > 0；第一个分支已经命中，因此后面两个分支被跳过。若 count 为 7，就进入逐条处理。",
      "错误：先检查 count > 0，使批量分支永远无法处理正数。正确：先写更窄的阈值，专门用 0、1、7、8 进行验证。",
      "根据数据数量决定跳过、逐条处理或分批处理。",
    ),
    section(
      "range 遍历与累加",
      "range 包办切片下标的推进，每轮提供索引和值，适合需要按当前顺序读取元素时。累加器应放在循环外以保留之前的结果。",
      "for index, value := range values { ... }；索引从 0 开始；只需元素值时写 for _, value := range values。",
      `package main

import "fmt"

func main() {
	// 记录各箱件数以及至今累计
	counts := []int{3, 1, 4}
	total := 0
	for i, count := range counts {
		total += count
		fmt.Println(i+1, total)
	}
}`,
      "1 3\n2 4\n3 8",
      "range 给出索引 0、1、2 和对应的 3、1、4。显示编号时用 i+1，累计从 0 依次变成 3、4、8。",
      "错误：写 for count := range counts 就以为 count 是件数；只有一个变量时拿到的是索引。正确：读值写 for _, count := range counts。",
      "用来记录多次采集的累计量或按原顺序给结果编上人类习惯的编号。",
    ),
    section(
      "switch 匹配与默认分支",
      "同一状态字段需要匹配若干个固定值时，switch 可以代替一长串等值判断。Go 默认不会自动进入下一分支，通常无需 break。",
      "switch 表达式 { case 值1, 值2: ...; default: ... }；逗号列出归到同一处理的多个候选值。",
      `package main

import "fmt"

func main() {
	// 检查已知的几个状态以及默认兜底
	for _, state := range []string{"排队", "处理中", "完成", "未知"} {
		switch state {
		case "排队", "处理中":
			fmt.Println("等待结果")
		case "完成":
			fmt.Println("可以查看")
		default:
			fmt.Println("核对状态")
		}
	}
}`,
      "等待结果\n等待结果\n可以查看\n核对状态",
      "前两个值匹配同一 case，完成进第二个分支，未知进入 default；任一正常分支结束就离开本次 switch，不会顺着执行下一项。",
      "错误：在每种状态之后写 fallthrough 以为它能继续比较。正确：不写 fallthrough；它会直接执行下一个 case 的语句而不是重新匹配。",
      "按订单状态或任务阶段分别决定可用动作，同时处理未知状态。",
    ),
  ],
  "go-04": [
    section(
      "切片的长度、容量与追加",
      "切片以连续区间描述底层数组的一部分。长度决定可访问元素，容量决定从起点起还可沿用多少存储；追加可能改变返回切片的底层数组。",
      "make([]T, 长度, 容量) 创建切片；len(s)、cap(s) 分别读长度、容量；s = append(s, x) 保存追加后的结果。",
      `package main

import "fmt"

func main() {
	// 先预留位置，再真正追加两项
	rows := make([]int, 0, 3)
	rows = append(rows, 5, 7)
	fmt.Println(rows, len(rows), cap(rows))
	fmt.Println(rows[1])
}`,
      "[5 7] 2 3\n7",
      "初始长度 0、容量 3；追加两项后长度 2，尚未超过容量，cap 仍为 3。索引 1 对应 7，但索引 2 仍然不合法。",
      "错误：把容量 3 当成当前已有 3 个元素，就在追加前访问 rows[0]。正确：只能访问小于 len(rows) 的下标；预留存储不等于已有元素。",
      "已知大致会处理多少行时，先预留容量，再按实际收到的记录逐条追加。",
    ),
    section(
      "子切片共享后备数组",
      "a[start:end] 只重新描述同一数组的一段，不会复制。通过新视图改动元素时，共享这一段的切片能看到改动。",
      "s[:end] 创建从下标 0 到 end 之前的视图；view[i] = value 更新共享元素。",
      `package main

import "fmt"

func main() {
	// 子切片和原切片观察的是同一份元素
	raw := []int{2, 4, 6}
	view := raw[:2]
	view[0] = 9
	fmt.Println(raw)
	fmt.Println(view)
}`,
      "[9 4 6]\n[9 4]",
      "view[0] 与 raw[0] 是同一位置。写入 9 后，两者都读到 9；raw 的第三个位置没有包含在 view 中。",
      "错误：把 raw[:2] 当成独立快照。正确：只读预览可以借用切片，确实需要独立版本时单独复制。",
      "对大数组做短区间预览时无需复制；写入前必须了解其他消费者是否也在看这份数据。",
    ),
    section(
      "map 查找、真实零与缺失键",
      "映射以键查找值；缺失键读取的是值类型零值。用第二个布尔返回值区分「没有登记」和「登记为零」，避免误判。",
      "make(map[K]V) 创建可写 map；m[key] = value 存值；value, ok := m[key] 中 ok 表示键是否存在。",
      `package main

import "fmt"

func main() {
	// 东门实际登记为零，西门没有登记
	counts := make(map[string]int)
	counts["东门"] = 0
	for _, gate := range []string{"东门", "西门"} {
		number, found := counts[gate]
		fmt.Println(number, found)
	}
}`,
      "0 true\n0 false",
      "东门存在，number 为 0 且 found 为 true；西门缺失，number 同样为 0，但 found 为 false。",
      "错误：用 counts[gate] == 0 判断不存在，误伤登记为零的键；给零值 nil map 直接写键则会 panic。正确：使用 found，初始化 map 后再写入。",
      "接口区分某个地点尚未上报和已经上报但数量为零。",
    ),
    section(
      "先对 map 的键排序，再输出",
      "map 的遍历顺序不保证稳定。将键存进切片并排序，就能在输出时按明确的规则读取 map。",
      "for key := range counts 收集键；sort.Strings(keys) 排序，然后逐键读取对应值。",
      `package main

import (
	"fmt"
	"sort"
)

func main() {
	// 数据已经统计好，只演示如何稳定输出
	counts := map[string]int{"B": 2, "A": 1}
	keys := make([]string, 0, len(counts))
	for line := range counts {
		keys = append(keys, line)
	}
	sort.Strings(keys)
	for _, line := range keys {
		fmt.Println(line, counts[line])
	}
}`,
      "A 1\nB 2",
      "收集到的键次序可不同，但 sort.Strings 后必为 A、B。第二次遍历的是已排序的切片，不是 map。",
      "错误：直接 fmt.Println 多行 map range 的结果并假设它和插入顺序一致。正确：明确排序规则或沿单独保存的键列表输出。",
      "日志聚合、设备编号计数和生成可做差异比较的报表。",
    ),
  ],
  "go-05": [
    section(
      "多返回值、error 与空输入",
      "函数可同时返回结果和错误。调用方必须先看 error，再使用结果；否则默认数值可能被误认成一个有效结果。",
      "func 名称(参数 类型) (结果类型, error)；return 值, nil 表示成功；return 零值, errors.New(\"原因\") 表示失败。",
      `package main

import (
	"errors"
	"fmt"
)

func firstValue(values []int) (int, error) {
	// 先验证边界，再访问索引零
	if len(values) == 0 {
		return 0, errors.New("没有读数")
	}
	return values[0], nil
}

func main() {
	for _, values := range [][]int{{0, 7}, {}} {
		value, err := firstValue(values)
		if err != nil {
			fmt.Println(err)
			continue
		}
		fmt.Println("首项", value)
	}
}`,
      "首项 0\n没有读数",
      "第一次有两项，首项正好为 0，err 为 nil，因此打印有效的零。空切片没有首项；函数返回 0 和错误，调用方打印错误并跳过数值。",
      "错误：value, _ := firstValue(values) 丢掉错误，无法区分空输入和有效零。正确：检查 err != nil，并采用明确的失败处理。",
      "解析一条记录、查询库存或读取首个匹配时，单独返回失败原因。",
    ),
    section(
      "错误链与添加上下文",
      "底层错误描述失败类别，调用方可以添加业务上下文。把原错误包装成错误链，既保留读得懂的信息，也允许程序精确识别原因。",
      "fmt.Errorf(\"说明：%w\", err) 包装错误并保留原错误；errors.Is(err, target) 判断链里是否包含目标错误。每次 errors.New 即使文本相同也是新的错误值。",
      `package main

import (
	"errors"
	"fmt"
)

var errNoSample = errors.New("没有样本")

func inspect(count int) error {
	if count == 0 {
		return fmt.Errorf("东门检查失败：%w", errNoSample)
	}
	return nil
}

func main() {
	// 同时显示上下文和可程序化判断的原因
	err := inspect(0)
	fmt.Println(err)
	fmt.Println(errors.Is(err, errNoSample))
}`,
      "东门检查失败：没有样本\ntrue",
      "inspect 包装了 errNoSample，打印得到具体的地点和原因。errors.Is 沿包装关系查找到原来的目标值，返回 true。",
      "错误：把 %w 改为 %v 后仍期待 errors.Is 能查到底层错误；%v 只插入文本。正确：需要保留错误关系时用 %w，不用字符串内容作为业务判定。",
      "上层可根据底层错误决定提醒重试还是取消，同时令日志保留请求和处理步骤。",
    ),
  ],
  "go-06": [
    section(
      "结构体字段、复合字面量与零值",
      "结构体把一条记录的多个字段组合起来。使用具名字段初始化更清楚，也能让没有赋值的字段保留合理零值。",
      "type 名称 struct { 字段 类型 }；名称{字段: 值} 构造结构体；记录.字段 读写成员，名称{} 让所有字段进入零值。",
      `package main

import "fmt"

type Progress struct {
	Station string
	Done    int
}

func main() {
	// 指定站点名，计数从零开始
	s := Progress{Station: "东门"}
	fmt.Println(s.Station, s.Done)
	s.Done = 5
	fmt.Println(s.Done)
}`,
      "东门 0\n5",
      "具名初始化只设置 Station，整数 Done 默认为 0；随后用点号定位 Done 并赋 5，Station 不变。",
      "错误：用 Progress{Done: \"5\"} 试图把文本直接赋给 int 字段。正确：为每个字段使用匹配的类型，外部文本先转换并检查错误。",
      "适合把一个项目的标识、完成数和其他进度字段收进同一条记录。",
    ),
    section(
      "值接收者计算一个新值",
      "值接收者收到结构体值的副本。在方法中改变副本的整数字段，不会修改调用者的字段。",
      "func (c Counter) Next() int 使用值接收者 c；用返回值将计算的结果交给调用者。",
      `package main

import "fmt"

type Counter struct {
	Count int
}

func (c Counter) Next() int {
	// 修改当前方法收到的值副本
	c.Count++
	return c.Count
}

func main() {
	c := Counter{Count: 2}
	fmt.Println(c.Next(), c.Count)
}`,
      "3 2",
      "Next 中的 Count 增为 3，所以返回 3。main 中的 Count 仍为 2，因为这里只改了值副本。复制结构体不代表其切片字段的后备数组也被复制。",
      "错误：忽略 c.Next() 的返回值，又期待原计数增长。正确：按需接收结果，或用下文的指针接收者改原对象。",
      "显示「如果再来一份会是多少」的预览数字，不修改账面数量。",
    ),
  ],
  "go-07": [
    section(
      "用方法集合实现接口",
      "接口描述调用者需要的行为，不要求类型显式声明实现。只要某种类型的方法集合满足签名，调用者就能通过接口使用它。",
      "type 名称 interface { 方法名(参数) 返回类型 }；var 变量 接口 = 具体值。方法的参数和返回类型必须匹配。",
      `package main

import "fmt"

type Labeler interface {
	Label() string
}

type Station struct{ Name string }

func (s Station) Label() string {
	return "站点：" + s.Name
}

func printLabel(item Labeler) {
	fmt.Println(item.Label())
}

func main() {
	// 调用者只要求 Label，不耦合 Station 的字段
	printLabel(Station{Name: "东门"})
}`,
      "站点：东门",
      "Station 的值方法 Label 无参数并返回 string，满足接口；printLabel 只看到 Labeler 所承诺的方法，而不会直接读取 Station.Name。",
      "错误：把实现写成 Label() int，期望 Go 自动把整数转换成字符串匹配接口。正确：方法签名完全匹配，在方法内部做所需转换。",
      "用相同显示逻辑处理站点、告警或任务，让各类型自己组织标签内容。",
    ),
    section(
      "接口字段与组合替换",
      "组合的目标是明确哪些对象一起协作；接口字段允许选择另一个实现，而不需要复制使用过程。这样依赖由组装者提供，行为边界更清楚。",
      "type Panel struct { Source Labeler } 保存接口值；p.Source.Label() 委托给具体实现。字段可接收任何实现了 Labeler 的值。",
      `package main

import "fmt"

type Labeler interface{ Label() string }
type Title string

func (t Title) Label() string { return string(t) }

type Total struct{ Count int }

func (t Total) Label() string {
	return fmt.Sprintf("共 %d 条", t.Count)
}

type Panel struct{ Source Labeler }

func (p Panel) Show() {
	fmt.Println(p.Source.Label())
}

func main() {
	// 同一面板可以更换内容来源
	Panel{Source: Title("入库记录")}.Show()
	Panel{Source: Total{Count: 6}}.Show()
}`,
      "入库记录\n共 6 条",
      "Title 和 Total 各自实现 Label。两个 Panel 同样调用 Show，但底层 Source 的具体值不同，因此分别打印标题和统计。",
      "错误：在 Labeler 里列出与展示无关的众多方法，使简单类型无法满足接口。正确：接口只保留消费者真正会调用的方法。",
      "让展示或导出模块可替换真实数据与测试数据，而不用改面板流程。",
    ),
    section(
      "指针方法与接口中的 nil",
      "接口值同时保存动态类型与动态值。装入一个有具体类型的 nil 指针后，接口不等于 nil；这不代表指针可以安全解引用。",
      "只在 *T 上定义的方法进入 *T 的方法集合，但不进入 T 的方法集合。var p *T 得到 nil 指针；var i Interface = p 会保留 *T 类型。",
      `package main

import "fmt"

type Marker interface{ Mark() }

type Item struct{ Done bool }

func (item *Item) Mark() { item.Done = true }

func main() {
	// 这里只比较状态，不对空指针执行方法
	var missing *Item
	var fromPointer Marker = missing
	var notSet Marker
	fmt.Println(missing == nil)
	fmt.Println(fromPointer == nil)
	fmt.Println(notSet == nil)
}`,
      "true\nfalse\ntrue",
      "missing 是 nil 指针；fromPointer 记录了动态类型 *Item，所以不等于空接口。notSet 既没有动态类型也没有动态值，因此等于 nil。",
      "错误：期望 if fromPointer != nil 就能保证安全调用 Mark，函数体会解引用 nil。正确：构建接口值前检查具体指针；表示缺失就返回真正的 nil 接口。",
      "错误结果、可选服务和资源对象经常通过接口返回，不能把带类型的空指针当成成功对象。",
    ),
  ],
  "go-08": [
    section(
      "defer 的普通实参在登记时求值",
      "defer 推迟执行调用，却不推迟计算传给该调用的实参。想保留起始编号时，可直接把当时的值作为实参。",
      "defer 函数(参数) 先求值并保存实参，包围它的函数将退出时才执行调用。",
      `package main

import "fmt"

func process() {
	step := 1
	// 先把当时的 step 固定为普通调用参数
	defer fmt.Println("登记时", step)
	step = 3
	fmt.Println("正文", step)
}

func main() {
	process()
}`,
      "正文 3\n登记时 1",
      "登记 defer 时 step 为 1；参数已经保存。即使正文把 step 改为 3，退出时延迟调用仍打印 1。",
      "错误：用 defer fmt.Println(step) 期待输出最终的 step。正确：这个写法保存的是登记时的值；需要输出最终值时用下文的闭包。",
      "一个资源变量之后会被重新赋值，用实参捕获先取得的资源编号来对照日志。",
    ),
    section(
      "拿到资源后登记释放",
      "只有成功打开的资源才应安排清理。把资源的获取与释放放在相邻位置，较容易看出提前 return 是否也会清理。",
      "file, err := os.CreateTemp(目录, 前缀) 创建临时文件；先检查 err，再 defer 删除和关闭。defer 逆序，故先登记移除、后登记关闭。",
      `package main

import (
	"fmt"
	"os"
)

func checkStorage() {
	// 使用临时文件试写，不覆盖任何已有文件
	file, err := os.CreateTemp("", "blinga-sample-")
	if err != nil {
		fmt.Println("创建文件失败")
		return
	}
	defer os.Remove(file.Name())
	defer file.Close()

	_, err = file.WriteString("样本")
	if err != nil {
		fmt.Println("写入失败")
		return
	}
	fmt.Println("试写完成")
}

func main() {
	checkStorage()
}`,
      "试写完成",
      "正常环境下创建临时文件，登记删除，再登记关闭。写入成功时打印完成；函数返回（包括写入失败提前退出）都会先关闭再尝试删除。",
      "错误：创建失败也调用 file.Close，或在循环里累积大量 defer 到整个函数末尾。正确：先确认创建成功；批量处理时把单个文件放到独立函数，让每轮结束就释放。生产代码应按需求处理 Close 或 Remove 的错误。",
      "试写导出内容、生成缓存或处理临时中间产物时，确保正常和错误路径都不遗留资源。",
    ),
  ],
  "go-09": [
    section(
      "goroutine 启动与 channel 同步接收",
      "goroutine 让函数可以并发运行，但主函数不会自动等待它结束。接收无缓冲通道的值可以明确等到生产者提供数据，而不靠猜测时间。",
      "ch := make(chan T) 创建无缓冲通道；go 函数(ch) 并发启动；ch <- 值 发送，value := <-ch 接收。chan<- T 限定只能发送。",
      `package main

import "fmt"

func calculate(out chan<- int) {
	// 计算完后交给正在等待的接收方
	out <- 5 * 3
}

func main() {
	result := make(chan int)
	go calculate(result)
	amount := <-result
	fmt.Println(amount)
}`,
      "15",
      "主函数启动 calculate 后等待通道；calculate 送出 15，要等接收方配对才能完成发送。这次接收后已经获得所需结果，所以无需为了这一值关闭通道。",
      "错误：开启 goroutine 后直接返回 main，后台计算不一定完成；用 time.Sleep 等待也不可靠。正确：按本例接收结果，或使用明确的同步手段。",
      "后台执行独立计算，主流程在下一步需要结果时再同步接收。",
    ),
    section(
      "关闭通道并用 range 消费全部数据",
      "通道关闭表示发送方不再提供数据，不意味着已缓冲的数据被丢弃。接收端 range 会读取剩余值，并在通道已经关闭且没有剩余值时结束。",
      "for value := range ch { ... } 持续接收；close(ch) 声明结束，通常由唯一发送者执行；关闭已经关闭的通道或向已关闭通道发送会 panic。",
      `package main

import "fmt"

func sendCounts(out chan<- int) {
	// 通知接收方：两个值之后没有新的数据
	defer close(out)
	out <- 2
	out <- 5
}

func main() {
	in := make(chan int)
	go sendCounts(in)
	total := 0
	for value := range in {
		total += value
		fmt.Println(total)
	}
	fmt.Println("读取结束")
}`,
      "2\n7\n读取结束",
      "一个生产者按顺序发 2、5；消费者分别累计得到 2、7。发送函数返回前执行 close，使 range 在收完所有值后退出并打印结束。",
      "错误：忘记 close，消费者等第三项而永久阻塞；双向并发时由多个接收方重复 close 也不安全。正确：明确一个关闭责任方，并保证它已完成全部发送。",
      "批量解析或流水线任务可先处理已到达的结果，再由发送端发送完成信号。",
    ),
  ],
  "go-10": [
    section(
      "用数据表表达输入、期望与名称",
      "表驱动测试把要验证的案例写成一组记录，再由同一段循环执行，避免复制一堆检查。独立的案例名让失败信息可以直接指向某个边界。",
      "cases := []struct { name string; input int; want int }{ ... } 定义测试数据切片；range 每轮给出下标和值，_ 忽略下标，tc 记录本轮数据。调用 f(tc.input) 得到实际结果，再用 != 找出与 want 不符的情况。",
      `package main

import "fmt"

func limit(n int) int {
	if n < 0 {
		return 0
	}
	if n > 8 {
		return 8
	}
	return n
}

func main() {
	// 三行数据测试同一逻辑的不同分支
	cases := []struct {
		name  string
		input int
		want  int
	}{
		{"低于下界", -1, 0},
		{"刚好上界", 8, 8},
		{"高于上界", 9, 8},
	}
	for _, tc := range cases {
		got := limit(tc.input)
		fmt.Println(tc.name, got == tc.want)
	}
}`,
      "低于下界 true\n刚好上界 true\n高于上界 true",
      "输入 -1 走下界分支，8 直接返回，9 被截到 8。每项用自己的 want 核对，而不依赖上一个案例或共享的结果。",
      "错误：把所有期望都写为 8，这会误判 -1 的下界规则；期望值也不能直接调用被测函数算出。正确：从业务规则独立推出每项期望。",
      "验证配额、页码和库存上限时，加入恰好到边界、刚越界和空输入等用例。",
    ),
    section(
      "让失败信息定位到具体边界",
      "测试不是打印一串结果，而是先写出契约，再让程序告诉我们哪条契约被破坏。下面故意保留一个过于严格的比较，演示如何识别失败，不是正确实现。",
      "真实项目可在 *_test.go 文件声明 func Test名称(t *testing.T)，用 t.Errorf(\"…实际 %v，期望 %v\", got, want) 并运行 go test；下面是能在单文件运行器中执行的等价诊断示范。",
      `package main

import "fmt"

func canStart(count int) bool {
	// 故意遗漏“等于 4”，让边界案例报警
	return count > 4
}

func main() {
	cases := []struct {
		count int
		want  bool
	}{{3, false}, {4, true}, {5, true}}
	for _, tc := range cases {
		if got := canStart(tc.count); got != tc.want {
			fmt.Printf("输入 %d：实际 %t，期望 %t\\n", tc.count, got, tc.want)
		}
	}
}`,
      "输入 4：实际 false，期望 true",
      "3、5 的实际结果符合对应期望，不打印诊断；输入 4 本应启动，但 > 4 返回 false，所有可用于复现的量都出现在这一行。",
      "错误：只测试 3 和 5，遗漏 4；也不要改期望来让错误代码通过。正确：将规则修为 count >= 4，保留 4 的回归用例。",
      "部署前复现优惠、配额与容量等临界条件；失败消息应提供案例名、输入、实际和期望。",
    ),
  ],
};
