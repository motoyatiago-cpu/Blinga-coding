// Test-only reference solutions. The website serves starter code, not these answers.
export const caseChecks = {
  "quake-csv": {
    complete: [["    # TODO：先排除空串，再比较数值并追加编号", "    if raw and float(raw) >= 3.0:\n        picked.append(row['id'])"]],
    boundary: [["3.0',", "2.99',"], ["南堤,3.6", "南堤,"], "无"],
  },
  "issue-triage": {
    complete: [["    return item[\"state\"] == \"open\"", "    return (item['state'] == 'open' and 'pull_request' not in item\n            and any(label['name'] == 'bug' for label in item['labels']))"]],
    boundary: [["[{\"name\": \"ui\"}, bug]", "[]"], "#15"],
  },
  "night-bus": {
    complete: [["    (void)hour;\n    return minute;", "    return hour * 60 + minute;"]],
    boundary: [["minutes(23, 55), minutes(24, 10), minutes(24, 30)", "minutes(23, 59), minutes(24, 0), minutes(24, 0)"], "1 0"],
  },
  "wet-streak": {
    complete: [["        (void)value;", "        current = value >= 2 ? current + 1 : 0;"]],
    boundary: [["{2, 4, -1, 2, 1, 0, 3, 2, 5}", "{-1, 1, -1}"], "0"],
  },
  "course-filters": {
    complete: [["const selected = tags;", "const selected = [...new Set(tags.map(tag => tag.trim()).filter(Boolean))];"]],
    boundary: [["tag=C%2B%2B&tag=+Go+&page=1&tag=Go&tag=+", "page=1&tag=+&q=other"], "全部"],
  },
  "resource-budget": {
    complete: [["  // TODO：累计字节数，超预算时追加文件名", "  total += entry.transferSize;\n  if (entry.transferSize > budget) over.push(entry.name);"]],
    boundary: [["transferSize: 6144", "transferSize: 4096"], "9216 B | 无"],
  },
  "library-years": {
    complete: [["            // TODO：先检查年份再比较，满足条件就添加书名", "            if (book.year != null && book.year < 2000) picks.add(book.title);"]],
    boundary: [["\"远帆\", 1998", "\"远帆\", 2000"], ["\"云图\", 1982", "\"云图\", 2001"], "无"],
  },
  "meeting-instants": {
    complete: [["            // TODO：逐条解析，成功时加入时刻，失败时计数", "            try {\n                times.add(OffsetDateTime.parse(row).toInstant());\n            } catch (DateTimeParseException error) {\n                invalid++;\n            }"]],
    boundary: [["\"2026-05-04T01:30:00Z\"", "\"2026-05-04T01:00:00Z\""], "时刻 1，异常 1"],
  },
  "arrival-board": {
    complete: [["  // TODO：分别处理负值和正值", "  if (row.delay < 0) return '提前' + -row.delay + '秒';\n  if (row.delay > 0) return '晚点' + row.delay + '秒';"]],
    boundary: [["{ delay: 45 }", "{ delay: 1 }"], "提前15秒 / 准点 / 未知 / 晚点1秒"],
  },
  "release-channel": {
    complete: [["  // TODO：检查对象、三个字段和标记，合格后返回标签", "  if (item === null || typeof item !== 'object') return undefined;\n  if ('tag_name' in item && typeof item.tag_name === 'string' && item.tag_name.trim() &&\n      'draft' in item && item.draft === false &&\n      'prerelease' in item && item.prerelease === false) return item.tag_name;"]],
    boundary: [["\"v2.1\", draft: false", "\"v2.1\", draft: true"], ["\"v2.0\", draft: false", "\"v2.0\", draft: true"], "暂无稳定版"],
  },
  "http-digest": {
    complete: [["        _ = code", "        if code < 100 || code > 599 { invalid++; continue }\n        switch code / 100 {\n        case 2: success++\n        case 5: server++\n        default: other++\n        }"]],
    boundary: [["{200, 204, 301, 404, 500, 503, 0}", "{499, 500, 599, 600}"], "成功 0 | 服务端错误 2 | 其他 1 | 无效 1"],
  },
  "retry-delay": {
    complete: [
      ["import \"fmt\"", "import (\"fmt\"; \"strconv\"; \"strings\")"],
      ["    return 0, false", "    text = strings.TrimSpace(text)\n    if text == \"\" { return 0, false }\n    for _, ch := range text {\n        if ch < '0' || ch > '9' { return 0, false }\n    }\n    delay, err := strconv.Atoi(text)\n    return delay, err == nil"],
    ],
    boundary: [["\"12\", \"0\", \"-1\", \"Mon, 01 Jun 2026 08:00:00 GMT\"", "\" 007 \", \"+1\", \"\", \"999999999999999999999999999999\""], "7 秒\n不支持\n不支持\n不支持"],
  },
  "container-state": {
    complete: [["    let _ = state;\n    false", "    match state {\n        \"exited\" | \"dead\" => true,\n        _ => false,\n    }"]],
    boundary: [["\"exited\"),", "\"running\"),"], ["\"dead\")", "\"paused\")"], "无"],
  },
  "note-search": {
    complete: [["    let _ = (text, query);\n    Vec::new()", "    let word = query.trim().to_ascii_lowercase();\n    if word.is_empty() { return Vec::new(); }\n    text.lines().enumerate()\n        .filter(|&(_, line)| line.to_ascii_lowercase().contains(&word))\n        .map(|(index, _)| index + 1).collect()"]],
    boundary: [["find_lines(text, \" API \")", "find_lines(text, \"  \")"], "未找到"],
  },
  "bike-stations": {
    complete: [["val names = rows.map", "val names = rows.filter { it.renting && it.available > 0 }.map"]],
    boundary: [["\"北门\", true", "\"北门\", false"], ["\"河岸\", true", "\"河岸\", false"], "无站点"],
  },
  "task-lifecycle": {
    complete: [["    return state == State.SUCCEEDED", "    return when (state) {\n        State.SUCCEEDED, State.FAILED, State.CANCELLED -> true\n        State.ENQUEUED, State.RUNNING, State.BLOCKED -> false\n    }"]],
    boundary: [["listOf(State.SUCCEEDED, State.RUNNING, State.CANCELLED,\n        State.BLOCKED, State.ENQUEUED, State.FAILED)", "listOf(State.CANCELLED)"], "已结束 1，失败 0"],
  },
};
