import { micro, type FineLessons } from "./types";

export const pythonFine: FineLessons = {
  "python-01": {
    practice: [
      ["把裸表达式和 print 内的算式都改成 6 * 7，分别用脚本与交互环境执行。", "脚本只打印一次 42 和原有完成提示；交互环境输入裸表达式时也会显示 42。"],
      ["用一句 print 显示日期 2026-12-18，每个数字是一个参数。", "print(2026, 12, 18, sep='-') 只在年月日之间加短横线。"],
    ],
    more: [
      micro("end 决定下一次输出从哪里开始", "默认情况下，print 输出完会换行。想让两次输出接在一起时，可以指定第一条语句如何收尾。", "print(内容, end='结尾文本')：默认结尾是换行符 \\n。", `# 先显示进度，再接上最终状态
print("已读取", end=" → ")
print("已保存")`, "已读取 → 已保存", "箭头和两侧的空格都属于第一次输出的结尾；第二次输出从箭头之后开始，末尾恢复默认换行。", "删除第一句的 end 参数，运行一次，再把它改成 end=''。", "前一次分两行，后一次同一行紧挨着显示已读取已保存。"),
      micro("代码注释与引号里的井号", "引号外的 # 开始一条单行注释；在字符串中，它只是普通字符。", "# 说明文字；print('带#的文本')", `# 记录标签中的井号是实际数据
print("样本#4")  # 编号从 1 开始`, "样本#4", "解释器跳过两处注释中的文字，但保留括号内字符串里的井号。", "把字符串改为 '架位#B'，另加一行只包含注释的文字。", "只有一行架位#B；注释不会输出。"),
      micro("拼接值并控制小数位数", "在字符串前加 f 后，花括号里的值会先求值，再按格式放进字符串。", "f'{变量:.2f}' 保留两位小数", `temperature = 7.5
# 保留两位小数，便于对齐记录
print(f"冷藏温度：{temperature:.2f}")`, "冷藏温度：7.50", "冒号后的 .2f 是显示格式，不会把原浮点数变量转换成字符串。", "让温度改为 9.125，并把显示精度改成三位。", "打印冷藏温度：9.125。"),
      micro("一条字符串中写入换行", "转义符 \\n 表示一个真正的换行。原始字符串保留反斜杠，适合需要展示转义写法的场合。", "普通字符串中的 \\n；r 前缀保留反斜杠", String.raw`# 对照实际换行和原始写法
print("甲站\n乙站")
print(r"甲站\n乙站")`, "甲站\n乙站\n甲站\\n乙站", "第一次 print 的字符串本身含换行；第二次参数内部不换行。", "把第一个字符串也加 r 前缀。", "两行完全相同，均可看到反斜杠和字母 n。"),
      { ...micro("input 读到的是文本而不是数字", "input 读取一行文本并去掉末尾的换行，但保留其他字符和前导零。需要做算术时，再明确转换类型。", "text = input() 读取一行文本；int(text) 仅用于需要数值的场合", `# 在标准输入中提供一行 007
text = input()
print(type(text).__name__, text)
print(int(text) + 1)`, "str 007\n8", "input 将该行读成字符串，保留编号文字 007；int 将它解析成十进制整数 7，再加一。", "复制示例到在线实训，在标准输入中填 003，把最后一行改为 print(int(text) * 2)。", "第一行是 str 003，第二行是 6；若直接写 text * 2，则得到字符串 003003。"), stdin: "007\n" },
    ],
  },
  "python-02": {
    practice: [
      ["把 current 初始值改成 6，重新赋值改为 '06'。", "previous 仍输出 6 int，current 输出 06 str。"],
      ["把 raw 改成 '009'，观察两个结果。", "字符串仍保留零，输出 0092；整数加法输出 11。"],
    ],
    more: [
      micro("普通除法保留余下的部分", "计算平均值时，无法整分的部分仍要计入结果。即使两个操作数都是整数，普通除法也返回浮点数。", "总量 / 份数；除数不能为零。", `# 7 米布平分成两段
print(7 / 2)`, "3.5", "每段先分到 3 米，剩余 1 米继续平分，所以每段长 3.5 米。", "把总长度改成 8 米，查看输出的小数部分。", "输出 4.0，而不是整数 4。"),
      micro("整除只计算完整的组数", "只有装满才算一盒时，需要的是完整盒数。对非负整数整除，余下的部分不再计入盒数。", "总量 // 每组数量 向下取整，每组数量须大于零。", `# 每盒放两件，不足一盒先留下
print(7 // 2)`, "3", "普通除法得到 3.5；整除向下取到 3。对负数也向下取整，不能理解成一律去掉小数。", "将总量改成 1，每盒仍放两件。", "得到 0，表示连一盒都装不满。"),
      micro("用 bool 判断字符串是否为空", "字符串的真值只表示它是否非空，不会自动识别文本里的开关含义。", "bool(字符串) 将空字符串转换为 False，其余字符串转换为 True。", `# 即使写的是 False，它也有五个字符
print(bool(""))
print(bool("False"))`, "False\nTrue", "第一行没有任何字符。第二行的引号表明它是文本，不是布尔值 False。", "把两个输入分别换成 '0' 和一个空格，再试试 'False' == 'True'。", "两段文本都非空，前两次得到 True；比较开关文本时两者不同，得到 False。"),
      micro("先清理整数文本再验证", "数字字符不等于数字。可先去除首尾空白，再将符合本任务格式的 ASCII 数字转换成整数。", "text.strip()；text.isascii() and text.isdecimal()；int(text)；依次去掉首尾空白、检查格式、将文本转换成整数", `raw = " 024 "
# 这里的编号只接受非负十进制整数字符
number = raw.strip()
if number.isascii() and number.isdecimal():
    print(int(number))
else:
    print("格式错误")`, "24", "strip 去掉空格；ASCII 和十进制判断都通过；转换后前导零不占额外位数。", "分别输入 ' 030 ' 和 '3.0'。", "前者打印 30，后者打印格式错误；如果编号需要保留前导零就不应该转成整数。"),
      micro("负数整除与余数", "Python 整除向负无穷方向取整。把时间或位置分组时，不能假定负数商总是向零取整。", "a == (a // b) * b + a % b，且 b 不能为 0", `offset = -7
width = 2
# 用原始值检验商和余数的定义
blocks, extra = offset // width, offset % width
print(blocks, extra)
print(blocks * width + extra == offset)`, "-4 1\nTrue", "-7 / 2 是 -3.5；向下取整得到 -4，差 1 才还原 -7。", "改成 offset=-8，保留 width=2，再改成 -9。", "分别得到 -4 0、-5 1；还原检查均为 True。"),
      micro("用 None 表示缺少，而不是 0", "0 可以是合法数量。需要区分尚未登记与登记为零时，使用 None 表示缺少。", "value is None；不要用 if not value 混淆 0", `# 第一个站点缺少记录，第二个确实没有库存
for count in (None, 0, 3):
    if count is None:
        print("未登记")
    else:
        print(f"库存 {count}")`, "未登记\n库存 0\n库存 3", "is None 只检查 None；0 与 3 都会走打印数量的分支。", "把判断换成 if not count，对照原结果。", "0 被误报为未登记，说明真值判断不能替代缺失检查。"),
      micro("用整数分表示固定精度金额", "许多十进制小数不能用二进制浮点数精确表示。金额规则固定到分时，可以先用整数分计算，只在显示时拆成元和分。", "yuan = cents // 100；remainder = cents % 100；f'{remainder:02d}'；整除取元、取余得到分；02d 表示至少两位十进制数字", `amount = 10 + 20
# 只处理非负金额：先做整数加法，再按两位分数展示
print(0.1 + 0.2 == 0.3)
print(amount == 30)
print(f"{amount // 100}.{amount % 100:02d} 元")`, "False\nTrue\n0.30 元", "浮点数的计算和常量各有近似误差；整数 10+20 精确得到 30 分。% 100 得到不足一元的分数。", "将金额计算改为 125 + 80，整数比较改为与 205 比较。", "整数比较仍是 True，金额展示为 2.05 元，不是 2.5 元。"),
      micro("字符串下标与不可变性", "字符串是有顺序的文本。可以查看某个位置，但不能在原字符串里替换单个字符；修改时要创建新的字符串。", "s[0] 读取首字符；s[1:] 取其后的字符；+ 把两段字符串连接成新字符串。", `# 修正书架编号，仍保留最初的登记
code = "甲032"
corrected = "乙" + code[1:]
print(code[0], code[-1])
print(code, corrected)`, "甲 2\n甲032 乙032", "下标从 0 开始，-1 指最后一个字符。切片取出 032，与乙组成新编号，原编号不变。", "只把末尾的 2 换成 7，保留之前的字符。如何避开直接写 code[-1] = '7'？", "使用 code[:-1] + '7' 得到甲037。直接按下标赋值会引发 TypeError。"),
      micro("split 按分隔符拆出字段", "读入路线时，先按约定字符切开，得到一组可以逐一处理的站名。", "文本.split(分隔符) 返回字符串列表。", `# 竖线不是站名的一部分
route = "西门|操场|图书馆"
print(route.split("|"))`, "['西门', '操场', '图书馆']", "两根竖线划出三段；返回的是列表，方括号和引号是列表的显示形式。", "把路线改成“西门||图书馆”。中间一项会消失吗？", "不会。显式指定分隔符时，两个连续分隔符之间留下空字符串。"),
      micro("join 在字符串之间插入连接符", "把多项文字组合为一句话时，通常只在中间插入分隔符，首尾不需要。", "分隔符.join(字符串序列) 返回新字符串；成员必须都是字符串。", `# 将站点清单排成路线
stops = ["西门", "操场", "图书馆"]
print(" → ".join(stops))`, "西门 → 操场 → 图书馆", "每两个相邻站名之间放一个箭头，原列表没有被改动。", "将列表换成只有一站的 ['西门']。", "只有西门，没有箭头，因为没有相邻的两项。"),
    ],
  },
  "python-03": {
    practice: [
      ["分别以分数 59、60、89、90 跑原分支。", "依次是待复习、达标、达标、达标加星。"],
      ["用 total=8，分别设置 count=0、4、5。", "0 不除且不达标；4 平均值刚好 2，达标；5 的平均值低于 2，不达标。"],
    ],
    more: [
      micro("or 在第一项满足时停止查找", "多个来源可选其一时，or 返回首个真值；如果都不满足，则返回最后一项。它不保证返回布尔值。", "首选值 or 备用值；首选值为真时无需计算备用值。", `# 只有未填写昵称时才用默认称呼
nickname = ""
print(nickname or "新同学")`, "新同学", "空字符串的真值为假，程序继续取右侧文本。只含空格的昵称却不为空，需要提前清理。", "把昵称改成 '小许'，然后再试一个空格。", "前者显示小许；后者只显示空格，不会显示默认称呼。"),
      micro("not 把条件变为相反的判断", "有时只需要处理没有数据的情况。对一个判断取反，可以直接写出这条规则。", "not 表达式 产生布尔值；原来为假时得到 True。", `# 留空时提示必填
name = ""
if not name:
    print("请填写名字")`, "请填写名字", "空字符串为假，not 将其变成 True，缩进的提示就会执行。", "把 name 改为 '林'，再加一个 else 分支输出“已填写”。", "非空文本取反为 False，只出现已填写。"),
      micro("用链式比较表达左右边界", "为时间或数值分段时，可直接写左闭右开的区间，避免重复描述被检查的量。", "lower <= value < upper 相当于同时检查两个边界", `# 上午场包含 9 点，不包含 12 点
for hour in (8, 9, 11, 12):
    print(hour, 9 <= hour < 12)`, "8 False\n9 True\n11 True\n12 False", "左半检查是否到起点，右半检查是否还未到终点；有一半不满足便是 False。", "把开放区间改成 10 点到 12 点，且 12 点也允许。", "四个结果改为 False、False、True、True。"),
      micro("为混合条件加括号", "Python 先处理 and 后处理 or。如果所有访客都必须通过共同条件，用括号明确分组。", "基础条件 and (选项 A or 选项 B)", `open_now = False
has_ticket = False
is_staff = True
# 闭馆时，即使是工作人员也不能走访客通道
print(open_now and (has_ticket or is_staff))
print(open_now and has_ticket or is_staff)`, "False\nTrue", "带括号的版本以开放状态为总门槛；不带括号的版本把工作人员当成完全独立的通道。", "先改成开放，再把 has_ticket、is_staff 都设成 False。", "两个表达式都为 False；开启任一资格后两者都为 True。"),
      micro("区分多个独立判断和互斥判断", "多个 if 可以同时执行，elif 只在前面的条件失败时才继续。在分类和叠加奖励之间要选对结构。", "if A: …；if B: … 与 if A: … elif B: …", `points = 96
# 资格和奖励是两个可以同时成立的信号
if points >= 60:
    print("获得资格")
if points >= 90:
    print("获得奖励")`, "获得资格\n获得奖励", "两个判断读取同一个 points。第一条成立不会阻止第二条继续执行。", "把第二个 if 改为 elif，分别测试 96 分和 58 分。", "96 分只显示获得资格；58 分没有输出。"),
      micro("用 == 比内容，用 is 比对象身份", "需要判断值是否相等就用 ==。is 检查两边是不是同一个对象，适合检查 None，不适合比较普通数字或文本。", "left == right；left is right；left is None；== 检查内容；is 检查身份，常用于判断是否是 None", `left = [2, 4]
same_values = [2, 4]
same_object = left
# 两个分别创建的列表可以内容相同
print(left == same_values, left is same_values)
print(left == same_object, left is same_object)`, "True False\nTrue True", "第一对列表元素相同但独立创建；另一个名称和 left 指向同一列表。", "在打印前增加 same_values.append(8)，不改另外两个名称。", "第一行变为 False False，第二行仍是 True True。"),
    ],
  },
  "python-04": {
    practice: [
      ["改为累加第 2 站到第 5 站。", "用 range(2, 6)，每轮累加值依次为 2、5、9、14。"],
      ["库存改为 5，每轮扣除量保持 2，把条件设为 stock >= 2。", "实际扣除后的库存是 3、1；退出时不产生负库存。"],
      ["改成 [0, 7, 0, 5]，仍忽略 0。", "只打印 7、5；两个无效记录都没有输出。"],
    ],
    more: [
      micro("break 遇到终止条件就退出循环", "读到本批结束标记后，后面的记录属于下一批，不应继续处理。", "break 结束所在的最内层循环，接着运行循环之后的语句。", `# -1 是分批标记
for item in [8, 5, -1, 9]:
    if item == -1:
        break
    print(item)
print("本批结束")`, "8\n5\n本批结束", "-1 触发退出，9 没有进入循环体；未缩进的最后一条语句照常运行。", "再加入编号 0：用 [0, 7, -1, 5]，给 0 单独写 continue 规则。", "只输出 7 和本批结束；0 被跳过，5 则没有被访问。"),
      micro("逆向计数与步长", "range 的步长为负时递减，终点仍不包含。想包含目标值，就让终点比目标值更小。", "range(start, stop, step)，step 不能为 0", `# 每次减少 2，到 1 为止
print(list(range(5, 0, -2)))`, "[5, 3, 1]", "5、3、1 都比终点 0 大；继续减到 -1 已越过边界。", "从 8 开始用步长 -2，第一版不含 0，第二版含 0。", "第一版 [8, 6, 4, 2]，第二版 [8, 6, 4, 2, 0]。"),
      micro("为未命中的搜索使用 for–else", "for 自然跑完（包括无数据）才进入 else；一旦 break，else 被跳过。", "for item in items: … break … else: …，else 与 for 对齐", `# 查找借阅架是否含有目标编号
codes = [4, 7, 10]
for code in codes:
    if code == 7:
        print("已找到")
        break
else:
    print("未找到")`, "已找到", "匹配时 break 结束循环，因此不会误报未找到。", "先换成查找 9，再把 codes 改为空列表。", "两次都只打印未找到。"),
      micro("同时拿到序号和当前元素", "enumerate 让循环直接获得计数与元素，不需要手工同步一个索引。start 只改变标签数字，不改变访问顺序。", "for index, item in enumerate(items, start=1): …；start 指定编号起点；index 和 item 分别接收序号和值", `# 给展示列表从 1 开始编号
for index, room in enumerate(["东厅", "北厅"], start=1):
    print(index, room)`, "1 东厅\n2 北厅", "每轮得到一个二元组，解包后编号和内容分别使用。", "把 start 改为 10，并追加 '西厅'。", "第三行是 12 西厅，不会试图读取列表索引 12。"),
      micro("统计前检查空序列", "找到总量并不意味着一定能计算平均值。空序列的总量可记为零，但平均值在没有项目时缺少分母。", "if not items: …；非空时 total / len(items)", `# 对照非空数据和没有数据的分支
for scores in ([2, 6], []):
    total = 0
    for score in scores:
        total += score
    if not scores:
        print("尚无分数")
    else:
        print(f"平均分 {total / len(scores):.1f}")`, "平均分 4.0\n尚无分数", "空列表不进入累加循环，随后显示缺少数据；非空的 8 除以 2 才得到平均分。", "再加一个分数列表 [0]，比较它与空列表的输出。", "[0] 有一条真实记录，应输出平均分 0.0；[] 仍打印尚无分数。"),
    ],
  },
  "python-05": {
    practice: [
      ["调用 remaining(11, 5)，并在原返回值上加 2。", "原返回 6，计算得到 8；保留计算和显示分离。"],
      ["依次调用 next_stop(6) 和 next_stop(6, step=0)。", "先得到 7，再得到 6；显式传入的 0 被保留。"],
    ],
    more: [
      micro("同名形参只在本次调用中生效", "函数的参数是局部名称；即使外面有同名变量，传给函数的新值也不会自动改写外面的绑定。", "def 函数名(形参): 声明形参，调用时把实参绑定给本次调用的形参。", `step = 99

def show_step(step):
    # 这里读取本次调用接收的数值
    print(step)

show_step(3)
print(step)`, "3\n99", "函数体内的 step 绑定到 3，退出后读取的是外层的 99。", "在最后一句之前加一行 show_step(5)。", "输出顺序是 3、5、99；两次调用互不影响。"),
      micro("按名称传参与重排实参", "命名实参按参数名绑定。几个同类型参数容易写反时，可让调用本身说明每个值的职责。", "函数名(参数名=值)；同一参数不能重复提供", `def final_count(start, added):
    return start + added

# 有名称时实参可不按定义顺序书写
print(final_count(added=2, start=7))`, "9", "start 收到 7，added 收到 2；调用处的先后不改变绑定。", "把 added 改成 4，并在调用中重复写两次 added 做错误实验。", "正常版本打印 11；重复命名会导致 SyntaxError，去掉重复实参才能执行。"),
      micro("没有 return 时得到 None", "打印和返回不是同一个动作。不返回有用值的函数仍会返回 None，不能把其输出当成表达式结果。", "print 在屏幕显示；return 将值传回调用点", `def announce(count):
    # 只显示，不把 count 返回给调用者
    print(f"收到 {count} 条")

result = announce(2)
print(result is None)`, "收到 2 条\nTrue", "先执行函数内的打印，函数走到末尾得到 None，并赋给 result。", "在 announce 末尾添加 return count，并将最后一行改成 print(result + 1)。", "两行输出收到 2 条和 3；不能用只打印的版本直接加一。"),
      micro("用 None 避免共享可变默认值", "默认表达式在定义函数时求值一次。把列表直接作默认值，多个无参调用会共享它。", "def record(name, log=None): …；为 None 时创建新列表", `def record(name, log=None):
    if log is None:
        # 每次缺省调用创建独立的记录列表
        log = []
    log.append(name)
    return log

print(record("东厅"))
print(record("南厅"))`, "['东厅']\n['南厅']", "两次都没有传入 log，分别分配新列表；不同调用不会留下对方数据。", "传入同一个 shared=[]，分别登记 '东厅'、'南厅' 后打印 shared。", "输出 ['东厅', '南厅']，因为这次共享是由调用者明确要求的。"),
      micro("类型标注不是运行时校验", "冒号标记参数类型，箭头标记返回类型。Python 默认不检查调用值是否符合标注；来自外部的数据仍要主动校验。", "def name(value: int) -> int: …；type(value) is int 用于严格整数检查", `def double(value: int) -> int:
    # 故意不校验，观察运行时真实行为
    return value * 2

print(double(5))
print(double("5"))`, "10\n55", "参数是整数时做乘法；字符串乘以整数会重复文本，即使标注写成了 int 也不会拦截。", "在函数开头加上严格整数检查，不合格时 raise TypeError；给第二个调用增加捕获并输出自定义提示。", "合法调用仍打印 10；字符串调用不再返回 55，捕获后应显示自定义的类型错误提示。"),
      micro("收集数量不固定的位置实参", "已有两个数的加法函数不能接受第三个参数；如果调用者有时给一项、有时给多项，可以把它们统一收起来。", "def f(*values) 把多余的位置实参收进一个元组；调用时 f(*items) 则反过来拆开序列。", `# 每次送来的包裹数量不固定
def parcels(*counts):
    return sum(counts)

print(parcels(3, 2, 4))
print(parcels())
print(parcels(*[5, 1]))`, "9\n0\n6", "第一组相加得到 9；没有参数时 sum 对空元组返回 0；最后一组先拆成 5 和 1。", "把最后一次调用的列表改成 [4, 4]，并在最后追加一个位置实参 2。", "parcels(*[4, 4], 2) 是 10。若省掉星号，就会把列表本身当作一项，求和会报类型错误。"),
      micro("外层变量与函数内的重新绑定", "只读取外层名字时，解释器可以向外查找；在函数内给同名变量赋值时，一般会创建局部绑定。用参数和返回值明确表达变化更直观。", "在函数里先接收参数，再 return 更新值。函数外要保存结果时，应把它赋回对应名称。", `# 一次试算，一次正式保存
stock = 7
def ship(stock):
    return stock - 2

print(ship(stock), stock)
stock = ship(stock)
print(stock)`, "5 7\n5", "第一次调用只产生结果 5，没有改外层名称。第二次把返回值赋回 stock，下一行才读到 5。", "把每次发货数量改为 3，正式保存两次，最后打印库存。", "第一次试算不改变库存；两次保存后依次为 4、1。"),
    ],
  },
  "python-06": {
    practice: [
      ["在第二次北门之前插入东门的字面量，保留逗号。", "顺序应为北门、西门、东门、北门，仍有两个北门。"],
      ["读取这组数据的第一项和第四项。", "levels[0] 是 12，levels[3] 是 31。"],
      ["从空列表开始，分别追加甲站和乙站。", "两次 append 之后顺序为 ['甲站', '乙站']。"],
      ["用 pop() 取代 pop(1)，其余不变。", "得到已装，剩余列表为 ['待送', '需查', '待送']。"],
      ["把门槛改成 2，保留原始成绩顺序。", "三行依次为 4、4、2，不能自动排序。"],
      ["保留乘法，改为仅筛选原值大于 5 的项。", "得到 [14]；原列表仍有三个值。"],
      ["用 ('西门', 0) 替换记录，再把左右名称顺序互换进行对比。", "正常顺序打印西门 0；若写成 count, gate = entry，原打印语句将得到 0 西门。"],
      ["在原始列表末尾再加入一个北门和一个南门。", "不同地点总数为 3，重复的北门不会再加一。"],
      ["让登记列表最后再增加两个西门，查找西门和未登记的中门。", "西门频次为 2，中门使用缺省值 0；字典中只有已登记的门。"],
    ],
    more: [
      micro("普通切片按起止下标取出一段", "单个下标返回一个元素，切片则返回一个新的列表，即使只切到了一项。", "列表[开始:结束] 包含开始、不包含结束；可省略任意一端。", `levels = [12, 19, 23, 31]
# 第二次到第三次读数
print(levels[1:3])`, "[19, 23]", "开始位置 1 取到 19，下一项 23 也保留；到位置 3 就停止。", "分别试 levels[:2]、levels[2:] 和 levels[8:10]。", "得到 [12, 19]、[23, 31] 和 []；切片越过末尾不会像单个下标那样报错。"),
      micro("从其他序列创建独立的列表", "方括号可直接列出元素；list 可按原迭代顺序把已有对象的元素收集成新列表。空列表适合逐步积累记录。", "list(iterable)；records = []；list 接收可迭代对象；空方括号创建空列表", `source = (7, 2, 7)
# 从元组创建可修改列表，保留顺序和重复值
records = list(source)
records.append(4)
print(records)
print(source)`, "[7, 2, 7, 4]\n(7, 2, 7)", "list 先复制输入的元素顺序，append 再改变新容器；原元组不会添加第四项。", "把 source 改为 range(3)，并把追加值换成 9。", "新列表为 [0, 1, 2, 9]；原 range 表示 0 到 3 的半开范围。"),
      micro("len 统计总记录数", "要估计安排多少个位置，应数所有登记项，而不是只数不同姓名。", "len(列表) 返回元素数量。", `# 同名的人也各有一条记录
names = ["小林", "小满", "小林"]
print(len(names))`, "3", "三个元素各占一个位置，所以结果是 3，不是不同姓名的个数 2。", "给 names 赋一个空列表，重新运行。", "空列表没有元素，长度为 0。"),
      micro("count 统计某个值的出现次数", "想核对某位成员被登记几次，可以让列表逐项比较并累计相等项。", "列表.count(目标值) 返回非负整数，不改变列表。", `# 只统计与目标相等的姓名
names = ["小林", "小满", "小林"]
print(names.count("小林"))`, "2", "第一项和第三项等于小林，因此累计两次。", "将目标换成列表中没有的小舟。", "返回 0，不会抛出异常。"),
      micro("读取下标前检查范围", "列表长度是元素个数，而位置从零开始。请求不存在的位置会触发 IndexError，不能靠这个错误判断一份名单是否为空。", "当规则只接受非负下标时，先判断 0 <= i < len(items)。负索引虽有含义，但这里不接受。", `# 防止外部的负数被理解成从末尾取值
items = ["红", "蓝"]
for i in (0, 1, 2, -1):
    if 0 <= i < len(items):
        print(items[i])
    else:
        print("超出范围")`, "红\n蓝\n超出范围\n超出范围", "长度为 2，可用非负下标是 0 和 1。这里主动拒绝 -1，避免把错误输入误当成最后一项。", "只把 items 改为空列表。", "四次都显示“超出范围”，不会触发 IndexError。"),
      micro("把负索引换算为从末尾的位置", "下标 -1 指最后一项；下标 -2 指倒数第二项。长度为 n 时，有效负下标从 -n 到 -1。访问前需确保长度和下标相容。", "items[-k] 等价于 items[len(items)-k]（1 <= k <= len(items)）", `rooms = ["南", "北", "东"]
# 数字 2 表示从末尾向前数两位
offset = 2
if 1 <= offset <= len(rooms):
    print(rooms[-offset], rooms[len(rooms) - offset])
else:
    print("超出范围")`, "北 北", "长度为 3，所以负下标 -2 对应正下标 1；两种写法取到同一项。", "依次将 offset 改为 1、3、4。", "输出依次为东 东、南 南、超出范围。"),
      micro("切片步长控制抽样间隔", "每隔若干项读一次记录时，可以把间隔写成切片的第三个参数。", "列表[起点:终点:步长]；步长不能是 0。", `# 从首项起每隔两个位置取一项
levels = [10, 20, 30, 40, 50]
print(levels[::2])`, "[10, 30, 50]", "下标依次是 0、2、4。下一个下标 6 越过范围，切片结束。", "把起点改成 1，步长仍为 2。", "levels[1::2] 只取下标 1、3，得到 [20, 40]。"),
      micro("负步长切片生成倒序副本", "需要从近到远展示记录，又要保留原顺序时，可以生成倒序的新列表。", "列表[::-1] 从最后一项开始，每次向前一步。", `levels = [10, 20, 30]
# 修改倒序副本的首项
backward = levels[::-1]
backward[0] = 99
print(backward)
print(levels)`, "[99, 20, 10]\n[10, 20, 30]", "倒序副本起初为 [30, 20, 10]，替换副本首项不会改变原列表末项。", "不再替换首项，改用步长 -2。", "新列表为 [30, 10]，原列表顺序不变。"),
      micro("按索引改值不会改变列表长度", "列表可变意味着能给已存在的槽位换值。下标赋值只修改一项，不会插入其他项或改变位置。", "items[index] = new_value；需已有有效下标", `stations = ["北", "待确认", "东"]
# 替换中间的占位记录，不新增一格
stations[1] = "西"
print(stations, len(stations))`, "['北', '西', '东'] 3", "下标从 0 开始，第二个位置由待确认变成西，长度仍是 3。", "把下标换成 -1；再尝试下标 3。", "前者得到 ['北', '待确认', '西']；下标 3 不会自行扩展列表，会触发 IndexError。"),
      micro("insert 在给定位置前插入", "修正行程时原有站点还要保留，所以不能用下标赋值覆盖它。", "items.insert(i, value) 把 value 插到索引 i 前；insert(0, value) 插到开头。", `# 在第二站之前增加换乘站
route = ["东门", "书店"]
route.insert(1, "广场")
print(" → ".join(route))
print(len(route))`, "东门 → 广场 → 书店\n3", "书店原本在下标 1，插入后移动到 2；原有两项都没丢掉。", "把 insert 那行替换成 route[1] = '广场' 再比较。", "只剩“东门 → 广场”，长度为 2。替换不会保留原来的书店。"),
      micro("extend 把一批新元素依次放到末尾", "收到一批数据时，extend 逐项取出成员，追加到同一个列表。", "列表.extend(可迭代对象) 修改原列表，返回 None。", `# 把一批颜色作为两个新成员加入
items = ["红"]
items.extend(["蓝", "白"])
print(items)
print(len(items))`, "['红', '蓝', '白']\n3", "已有一项，再加入两项。若改成 append，整批列表会作为一个嵌套元素加入。", "把 extend 换成 append，保持参数不变。", "得到 ['红', ['蓝', '白']]；外层长度为 2。"),
      micro("成员查找与第一次出现的索引", "in 返回是否存在；index 返回相等元素的第一个位置。检查未知元素时不要直接调用 index。", "value in items；items.index(value[, start])；in 判断是否存在，index 查找第一个匹配位置，start 可选", `levels = [8, 6, 8, 2]
# 确认存在后再定位，避免未命中抛错
if 8 in levels:
    print(levels.index(8), levels.index(8, 1))
print(9 in levels)`, "0 2\nFalse", "第一次搜索从 0 开始；第二次从 1 开始跳过第一次出现的 8。", "将查找值改为 6，只保留 index(6, 2) 的查找。", "虽然 6 存在，但索引 2 以后没有它；index(6, 2) 会触发 ValueError，需要匹配检查范围。"),
      micro("remove 只删除首个匹配值", "按名称撤掉一项预约时即使存在同名记录，也可能只需删除第一次出现的那一项。", "items.remove(value) 找不到目标会抛出 ValueError；可在需要忽略缺失时先用 in 检查。", `# 撤销最早的一次同名预约
names = ["林", "吴", "林"]
for name in ("林", "周"):
    if name in names:
        names.remove(name)
print(names)`, "['吴', '林']", "第一个林被移除，第二个仍在；周不在列表，因而跳过删除。", "依次申请删除三个林。", "最终只剩 ['吴']；最后一次不会因目标不存在而报错。"),
      micro("del 批量删除一个区间", "已经处理完一批任务时，可以按一段连续下标删除，不必逐个删除和反复调整下标。", "del items[start:stop] 修改原列表，不返回被删项；区间包含 start，不包含 stop。", `# 删除已经打包的中间三件
boxes = [10, 11, 12, 13, 14]
del boxes[1:4]
print(boxes)`, "[10, 14]", "原下标 1、2、3 被删除，14 移到下标 1。直接读取 boxes[1:4] 则只会得到一个新列表。", "保留原数据，将删除语句换成 del boxes[:2]。", "得到 [12, 13, 14]，删除的是最前面两项。"),
      micro("用列表实现后进先出的撤销栈", "当业务要求先撤回最近的操作，可以向列表末尾登记，再取走末尾。临时动作与永久操作应分别处理。", "stack.append(action)；if stack: last = stack.pop()；append 在末端加入；非空时 pop 取走末项", `actions = []
actions.append("标记北门")
actions.append("标记东门")
# 只撤销最近加入的一项
if actions:
    print("撤销", actions.pop())
print("保留", actions)`, "撤销 标记东门\n保留 ['标记北门']", "两步操作按登记顺序储存。pop 没有参数时返回并删除末项，不会撤销更早的一步。", "添加第三步“标记南门”，随后尝试连续撤销四次，每次都先判断列表。", "依次撤销南门、东门、北门；第四次因列表已空而不调用 pop。"),
      micro("遍历时用新列表保留符合条件的元素", "循环过程中删除同一个列表的元素，会移动还未访问的位置。若需要过滤并保留顺序，用新列表积累结果更可靠。", "filtered = []；for item in items: if 条件: filtered.append(item)", `records = ["作废", "作废", "送达", "待核"]
filtered = []
# 原清单保持完整，另建有效记录
for record in records:
    if record != "作废":
        filtered.append(record)
print(filtered)
print(len(records))`, "['送达', '待核']\n4", "新列表只加入非作废条目，不会因为连续出现两个作废就跳过检查；原列表仍有四项。", "改为只保留“送达”，在原清单末尾再加一个“送达”。", "新清单保留两条送达，原列表长度为 5。"),
      micro("sorted 生成新排名", "需要按分数展示排名时，原始录入顺序也可能有用。sorted 返回排序后的新列表。", "sorted(序列, reverse=True) 按降序排列，省略 reverse 时默认升序。", `# 只预览排名，不改原始数据
scores = [9, 4, 7]
preview = sorted(scores, reverse=True)
print(preview)
print(scores)`, "[9, 7, 4]\n[9, 4, 7]", "排序结果绑定给 preview；scores 中 4 依旧排在 7 前面。", "去掉 reverse=True。", "预览列表变为 [4, 7, 9]，原列表不变。"),
      micro("sort 就地排列原列表", "如果不需要保留原始顺序，就可以直接调整列表中元素的位置。", "列表.sort() 原地升序排列；返回值是 None。", `# 排序后从原列表读取结果
scores = [9, 4, 7]
result = scores.sort()
print(scores)
print(result)`, "[4, 7, 9]\nNone", "被改动的是 scores；result 接到的是 None，不能把它当成新列表。", "改用 scores.sort(reverse=True)。", "列表变为 [9, 7, 4]；返回值仍是 None。"),
      micro("按字段稳定排序", "排序可以用 key 只提取需要比较的字段。键相等的项目保持输入时的相对顺序。", "items.sort(key=函数) 原地排序，返回 None", `rows = [("甲", 2), ("乙", 1), ("丙", 2)]

def priority(row):
    # 比较每条记录的第二列
    return row[1]

result = rows.sort(key=priority)
print(rows)
print(result is None)`, "[('乙', 1), ('甲', 2), ('丙', 2)]\nTrue", "乙因为优先级数字较小移到前面；甲和丙相等，甲仍先出现；sort 不返回新列表。", "调用 sort 时加 reverse=True，再验证两个优先级为 2 的元素顺序。", "记录顺序为甲、丙、乙；甲和丙仍维持原相对次序。"),
      micro("列表别名不是备份", "把一个列表赋给另一个名称并不会创建新列表。两个名称指向同一份可变数据。", "另一个名称 = 原列表；用 is 验证是否为同一对象。", `# 经由别名更新同一张表
work = ["早班"]
alias = work
alias.append("晚班")
print(work)
print(work is alias)`, "['早班', '晚班']\nTrue", "通过 alias 添加的晚班也能在 work 中看到，因为两者引用同一列表。", "改用 alias = ['晚班'] 替换追加操作。", "重新绑定不会更新 work，第一行是 ['早班']，第二行为 False。"),
      micro("copy 保留独立的外层清单", "保存当前清单后，后续对原清单的删改不应影响已经保存的外层列表。", "列表.copy() 返回浅复制的列表。", `# 保存排班快照，再取消一个班次
work = ["早班", "晚班"]
saved = work.copy()
work.pop()
print(saved)
print(work)`, "['早班', '晚班']\n['早班']", "原列表少了末项，副本仍有两个位置。若元素本身也是列表，内层对象仍会共享。", "把 work.copy() 改成 work。", "两行都输出 ['早班']，因为此时没有创建新列表。"),
      micro("clear 清空原列表", "清空工作队列时，如果其他名称也应看到空队列，应直接修改原列表。", "列表.clear() 删除原列表中的所有元素。", `# 清空后，原来的引用仍然有效
work = ["早班", "晚班"]
alias = work
work.clear()
print(alias)`, "[]", "clear 删除的是列表内容；alias 仍然指向这份已经清空的列表。", "用 work = [] 替换 work.clear()。", "alias 仍显示 ['早班', '晚班']，因为新建空列表后只改变了 work 的指向。"),
      micro("验证浅复制是否共享内层对象", "列表 copy 只复制外层槽位。如果某个槽位本身是列表，两份外层列表仍指向同一个内层对象。", "outer.copy()；[row.copy() for row in outer] 可复制再内一层", `records = [[1, 2], [3, 4]]
shallow = records.copy()
independent = [row.copy() for row in records]
# 直接修改内层列表的值
records[0][0] = 9
print(shallow)
print(independent)`, "[[9, 2], [3, 4]]\n[[1, 2], [3, 4]]", "浅复制各槽位仍装着原行；逐行 copy 则把这些行另外分配出来。", "改为 records[0] = [9, 2]，不再修改原行。", "两份复制都保持 [[1, 2], [3, 4]]；因为这次只替换了原列表的外层槽位。"),
      micro("单元素元组的逗号不可省略", "只写括号常常只是给表达式分组。需要建立只含一项的元组时，真正起作用的是逗号。", "(value,) 是单元素元组；(value) 仍是 value。只有一项时可以用 name, = row 拆包。", `# 保持一列记录的结构
text = ("周一")
row = ("周一",)
day, = row
print(type(text).__name__, type(row).__name__)
print(len(row), day)`, "str tuple\n1 周一", "普通括号没有改变字符串类型；加逗号后，整个“周一”成为元组里唯一的元素。", "把 row 换为 ('周一', '周二')，再调整等号左边的名称接收两项。", "原来的单项拆包会报 ValueError；改成 first, second = row 后可分别取得周一和周二。"),
      micro("元组拼接与重新绑定", "元组槽位不能原地修改，但可以拼接得到新的元组。变量重新绑定后不会改变其他变量仍指向的旧元组。", "result = old + (item,)；单元素元组需要逗号", `current = ("东站", "西站")
previous = current
# 创建新元组后重新绑定名称
current = current + ("南站",)
print(previous)
print(current)`, "('东站', '西站')\n('东站', '西站', '南站')", "previous 保留旧元组；current 在拼接后指向新元组。", "改为在当前元组起始位置加入 '北站'；对照尝试 current[0] = '北站'。", "正确拼接得到 ('北站', '东站', '西站')；原地赋值会触发 TypeError。"),
      micro("add 注册一个集合成员", "集合可以逐项添加成员；相等的值不会重复占位。", "集合.add(值) 原地更新集合。", `# 同一编号重复签到
present = set()
present.add(8)
present.add(8)
print(len(present))`, "1", "第一次新增 8；第二次已有相同编号，集合大小不变。", "把第二次签到改成 9。", "两个编号不同，集合大小为 2。"),
      micro("discard 忽略不存在的成员", "取消操作允许重复执行时，即使目标早已不在集合中，也不需要报错。", "集合.discard(值) 在目标存在时删除它。", `# 取消一个未登记的编号
present = {8}
present.discard(9)
print(8 in present)`, "True", "9 本来就不在集合里，其余编号不变。", "改为连续两次取消 8。", "打印 False；第二次调用不会抛出异常。"),
      micro("remove 要求目标在集合中", "移除一个应当存在的成员时，可以用 remove 及时发现状态不一致。", "集合.remove(值) 找不到目标时抛出 KeyError。", `# 从在场名单移除离开的同学
present = {8, 9}
present.remove(8)
print(sorted(present))`, "[9]", "移除 8 后只剩 9；sorted 让打印次序可预测。", "在删除前用 if 8 in present 检查，再把原名单改成 {9}。", "检查失败会跳过删除，输出仍是 [9]，不会出现 KeyError。"),
      micro("交集找到两批都有的成员", "筛选连续两天都签到的入口，要找同时属于两个集合的成员。", "集合一 & 集合二 得到交集。", `# 两天都登记的地点
today = {"东门", "北门"}
yesterday = {"东门", "南门"}
print(sorted(today & yesterday))`, "['东门']", "只有东门同时出现，交集不包含只登记过一天的地点。", "把今天的东门换成南门。", "交集变为 ['南门']。"),
      micro("差集找出新增成员", "比较两份名单时，只保留左侧有而右侧没有的部分，可以得到新增项。", "集合一 - 集合二 依赖左右次序。", `# 今天有、昨天没有的地点
today = {"东门", "北门"}
yesterday = {"东门", "南门"}
print(sorted(today - yesterday))`, "['北门']", "先从今天的名单出发，排除昨天已有的东门，剩下北门。", "把减号两侧的变量交换位置。", "结果为 ['南门']，表示昨天有而今天没有。"),
      micro("并集合并两批名单", "统计至少到过一次的人，两个集合共同的成员只保留一份。", "集合一 | 集合二 得到并集。", `# 汇总早晚签到编号
morning = {"A", "C"}
evening = {"B", "C"}
print(sorted(morning | evening))`, "['A', 'B', 'C']", "C 在早晚都有登记，但并集中只出现一次。", "把晚间名单换成空集合 set()。", "结果是 ['A', 'C']，早班名单完整保留。"),
      micro("对称差筛出只来过一场的人", "要联系缺席任意一场的人，应取只在两份名单之一出现的编号。", "集合一 ^ 集合二 取双方独有的成员。", `# 剔除两场都出现的编号
morning = {"A", "C"}
evening = {"B", "C"}
print(sorted(morning ^ evening))`, "['A', 'B']", "C 来过两场被排除；A 和 B 各来一场，都在结果中。", "把两场名单改成完全相同。", "结果为 []，因为没有只来一场的人。"),
      micro("in 在字典中默认查键", "数量为零不等于从未登记，先检查键是否存在可以区分二者。", "键 in 字典 判断键；值 in 字典.values() 才在值中查找。", `# 已经登记的零库存
counts = {"甲": 0, "乙": 3}
print("甲" in counts)
print(0 in counts)
print(0 in counts.values())`, "True\nFalse\nTrue", "甲是键，0 不是键，但 0 确实出现在值中。", "再加一个键为数字 0、值为 8 的条目。", "三个结果都变为 True；数字 0 现在既是键也是值。"),
      micro("get 只给缺失的键提供默认值", "如果只需要读取，get 可以在找不到键时给出备用结果，而不会自动登记新键。", "字典.get(键, 默认值) 省略默认值时，缺失键返回 None。", `# -1 在这份清单里特指未登记
counts = {"甲": 0}
print(counts.get("甲", -1))
print(counts.get("丙", -1))
print(len(counts))`, "0\n-1\n1", "甲的值虽然为零，却不是缺失；丙未登记，使用 -1，字典仍只有一项。", "去掉第二次调用中的默认值。", "第二行变成 None，首尾两行不变。"),
      micro("字典下标赋值：新增还是覆盖", "同一种赋值语句既能增加新键，也能替换已有键的值。", "字典[键] = 新值；键已存在时条目数不增加。", `# 登记新订单后修正旧订单
pending = {"A": 2}
pending["B"] = 1
pending["A"] = 3
print(pending)`, "{'A': 3, 'B': 1}", "B 首次加入，A 的旧值被替换。更新现有键不会把它移到末尾。", "将最后一次赋值改为给 C 赋值 3。", "现在有三个键，A 仍对应 2。"),
      micro("字典 pop 按键取走一项", "订单完成后，可以按订单编号移除记录，同时取回那一项的数量。", "字典.pop(键, 默认值) 删除并返回值；键不存在且未给默认值时会触发 KeyError。", `# 第二次取同一个订单时返回缺省值
pending = {"A": 3, "B": 1}
print(pending.pop("A"))
print(pending.pop("A", 0))
print(pending)`, "3\n0\n{'B': 1}", "第一次得到 3 并删除 A，第二次 A 不存在，改用 0，B 始终未动。", "第二次改为取 B。", "依次得到 3、1 和空字典 {}。"),
      micro("字典遍历时选择键或键值对", "直接遍历字典得到键。需要同时读取条目名称与内容时，用 items 返回的键值对并按两个变量解包。", "for key in data: …；for key, value in data.items(): …；直接遍历只读键；items 按键和值解包", `stock = {"北厅": 3, "东厅": 1}
# 依次展示键列表和名称、数量
print(list(stock))
for name, count in stock.items():
    print(name, count)`, "['北厅', '东厅']\n北厅 3\n东厅 1", "list(stock) 只收集名称；items 每次返回一个由键和值组成的二元组。", "让循环只显示数量大于 1 的条目，再新增西厅数量 2。", "出现北厅 3 和西厅 2 两条数量记录，不显示东厅 1；第一行仍列出全部三个键。"),
      micro("用可哈希元组作为复合字典键", "需要同时按两项检索时，可用元组装下两项。元组中的所有成员也必须可哈希：含有列表的元组仍不能用作字典键。", "mapping[(place, day)] = value；mapping.get((place, day), 0)；括号内两项共同组成键；缺键时给出缺省值 0", `counts = {("东厅", 1): 3, ("东厅", 2): 7}
# 地点与天数必须同时匹配
print(counts[("东厅", 2)])
print(counts.get(("北厅", 2), 0))`, "7\n0", "两个东厅记录具有不同的第二项，因此保留不同的字典键；北厅当日没有记录。", "添加 ('北厅', 2): 4；随后尝试让这个键的第二项变成列表 [2]。", "合法元组让第二行变成 4；元组内含列表时，建立字典就会触发 TypeError。"),
    ],
  },
  "python-07": {
    practice: [
      ["初始化 Counter(4) 和 Counter(10)，只对右边调用两次 add_one。", "两个对象分别计为 4、12，左侧实例未受影响。"],
      ["从 Stock(3) 连续请求 checkout(3) 与 checkout(1)。", "第一次成功余量 0，第二次失败且余量仍为 0。"],
    ],
    more: [
      micro("把方法交给实例调用", "函数写在类里，调用时由具体实例提供要操作的那份数据。可以把绑定好的方法存下来稍后调用。", "实例.方法 取得绑定方法；实例.方法() 才执行，实例自动作为 self 传入。", `class Bell:
    def ring(self):
        # 响铃时读取当前标签
        print(self.name)

bell = Bell()
bell.name = "上课"
later = bell.ring
bell.name = "下课"
later()`, "下课", "取得方法时没有执行打印；直到调用 later() 才从原对象取出更新后的 name。", "在修改 name 之前也调用一次 later()。", "依次打印上课、下课，说明保存的是方法而不是第一次调用结果。"),
      micro("区分类属性和实例覆盖", "类属性可提供共享默认值；给某个实例的同名属性赋值，会在该实例上遮盖类别默认值。", "Class.attribute；instance.attribute = 新值", `class Reader:
    state = "待归还"

left = Reader()
right = Reader()
# 单独改变一位读者的状态
left.state = "已归还"
print(left.state, right.state)
print(Reader.state)`, "已归还 待归还\n待归还", "right 没有自己的 state，读取 Reader.state；left 读取自己的值。", "在现有赋值后添加 Reader.state = '待续期'。", "left 仍为已归还，right 与 Reader.state 都为待续期。"),
      micro("覆盖方法并用 super 复用父类实现", "子类可以提供同名方法增加行为。super() 让覆盖方法调用父类提供的那一部分。", "class Child(Parent): …；super().method()；括号中写父类；super().method() 调用父类实现", `class Pass:
    def label(self):
        return "参观通行"

class DayPass(Pass):
    def label(self):
        # 保留通行类型，再加上有效期说明
        return super().label() + "（当天）"

print(Pass().label())
print(DayPass().label())`, "参观通行\n参观通行（当天）", "DayPass.label 先获取基础文字，再拼接后缀；父类自己的结果不变。", "将父类返回值改为 '学习通行'，把子类后缀改为 '（两天）'。", "两行分别为学习通行、学习通行（两天）。"),
      micro("使用只读计算属性", "如果某个值总能由其他字段计算，可以定义属性在读取时计算，避免两份状态不一致。", "@property 修饰无额外参数的方法；读取时不加括号", `class Shelf:
    def __init__(self, capacity):
        self.capacity = capacity
        self.used = 0

    @property
    def free(self):
        # 剩余空间由当前容量与占用量计算
        return self.capacity - self.used

shelf = Shelf(8)
print(shelf.free)
shelf.used = 3
print(shelf.free)`, "8\n5", "两次读取重新计算结果，不需要单独保存 free；没有 setter 时不能直接为 free 赋值。", "把使用量改为 8，然后试着写 shelf.free = 2。", "使用量为 8 时打印剩余 0；直接写 free 触发 AttributeError。"),
      micro("在初始化方法中为每个实例创建可变属性", "列表若定义在类上，所有没有覆盖该属性的实例都会读同一个列表。要让对象各自拥有记录，在 __init__ 内给 self 属性赋新列表。", "def __init__(self): self.entries = []；self 表示当前对象；每次初始化都创建新列表", `class Notebook:
    def __init__(self):
        # 每次创建对象时分配新的记录列表
        self.entries = []

left = Notebook()
right = Notebook()
left.entries.append("待检查")
print(left.entries)
print(right.entries)`, "['待检查']\n[]", "两个对象分别执行初始化，给出的列表互不共享；对左边追加不会影响右边。", "作为对比，把 entries = [] 移到类体，并移除 __init__。", "对比版本两行都会显示 ['待检查']；这是共享的类属性，不适合存放各自的笔记。"),
    ],
  },
  "python-08": {
    practice: [
      ["将写入内容改成“西门 12”，仍用 UTF-8 打开并在 with 外读取。", "先输出 True（写入文件已关闭），再输出西门 12。"],
      ["把文本替换成 ' 7 '。", "正常输出 7，不会再输出格式提示。"],
    ],
    more: [
      micro("else 只处理成功的读取", "成功时才需要执行的业务步骤可以放到 else，缩小受异常处理保护的范围。", "try 正常结束后进入 else；出现异常转入 except 时跳过 else。", `# 只有转换成功才能登记
try:
    quantity = int("12")
except ValueError:
    print("格式错误")
else:
    print("入库", quantity)`, "入库 12", "转换成功，else 可以安全使用 quantity。写在 else 里的错误不会被前面的 except 误判为转换问题。", "把输入换成 '3.5'。", "只打印格式错误，不会打印入库。"),
      micro("finally 收尾不依赖转换成功", "无论一次处理成功还是遇到异常，都需要为该条记录执行收尾步骤。", "finally 跟在 try 或 except 之后，离开该结构前执行。", `# 每轮都打印一条结束标记
for raw in ["12", "缺失"]:
    try:
        print(int(raw))
    except ValueError:
        print("格式错误")
    finally:
        print("本条结束")`, "12\n本条结束\n格式错误\n本条结束", "第一轮转换成功，第二轮捕获异常，两轮都执行 finally。它本身不会吞掉异常。", "把输入改为 [' 7 ', '-2', '3.5']。", "前两轮分别打印 7 与 -2，最后一轮格式错误，共有三行本条结束。"),
      micro("追加文本而不是覆盖原有内容", "打开已有文件时，w 会清空原内容，a 会追加到末尾；写多行时要明确添加换行符。", "path.open('a', encoding='utf-8')；text.splitlines()；a 表示追加；splitlines 按行分开而不保留换行符", String.raw`from pathlib import Path
from tempfile import TemporaryDirectory

# 使用临时文件，不影响已有日志
with TemporaryDirectory() as directory:
    path = Path(directory) / "visits.txt"
    path.write_text("周一\n", encoding="utf-8")
    with path.open("a", encoding="utf-8") as file:
        file.write("周二\n")
    for line in path.read_text(encoding="utf-8").splitlines():
        print(line)`, "周一\n周二", "write_text 先保存一行，a 模式接在末尾写第二行；splitlines 不保留行尾换行。", "把模式改为 'w' 再执行，对比原结果。", "w 版只打印周二，周一已经被覆盖。"),
      micro("逐行读取时只移除行结束符", "逐行遍历可以避免一下子读取整个文件。只想去掉换行时，不要把行首作为缩进或对齐的空格也去掉。", "for line in file: …；line.rstrip('\\r\\n')；for 逐条读取；rstrip 仅移除末尾指定的字符", String.raw`from io import StringIO

# 在内存里模拟有缩进的两行文本
with StringIO("标题\n  子项\n") as file:
    for line in file:
        content = line.rstrip("\r\n")
        print(f"[{content}]")`, "[标题]\n[  子项]", "输出方括号用于观察行首空格；rstrip 仅删除指定的回车和换行字符，不会删空格。", "把 rstrip 调用改为 line.strip()。", "第二行变成 [子项]，说明 strip 也删了原始缩进。"),
      micro("主动抛出异常验证业务范围", "输入能转换为整数，不等于它符合业务规则。可以在转换后主动拒绝包含负数量的记录。", "if 条件: raise ValueError('中文原因')", `def validate_count(raw):
    count = int(raw)
    if count < 0:
        # 转换成功也需要检查业务边界
        raise ValueError("数量不能为负")
    return count

for raw in ("0", "-2"):
    try:
        print(validate_count(raw))
    except ValueError as error:
        print(error)`, "0\n数量不能为负", "0 是合法整数，正常返回；-2 虽能转换却违反范围约束，因此转入 except。", "把业务范围改为 0 至 5（含），输入 '5' 与 '6'。", "5 正常返回；6 触发自定义的数量超限提示。"),
      micro("with 的清理在异常路径也会发生", "资源处理过程中发生错误时，上下文管理器仍负责退出。可在外层捕获能处理的异常，再检查资源是否正确关闭。", "try: with 资源 as handle: …；except 具体错误: …", `from io import StringIO

stream = StringIO("无效")
try:
    with stream as file:
        # 转换失败，模拟读文件过程中出错
        print(int(file.read()))
except ValueError:
    print("内容不是整数")
print(stream.closed)`, "内容不是整数\nTrue", "异常离开 with 时关闭内存流，再进入外层 except；closed 仍能反映关闭状态。", "将内容从“无效”改成 '12'，保留关闭检查。", "第一行输出 12，第二行仍是 True；这个版本不会进入 except。"),
    ],
  },
  "python-09": {
    practice: [
      ["改为向上取整 -3.2。", "输出 -3，向上指向数轴右侧。"],
      ["将演示的单价和件数改为 8、4；另用一个独立脚本 import 演示模块。", "直接运行打印总价 32；仅导入时不会执行保护块里的打印。"],
    ],
    more: [
      micro("单独导入函数并改名", "只需模块里的一个工具时，可以直接导入该函数，并通过别名避免与本地函数冲突。", "from 模块 import 函数 as 别名，此后直接调用别名。", `# 只取向下取整函数
from math import floor as floor_value

print(floor_value(3.2))`, "3", "floor_value 直接绑定到函数，调用时不需要 math 前缀。它求不大于输入的最大整数。", "对 -3.2 做同样的向下取整。", "输出 -4，与向上取整得到的 -3 不同。"),
      micro("同一解释器会缓存已导入模块", "普通重复导入同名模块会复用模块对象。不要用 import 当作重跑初始化代码的命令。", "importlib.import_module(模块全名) 返回模块对象", `from importlib import import_module

# 两次加载同一个标准库模块
first = import_module("math")
second = import_module("math")
print(first is second)
print(second.__name__)`, "True\nmath", "同名模块已加载时从缓存返回；__name__ 为模块名称。", "把第二次加载的模块改为 'statistics'。", "身份比较变成 False，第二行是 statistics。"),
      micro("从包的子模块选择需要的名称", "点号可分隔包和子模块名；from 语句将所选成员绑定到当前作用域，不会自动带入整个包名。", "from 包.子模块 import 名称", `from collections.abc import Iterable

# 直接使用从子模块导出的类型检查
print(isinstance(["东门"], Iterable))
print(isinstance(12, Iterable))`, "True\nFalse", "Iterable 是被导入的名称，列表可迭代，整数本身不逐项产出内容。", "把第一个值改成空元组，第二个值改成 '12'。", "两行都为 True：即使元组无元素，仍可迭代；字符串可逐字符迭代。"),
      micro("导入名称与访问命名空间的区别", "import 模块把模块对象绑定给当前名称，可通过点号引用不同成员；from 只绑定选中的成员。", "import 模块；模块.成员", `import statistics

scores = [2, 4, 12]
# 保留模块前缀，清楚表明两个函数的归属
print(statistics.mean(scores))
print(statistics.median(scores))`, "6\n4", "mean 求平均数，median 取排序后的中间值。用前缀可以与自定义的同名函数区分。", "新增分数 18，再通过 from statistics import median 直接调用 median；保留带前缀的 mean。", "平均数为 9；中间两个为 4、12，中位数为 8.0。"),
      micro("比较绝对导入与包内相对导入", "绝对导入写出完整包路径；包内相对导入的前导点表示从所属包解析。直接运行单个文件时可能没有这个包上下文。", "import email.message 是绝对导入；在 email 包内部可写 from . import message", `from importlib import import_module

# 用可独立运行的动态导入演示相同解析规则
absolute = import_module("email.message")
relative = import_module(".message", package="email")
print(absolute is relative)
print(relative.__name__)`, "True\nemail.message", "完整名称指定 email.message；相对名称以 email 为起点得到相同模块。动态导入不需要写出多个示例文件。", "将 message 改为 header，两处一起改；再试不传 package 的相对调用并检查异常。", "两种有效导入仍是同一个模块，第二行变成 email.header；相对动态导入没有包名会触发 TypeError。"),
    ],
  },
  "python-10": {
    practice: [
      ["将免运门槛改为 10，以 9、10、11 三个值写边界记录。", "9 的布尔判断为 False 且费用 3；10 和 11 为 True 且费用 0。"],
      ["在输出前增加 assert clamp_count(0) == 0 与 assert clamp_count(7) == 7，再故意把第二个预期写成 8。", "正确断言均通过；写错的 7 边界用例触发 AssertionError，最后的提示不再打印。"],
    ],
    more: [
      micro("断言失败时读出哪条约定被打破", "测试不是只看通过的提示，还要确认它能识别不符合约定的结果。", "assert 条件, 说明 在普通运行模式下遇到假条件会抛出 AssertionError。", `# 故意让一条测试失败，捕获后观察诊断文字
try:
    assert 7 == 8, "预期 8，实际 7"
except AssertionError as error:
    print(error)`, "预期 8，实际 7", "条件不成立，异常携带说明。演示中捕获异常是为了读出信息；真实测试应让失败被测试工具记录。优化模式可能去掉断言，不能用它校验外部输入。", "改为 assert 7 == 7，在该语句之后同一缩进添加 print('通过')。", "断言不抛错，只输出通过。"),
      micro("用 repr 查看肉眼看不到的空白", "调试文本时，直接打印常看不出首尾空格或换行。repr 提供可区分的表示。", "repr(value)；len(text) 可辅助定位隐藏字符", String.raw`# 模拟从一行中读到的真实内容
text = "A7 \n"
print(repr(text), len(text))
cleaned = text.strip()
print(repr(cleaned), len(cleaned))`, "'A7 \\n' 4\n'A7' 2", "空格和换行都计入长度；repr 把换行显示为反斜杠加 n。", "将 strip 改为 rstrip('\\n')。", "去掉换行后仍保留尾部空格，第二行表示为 'A7 '，长度为 3。"),
      micro("表驱动测试输出失败的具体输入", "把每种情况写为输入和期望值，再用循环检测。首次遇到问题时保留输入和实际值，可以直接复现错误。", "for value, expected in cases: …；每行依次解包输入和预期结果", `def can_open(tickets):
    # 故意只写大于，观察边界用例能否抓住错误
    return tickets > 3

for value, expected in ((2, False), (3, True), (4, True)):
    actual = can_open(value)
    if actual != expected:
        print(value, actual, expected)`, "3 False True", "2 和 4 走到正确分支；3 应包含在门槛中，但条件错误地排除了它。", "改成 tickets >= 3，并增加一个输入 0、预期 False 的用例。", "全部匹配，程序不打印失败信息。"),
      micro("验证错误输入抛出的异常类型", "测试需要同时覆盖成功和失败路径。专门捕获某个异常，才能发现函数是否报了正确的错。", "try: … except 预期异常: … else: …", `# 预期整数转换会拒绝带小数点的文本
try:
    int("7.5")
except ValueError:
    print("拒绝小数文本")
else:
    print("没有抛出预期异常")`, "拒绝小数文本", "int 转换失败后进入 ValueError 分支；若没有异常，则转入 else。其他类型的异常仍会显露。", "将输入先换成 '7'，再换成真正的浮点数 7.5。", "两次都打印没有抛出预期异常；int 接受整数文本，也接受浮点值并向零截断。"),
      micro("把调试日志与用户结果分开", "日志用于诊断，不应混入要交付给用户的结果。通过日志等级控制显示，并为日志与正常输出选择独立的通道。", "logger.debug(...)；logger.setLevel(...)；StreamHandler 选择输出位置", `import io
import logging

# 用内存日志验证等级过滤，不把日志写进业务输出
trace = io.StringIO()
logger = logging.Logger("计数示例", level=logging.INFO)
logger.addHandler(logging.StreamHandler(trace))
logger.debug("正在读入")
logger.info("记录 2 条")
print("处理完成")
print(trace.getvalue().strip())`, "处理完成\n记录 2 条", "DEBUG 低于 INFO，没有写进 trace；INFO 被记录。最后一行特意读取日志以便观察，实际业务不必将它打印给用户。", "将日志等级改为 logging.DEBUG。", "业务结果仍是处理完成，演示日志现在包含正在读入和记录 2 条两行。"),
      micro("用 unittest 保留可反复执行的回归用例", "断言可放进一个能重复运行的测试方法。unittest 负责执行测试并区分通过、断言失败和意外错误。", "class Xxx(unittest.TestCase)；def test_…(self): self.assertEqual(实际, 预期)", `import unittest

def normal_count(value):
    return max(0, value)

class CountTests(unittest.TestCase):
    def test_negative(self):
        # 针对下界错误保留一个回归用例
        self.assertEqual(normal_count(-2), 0)

suite = unittest.defaultTestLoader.loadTestsFromTestCase(CountTests)
result = suite.run(unittest.TestResult())
print(result.testsRun, result.wasSuccessful())`, "1 True", "测试加载器查找 test_ 方法；此处仅展示固定的执行个数与结果，不显示受机器速度影响的耗时。", "新增 test_positive，断言 normal_count(4) 等于 4；再故意把 normal_count 改成直接返回 value。", "正确版是 2 True，错误版为 2 False，负数回归断言失败。"),
    ],
  },
  "python-11": {
    practice: [
      ["加入第三个地点“西门”，在捕获迭代结束前调用 next 三次。", "先分别看到三个地点，第四次才报告已读完；新迭代仍从东门开始。"],
      ["让倒计时从 2 开始，再用 for 消费同一个已经 next 过一次的生成器。", "第一次手动读取 2，for 只打印 1，不会回到 2。"],
    ],
    more: [
      micro("捕获迭代结束信号", "不知道流中有几条记录时，可以根据迭代器报告的结束信号停止读取。", "next(迭代器) 没有默认值且无剩余项时抛出 StopIteration。", `cursor = iter(["终站"])
# 第二次读取时已经没有下一站
print(next(cursor))
try:
    print(next(cursor))
except StopIteration:
    print("行程结束")`, "终站\n行程结束", "第一次消耗唯一一项，第二次进入异常分支。平时用 for 循环会自动识别结束信号。", "改成两项 ['东门', '终站']，仍读取两次。", "打印东门、终站；只有再读一次才会遇到结束信号。"),
      micro("生成器表达式的惰性求值", "圆括号包住推导式时得到生成器。创建时不会立即计算每项，取下一项才运行对应表达式。", "(expression for item in iterable)；next(iterator)；外层圆括号创建生成器；next 推进到下一项", `def scaled(value):
    print(f"计算 {value}")
    return value * 2

results = (scaled(value) for value in (3, 8))
# 创建生成器后还没有产生计算日志
print("已准备")
print(next(results))`, "已准备\n计算 3\n6", "next 才调用 scaled(3)；未请求第二项，因此既没有计算 8 也没有输出 16。", "再调用一次 print(next(results))。", "追加计算 8 与 16 两行。"),
      micro("只读取迭代器前几项", "有些数据需要按需读取，不能为了看前三项就把整个迭代器转换成列表。islice 可限制消费数。", "islice(iterator, stop)；之后继续 next(iterator)", `from itertools import islice

records = iter(["甲", "乙", "丙", "丁"])
# 仅读前两条预览
print(list(islice(records, 2)))
print(next(records))`, "['甲', '乙']\n丙", "列表只组装前两项，底层迭代器已移到第三项；预览不是无副作用的复制。", "把限制改为 3，再输出下一项。", "预览为 ['甲', '乙', '丙']，下一项是丁。"),
      micro("用 next 的默认值处理迭代结束", "明确允许迭代结束时，可以为 next 设置默认值，从而不必写异常分支。", "next(iterator, default)；有元素则返回元素，否则返回 default", `records = iter([0])
# 0 是合法读数，字符串表示没有下一条
print(next(records, "无记录"))
print(next(records, "无记录"))`, "0\n无记录", "第一轮有一条合法的 0；第二轮消耗完毕后才返回默认文字。", "把记录改为空列表，再改为 [0, 2]。", "空列表两次均为无记录；两条记录时依次是 0 和 2。"),
    ],
  },
  "python-12": {
    practice: [
      ["把 JSON 内容改为站点西门、active 为 false。", "读取后打印西门 False，注意布尔值的大小写变化。"],
      ["把原校验的数量依次改为 0、4.0 和 JSON 字符串 \"4\"。", "依次是 True、False、False；数量规则接受非负整数，不接受等值浮点和数字文本。"],
    ],
    more: [
      micro("dumps 把 Python 值编码成 JSON 文本", "将字典交给其他程序前，需要按约定写成文本。编码不会主动写文件。", "json.dumps(对象, ensure_ascii=False) 返回字符串，保留可直接阅读的中文。", `import json

# 启用状态会写成 JSON 的小写布尔值
record = {"site": "东门", "active": True}
print(json.dumps(record, ensure_ascii=False))`, "{\"site\": \"东门\", \"active\": true}", "字典的键写成双引号包围的字段名，True 编成 true。ensure_ascii=False 只改变文字表示，不改变字段含义。", "改成西门和 False。", "输出的站点名仍是中文，active 字段值变为 false。"),
      micro("区分缺少字段与显式 null", "JSON 的 null 会转换为 Python 的 None。get 不带默认值时，缺少字段也得到 None，因此要用键检查了解发送方是否提供该字段。", "key in record；record.get(key, fallback)；in 查询键是否存在；fallback 仅用于没有这个键", `import json

# 第一条明确清空备注，第二条未提供备注字段
for raw in ('{"note": null}', '{}'):
    record = json.loads(raw)
    print("note" in record, record.get("note", "沿用"))`, "True None\nFalse 沿用", "显式 null 是存在的值，保持 None；只有找不到键时才使用缺省值。", "新增一条 '{\"note\": \"\"}' 记录。", "键检查为 True，第二列是空字符串，不应替换为沿用。"),
      micro("给稳定的 JSON 产出确定顺序", "字典的输出默认遵循字典的插入顺序；比较日志或快照时，可通过排序键与确定的分隔符消除格式差异。", "json.dumps(data, sort_keys=True, separators=(',', ':'))；sort_keys 排序键；separators 依次配置项间与键值间的分隔符", `import json

# 两个字典的键值相同，但建立顺序不同
for record in ({"site": 2, "batch": 1}, {"batch": 1, "site": 2}):
    print(json.dumps(record, sort_keys=True, separators=(",", ":")))`, "{\"batch\":1,\"site\":2}\n{\"batch\":1,\"site\":2}", "sort_keys 统一为 batch 在前；separators 去除分隔符旁的空格。这些选项只影响序列化表示。", "删除 sort_keys，保留 separators，比较两行文本和解析结果。", "第一行先出现 site，第二行先出现 batch；再 loads 成字典比较，两者仍相等。"),
      micro("分别报告 JSON 格式错和字段错", "JSON 能被解析不表示其字段合格。先处理格式错误，再判断文档是不是对象，最后检查必要字段。", "except json.JSONDecodeError；isinstance(value, dict)；key in value；捕获解析异常；成功后检查对象类型与键", `import json

def describe(raw):
    try:
        record = json.loads(raw)
    except json.JSONDecodeError:
        return "格式无效"
    # 这里要求对象含有 site 字段
    if not isinstance(record, dict) or "site" not in record:
        return "需要对象和站点字段"
    return record["site"]

for raw in ('{"site":}', '[]', '{"site":"东门"}'):
    print(describe(raw))`, "格式无效\n需要对象和站点字段\n东门", "第一条连 JSON 语法也不符合；第二条合法但为数组；第三条满足需要的结构。", "再检测 '{}' 和 '{\"site\":\"西门\"}'。", "空对象缺少字段；最后一条成功返回西门。"),
      micro("用 dump 和 load 读写文本流", "dumps 和 loads 处理字符串；dump 将 JSON 写入可写文本流，load 从可读文本流读入文档。内存流可以模拟文件，不需要实际创建文件。", "json.dump(value, stream)；json.load(stream)；seek(0) 回到开头", `import json
from io import StringIO

# 保存后，读之前把游标移回开头
with StringIO() as stream:
    json.dump({"site": "东厅", "count": 3}, stream, ensure_ascii=False)
    stream.seek(0)
    record = json.load(stream)
    print(record["site"], record["count"])`, "东厅 3", "写入后流的游标在末尾；seek 归位后才能从头读取。实际文件重新打开为读模式，通常已经从开头读。", "先把数量改为 8，再单独删掉 seek(0) 做错误实验。", "归位时得到东厅 8；不归位将从末尾读到空文本，并触发 JSONDecodeError。"),
    ],
  },
};
