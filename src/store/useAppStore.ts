import { create } from 'zustand';
import { Label, Task, ToastItem } from '../types';

const storageKey = (datasetName: string) => `dpo-labels-${datasetName}`;

const readStoredLabels = (datasetName: string): Record<string, Label> => {
  try {
    const raw = localStorage.getItem(storageKey(datasetName));
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Label[];
    return parsed.reduce<Record<string, Label>>((acc, label) => {
      acc[label.taskId] = label;
      return acc;
    }, {});
  } catch (err) {
    console.error('读取本地标签失败', err);
    return {};
  }
};

const persistLabels = (datasetName: string, labels: Record<string, Label>) => {
  const all = Object.values(labels);
  localStorage.setItem(storageKey(datasetName), JSON.stringify(all));
};

interface AppState {
  datasetName: string;
  tasks: Task[];
  labels: Record<string, Label>;
  skipped: string[];
  currentTaskId?: string;
  searchTerm: string;
  mode: 'pairwise' | 'listwise';
  enableListwise: boolean;
  toasts: ToastItem[];
  loadDataset: (datasetName: string, tasks: Task[]) => void;
  setDatasetName: (name: string) => void;
  setMode: (mode: 'pairwise' | 'listwise') => void;
  toggleListwise: () => void;
  setSearchTerm: (value: string) => void;
  selectTask: (taskId: string) => void;
  nextTask: () => void;
  prevTask: () => void;
  saveLabel: (label: Label) => void;
  skipTask: (taskId: string) => void;
  removeSkip: (taskId: string) => void;
  addToast: (toast: Omit<ToastItem, 'id'>) => void;
  removeToast: (id: number) => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  datasetName: '示例数据集',
  tasks: [],
  labels: {},
  skipped: [],
  currentTaskId: undefined,
  searchTerm: '',
  mode: 'pairwise',
  enableListwise: false,
  toasts: [],
  loadDataset: (datasetName, tasks) => {
    const stored = readStoredLabels(datasetName);
    set({
      datasetName,
      tasks,
      labels: stored,
      skipped: [],
      currentTaskId: tasks[0]?.id,
    });
  },
  setDatasetName: (name) =>
    set((state) => ({
      datasetName: name,
      labels: readStoredLabels(name),
      skipped: [],
    })),
  setMode: (mode) => set({ mode }),
  toggleListwise: () =>
    set((state) => {
      const next = !state.enableListwise;
      return { enableListwise: next, mode: next ? state.mode : 'pairwise' };
    }),
  setSearchTerm: (value) => set({ searchTerm: value }),
  selectTask: (taskId) => set({ currentTaskId: taskId }),
  nextTask: () => {
    const { tasks, currentTaskId } = get();
    if (!tasks.length) return;
    const idx = tasks.findIndex((t) => t.id === currentTaskId);
    const next = tasks[(idx + 1) % tasks.length];
    set({ currentTaskId: next.id });
  },
  prevTask: () => {
    const { tasks, currentTaskId } = get();
    if (!tasks.length) return;
    const idx = tasks.findIndex((t) => t.id === currentTaskId);
    const prev = tasks[(idx - 1 + tasks.length) % tasks.length];
    set({ currentTaskId: prev.id });
  },
  saveLabel: (label) => {
    const { datasetName } = get();
    set((state) => {
      const next = { ...state.labels, [label.taskId]: label };
      persistLabels(datasetName, next);
      return { labels: next, skipped: state.skipped.filter((id) => id !== label.taskId) };
    });
  },
  skipTask: (taskId) =>
    set((state) => ({
      skipped: state.skipped.includes(taskId) ? state.skipped : [...state.skipped, taskId],
      labels: Object.fromEntries(Object.entries(state.labels).filter(([id]) => id !== taskId)),
    })),
  removeSkip: (taskId) => set((state) => ({ skipped: state.skipped.filter((id) => id !== taskId) })),
  addToast: (toast) => {
    const id = Date.now() + Math.random();
    set((state) => ({ toasts: [...state.toasts, { ...toast, id }] }));
    setTimeout(() => get().removeToast(id), 2600);
  },
  removeToast: (id) => set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) })),
}));
