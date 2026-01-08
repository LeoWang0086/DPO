import React, { useState, useMemo } from 'react';
import classNames from 'classnames';
import { Label, Task } from '../types';
import ImportExport from './ImportExport';

interface Props {
  datasetName: string;
  tasks: Task[];
  labels: Record<string, Label>;
  skipped: string[];
  currentTaskId?: string;
  searchTerm: string;
  onSearchChange: (value: string) => void;
  onSelectTask: (taskId: string) => void;
  onToggleTheme: () => void;
  isDark: boolean;
  onImport: (datasetName: string, tasks: Task[], errors: string[]) => void;
  onDatasetNameChange: (name: string) => void;
  onExportLabels: () => void;
  onExportMerged: () => void;
  enableListwise: boolean;
  onToggleListwiseFlag: () => void;
}

const Sidebar: React.FC<Props> = ({
  datasetName,
  tasks,
  labels,
  skipped,
  currentTaskId,
  searchTerm,
  onSearchChange,
  onSelectTask,
  onToggleTheme,
  isDark,
  onImport,
  onDatasetNameChange,
  onExportLabels,
  onExportMerged,
  enableListwise,
  onToggleListwiseFlag,
}) => {
  const [collapsed, setCollapsed] = useState(false);

  const grouped = useMemo(() => {
    const result = { pending: [] as Task[], labeled: [] as Task[], skipped: [] as Task[] };
    const query = searchTerm.trim().toLowerCase();
    tasks.forEach((task) => {
      const searchable = `${task.id} ${task.persona} ${task.scenarioTags.join(' ')} ${task.contextMessages
        .map((m) => m.content)
        .join(' ')}`.toLowerCase();
      if (query && !searchable.includes(query)) return;
      if (labels[task.id]) result.labeled.push(task);
      else if (skipped.includes(task.id)) result.skipped.push(task);
      else result.pending.push(task);
    });
    return result;
  }, [tasks, labels, skipped, searchTerm]);

  const progress = {
    labeled: Object.keys(labels).length,
    skipped: skipped.length,
    total: tasks.length,
  };

  return (
    <aside
      className={classNames(
        'border-r dark:border-darkBorder bg-white dark:bg-[#0b1220] h-screen sticky top-0 overflow-y-auto transition-all',
        collapsed ? 'w-14' : 'w-72'
      )}
    >
      <div className="p-3 flex items-center justify-between border-b dark:border-darkBorder">
        <div className="text-sm font-semibold text-slate-800 dark:text-gray-100">{collapsed ? 'D' : 'DPO 标注'}</div>
        <button
          className="text-xs text-slate-500 hover:text-slate-700 dark:text-gray-300 dark:hover:text-gray-100 focus:outline-none focus:ring"
          onClick={() => setCollapsed((v) => !v)}
          aria-label="折叠侧栏"
        >
          {collapsed ? '展开' : '折叠'}
        </button>
      </div>
      {!collapsed && (
        <div className="p-3 space-y-4 text-sm">
          <ImportExport
            datasetName={datasetName}
            onDatasetNameChange={onDatasetNameChange}
            onImport={onImport}
            onExportLabels={onExportLabels}
            onExportMerged={onExportMerged}
          />
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-gray-300">
            <div>
              进度：已标注 {progress.labeled} / {progress.total}，跳过 {progress.skipped}
            </div>
            <button
              className="text-emerald-600 dark:text-emerald-300 focus:outline-none focus:ring px-2 py-1 rounded hover:bg-emerald-50 dark:hover:bg-emerald-900/30"
              onClick={onToggleListwiseFlag}
            >
              {enableListwise ? '关闭 Listwise' : '开启 Listwise'}
            </button>
          </div>
          <div>
            <input
              className="w-full rounded border border-gray-200 dark:border-darkBorder bg-white dark:bg-[#111827] p-2 text-sm focus:outline-none focus:ring"
              placeholder="搜索任务、标签"
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-gray-300">
            <span className="inline-block h-3 w-3 rounded-full bg-emerald-400" /> 已标注
            <span className="inline-block h-3 w-3 rounded-full bg-amber-400" /> 跳过
            <span className="inline-block h-3 w-3 rounded-full bg-gray-300" /> 未标注
          </div>
          <div className="space-y-4">
            {['pending', 'labeled', 'skipped'].map((group) => {
              const title = group === 'pending' ? '未标注' : group === 'labeled' ? '已标注' : '已跳过';
              const color = group === 'labeled' ? 'emerald' : group === 'skipped' ? 'amber' : 'gray';
              const list = (grouped as any)[group] as Task[];
              return (
                <div key={group}>
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-gray-300 mb-2">
                    <span>
                      {title} · {list.length}
                    </span>
                  </div>
                  <div className="space-y-1">
                    {list.map((task) => (
                      <button
                        key={task.id}
                        className={classNames(
                          'w-full text-left p-2 rounded border text-sm focus:outline-none focus:ring transition',
                          currentTaskId === task.id
                            ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/30 dark:border-emerald-700'
                            : 'border-gray-200 hover:bg-gray-50 dark:border-darkBorder dark:hover:bg-gray-800',
                          group === 'labeled' && 'bg-emerald-50/60 dark:bg-emerald-900/20',
                          group === 'skipped' && 'bg-amber-50/80 dark:bg-amber-900/20'
                        )}
                        onClick={() => onSelectTask(task.id)}
                      >
                        <div className="flex items-center gap-2">
                          <span className={classNames('h-2 w-2 rounded-full', color === 'emerald' ? 'bg-emerald-500' : color === 'amber' ? 'bg-amber-400' : 'bg-gray-300')} />
                          <div className="font-medium text-slate-800 dark:text-gray-100">{task.id}</div>
                        </div>
                        <div className="text-xs text-slate-500 dark:text-gray-300 mt-1 truncate">
                          {task.persona} · {task.scenarioTags.join(' / ')}
                        </div>
                      </button>
                    ))}
                    {list.length === 0 && <div className="text-xs text-gray-400">暂无</div>}
                  </div>
                </div>
              );
            })}
          </div>
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-gray-300">
            <span>主题</span>
            <button
              className="px-3 py-1 rounded border text-sm text-slate-700 hover:bg-gray-50 dark:text-gray-100 dark:border-darkBorder dark:hover:bg-gray-800 focus:outline-none focus:ring"
              onClick={onToggleTheme}
            >
              {isDark ? '浅色' : '深色'}
            </button>
          </div>
        </div>
      )}
    </aside>
  );
};

export default Sidebar;
