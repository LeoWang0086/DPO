import React from 'react';
import classNames from 'classnames';
import { useAppStore } from '../store/useAppStore';

const Toast: React.FC = () => {
  const { toasts } = useAppStore();

  if (!toasts.length) return null;

  return (
    <div className="fixed top-4 right-4 z-50 space-y-2">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={classNames(
            'px-4 py-3 rounded shadow-lg text-sm border bg-white dark:bg-[#0b1220] dark:border-darkBorder',
            toast.type === 'success' && 'border-emerald-200 text-emerald-700 dark:text-emerald-200',
            toast.type === 'error' && 'border-red-200 text-red-700 dark:text-red-200',
            toast.type === 'info' && 'border-blue-200 text-blue-700 dark:text-blue-200'
          )}
        >
          {toast.message}
        </div>
      ))}
    </div>
  );
};

export default Toast;
