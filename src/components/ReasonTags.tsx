import React from 'react';
import classNames from 'classnames';
import { reasonOptions } from '../utils/validators';

interface Props {
  selected: string[];
  onToggle: (reason: string) => void;
}

const ReasonTags: React.FC<Props> = ({ selected, onToggle }) => {
  return (
    <div className="flex flex-wrap gap-2">
      {reasonOptions.map((reason) => {
        const active = selected.includes(reason);
        return (
          <button
            key={reason}
            className={classNames(
              'px-3 py-1 rounded-full border text-xs transition focus:outline-none focus:ring',
              active
                ? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-200 dark:border-emerald-800'
                : 'bg-white text-slate-700 border-gray-200 hover:bg-gray-50 dark:bg-[#111827] dark:text-gray-200 dark:border-darkBorder dark:hover:bg-gray-800'
            )}
            onClick={() => onToggle(reason)}
          >
            {reason}
          </button>
        );
      })}
    </div>
  );
};

export default ReasonTags;
