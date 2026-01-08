import React, { useState } from 'react';
import classNames from 'classnames';
import { CandidateId } from '../types';

interface Props {
  candidateId: CandidateId;
  content: string;
  isFocused: boolean;
  onFocus: (id: CandidateId | null) => void;
  highlighted: boolean;
  onCopy: (text: string) => void;
}

const CandidatePanel: React.FC<Props> = ({ candidateId, content, isFocused, onFocus, highlighted, onCopy }) => {
  const [collapsed, setCollapsed] = useState(false);
  const [showDiff, setShowDiff] = useState(false);

  return (
    <div
      className={classNames(
        'border rounded-lg shadow-sm bg-white dark:bg-[#111827] dark:border-darkBorder transition-all h-full flex flex-col',
        highlighted && 'ring-2 ring-accent/60'
      )}
    >
      <div className="flex items-center justify-between px-3 py-2 border-b dark:border-darkBorder">
        <div className="flex items-center gap-2 text-sm font-medium text-slate-800 dark:text-gray-100">
          <span className="inline-flex items-center justify-center h-6 w-6 rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-200 border border-emerald-200">
            {candidateId}
          </span>
          <span>候选回复</span>
        </div>
        <div className="flex items-center gap-1 text-xs text-slate-500 dark:text-gray-300">
          <button
            className="px-2 py-1 rounded hover:bg-gray-100 dark:hover:bg-gray-800 focus:outline-none focus:ring"
            onClick={() => onCopy(content)}
            aria-label={`复制候选 ${candidateId}`}
          >
            复制
          </button>
          <button
            className={classNames(
              'px-2 py-1 rounded hover:bg-gray-100 dark:hover:bg-gray-800 focus:outline-none focus:ring',
              showDiff && 'bg-gray-100 dark:bg-gray-800'
            )}
            onClick={() => setShowDiff((v) => !v)}
            aria-label="差异对比占位"
          >
            差异对比
          </button>
          <button
            className="px-2 py-1 rounded hover:bg-gray-100 dark:hover:bg-gray-800 focus:outline-none focus:ring"
            onClick={() => setCollapsed((v) => !v)}
            aria-label="折叠候选内容"
          >
            {collapsed ? '展开' : '折叠'}
          </button>
          <button
            className={classNames(
              'px-2 py-1 rounded hover:bg-gray-100 dark:hover:bg-gray-800 focus:outline-none focus:ring',
              isFocused && 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-200'
            )}
            onClick={() => onFocus(isFocused ? null : candidateId)}
            aria-label="聚焦候选"
          >
            {isFocused ? '取消聚焦' : '聚焦'}
          </button>
        </div>
      </div>
      {!collapsed && (
        <div className="p-4 text-sm leading-relaxed text-slate-800 dark:text-gray-100 whitespace-pre-wrap flex-1">
          {content}
          {showDiff && <div className="mt-2 text-xs text-gray-400">（差异对比占位，无实际逻辑）</div>}
        </div>
      )}
    </div>
  );
};

export default CandidatePanel;
