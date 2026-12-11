import type { Edge, Node } from "@xyflow/react";
import type { CourseLesson } from "../data/course-content";

export type KnowledgeData = {
  title: string;
  description: string;
  color: string;
  depth: number;
};

export type KnowledgeNode = Node<KnowledgeData, "knowledge">;
export type GraphSnapshot = { nodes: KnowledgeNode[]; edges: Edge[] };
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

export function seedGraph(lesson: CourseLesson): GraphSnapshot {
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
