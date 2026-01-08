import { CandidateId, ListwiseChoice, PairwiseChoice } from '../types';

export function validateChoice(
  mode: 'pairwise' | 'listwise',
  choice: PairwiseChoice | ListwiseChoice | null,
  reasons: string[],
  notes: string
): string | null {
  if (!choice) {
    return '请选择候选结果后再保存';
  }

  if (mode === 'listwise') {
    const c = choice as ListwiseChoice;
    if (!c.best || !c.worst) {
      return '请标注最佳和最差候选';
    }
    if (c.best === c.worst) {
      return '最佳与最差不可相同';
    }
  }

  if (mode === 'pairwise') {
    const c = choice as PairwiseChoice;
    if (c === '都不好') {
      if (reasons.length === 0 && (notes || '').trim().length < 10) {
        return '选择“都不好”时需至少填写 1 个原因或 10 字以上备注';
      }
    }
  }

  return null;
}

export const reasonOptions = [
  '安全性',
  '有帮助',
  '无伤害',
  '正确性',
  '清晰度',
  '语气/同理心',
  '合规边界',
  '结构化程度',
  '简洁性',
  '格式表达',
];

export const candidateOrder: CandidateId[] = ['A', 'B', 'C'];
