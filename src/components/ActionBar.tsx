import React, { useEffect, useRef } from 'react';
import classNames from 'classnames';
import { CandidateId, ListwiseChoice, PairwiseChoice } from '../types';
import ReasonTags from './ReasonTags';
import { candidateOrder } from '../utils/validators';

interface Props {
  mode: 'pairwise' | 'listwise';
  pairwiseChoice: PairwiseChoice | null;
  onPairwiseSelect: (value: PairwiseChoice) => void;
  listwiseChoice: ListwiseChoice | null;
  onListwiseSelect: (field: 'best' | 'worst', value: CandidateId) => void;
  candidateIds: CandidateId[];
  confidence: 1 | 2 | 3 | 4 | 5;
  onConfidenceChange: (value: 1 | 2 | 3 | 4 | 5) => void;
  reasons: string[];
  onToggleReason: (reason: string) => void;
  notes: string;
  onNotesChange: (value: string) => void;
  onSave: () => void;
  onSkip: () => void;
  onReset: () => void;
}

const ActionBar: React.FC<Props> = ({
  mode,
  pairwiseChoice,
  onPairwiseSelect,
  listwiseChoice,
  onListwiseSelect,
  candidateIds,
  confidence,
  onConfidenceChange,
  reasons,
  onToggleReason,
  notes,
  onNotesChange,
  onSave,
  onSkip,
  onReset,
}) => {
  const textRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    const el = textRef.current;
    if (!el) return;
    el.style.height = 'auto';
    const nextHeight = Math.min(el.scrollHeight, 6 * 24);
    el.style.height = `${nextHeight}px`;
  }, [notes]);

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 border-t bg-white/95 backdrop-blur dark:bg-[#0b1220]/95 dark:border-darkBorder">
      <div className="max-w-6xl mx-auto px-4 py-3 flex flex-col gap-3">
        <div className="flex flex-col lg:flex-row lg:items-center gap-3">
          <div className="flex items-center gap-2 text-sm flex-wrap">
            {mode === 'pairwise' && (
              <>
                {['A', 'B', '平局', '都不好'].map((option) => (
                  <button
                    key={option}
                    className={classNames(
                      'px-3 py-2 rounded border text-sm focus:outline-none focus:ring',
                      pairwiseChoice === option
                        ? 'bg-emerald-600 text-white border-emerald-600'
                        : 'bg-white text-slate-700 border-gray-200 hover:bg-gray-50 dark:bg-[#111827] dark:text-gray-100 dark:border-darkBorder dark:hover:bg-gray-800'
                    )}
                    onClick={() => onPairwiseSelect(option as PairwiseChoice)}
                    aria-label={`选择 ${option}`}
                  >
                    {option === 'A' && 'A 更好'}
                    {option === 'B' && 'B 更好'}
                    {option === '平局' && '平局'}
                    {option === '都不好' && '都不好'}
                  </button>
                ))}
              </>
            )}
            {mode === 'listwise' && (
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs text-slate-500 dark:text-gray-300">最佳</span>
                  {(candidateIds.length ? candidateIds : candidateOrder).map((c) => (
                    <button
                      key={`best-${c}`}
                      className={classNames(
                        'px-3 py-1 rounded border text-sm focus:outline-none focus:ring',
                        listwiseChoice?.best === c
                          ? 'bg-emerald-600 text-white border-emerald-600'
                          : 'bg-white text-slate-700 border-gray-200 hover:bg-gray-50 dark:bg-[#111827] dark:text-gray-100 dark:border-darkBorder dark:hover:bg-gray-800'
                      )}
                      onClick={() => onListwiseSelect('best', c)}
                    >
                      {c}
                    </button>
                  ))}
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs text-slate-500 dark:text-gray-300">最差</span>
                  {(candidateIds.length ? candidateIds : candidateOrder).map((c) => (
                    <button
                      key={`worst-${c}`}
                      className={classNames(
                        'px-3 py-1 rounded border text-sm focus:outline-none focus:ring',
                        listwiseChoice?.worst === c
                          ? 'bg-red-100 text-red-700 border-red-200 dark:bg-red-900/40 dark:text-red-200 dark:border-red-800'
                          : 'bg-white text-slate-700 border-gray-200 hover:bg-gray-50 dark:bg-[#111827] dark:text-gray-100 dark:border-darkBorder dark:hover:bg-gray-800'
                      )}
                      onClick={() => onListwiseSelect('worst', c)}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
          <div className="flex items-center gap-2 text-sm flex-wrap">
            <span className="text-xs text-slate-500 dark:text-gray-300">置信度</span>
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                className={classNames(
                  'h-8 w-8 rounded-full border text-sm focus:outline-none focus:ring',
                  confidence === n
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-white text-slate-700 border-gray-200 hover:bg-gray-50 dark:bg-[#111827] dark:text-gray-100 dark:border-darkBorder dark:hover:bg-gray-800'
                )}
                onClick={() => onConfidenceChange(n as 1 | 2 | 3 | 4 | 5)}
                aria-label={`置信度 ${n}`}
              >
                {n}
              </button>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <div className="text-xs text-slate-500 dark:text-gray-300">原因标签</div>
          <ReasonTags selected={reasons} onToggle={onToggleReason} />
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-xs text-slate-500 dark:text-gray-300" htmlFor="notes">
            备注（1-6 行自动伸缩）
          </label>
          <textarea
            id="notes"
            ref={textRef}
            value={notes}
            onChange={(e) => onNotesChange(e.target.value)}
            className="w-full rounded border border-gray-200 dark:border-darkBorder bg-white dark:bg-[#111827] text-sm p-3 focus:outline-none focus:ring"
            rows={1}
            aria-label="备注"
          />
        </div>
        <div className="flex items-center justify-between">
          <div className="text-xs text-gray-400">Enter 保存，J/K 跳转，? 查看快捷键</div>
          <div className="flex items-center gap-2">
            <button
              className="px-3 py-2 rounded border text-sm text-slate-700 hover:bg-gray-50 dark:text-gray-100 dark:border-darkBorder dark:hover:bg-gray-800 focus:outline-none focus:ring"
              onClick={onReset}
            >
              重置
            </button>
            <button
              className="px-3 py-2 rounded border text-sm text-slate-700 hover:bg-gray-50 dark:text-gray-100 dark:border-darkBorder dark:hover:bg-gray-800 focus:outline-none focus:ring"
              onClick={onSkip}
            >
              跳过 (S)
            </button>
            <button
              className="px-4 py-2 rounded text-sm bg-emerald-600 text-white hover:bg-emerald-700 focus:outline-none focus:ring"
              onClick={onSave}
            >
              保存并下一条 (Enter)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ActionBar;
