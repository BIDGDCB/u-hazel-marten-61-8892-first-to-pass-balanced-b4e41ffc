// Balanced brackets checker: one true/false verdict per input line.
// Only the six bracket characters count, wherever they stand (quotes,
// backslashes and comments have no special meaning). A line ends at LF only.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';

const name = readdirSync('/input')[0];
const text = readFileSync('/input/' + name, 'utf8');

const verdicts: string[] = [];
const stack: string[] = [];
let ok = true;

// Single pass over code units is enough: the six brackets and LF are ASCII,
// and no other character (including surrogate halves) can match them.
for (let i = 0; i < text.length; i++) {
  const ch = text[i];
  if (ch === '\n') {
    verdicts.push(ok && stack.length === 0 ? 'true' : 'false');
    stack.length = 0;
    ok = true;
  } else if (ch === '(' || ch === '[' || ch === '{') {
    stack.push(ch);
  } else if (ch === ')' || ch === ']' || ch === '}') {
    const open = stack.pop();
    if (
      (ch === ')' && open !== '(') ||
      (ch === ']' && open !== '[') ||
      (ch === '}' && open !== '{')
    ) {
      ok = false;
    }
  }
}
// Spec files end with LF; this only guards a final unterminated line.
if (text.length > 0 && !text.endsWith('\n')) {
  verdicts.push(ok && stack.length === 0 ? 'true' : 'false');
}

writeFileSync('/output/' + name.slice(0, -2) + 'out', verdicts.join('\n') + '\n');
