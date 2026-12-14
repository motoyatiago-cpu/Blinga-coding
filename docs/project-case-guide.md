# Blinga Coding 项目实战补充

在学习辅助栏选择「项目实战」，直接跳到当前语言。原 8 个项目及其里程碑保持原样；新增 16 个独立可运行案例，覆盖全部 8 门课程语言。一共 24 个项目蓝图，其中 20 个可在线运行，4 个维持原有路线预告。

每个案例保留现有的项目页面结构：先读问题和样本，再按里程碑逐步补全起始代码，在原编辑器里运行并核对输出。起始代码可以运行，但含有待完成的逻辑。参考输出只验证给定样本；还需按案例说明修改输入，检查空值、边界或异常。例程使用自拟离线数据和语言标准库，不需要密钥、实时外部数据或安装第三方依赖。

## 案例与参考来源

参考范围是实际业务场景、公开字段和行为（非复制或翻译）。具体参考链接也显示在各项目说明里。题面、代码、练习和数据遵循仓库 MIT 许可证。外部资料保留其原有许可和版权。

| 语言 | 案例 | 核对的规则与来源 |
| --- | --- | --- |
| Python | 地震目录清洗 | [USGS CSV 格式](https://earthquake.usgs.gov/earthquakes/feed/v1.0/csv.php)：震级、地点、事件 ID 的列名 |
| Python | 开源问题分拣台 | [GitHub Issues REST](https://docs.github.com/en/rest/issues/issues)：Issues 响应可含合并请求，识别 pull_request 字段 |
| C/C++ | 跨午夜的末班车 | [GTFS Schedule](https://gtfs.org/documentation/schedule/reference/#field-types)：同一运营日的午夜后时刻可超过 24:00 |
| C/C++ | 连续降水时段 | [Open-Meteo](https://open-meteo.com/en/docs)：小时降水量及单位；有效阈值和缺测标记为案例自定 |
| JavaScript | 还原分享链接的筛选条件 | [MDN URLSearchParams.getAll](https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams/getAll)：重复参数可按顺序读取 |
| JavaScript | 首屏资源预算 | [MDN transferSize](https://developer.mozilla.org/en-US/docs/Web/API/PerformanceResourceTiming/transferSize)：传输量的单位和零值含义 |
| Java | 书单年代索引 | [Open Library Search API](https://openlibrary.org/dev/docs/api/search)：标题及首版年份字段 |
| Java | 跨时区会议去重 | [RFC 3339 §5.6](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)：带偏移的日期时间格式；本案例只用其常见子集 |
| TypeScript | 公交到站提示 | [GTFS Realtime StopTimeEvent](https://gtfs.org/documentation/realtime/reference/#message-stoptimeevent)：延迟秒数的正、负、零 |
| TypeScript | 稳定版更新通道 | [GitHub Releases REST](https://docs.github.com/en/rest/releases/releases)：版本标签、草稿和预发布字段 |
| Go | HTTP 状态日报 | [RFC 9110 §15](https://www.rfc-editor.org/rfc/rfc9110.html#section-15)：状态码范围及按首位区分类别 |
| Go | 排队提醒的重试秒数 | [RFC 9110 §10.2.3](https://www.rfc-editor.org/rfc/rfc9110.html#section-10.2.3)：非负十进制秒数形式，不实现日期形式 |
| Rust | 容器状态巡检 | [Docker container ls](https://docs.docker.com/reference/cli/docker/container/ls/#format-the-output)：容器 State 与人类可读 Status 的区别 |
| Rust | 离线笔记关键词定位 | [Rust Book 文本查询](https://doc.rust-lang.org/book/ch12-04-testing-the-librarys-functionality.html)：逐行检查的场景；行号、大小写和样本为原创 |
| Kotlin | 共享单车可借站点 | [GBFS 站点状态](https://gbfs.org/documentation/reference/#station_statusjson)：车辆数与是否出租是两项字段 |
| Kotlin | 后台任务完成看板 | [Android WorkInfo.State](https://developer.android.com/reference/androidx/work/WorkInfo.State)：已结束的三种状态；示例不需要 Android SDK |

## 重现验证

```bash
node scripts/check-project-cases.mjs Python 'C/C++' JavaScript Java TypeScript Go Rust Kotlin
```

按本机可用运行时选择语言。Java 需要 JDK 17，若不在 PATH 中设置 `BLINGA_JAVA_BIN` 指向 JDK 的 bin 目录。Kotlin 需设置 `BLINGA_KOTLIN_LIB` 指向已有编译器的 lib 目录。也可用 `BLINGA_RUSTC_BIN` 指向已有的 rustc。脚本不下载或安装编译器。

运行脚本对每个案例检查三次：起始代码能运行且未达到样本、完成后的样本输出匹配、另一个边界输入的结果正确。校验用的参考答案不作为网站内容打包。16 个案例、48 次本机检查已通过。生产页面回归另外检查了项目卡片、详情页、来源、课程链接及编辑器是否真实渲染；本机逐例运行不等同于逐例调用线上执行服务。
