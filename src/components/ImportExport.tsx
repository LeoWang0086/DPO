import React, { useRef, useState } from 'react';
import { Task } from '../types';
import { parseJSONL } from '../utils/jsonl';

interface Props {
  datasetName: string;
  onDatasetNameChange: (name: string) => void;
  onImport: (datasetName: string, tasks: Task[], errors: string[]) => void;
  onExportLabels: () => void;
  onExportMerged: () => void;
}

const ImportExport: React.FC<Props> = ({ datasetName, onDatasetNameChange, onImport, onExportLabels, onExportMerged }) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [localName, setLocalName] = useState(datasetName);

  React.useEffect(() => {
    setLocalName(datasetName);
  }, [datasetName]);

  const handleFile = async (file: File) => {
    const text = await file.text();
    const { data, errors } = parseJSONL<Task>(text);
    onDatasetNameChange(localName.trim() || datasetName);
    onImport(localName.trim() || datasetName, data, errors);
  };

  return (
    <div className="space-y-3">
      <div>
        <label className="text-xs text-slate-500 dark:text-gray-300">数据集名称</label>
        <input
          className="mt-1 w-full rounded border border-gray-200 dark:border-darkBorder bg-white dark:bg-[#111827] p-2 text-sm focus:outline-none focus:ring"
          value={localName}
          onChange={(e) => setLocalName(e.target.value)}
          onBlur={() => onDatasetNameChange(localName.trim() || datasetName)}
          placeholder="用于本地存储的键名"
        />
      </div>
      <div className="flex items-center gap-2">
        <button
          className="flex-1 px-3 py-2 rounded border text-sm text-slate-700 hover:bg-gray-50 dark:text-gray-100 dark:border-darkBorder dark:hover:bg-gray-800 focus:outline-none focus:ring"
          onClick={() => fileInputRef.current?.click()}
        >
          导入 JSONL
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept=".jsonl,application/json"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) handleFile(file);
            e.target.value = '';
          }}
        />
      </div>
      <div className="flex items-center gap-2">
        <button
          className="flex-1 px-3 py-2 rounded border text-sm text-slate-700 hover:bg-gray-50 dark:text-gray-100 dark:border-darkBorder dark:hover:bg-gray-800 focus:outline-none focus:ring"
          onClick={onExportLabels}
        >
          导出 labels.jsonl
        </button>
        <button
          className="flex-1 px-3 py-2 rounded border text-sm text-slate-700 hover:bg-gray-50 dark:text-gray-100 dark:border-darkBorder dark:hover:bg-gray-800 focus:outline-none focus:ring"
          onClick={onExportMerged}
        >
          导出 merged.jsonl
        </button>
      </div>
    </div>
  );
};

export default ImportExport;
