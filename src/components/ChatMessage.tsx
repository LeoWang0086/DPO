import React from 'react';
import classNames from 'classnames';
import { Role } from '../types';

interface Props {
  role: Role;
  content: string;
}

const roleLabel: Record<Role, string> = {
  system: '系统',
  user: '用户',
  assistant: '助手',
};

export const ChatMessage: React.FC<Props> = ({ role, content }) => {
  const isUser = role === 'user';
  const isSystem = role === 'system';

  return (
    <div
      className={classNames('flex gap-2 rounded-lg p-3 border shadow-sm', {
        'bg-white border-gray-200 dark:bg-[#111827] dark:border-darkBorder': true,
      })}
      aria-label={`${roleLabel[role]}消息`}
    >
      <div
        className={classNames(
          'text-xs font-medium px-2 py-1 rounded-full self-start border',
          isUser && 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-200',
          isSystem && 'bg-gray-100 text-gray-600 border-gray-200 dark:bg-gray-800 dark:text-gray-200 dark:border-gray-700',
          !isUser && !isSystem && 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/30 dark:text-blue-100'
        )}
      >
        {roleLabel[role]}
      </div>
      <div className="text-sm leading-relaxed whitespace-pre-wrap text-slate-800 dark:text-gray-100">{content}</div>
    </div>
  );
};
