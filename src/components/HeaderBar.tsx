import React from 'react';

interface Props {
  datasetName: string;
  mode: 'pairwise' | 'listwise';
  enableListwise: boolean;
  onModeChange: (mode: 'pairwise' | 'listwise') => void;
  onOpenShortcuts: () => void;
}

const HeaderBar: React.FC<Props> = ({ datasetName, mode, enableListwise, onModeChange, onOpenShortcuts }) => {
  return (
    <header className="sticky top-0 z-20 bg-white/90 backdrop-blur border-b dark:bg-[#0b1220]/90 dark:border-darkBorder">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <div>
          <div className="text-lg font-semibold text-slate-900 dark:text-gray-50">DPO 人工偏好标注</div>
          <div className="text-sm text-slate-500 dark:text-gray-300">数据集：{datasetName}</div>
        </div>
        <div className="flex items-center gap-3 text-sm">
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500 dark:text-gray-300">模式</span>
            <button
              className={`px-3 py-1 rounded border text-xs focus:outline-none focus:ring ${
                mode === 'pairwise'
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : 'bg-white text-slate-700 border-gray-200 dark:bg-[#111827] dark:text-gray-100 dark:border-darkBorder'
              }`}
              onClick={() => onModeChange('pairwise')}
            >
              两两对比
            </button>
            <button
              disabled={!enableListwise}
              className={`px-3 py-1 rounded border text-xs focus:outline-none focus:ring ${
                mode === 'listwise'
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : 'bg-white text-slate-700 border-gray-200 dark:bg-[#111827] dark:text-gray-100 dark:border-darkBorder'
              } ${!enableListwise ? 'opacity-60 cursor-not-allowed' : ''}`}
              onClick={() => enableListwise && onModeChange('listwise')}
            >
              三选一/排序
            </button>
            {!enableListwise && <span className="text-xs text-orange-500">（已关闭）</span>}
          </div>
          <button
            className="px-3 py-2 rounded border text-sm text-slate-700 hover:bg-gray-50 dark:text-gray-100 dark:border-darkBorder dark:hover:bg-gray-800 focus:outline-none focus:ring"
            onClick={onOpenShortcuts}
          >
            快捷键 ?
          </button>
        </div>
      </div>
    </header>
  );
};

export default HeaderBar;
