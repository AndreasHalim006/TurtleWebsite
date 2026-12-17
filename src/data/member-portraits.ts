import { createHash } from 'node:crypto';

export const portraitWidths = [240, 360, 480, 672] as const;

export function portraitId(path: string, width: number) {
  const key = createHash('sha256').update(path).digest('hex').slice(0, 16);
  return `${key}-${width}`;
}
