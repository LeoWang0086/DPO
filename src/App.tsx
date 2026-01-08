import React, { useCallback, useEffect, useMemo, useState } from 'react';
import HeaderBar from './components/HeaderBar';
import Sidebar from './components/Sidebar';
import ContextViewer from './components/ContextViewer';
import CandidatePanel from './components/CandidatePanel';
import ActionBar from './components/ActionBar';
import ShortcutHelpModal from './components/ShortcutHelpModal';
import Toast from './components/Toast';
import { useAppStore } from './store/useAppStore';
import { mockDatasetName, mockTasks } from './mock/mockTasks';
import { CandidateId, Label, ListwiseChoice, PairwiseChoice, Task } from './types';
import { downloadTextFile, toJSONL } from './utils/jsonl';
import { candidateOrder, validateChoice } from './utils/validators';

const App: React.FC = () => {
  const {
    datasetName,
    tasks,
    labels,
    skipped,
    currentTaskId,
    searchTerm,
    mode,
    enableListwise,
    loadDataset,
    setDatasetName,
    setMode,
    setSearchTerm,
    selectTask,
    nextTask,
    prevTask,
    saveLabel,
    skipTask,
    addToast,
    toggleListwise,
  } = useAppStore();

  const [pairwiseChoice, setPairwiseChoice] = useState<PairwiseChoice | null>(null);
  const [listwiseChoice, setListwiseChoice] = useState<ListwiseChoice | null>(null);
  const [confidence, setConfidence] = useState<1 | 2 | 3 | 4 | 5>(3);
  const [reasons, setReasons] = useState<string[]>([]);
  const [notes, setNotes] = useState('');
  const [focusedCandidate, setFocusedCandidate] = useState<CandidateId | null>(null);
  const [tabCandidate, setTabCandidate] = useState<CandidateId>('A');
  const [showShortcuts, setShowShortcuts] = useState(false);
  const [importErrors, setImportErrors] = useState<string[]>([]);
  const [isDark, setIsDark] = useState<boolean>(() => document.documentElement.classList.contains('dark'));

  const effectiveMode = enableListwise ? mode : 'pairwise';

  useEffect(() => {
    loadDataset(mockDatasetName, mockTasks);
  }, [loadDataset]);

  useEffect(() => {
    const storedTheme = localStorage.getItem('dpo-theme');
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const shouldDark = storedTheme ? storedTheme === 'dark' : prefersDark;
    document.documentElement.classList.toggle('dark', shouldDark);
    setIsDark(shouldDark);
  }, []);

  useEffect(() => {
    if (focusedCandidate) {
      setTabCandidate(focusedCandidate);
    }
  }, [focusedCandidate]);

  const currentTask = useMemo(() => tasks.find((t) => t.id === currentTaskId), [tasks, currentTaskId]);
  const currentLabel: Label | undefined = currentTaskId ? labels[currentTaskId] : undefined;

  const resetStateFromLabel = (label?: Label) => {
    if (label) {
      if (label.mode === 'pairwise') {
        setPairwiseChoice(label.choice as PairwiseChoice);
        setListwiseChoice(null);
      } else {
        setListwiseChoice(label.choice as ListwiseChoice);
        setPairwiseChoice(null);
      }
      setConfidence(label.confidence);
      setReasons(label.reasons);
      setNotes(label.notes || '');
    } else {
      setPairwiseChoice(null);
      setListwiseChoice(null);
      setConfidence(3);
      setReasons([]);
      setNotes('');
    }
  };

  useEffect(() => {
    resetStateFromLabel(currentLabel);
    setFocusedCandidate(null);
    if (currentTask) {
      const firstId =
        candidateOrder.find((c) => currentTask.candidates.some((cc) => cc.id === c)) ||
        (currentTask.candidates[0]?.id as CandidateId | undefined) ||
        'A';
      setTabCandidate(firstId as CandidateId);
    }
  }, [currentTask, currentTaskId, currentLabel, effectiveMode]);

  const handleToggleTheme = () => {
    const next = !isDark;
    document.documentElement.classList.toggle('dark', next);
    localStorage.setItem('dpo-theme', next ? 'dark' : 'light');
    setIsDark(next);
  };

  const handleToggleReason = (reason: string) => {
    setReasons((prev) => (prev.includes(reason) ? prev.filter((r) => r !== reason) : [...prev, reason]));
  };

  const handleSave = useCallback(() => {
    if (!currentTask) return;
    const choice = effectiveMode === 'pairwise' ? pairwiseChoice : listwiseChoice;
    const validation = validateChoice(effectiveMode, choice, reasons, notes);
    if (validation) {
      addToast({ type: 'error', message: validation });
      return;
    }
    const label: Label = {
      taskId: currentTask.id,
      datasetName,
      mode: effectiveMode,
      choice: choice!,
      confidence,
      reasons,
      notes,
      createdAt: new Date().toISOString(),
    };
    saveLabel(label);
    addToast({ type: 'success', message: '保存成功' });
    nextTask();
  }, [addToast, confidence, currentTask, datasetName, effectiveMode, listwiseChoice, nextTask, notes, pairwiseChoice, reasons, saveLabel]);

  const handleSkip = useCallback(() => {
    if (!currentTask) return;
    skipTask(currentTask.id);
    addToast({ type: 'info', message: '已跳过当前任务' });
    nextTask();
  }, [addToast, currentTask, nextTask, skipTask]);

  const handleImport = (name: string, imported: Task[], errors: string[]) => {
    if (!imported.length) {
      addToast({ type: 'error', message: '导入失败：未获取到任务数据' });
      setImportErrors(errors);
      return;
    }
    loadDataset(name, imported);
    setImportErrors(errors);
    if (errors.length) {
      addToast({ type: 'error', message: '部分行导入失败，请查看错误列表' });
    } else {
      addToast({ type: 'success', message: '导入成功' });
    }
  };

  const handleExportLabels = () => {
    const values = Object.values(labels);
    if (!values.length) {
      addToast({ type: 'info', message: '暂无可导出的标签' });
      return;
    }
    downloadTextFile('labels.jsonl', toJSONL(values));
    addToast({ type: 'success', message: '已导出 labels.jsonl' });
  };

  const handleExportMerged = () => {
    if (!tasks.length) {
      addToast({ type: 'info', message: '暂无任务可导出' });
      return;
    }
    const merged = tasks.map((task) => ({ ...task, label: labels[task.id] || null }));
    downloadTextFile('merged.jsonl', toJSONL(merged));
    addToast({ type: 'success', message: '已导出 merged.jsonl' });
  };

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      addToast({ type: 'success', message: '复制成功' });
    } catch (err) {
      console.error(err);
      addToast({ type: 'error', message: '复制失败，请检查浏览器权限' });
    }
  };

  const handleReset = useCallback(() => {
    resetStateFromLabel(undefined);
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement;
      const isInputting = ['INPUT', 'TEXTAREA'].includes(target?.tagName || '');
      const lower = event.key.toLowerCase();

      if (lower === '?' || (event.shiftKey && event.key === '?')) {
        event.preventDefault();
        setShowShortcuts(true);
        return;
      }

      const isTextarea = target?.tagName === 'TEXTAREA';
      if (isTextarea && event.shiftKey && lower === 'enter') {
        return; // 允许 Shift+Enter 换行
      }
      if (isInputting && !['enter'].includes(lower)) return;

      if (lower === 'a' && effectiveMode === 'pairwise') {
        setPairwiseChoice('A');
      } else if (lower === 'b' && effectiveMode === 'pairwise') {
        setPairwiseChoice('B');
      } else if (lower === 't' && effectiveMode === 'pairwise') {
        setPairwiseChoice('平局');
      } else if (lower === 'x' && effectiveMode === 'pairwise') {
        setPairwiseChoice('都不好');
      } else if (['1', '2', '3', '4', '5'].includes(lower)) {
        setConfidence(Number(lower) as 1 | 2 | 3 | 4 | 5);
      } else if (lower === 'enter') {
        event.preventDefault();
        handleSave();
      } else if (lower === 'j') {
        nextTask();
      } else if (lower === 'k') {
        prevTask();
      } else if (lower === 's') {
        handleSkip();
      } else if (lower === 'r') {
        handleReset();
      }
    };

    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [effectiveMode, handleReset, handleSave, handleSkip, nextTask, prevTask]);

  const sortedCandidates = useMemo(() => {
    if (!currentTask) return [] as { id: CandidateId; content: string }[];
    return [...currentTask.candidates].sort(
      (a, b) => candidateOrder.indexOf(a.id) - candidateOrder.indexOf(b.id)
    ) as { id: CandidateId; content: string }[];
  }, [currentTask]);

  const displayCandidates = useMemo(
    () => (effectiveMode === 'pairwise' ? sortedCandidates.slice(0, 2) : sortedCandidates),
    [effectiveMode, sortedCandidates]
  );

  const visibleCandidates = focusedCandidate
    ? displayCandidates.filter((c) => c.id === focusedCandidate)
    : displayCandidates;

  return (
    <div className={isDark ? 'dark' : ''}>
      <div className="min-h-screen bg-gray-50 dark:bg-[#0b1220] text-slate-900 dark:text-gray-50 flex">
        <Sidebar
          datasetName={datasetName}
          tasks={tasks}
          labels={labels}
          skipped={skipped}
          currentTaskId={currentTaskId}
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          onSelectTask={selectTask}
          onToggleTheme={handleToggleTheme}
          isDark={isDark}
          onImport={handleImport}
          onDatasetNameChange={setDatasetName}
          onExportLabels={handleExportLabels}
          onExportMerged={handleExportMerged}
          enableListwise={enableListwise}
          onToggleListwiseFlag={toggleListwise}
        />
        <div className="flex-1 flex flex-col min-h-screen">
          <HeaderBar
            datasetName={datasetName}
            mode={effectiveMode}
            enableListwise={enableListwise}
            onModeChange={setMode}
            onOpenShortcuts={() => setShowShortcuts(true)}
          />
          <main className="flex-1 overflow-y-auto px-6 pb-40">
            {importErrors.length > 0 && (
              <div className="max-w-4xl mx-auto mt-4 p-3 border border-red-200 bg-red-50 text-sm text-red-700 rounded dark:bg-red-900/30 dark:border-red-800 dark:text-red-100">
                导入错误：
                <ul className="list-disc pl-5 mt-1 space-y-1">
                  {importErrors.map((err, idx) => (
                    <li key={idx}>{err}</li>
                  ))}
                </ul>
              </div>
            )}
            <div className="max-w-6xl mx-auto space-y-4 mt-4">
              <section className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-darkBorder rounded-xl p-5 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <div className="text-sm text-slate-500 dark:text-gray-300">
                    角色：{currentTask?.persona || '--'} · 标签：{currentTask?.scenarioTags.join(' / ') || '--'}
                  </div>
                  <div className="text-xs text-slate-400">上下文</div>
                </div>
                {currentTask ? (
                  <ContextViewer messages={currentTask.contextMessages} />
                ) : (
                  <div className="text-sm text-slate-500">暂无任务</div>
                )}
              </section>
              <section className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-darkBorder rounded-xl p-5 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <div className="text-sm font-semibold">候选回复对比</div>
                  <div className="text-xs text-slate-500 dark:text-gray-300">支持复制、折叠、聚焦</div>
                </div>
                <div className="md:hidden flex gap-2 mb-3">
                  {displayCandidates.map((c) => (
                    <button
                      key={c.id}
                      className={`px-3 py-1 rounded-full border text-sm focus:outline-none focus:ring ${
                        tabCandidate === c.id
                          ? 'bg-emerald-600 text-white border-emerald-600'
                          : 'bg-white text-slate-700 border-gray-200 dark:bg-[#111827] dark:text-gray-100 dark:border-darkBorder'
                      }`}
                      onClick={() => setTabCandidate(c.id)}
                    >
                      候选 {c.id}
                    </button>
                  ))}
                </div>
                <div className="hidden md:grid md:grid-cols-2 xl:grid-cols-3 gap-4">
                  {visibleCandidates.map((c) => (
                    <CandidatePanel
                      key={c.id}
                      candidateId={c.id}
                      content={c.content}
                      isFocused={focusedCandidate === c.id}
                      onFocus={setFocusedCandidate}
                      onCopy={handleCopy}
                      highlighted={pairwiseChoice === c.id || listwiseChoice?.best === c.id}
                    />
                  ))}
                </div>
                <div className="md:hidden">
                  {(focusedCandidate
                    ? displayCandidates.filter((c) => c.id === focusedCandidate)
                    : displayCandidates.filter((c) => c.id === tabCandidate)
                  ).map((c) => (
                    <CandidatePanel
                      key={c.id}
                      candidateId={c.id}
                      content={c.content}
                      isFocused={focusedCandidate === c.id}
                      onFocus={setFocusedCandidate}
                      onCopy={handleCopy}
                      highlighted={pairwiseChoice === c.id || listwiseChoice?.best === c.id}
                    />
                  ))}
                </div>
              </section>
            </div>
          </main>
        </div>
      </div>
      <ActionBar
        mode={effectiveMode}
        pairwiseChoice={pairwiseChoice}
        onPairwiseSelect={(v) => setPairwiseChoice(v)}
        listwiseChoice={listwiseChoice}
        onListwiseSelect={(field, value) =>
          setListwiseChoice((prev) => ({ ...(prev || {}), [field]: value }) as ListwiseChoice)
        }
        candidateIds={(effectiveMode === 'pairwise' ? displayCandidates : sortedCandidates).map((c) => c.id)}
        confidence={confidence}
        onConfidenceChange={setConfidence}
        reasons={reasons}
        onToggleReason={handleToggleReason}
        notes={notes}
        onNotesChange={setNotes}
        onSave={handleSave}
        onSkip={handleSkip}
        onReset={handleReset}
      />
      <ShortcutHelpModal open={showShortcuts} onClose={() => setShowShortcuts(false)} />
      <Toast />
    </div>
  );
};

export default App;
