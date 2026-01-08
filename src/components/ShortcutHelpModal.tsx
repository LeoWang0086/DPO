import React from 'react';
import { shortcutList } from '../utils/shortcuts';

interface Props {
  open: boolean;
  onClose: () => void;
}

const ShortcutHelpModal: React.FC<Props> = ({ open, onClose }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white dark:bg-[#0b1220] rounded-lg shadow-lg w-full max-w-md p-5 border border-gray-200 dark:border-darkBorder">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">快捷键</h2>
          <button className="text-sm text-slate-500 hover:text-slate-700 dark:text-gray-300" onClick={onClose}>
            关闭
          </button>
        </div>
        <div className="grid grid-cols-2 gap-3 text-sm">
          {shortcutList.map((s) => (
            <div
              key={s.key}
              className="flex items-center gap-2 rounded border border-gray-200 dark:border-darkBorder px-3 py-2 bg-gray-50 dark:bg-gray-800"
            >
              <span className="px-2 py-1 rounded bg-white dark:bg-[#0b1220] border border-gray-300 dark:border-darkBorder text-xs font-mono">
                {s.key}
              </span>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ShortcutHelpModal;
