import { section, type LessonTeaching } from "./types";

export const pythonTeaching: LessonTeaching = {
  "python-01": [
    section(
      "脚本、交互式环境与标准输出",
      "脚本是按顺序保存的一组指令，由 Python 解释器执行。交互提示符会回显某些表达式的值，但脚本或在线运行不会；要把学习结果交给终端或判题器，须明确输出。",
      "print(表达式) 先计算括号内的值，再写入标准输出，默认追加换行。代码行开头的 # 表示注释，不会执行。",
      `# 裸表达式会计算，但脚本不会自动显示结果
4 + 5
print(4 + 5)
print("统计完成")`,
      "9\n统计完成",
      "第一行表达式算出 9，结果未被保存或输出；第二处相同计算作为 print 的实参，因此先出现 9。最后的字符串按原样写在下一行。",
      "错误：把交互式提示符 >>> 一起粘贴到脚本，或只写 4 + 5 就期待输出。正确：保留程序本身，并用 print 显示结果。",
      "把一份手工计算录入脚本，并把计算结果和处理状态分别输出，便于复核。",
    ),
    section(
      "sep 控制同一次输出中的间隔",
      "一条记录有多个字段时，print 默认在它们之间放一个空格。sep 可以把这个空格换成指定的文本。",
      "print(第一个值, 第二个值, sep='分隔符')：分隔符只会出现在两个值之间。",
      `# 把标签、数量和单位连成一行
print("样本数", 7, "份", sep="：")`,
      "样本数：7：份",
      "传入三个值，中间有两个空隙，因此出现两个冒号。7 会自动转换为可显示的文本。",
      "sep 不会删除末尾的换行，也不会在最后一个值后追加分隔符。",
      "显示日期或按约定分隔字段，不用手动把数字拼接成字符串。",
    ),
  ],
  "python-02": [
    section(
      "名称绑定、重新赋值与对象类型",
      "变量名让程序能重新找到一个值；类型属于当前绑定指向的对象。把一个名称改绑到新对象，不会让另一个名称自动改绑。",
      "名称 = 表达式 从右向左读：先求值，再绑定名称；type(对象).__name__ 可查看示例对象的类型名。",
      `# 两个名称先指向同一个整数，再单独改绑 current
current = 4
previous = current
current = "04"
print(previous, type(previous).__name__)
print(current, type(current).__name__)`,
      "4 int\n04 str",
      "previous 保留绑定到整数 4；把 current 改绑为文本 \"04\" 后，只有 current 的绑定变了，所以类型名一个是 int，一个是 str。",
      "错误：以为 current 改变后 previous 也会变。正确：把重新赋值理解成移动一个名称；容器原地修改是另一件事，后续在列表一节区分。",
      "需要同时显示原始订单号文本和转换后的数值时，可以给两种意义各起一个名称。",
    ),
    section(
      "用 int 把文本变成可计算的数量",
      "编号和数量都可以写成数字字符。编号需要保留前导零，数量则常常需要参加加减法。",
      "int(十进制文本) 返回整数，不会修改原字符串。",
      `# 编号保留前导零，数量另行计算
raw = "07"
amount = int(raw)
print(raw + "2")
print(amount + 2)`,
      "072\n9",
      "两个字符串的加号表示拼接，得到 072。整数 7 加上整数 2 才得到 9。",
      "raw + 2 会触发 TypeError，因为两边类型不匹配；int('7.5') 也不是有效的整数转换。",
      "从登记表读取带前导零的数字，同时保留原始记录供核对。",
    ),
  ],
  "python-03": [
    section(
      "用互斥分支表达边界规则",
      "条件链像按顺序检查的闸门：第一个真条件执行后，本组不再继续检查。这样同一个分数只落到一个分类。",
      "if 条件:、elif 条件: 和 else: 组成一组；冒号后缩进是分支体。>= 包含边界；优先检查范围更窄的条件。",
      `# 90 也满足 >= 60，因此先检查更严格的条件
score = 90
if score >= 90:
    category = "达标加星"
elif score >= 60:
    category = "达标"
else:
    category = "待复习"
print(category)`,
      "达标加星",
      "90 >= 90 为真，category 被赋为「达标加星」。后面的 elif 不执行，程序退出分支后打印一次。换成 60 命中第二个分支，换成 59 才命中 else。",
      "错误：先写 if score >= 60，再写 elif score >= 90，让 90 永远无法进入加星分支。正确：把高分规则提前。",
      "实现优惠分级、故障等级或权限规则时，先列出临界点，再按不重叠或由严到宽的顺序写分支。",
    ),
    section(
      "组合条件与短路保护",
      "多个条件可以表达一条规则。短路是指左边已经能决定结果时，不必执行右边；因此可先核对前提，再做可能失败的操作。",
      "A and B 要求两个条件都成立，A 为假时不求 B；A or B 只需一个成立，A 为真时不求 B；not 取反。",
      `# 先确认分母非零，再检查平均值
total = 8
count = 0
if count != 0 and total / count >= 2:
    print("达到目标")
else:
    print("暂不判断达标")`,
      "暂不判断达标",
      "count != 0 为假，and 不计算 total / count，因此不会因 0 除法中断。程序走 else，区分「还没有数据」和盲目计算。",
      "错误：把 total / count >= 2 放到 and 左侧，保护条件尚未检查就先除以零。正确：把 count != 0 放在前面。",
      "先检查文件存在、数据已加载或数量大于零，再进入依赖它们的判断。",
    ),
  ],
  "python-04": [
    section(
      "for 遍历范围与累加器",
      "已知要处理哪些元素时，用 for 让程序按次取出；累加器保存迭代之间的结果，避免写重复的计算。",
      "for 名称 in range(起点, 终点, 步长):；终点不包含在序列中。total += n 等价于这个整数例子中的 total = total + n。",
      `# 累加第 1 至第 3 站的编号
total = 0
for station in range(1, 4):
    total += station
    print(total)`,
      "1\n3\n6",
      "range(1, 4) 依次给出 1、2、3。total 从 0 变为 1，再变为 3、6；print 在循环内，因此显示每一次的累计，不会出现站点 4。",
      "错误：误写 range(1, 3) 期待包含 3，或把 total = 0 写进循环体。正确：终点用 4，累计值在循环外初始化。",
      "按指定区间统计每日签到数量，打印累加轨迹能快速定位从哪一天起计算偏差。",
    ),
    section(
      "while 按条件重复",
      "重复次数未知但能描述停止条件时，用 while。每轮先检查条件，再运行循环体；初始条件为假时循环一次也不执行。",
      "while 条件: 后跟缩进循环体；保证关键变量向停止条件推进，避免条件一直为真。",
      `# 每轮减去两格，直到库存为空
stock = 6
while stock > 0:
    stock -= 2
    print(stock)
print("处理完毕")`,
      "4\n2\n0\n处理完毕",
      "库存值在每轮进入时分别为 6、4、2。减至 0 后再检查 stock > 0，条件为假，循环结束后才输出状态。",
      "错误：只打印 stock 而不更新它，stock > 0 永远为真。正确：在每条继续执行的路径上都更新 stock，或提供明确的退出分支。",
      "某任务要等进度满足阈值才停止时，先确定是哪个动作让条件不断接近结束。",
    ),
    section(
      "continue 只跳过本轮",
      "某条记录无效时，可以略过它，继续查看后续数据。",
      "continue 放在循环体中；执行后不再运行本轮余下语句。",
      `# 0 表示未登记，后面的有效编号仍需处理
for item in [8, 0, 5]:
    if item == 0:
        continue
    print(item)`,
      "8\n5",
      "第二轮遇到 0，跳过 print；第三轮仍会读到 5。",
      "如果在 while 中把改变循环条件的语句放在 continue 后面，可能一直重复同一轮。",
      "过滤缺失记录时避免提前结束整批处理。",
    ),
  ],
  "python-05": [
    section(
      "参数、返回值与函数调用",
      "函数为一段可复用逻辑起名。参数把外部数据送入函数，返回值把结果交给调用者；打印只是显示，不会让后面的计算拿到目标数值。",
      "def 名称(参数1, 参数2): 定义函数；return 表达式 在计算值后立即结束本次调用。调用写成 名称(实参1, 实参2)。",
      `# 函数只负责计算，显示放在调用处
def remaining(target, finished):
    difference = target - finished
    return difference

todo = remaining(8, 3)
print(todo)
print(todo + 1)`,
      "5\n6",
      "调用把 target 绑定到 8、finished 绑定到 3，局部 difference 为 5。return 将 5 交回 todo，因此调用者还能继续做加法。",
      "错误：只在函数里 print(difference)，然后用调用结果做加法。正确：需要交给调用者使用就 return；缺少显式结果的函数返回 None。",
      "把订单剩余件数计算抽成函数，网页、报表和测试可各自决定怎么显示返回值。",
    ),
    section(
      "省略实参时的默认参数",
      "大多数调用只前进一步时，可以在定义函数时给步长一个默认值。调用者仍然可以传入其他值。",
      "def 函数名(必填参数, 可选参数=默认值):；只有省略该实参才使用默认值。",
      `# 调用者可省略步长
def next_stop(current, step=1):
    return current + step

print(next_stop(4))
print(next_stop(4, step=3))`,
      "5\n7",
      "第一次没有传 step，使用 1；第二次明确传入 3，这一次就按三站计算。",
      "传 0 不等于省略；不要用 step or 1 替代参数默认值。",
      "为翻页、计数等有常用幅度的操作提供简洁调用。",
    ),
  ],
  "python-06": [
    section(
      "用方括号创建有顺序的列表",
      "列表把多条记录放在一起，不要求每条记录都不同。需要保留到访次序时，重复项也有意义。",
      "用 [元素, 元素, …] 标记一个列表；[] 表示空列表。",
      `# 同一个入口可以被多次访问
visits = ["北门", "西门", "北门"]
print(visits)`,
      "['北门', '西门', '北门']",
      "方括号中的三个位置依次保存三条记录。第一个北门并不会因为最后又写了北门而被覆盖。",
      "漏写两个字符串之间的逗号会使相邻字符串字面量合并。",
      "保存排队记录或行程站点，保留先后次序和重复值。",
    ),
    section(
      "用正向索引读取单个元素",
      "编号从零开始，人的第几个和程序使用的下标相差一。",
      "列表[i] 取出一个元素；正向下标从 0 到 len(列表) - 1。",
      `levels = [12, 19, 23, 31]
# 第二次读数的下标是 1
print(levels[1])`,
      "19",
      "程序跳过第一项 12，取出下一项 19。只读取，不会从列表里移除它。",
      "用长度 4 作下标会触发 IndexError；长度不等于最后一个下标。",
      "按记录顺序查询第几次采样。",
    ),
    section(
      "append 在末尾增加一条记录",
      "当新记录逐条到达时，直接在原列表的末尾增加一项。",
      "列表.append(一项) 修改原列表并返回 None。",
      `route = ["甲站", "乙站"]
# 新到的记录排在已有记录之后
route.append("终点")
print(route)`,
      "['甲站', '乙站', '终点']",
      "原有两个位置不变，终点成为第三项。无需把调用结果再赋给 route。",
      "route = route.append('终点') 会把 route 改绑到 None。",
      "逐条保存新到的站点或操作记录。",
    ),
    section(
      "pop 删除指定位置并返回对应值",
      "按位置取走一项并交给下一步时，pop 能同时完成删除和取值。",
      "列表.pop(i) 删除下标 i 处的元素并返回它；省略 i 则取走末项。",
      `labels = ["待送", "需查", "待送", "已装"]
# 单独取出异常标签
item = labels.pop(1)
print(item)
print(labels)`,
      "需查\n['待送', '待送', '已装']",
      "下标 1 原来是需查；取走后，后面的两个标签依次向前补一个位置。",
      "不要对空列表调用 pop，也不要传越界下标，否则会触发 IndexError。",
      "在清单里挑出一条异常记录，保留其他记录供后续处理。",
    ),
    section(
      "for 逐个读取列表元素",
      "不需要位置时，可以直接遍历列表，循环变量每轮接收下一项。",
      "for 当前项 in 列表: 后面跟缩进的循环体。",
      `scores = [4, 1, 4, 2]
# 每一次达标都单独报告
for score in scores:
    if score >= 4:
        print(score)`,
      "4\n4",
      "循环四轮，第一项和第三项达到门槛。即使两个值相同，也分别执行一次打印。",
      "遍历时直接从原列表删除成员会使后续位置变化，可能漏掉相邻记录。",
      "按录入顺序输出每条达标成绩。",
    ),
    section(
      "列表推导式把筛选结果转换成新列表",
      "当每项的处理规则一样时，可以把遍历、筛选和转换写成一条产生新列表的表达式。",
      "[结果表达式 for 元素 in 序列 if 条件]，if 子句可省略。",
      `values = [2, 5, 7]
# 先判断是否达到起点，再把入选项翻倍
doubled = [value * 2 for value in values if value >= 5]
print(doubled)
print(values)`,
      "[10, 14]\n[2, 5, 7]",
      "条件作用在原值上，2 被排除，5 和 7 分别乘 2 后进入新列表。原列表没有就地变化。",
      "结果表达式虽写在前面，却只在该项通过筛选后才计算。",
      "从读数里筛出有效项，再统一换算单位。",
    ),
    section(
      "元组拆包让固定字段各有名字",
      "元组适合保存位置含义固定的若干字段。拆包按顺序把它们交给不同名称。",
      "名称一, 名称二 = 二元组；元组的元素位置不能直接重新赋值。",
      `# 每条记录依次是门名和人数
entry = ("东门", 9)
gate, count = entry
print(gate, count)`,
      "东门 9",
      "先创建含两项的元组，再把第一项绑定给 gate，第二项绑定给 count。",
      "普通拆包时名称数量必须与元素数量相同；多一个或少一个都可能触发 ValueError。",
      "读取固定格式的一行数据，避免在后续代码中反复记下标。",
    ),
    section(
      "set 把重复登记合并成唯一成员",
      "想知道有几个不同入口时，每个入口只应计一次。集合不保留重复项，也不承诺按加入顺序展示。",
      "set(可迭代对象) 建立集合；set() 是空集合。",
      `# 同一地点无论登记几次都只算一处
today = set(["东门", "北门", "东门"])
print(len(today))`,
      "2",
      "三个名称中东门重复，两处不同地点各占一个集合成员。只输出数量，不依赖集合遍历顺序。",
      "{} 表示空字典，不是空集合。",
      "统计去重后的访问人数、站点数或标签数。",
    ),
    section(
      "字典键值、缺失键与频次统计",
      "字典通过唯一键查找对应值，适合按名称统计而不是按索引访问。读取缺失键可以用 get 提供业务上有意义的默认值。",
      "{键: 值} 创建字典；counts[key] = n 写值；counts.get(key, 0) 在键缺失时返回 0（不会写入）；items() 遍历键值对。",
      `# 每一条登记都累加到对应门口
counts = {}
for gate in ["东门", "南门", "东门"]:
    counts[gate] = counts.get(gate, 0) + 1
for gate, count in counts.items():
    print(gate, count)
print(counts.get("西门", 0))`,
      "东门 2\n南门 1\n0",
      "东门第一次缺失，先按 0 加 1；南门也从 0 开始；第二次东门已有 1，加成 2。字典沿首次插入顺序遍历，最后查西门得到默认值 0。",
      "错误：对未创建的键直接执行 counts[gate] += 1，会发生 KeyError。正确：先 get(key, 0) 再累加；默认值应由数据含义决定。",
      "对日志的错误类型、标签或商品编码进行频次统计。",
    ),
  ],
  "python-07": [
    section(
      "构造对象、实例属性与状态更新",
      "类描述同类对象具备的数据和操作。每个实例保有自己的属性；调用方法时，Python 会把那个实例交给方法的第一个参数。",
      "class 类名: 定义类；__init__(self, ...) 初始化新实例；self.名称 读写当前实例的属性；实例.方法(...) 调用方法。",
      `# 两台计数器使用同一种规则，但计数各自保存
class Counter:
    def __init__(self, start):
        self.value = start

    def add_one(self):
        self.value += 1

left = Counter(2)
right = Counter(8)
left.add_one()
print(left.value, right.value)`,
      "3 8",
      "先创建 value 为 2、8 的两个实例。left.add_one() 中的 self 是 left，value 变成 3；right 不受影响。",
      "错误：只写 value += 1 而没写 self.value，就不能修改实例属性。正确：通过 self 访问当前对象的属性。",
      "多个设备、读者或订单采用共同逻辑时，每个对象维护独立状态。",
    ),
    section(
      "组合对象并由方法保护数据规则",
      "组合是一个对象通过属性持有另一个对象，而不是宣称两者是同一类。由方法来管理数据变化，可以集中处理不允许的操作。",
      "在 __init__ 中把依赖对象保存为 self.属性；通过 self.属性.方法(...) 调用。条件失败时用 return 提前退出。",
      `# 台账持有库存对象，扣减规则只写在库存中
class Stock:
    def __init__(self, units):
        self.units = units

    def take(self, quantity):
        if quantity <= 0 or quantity > self.units:
            return False
        self.units -= quantity
        return True

class Desk:
    def __init__(self, stock):
        self.stock = stock

    def checkout(self, quantity):
        return self.stock.take(quantity)

stock = Stock(3)
desk = Desk(stock)
print(desk.checkout(2), stock.units)
print(desk.checkout(2), stock.units)`,
      "True 1\nFalse 1",
      "Desk 不是一种库存，而是持有同一个 Stock 对象。第一次扣减 2，余额成 1；第二次同样想扣 2 被拒绝，余额保持 1。",
      "错误：在 Desk 里直接执行 stock.units -= quantity，忽略库存下限。正确：委托给 Stock.take，任何调用都走同一检查。",
      "用结算对象调用库存、日志、通知等部件，各部件负责自身规则。",
    ),
  ],
  "python-08": [
    section(
      "上下文管理器与文本编码",
      "打开文件占用系统资源；with 保证离开语句块时关闭文件。文本文件还需要约定编码，避免别的系统读到乱码。本例在临时目录里读写，不会动已有文件。",
      "with open(路径, \"w\" 或 \"r\", encoding=\"utf-8\") as file:；w 覆盖写入，r 读取，a 在末尾追加。write 写字符串，read 读文件剩余的全部内容。",
      `from pathlib import Path
from tempfile import TemporaryDirectory

# 创建只供本次程序使用的目录
with TemporaryDirectory() as folder:
    path = Path(folder) / "station.txt"
    with open(path, "w", encoding="utf-8") as writer:
        writer.write("东门 3")
    print(writer.closed)
    with open(path, "r", encoding="utf-8") as reader:
        print(reader.read())`,
      "True\n东门 3",
      "外层管理临时目录；内层写入 UTF-8 文本后自动关闭并刷新缓冲。writer.closed 为 True，再用同一编码读取，输出刚保存的字符。",
      "错误：对已有重要文件误用 \"w\"，它会先截断旧内容。正确：只需要读取时显式用 \"r\"；追加须用 \"a\"，重要文件先明确覆盖意图。",
      "安全保存中文日志或读回一份程序刚生成的统计结果。",
    ),
    section(
      "except 只捕获指定错误",
      "数字转换可能因输入格式不合法而失败。只处理预期错误，可以避免其他问题被误当作输入错误。",
      "try 中放可能失败的语句，except ValueError 处理非法数值格式。",
      `# 非数字文本无法转为十进制整数
try:
    print(int("缺失"))
except ValueError:
    print("数量格式错误")`,
      "数量格式错误",
      "int 抛出 ValueError，外面的 print 没有拿到参数；程序转到匹配的处理分支。",
      "不要用空的 except 吞掉所有异常，这会隐藏拼写错误等问题。",
      "将录入错误改成用户能看懂的提示。",
    ),
  ],
  "python-09": [
    section(
      "用 as 给模块起本地别名",
      "模块名很长或与现有名字冲突时，可以给它在当前文件里取一个别名。",
      "import 模块 as 别名，随后用 别名.成员 访问。",
      `# 在当前文件中用 maths 指向数学模块
import math as maths

print(maths.ceil(3.2))`,
      "4",
      "maths 指向 math 模块，ceil 取不小于输入的最小整数。",
      "只写 import math as maths 不会额外绑定名称 math。",
      "将同类函数放在统一的模块名前缀之后，容易辨认来源。",
    ),
    section(
      "主入口保护与可导入函数",
      "同一个文件可以在终端被执行，也可以被别的程序导入来使用函数。入口保护让自测、打印等仅在直接执行时运行，避免导入就产生副作用。",
      "if __name__ == \"__main__\": 判断当前模块是否作为程序入口执行；通常在下面只调用 main()，独立的定义留在上面。",
      `# 导入文件时仍能用 total，但不会自动打印
def total(unit_price, units):
    return unit_price * units

def main():
    print("总价", total(6, 3))

if __name__ == "__main__":
    main()`,
      "总价 18",
      "在线执行脚本时 __name__ 是 \"__main__\"，main 调用 total 得到 18 并打印。如果通过其他脚本导入这个文件，顶层函数仍会定义，但 if 条件不成立。",
      "错误：把读取输入或写文件直接放在模块顶层，导入测试时也会发生执行。正确：把操作放进 main 并用入口判断保护。",
      "让一份可以独立运行的价格计算脚本，也能被其他模块和单元测试安全地复用。",
    ),
  ],
  "python-10": [
    section(
      "用可复现的边界定位偏差",
      "调试先找能稳定触发问题的最小输入，再观察中间量；很多数量错误源于边界比较符号、舍入位置或漏掉了零值。",
      "把临界点之前、临界点、临界点之后分别作为输入；用 print(输入, 中间值) 观察分支，不需要先引入调试器。",
      `# 12 是免配送费的最低数量
for units in [11, 12, 13]:
    qualifies = units >= 12
    fee = 0 if qualifies else 3
    print(units, qualifies, fee)`,
      "11 False 3\n12 True 0\n13 True 0",
      "三次计算只更改 units：11 不达标，费用 3；12 正好达标，费用 0；13 仍达标。qualifies 也打印出来，能判断偏差是出在比较还是收费公式。",
      "错误：只用 100 验证免配送费，无法发现 >= 写成 >。正确：专门验证 11、12、13，并在确认后移除临时观测输出。",
      "库存不足、等级跃迁、活动起止时间等边界逻辑，都可用邻近测试值定位。",
    ),
    section(
      "把规则写成断言与回归样例",
      "测试用输入和可比较的期望结果表达一条行为约束。修复缺陷后保留曾经失败的输入，避免未来修改时重复出现同一问题。",
      "assert 条件, \"失败说明\" 在条件为假时触发 AssertionError。它用于开发检查而不是用户输入校验，因为优化运行可移除断言。",
      `# 校验边界输入，而不是依赖肉眼对比打印
def clamp_count(value):
    return max(0, min(value, 8))

assert clamp_count(-1) == 0, "下限必须为 0"
assert clamp_count(8) == 8, "正好达到上限时保持原值"
assert clamp_count(9) == 8, "超过上限时截到 8"
print("三个边界断言通过")`,
      "三个边界断言通过",
      "负数被 max 提升为 0，8 既未超上限也未低于下限，9 先被 min 限制为 8。三条断言都成功，程序才到最后的 print。",
      "错误：用 assert check_user_input(...) 当线上安全校验。正确：面向用户的非法输入用显式 if 或异常处理，assert 放在测试或内部不变量检查。",
      "把一次修复转化成自动检查，尤其适合不需要页面环境就能验证的纯计算函数。",
    ),
  ],
  "python-11": [
    section(
      "可迭代对象、迭代器与耗尽",
      "列表能反复创建新的遍历过程；迭代器则记录当前进度，每次向前取一项，耗尽后不会自动重来。",
      "iter(可迭代对象) 得到迭代器；next(迭代器, 默认值) 在耗尽时返回默认值；不传默认值会抛 StopIteration。",
      `# 同一批记录可以创建两次独立的遍历
stations = ["东门", "南门"]
cursor = iter(stations)
print(next(cursor))
print(next(cursor))
print(next(cursor, "已读完"))
print(next(iter(stations)))`,
      "东门\n南门\n已读完\n东门",
      "cursor 连续前进到东门、南门，然后进入耗尽状态，第三次得到指定默认值。最后 iter(stations) 创建了新的进度记录，因此从东门重新开始。",
      "错误：迭代完一个生成器后直接再次遍历它，期待重新产出所有数据。正确：重新调用生成器函数，或明确把结果保存下来。",
      "逐条读取大批日志时，消费者可以按需拉取，而不是先把全部数据存到另一个列表。",
    ),
    section(
      "用 yield 保留局部状态",
      "生成器函数描述一个逐项生产过程。调用生成器函数先建立对象，首次 next 才开始执行；yield 交出一个值并暂停，后续从暂停处恢复。",
      "def 函数(...): 在函数体内使用 yield 表达式；return 或执行到函数末尾结束迭代。for 会自动消化结束信号。",
      `# 每次只产生一个递减数量
def countdown(count):
    while count > 0:
        yield count
        count -= 1

numbers = countdown(3)
print(next(numbers))
for number in numbers:
    print(number)`,
      "3\n2\n1",
      "首次 next 到 yield，交出 3 并暂停；for 取下一项时才执行 count -= 1，接着产生 2、1，最后 count 为 0 后结束。",
      "错误：把 yield count 换成 return count，函数一开始就结束，且调用得到整数而不是迭代器。正确：逐项产出用 yield；只需要一个最终值用 return。",
      "对输入流水线做分批或逐条处理，既保留处理状态又不提前处理后面的项。",
    ),
  ],
  "python-12": [
    section(
      "loads 把 JSON 文本解码成 Python 值",
      "接收的数据通常是一串文本；必须先解析，才能按字段名读取内容。",
      "json.loads(文本) 解析 JSON 对象得到字典，true 和 false 分别转为 True 和 False。",
      `import json

# 引号内部是 JSON，不是 Python 字典字面量
raw = '{"site":"东门","active":true}'
config = json.loads(raw)
print(config["site"], config["active"])`,
      "东门 True",
      "解析器识别对象和字段，把小写 true 转为 Python 布尔值，再按两个键读取。",
      "JSON 字段名需要双引号；用 Python 的单引号写在 JSON 内部会导致解析失败。",
      "接收一份配置文本，读取站点名和启用状态。",
    ),
    section(
      "区分格式合法与业务字段合法",
      "JSON 解码成功只证明语法组成正确，不代表某个字段符合你的要求。布尔值与整数含义不同；Python 中 bool 又是 int 的子类，精确整数校验要格外注意。",
      "json.loads(...) 可抛 json.JSONDecodeError；如果要求刚好是整数类型，用 type(value) is int，并另查范围，例如 value >= 0。",
      `import json

# 只有非负整数才是合法库存，布尔值不算数量
for raw in ['{"count":4}', '{"count":false}', '{"count":-1}']:
    count = json.loads(raw)["count"]
    valid = type(count) is int and count >= 0
    print(valid)`,
      "True\nFalse\nFalse",
      "三个字符串都可正确解码。4 是非负整数；False 是 bool，被精确类型判断拒绝；-1 虽然是 int，但未达非负约束。",
      "错误：只用 isinstance(count, int) 排除错类型，False 也会被当成整数；错误 JSON 还需单独捕获 JSONDecodeError。正确：先解码，再按字段校验类型与范围。",
      "接口导入库存、配额或分页参数时，可明确区分「提交格式错误」和「字段值不符规则」。",
    ),
  ],
};
