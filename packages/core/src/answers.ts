/** Accept a complete decimal, including a decimal comma, but never a numeric prefix like "2" in "2 kg". */
export function parseDecimal(input: string): number | null {
  const text = input.trim().replaceAll('−', '-').replace(',', '.');
  if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(text)) return null;
  const value = Number(text);
  return Number.isFinite(value) ? value : null;
}

type Blank = { numeric: false; answers: string[] } | { numeric: true; value: number; tol: number };

/** Use the same answers for author validation, grading and solution display. */
export function parseFillBlank(text: string) {
  const blanks: Blank[] = [];
  const problems: string[] = [];
  let index = 0;
  const tokenised = text.replace(/\{\{([^{}]*)\}\}/g, (_, raw: string) => {
    const body = raw.trim();
    index++;
    if (body.startsWith('=')) {
      const [answer, tolerance, extra] = body.slice(1).split('~');
      const value = parseDecimal(answer);
      const tol = tolerance === undefined ? 0 : parseDecimal(tolerance);
      if (value === null || tol === null || tol < 0 || extra !== undefined) {
        problems.push(`Blank ${index}: use {{=number}} or {{=number~tolerance}} with a non-negative tolerance.`);
      } else blanks.push({ numeric: true, value, tol });
    } else {
      const answers = body.split('|').map((a) => a.trim());
      if (answers.includes('')) problems.push(`Blank ${index}: every alternative needs an answer.`);
      else blanks.push({ numeric: false, answers });
    }
    return `\u2063${index - 1}\u2063`;
  });
  if (!index) problems.push('Use {{answer}} to mark a blank.');
  return { blanks, tokenised, problems };
}

export function checkBlank(blank: Blank, input: string, caseSensitive = false): boolean {
  const text = input.trim();
  if (!blank.numeric) return blank.answers.some((a) => caseSensitive ? a === text : a.toLowerCase() === text.toLowerCase());
  const value = parseDecimal(text);
  if (value === null) return false;
  if (blank.tol === 0) return value === blank.value;
  // Allow for rounding at a tolerance boundary, e.g. 1.1 - 1.
  const rounding = Number.EPSILON * Math.max(Math.abs(blank.value), Math.abs(value));
  return Math.abs(value - blank.value) <= blank.tol + rounding;
}

export type TableBlank = { answer: string | number; tolerance?: number; alternatives?: (string | number)[]; unit?: string };
export type TableCell = string | null | TableBlank;

const normalizeCell = (s: string) => s.trim().toLowerCase().replace(/\s+/g, ' ');

/** A selectable option must pass exactly the same check as an answer typed in the grid. */
export function checkTableCell(cell: TableBlank, input: string): boolean {
  if (!input.trim()) return false;
  return [cell.answer, ...(cell.alternatives ?? [])].some((target) =>
    typeof target === 'number'
      ? checkBlank({ numeric: true, value: target, tol: cell.tolerance ?? 0 }, input)
      : normalizeCell(target) === normalizeCell(input));
}
