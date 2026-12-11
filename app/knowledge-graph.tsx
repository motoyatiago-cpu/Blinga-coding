"use client";

import {
  Background,
  Controls,
  Handle,
  MiniMap,
  Position,
  ReactFlow,
  ReactFlowProvider,
  addEdge,
  useEdgesState,
  useNodesState,
  type Connection,
  type Edge,
  type Node,
  type NodeProps,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import {
  createContext,
  memo,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import type { CourseLesson, Lang } from "../data/course-content";
import { buildCourseUrl } from "./course-links";
import { followStudioViewLink, StudioGlyph } from "./studio-navigation";
import "./studio-graph.css";

export type KnowledgeGraphProps = {
  lesson: CourseLesson;
  code: string;
  lang: Lang;
  topicIndex: number;
  onPractice: () => void;
  onBack: () => void;
};

type KnowledgeData = {
  title: string;
  description: string;
  color: string;
  depth: number;
};

type KnowledgeNode = Node<KnowledgeData, "knowledge">;
type GraphSnapshot = { nodes: KnowledgeNode[]; edges: Edge[] };
const branchColors = ["#f88ea9", "#77b9f7", "#5dd7ab", "#f5c057", "#aa93eb"];

const starterNodes: KnowledgeNode[] = [
  { id: "root", type: "knowledge", position: { x: 420, y: 180 }, data: { title: "循环结构", description: "控制重复执行的核心语法", color: "#58e6ba", depth: 0 } },
  { id: "for", type: "knowledge", position: { x: 80, y: 40 }, data: { title: "for 遍历", description: "依次访问可迭代对象", color: "#8ba8ff", depth: 1 } },
  { id: "while", type: "knowledge", position: { x: 80, y: 300 }, data: { title: "while 条件", description: "条件成立时持续执行", color: "#8ba8ff", depth: 1 } },
  { id: "range", type: "knowledge", position: { x: 740, y: 40 }, data: { title: "range()", description: "生成整数序列", color: "#c39cff", depth: 1 } },
  { id: "control", type: "knowledge", position: { x: 740, y: 300 }, data: { title: "流程控制", description: "改变循环执行路径", color: "#c39cff", depth: 1 } },
  { id: "break", type: "knowledge", position: { x: 1040, y: 235 }, data: { title: "break", description: "提前终止循环", color: "#ff9f7a", depth: 2 } },
  { id: "continue", type: "knowledge", position: { x: 1040, y: 385 }, data: { title: "continue", description: "跳过当前轮次", color: "#ff9f7a", depth: 2 } },
];

const starterEdges: Edge[] = [
  ["root", "for"], ["root", "while"], ["root", "range"], ["root", "control"],
  ["control", "break"], ["control", "continue"],
].map(([source, target]) => ({ id: `${source}-${target}`, source, target, animated: true }));

function seedGraph(lesson: CourseLesson): GraphSnapshot {
  if (lesson.id === "python-04") return { nodes: starterNodes, edges: starterEdges };
  const branches = [
    ...lesson.concepts.slice(0, 3),
    ...(lesson.debugging[0] ? [{ title: "调试方法", text: lesson.debugging[0] }] : []),
    ...(lesson.exercises[0]?.verification ? [{ title: "练习验证", text: lesson.exercises[0].verification }] : []),
  ];
  const slots = [{x: 40, y: 20}, {x: 735, y: 20}, {x: 30, y: 220}, {x: 745, y: 220}, {x: 385, y: 352}];
  return {
    nodes: [
      { id: "root", type: "knowledge", position: {x: 385, y: 133}, data: { title: lesson.topic, description: lesson.mentalModel, color: "#aa93eb", depth: 0 } },
      ...branches.map((concept, index): KnowledgeNode => ({
        id: `concept-${index}`, type: "knowledge", position: slots[index],
        data: { title: concept.title, description: concept.text, color: branchColors[index], depth: 1 },
      })),
    ],
    edges: branches.map((_, index): Edge => ({
      id: `root-concept-${index}`, source: "root", target: `concept-${index}`,
      ...(index === 0 || index === 2 ? { sourceHandle: "out-left", targetHandle: "in-right" }
        : index === 4 ? { sourceHandle: "out-bottom", targetHandle: "in-top" }
        : { sourceHandle: "out-right", targetHandle: "in-left" }),
    })),
  };
}

const GraphActions = createContext<{
  updateNode: (id: string, patch: Partial<KnowledgeData>) => void;
  removeNode: (id: string) => void;
}>({ updateNode: () => undefined, removeNode: () => undefined });

function KnowledgeCard({ id, data, selected }: NodeProps<KnowledgeNode>) {
  const { updateNode, removeNode } = useContext(GraphActions);
  return (
    <article className={`studio-graph-node ${selected ? "is-selected" : ""}`} data-root={data.depth === 0}
      style={{ "--node-color": data.color } as CSSProperties}>
      <Handle id="in-left" type="target" position={Position.Left} />
      <Handle id="in-right" type="target" position={Position.Right} />
      <Handle id="in-top" type="target" position={Position.Top} />
      <div className="node-topline">
        <span><StudioGlyph name={data.depth === 0 ? "graph" : "book"} />{data.depth === 0 ? "核心主题" : "课程知识点"}</span>
        <button className="node-delete nodrag" onClick={() => removeNode(id)} aria-label="删除节点">×</button>
      </div>
      <input
        className="node-title nodrag"
        value={data.title}
        onChange={(event) => updateNode(id, { title: event.target.value })}
        aria-label="节点标题"
      />
      <textarea
        className="node-description nodrag"
        value={data.description}
        onChange={(event) => updateNode(id, { description: event.target.value })}
        aria-label="节点说明"
      />
      <label className="node-color nodrag">
        <span>文字高亮</span>
        <input type="color" value={data.color} onChange={(event) => updateNode(id, { color: event.target.value })} />
      </label>
      <Handle id="out-right" type="source" position={Position.Right} />
      <Handle id="out-left" type="source" position={Position.Left} />
      <Handle id="out-bottom" type="source" position={Position.Bottom} />
    </article>
  );
}

const nodeTypes = { knowledge: KnowledgeCard };

function KnowledgeGraph({ lesson, code, lang, topicIndex, onPractice, onBack, loadSnapshot, saveSnapshot }: KnowledgeGraphProps & {
  loadSnapshot: () => GraphSnapshot | undefined;
  saveSnapshot: (snapshot: GraphSnapshot) => void;
}) {
  const [initial] = useState(() => loadSnapshot() || seedGraph(lesson));
  const [nodes, setNodes, onNodesChange] = useNodesState<KnowledgeNode>(initial.nodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initial.edges);
  const [busy, setBusy] = useState(false);
  const [practiceHint, setPracticeHint] = useState(true);
  const selectedNodes = nodes.filter((node) => node.selected);
  const selectedNode = selectedNodes.length === 1 ? selectedNodes[0] : undefined;
  const selectedTitle = selectedNode?.data.title.trim();
  useEffect(() => { saveSnapshot({ nodes, edges }); }, [nodes, edges, saveSnapshot]);

  const displayEdges = useMemo(() => {
    const colors = new Map(nodes.map((node) => [node.id, node.data.color]));
    return edges.map((edge) => ({ ...edge, style: { ...edge.style, stroke: colors.get(edge.target), strokeWidth: 2.8 } }));
  }, [edges, nodes]);

  const updateNode = useCallback((id: string, patch: Partial<KnowledgeData>) => {
    setNodes((current) => current.map((node) => node.id === id ? { ...node, data: { ...node.data, ...patch } } : node));
  }, [setNodes]);
  const removeNode = useCallback((id: string) => {
    setNodes((current) => current.filter((node) => node.id !== id));
    setEdges((current) => current.filter((edge) => edge.source !== id && edge.target !== id));
  }, [setEdges, setNodes]);
  const onConnect = useCallback((connection: Connection) => {
    setEdges((current) => addEdge({ ...connection, animated: true }, current));
  }, [setEdges]);

  function addKnowledgeNode() {
    const id = crypto.randomUUID();
    const parent = selectedNode ?? nodes.find((node) => node.data.depth === 0) ?? nodes[0];
    setNodes((current) => [...current.map((node) => node.selected ? { ...node, selected: false } : node), {
      id,
      type: "knowledge",
      selected: true,
      position: { x: 600 + Math.random() * 240, y: 120 + Math.random() * 300 },
      data: { title: "新知识点", description: "双击文字开始编辑", color: "#58e6ba", depth: 2 },
    }]);
    if (parent) setEdges((current) => [...current, { id: `${parent.id}-${id}`, source: parent.id, target: id, animated: true }]);
  }

  async function generateGraph(expand = false) {
    if (expand && !selectedTitle) return;
    setBusy(true);
    try {
      const focus = expand ? selectedTitle : "";
      const response = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "mindmap",
          prompt: focus ? `围绕“${focus}”联网扩写 3 层知识图谱` : "生成 3 层、高密度、多分支课程知识图谱",
          context: `${lesson.title}\n${lesson.desc}\n代码示例：\n${code}`,
        }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "生成失败");
      const raw = result.nodes as Array<{ id?: string; parentId?: string | null; title: string; description: string; color?: string }>;
      const normalized: KnowledgeNode[] = raw.map((item, index) => {
        const depth = item.parentId ? (index < 6 ? 1 : 2) : 0;
        const laneIndex = depth === 0 ? 0 : index - 1;
        return {
          id: item.id || `ai-${index}`,
          type: "knowledge",
          selected: index === 0,
          position: { x: depth * 360 + 60, y: depth === 0 ? 220 : 40 + (laneIndex % 6) * 145 },
          data: { title: item.title, description: item.description, color: item.color || (depth === 0 ? "#58e6ba" : "#9ca8ff"), depth },
        };
      });
      const ids = new Set(normalized.map((node) => node.id));
      const rootId = normalized[0]?.id;
      const nextEdges: Edge[] = raw.slice(1).map((item, index) => {
        const target = normalized[index + 1].id;
        const source = item.parentId && ids.has(item.parentId) ? item.parentId : rootId;
        return { id: `${source}-${target}`, source, target, animated: true };
      });
      setNodes(normalized);
      setEdges(nextEdges);
    } catch (error) {
      alert(error instanceof Error ? error.message : "AI 图谱生成失败");
    } finally {
      setBusy(false);
    }
  }

  function exportGraph() {
    const blob = new Blob([JSON.stringify({ nodes, edges }, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${lesson.title}-知识图谱.json`;
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <section className="studio-graph" id="map" aria-labelledby="studio-graph-title">
      <header className="studio-graph-head">
        <div><p>{lang} / 第 {String(topicIndex + 1).padStart(2, "0")} 节</p><h1 id="studio-graph-title"><StudioGlyph name="graph" />{lesson.topic} · 知识图谱</h1></div>
        <div className="studio-graph-tools">
          <a href={buildCourseUrl(lang, topicIndex)} onClick={(event) => followStudioViewLink(event, onBack)}>返回课程</a>
          <button onClick={addKnowledgeNode}>新增节点</button>
          <button onClick={() => generateGraph(true)} disabled={busy || !selectedTitle}>扩写选中</button>
          <button data-primary onClick={() => generateGraph()} disabled={busy}>{busy ? "生成中…" : "AI 生成"}</button>
          <button onClick={exportGraph}>导出图谱</button>
          <GraphDocumentExport />
        </div>
      </header>
      <div className="studio-graph-canvas graph-shell" aria-busy={busy}>
        <GraphActions.Provider value={{ updateNode, removeNode }}>
          <ReactFlow
            nodes={nodes}
            edges={displayEdges}
            nodeTypes={nodeTypes}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            fitView
            fitViewOptions={{ padding: 0.17, maxZoom: 1.06 }}
            onlyRenderVisibleElements
            minZoom={0.35}
            maxZoom={1.8}
          >
            <Background color="var(--studio-dot)" gap={18} size={1.15} />
            <MiniMap position="bottom-right" nodeColor={(node) => (node.data as KnowledgeData).color} pannable zoomable />
            <Controls position="top-right" showInteractive={false} />
          </ReactFlow>
        </GraphActions.Provider>
      </div>
      {practiceHint ? <aside className="studio-graph-hint">
        <div><b>看懂图谱，动手试一试</b><p>用本节练习验证你对「{lesson.topic}」的理解。</p></div>
        <button type="button" data-primary onClick={onPractice}>去练习</button>
        <button type="button" onClick={() => setPracticeHint(false)}>稍后再说</button>
      </aside> : null}
    </section>
  );
}

function GraphDocumentExport() {
  function exportPdf() {
    document.body.classList.add("print-mindmap");
    const cleanup = () => document.body.classList.remove("print-mindmap");
    window.addEventListener("afterprint", cleanup, { once: true });
    window.setTimeout(() => window.print(), 40);
  }

  return <button onClick={exportPdf}>导出 PDF</button>;
}

function KnowledgeGraphModule(props: KnowledgeGraphProps) {
  const drafts = useRef(new Map<string, GraphSnapshot>());
  const key = props.lesson.id;
  const loadSnapshot = useCallback(() => drafts.current.get(key), [key]);
  const saveSnapshot = useCallback((snapshot: GraphSnapshot) => { drafts.current.set(key, snapshot); }, [key]);
  return (
    <ReactFlowProvider key={key}>
      <KnowledgeGraph {...props} loadSnapshot={loadSnapshot} saveSnapshot={saveSnapshot} />
    </ReactFlowProvider>
  );
}

export default memo(KnowledgeGraphModule);
