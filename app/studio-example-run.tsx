"use client";

import { useEffect, useRef, useState } from "react";
import type { Lang } from "../data/languages";
import { LabIcon, labExecutionLabel, labRunOutput, type StudioRunResult } from "./studio-lab";

type ExampleRunState =
  | { kind: "idle" }
  | { kind: "running" }
  | { kind: "result"; result: StudioRunResult }
  | { kind: "error"; message: string };

type RunResponse = StudioRunResult & { error?: string };

export default function StudioExampleRun({ lang, code, stdin }: { lang: Lang; code: string; stdin: string }) {
  const [state, setState] = useState<ExampleRunState>({ kind: "idle" });
  const pendingRun = useRef<AbortController | null>(null);

  useEffect(() => () => {
    const pending = pendingRun.current;
    pendingRun.current = null;
    pending?.abort();
  }, []);

  async function runExample() {
    if (pendingRun.current) return;
    const controller = new AbortController();
    pendingRun.current = controller;
    setState({ kind: "running" });
    const deadline = window.setTimeout(() => {
      if (pendingRun.current !== controller) return;
      pendingRun.current = null;
      controller.abort();
      setState({ kind: "error", message: "等待运行结果超时，请重试。" });
    }, 20_000);

    try {
      const response = await fetch("/api/run", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        // A demo runs the chapter's published code but does not save an attempt.
        body: JSON.stringify({ language: lang, code, stdin, judge: false }),
      });
      const result = await response.json().catch(() => null) as RunResponse | null;
      if (pendingRun.current !== controller) return;
      if (!response.ok) {
        setState({
          kind: "error",
          message: typeof result?.error === "string" && result.error ? result.error : "代码执行服务暂时不可用，请重试。",
        });
      } else if (!result || !Number.isInteger(result.status?.id) || typeof result.status.description !== "string"
        || typeof result.stdout !== "string" || typeof result.stderr !== "string"
        || typeof result.compileOutput !== "string" || typeof result.message !== "string") {
        setState({ kind: "error", message: "执行服务未返回有效结果，请重试。" });
      } else {
        setState({ kind: "result", result });
      }
    } catch {
      if (pendingRun.current === controller) setState({ kind: "error", message: "未能连接代码执行服务，请检查网络后重试。" });
    } finally {
      window.clearTimeout(deadline);
      if (pendingRun.current === controller) pendingRun.current = null;
    }
  }

  const status = state.kind === "result"
    ? labExecutionLabel({ ...state, code, stdin, mode: "run" }, null)
    : state.kind === "error"
      ? { label: state.message, tone: "error" }
      : state.kind === "running"
        ? { label: "正在运行示例…", tone: "busy" }
        : { label: "", tone: "idle" };

  return <div className="studio-reader-run">
    {stdin && <details className="studio-reader-run-input">
      <summary>本次使用的示例输入</summary>
      <pre><code>{stdin}</code></pre>
    </details>}
    <button type="button" className="studio-reader-action studio-reader-action-mint" disabled={state.kind === "running"} onClick={runExample}>
      <LabIcon name="play" />运行示例
    </button>
    <div className="studio-reader-run-status" data-tone={status.tone} role="status">{status.label}</div>
    {state.kind === "result" && <div className="studio-reader-run-result">
      <h4>实际运行结果</h4>
      <pre data-lenis-prevent><code>{labRunOutput(state.result)}</code></pre>
    </div>}
  </div>;
}
