export function parseJSONL<T>(text: string): { data: T[]; errors: string[] } {
  const lines = text.split(/\r?\n/).filter((l) => l.trim().length > 0);
  const data: T[] = [];
  const errors: string[] = [];

  lines.forEach((line, idx) => {
    try {
      const parsed = JSON.parse(line) as T;
      data.push(parsed);
    } catch (err) {
      errors.push(`第 ${idx + 1} 行解析失败: ${(err as Error).message}`);
    }
  });

  return { data, errors };
}

export function toJSONL(items: unknown[]): string {
  return items.map((item) => JSON.stringify(item)).join('\n');
}

export function downloadTextFile(filename: string, content: string) {
  const blob = new Blob([content], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}
