# DPO 人工偏好标注（前端 Demo）

基于 React + TypeScript + Vite + TailwindCSS 的纯前端标注工具，内置示例数据集，可对候选回复进行 Pairwise（默认）或 Listwise（可选特性开关）标注，支持快捷键、导入导出、localStorage 持久化。

## 安装与运行
```bash
npm install
npm run dev
```

## 功能概览
- Pairwise / Listwise（需在侧栏开启）标注，支持最佳/最差或 A/B/平局/都不好。
- 底部固定操作栏：快捷选择、置信度、原因标签、备注、自适应输入、保存/跳过/重置。
- 侧栏任务列表：未标注 / 已标注 / 已跳过分组，搜索过滤，进度统计，主题切换。
- Mock 数据集（≥10 条）开箱即用，标签按数据集名称存储到 localStorage。
- 导入 JSONL 任务；导出 labels.jsonl 和 merged.jsonl；导入失败会提示并展示错误列表。
- 深色/浅色主题、聚焦候选、复制提示、快捷键帮助弹窗。

## JSONL 导入格式示例
每行一个 Task JSON：
```jsonl
{"id":"task-1","persona":"学生","scenarioTags":["标签"],"contextMessages":[{"role":"user","content":"你好"}],"candidates":[{"id":"A","content":"回复 A"},{"id":"B","content":"回复 B"},{"id":"C","content":"回复 C"}]}
```
字段约束同 `src/types.ts`：`persona` 为“学生”或“教师”，`role` 为 system/user/assistant，`candidates.id` 为 A/B/C。

## 导出文件说明
- `labels.jsonl`：每行一个 Label（仅已标注任务）。
- `merged.jsonl`：每行一个合并对象 `{ ...task, label }`，未标注任务的 `label` 为 `null`。

## 快捷键列表
- A：选择“A 更好”
- B：选择“B 更好”
- T：选择“平局”
- X：选择“都不好”
- 1-5：设置置信度
- Enter：保存并下一条
- J / K：下一条 / 上一条
- S：跳过该任务
- R：重置当前选择与原因
- ?：打开快捷键帮助弹窗
