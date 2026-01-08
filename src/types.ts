export type Persona = '学生' | '教师';
export type CandidateId = 'A' | 'B' | 'C';
export type Role = 'system' | 'user' | 'assistant';

export interface Message {
  role: Role;
  content: string;
}

export interface Task {
  id: string;
  persona: Persona;
  scenarioTags: string[];
  contextMessages: Message[];
  candidates: Array<{ id: CandidateId; content: string }>;
}

export type PairwiseChoice = 'A' | 'B' | '平局' | '都不好';
export type ListwiseChoice = { best: CandidateId; worst: CandidateId };

export interface Label {
  taskId: string;
  datasetName: string;
  mode: 'pairwise' | 'listwise';
  choice: PairwiseChoice | ListwiseChoice;
  confidence: 1 | 2 | 3 | 4 | 5;
  reasons: string[];
  notes?: string;
  createdAt: string;
}

export interface ToastItem {
  id: number;
  type: 'success' | 'error' | 'info';
  message: string;
}
