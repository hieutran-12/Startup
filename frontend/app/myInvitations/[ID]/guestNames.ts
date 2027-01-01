import { lineError, singleLine } from '@/app/invitation/API';
type Problem = { line: string; reason: string };
const marker = /^\s*(?:\d{1,3}\s*[.)](?!\d)|[-–•*+])\s*/u;
const heading = /^(?:stt|số thứ tự|(?:họ (?:và |& )?)?tên(?: khách)?(?: mời)?)$/iu;
const pick = (line: string) => line.split('\t').map(singleLine).find((cell) => cell && !/^\d+[.)]?$/.test(cell)) ?? '';
export function readNames(text: string, max: number, existing: string[]) {
  const seen = new Set(existing.map((name) => name.toLowerCase()));
  const names: string[] = [];
  const problems: Problem[] = [];
  let repeated = 0;
  for (const line of text.split(/\r\n?|\n/)) {
    const name = singleLine(pick(line).replace(marker, ''));
    if (!name || heading.test(name)) continue;
    const reason = lineError(name, max);
    const key = name.toLowerCase();
    if (reason) problems.push({ line, reason });
    else if (seen.has(key)) repeated += 1;
    else {
      seen.add(key);
      names.push(name);
    }
  }
  return { names, problems, repeated };
}