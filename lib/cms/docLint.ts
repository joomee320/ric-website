// Finds Doc-structure mistakes that archieml accepts without complaint, so the
// editor gets a direct message instead of a confusing side effect:
//   - the same field twice in a section (archieml keeps only the last one)
//   - the same section or list twice
//   - text between two sections (archieml ignores it, so it never reaches the page)
// Text above the first section and below the last one is allowed: it is where
// editor instructions go.
//
// Pure function: no I/O. Line patterns mirror archieml 0.5, like droppedText.ts.

const KEY_LINE = /^\s*([^\s[\\\]{}:]+)[ \t\r]*:/;
const COMMAND_LINE = /^\s*:[ \t\r]*(endskip|ignore|skip|end)/i;
const SCOPE_LINE = /^\s*([[{])[ \t\r]*([+.]*)[ \t\r]*([^\s[\\\]{}:]*)[ \t\r]*[\]}]/;

export interface DuplicateKey {
  section: string;
  key: string;
  count: number;
  /** Trimmed lines of every occurrence except the last (the ones archieml drops). */
  droppedLines: string[];
}

export interface DuplicateScope {
  /** How the line is written, e.g. "{home_page}" or "[faq_list]". */
  fence: string;
  name: string;
  count: number;
}

export interface DocLint {
  duplicateKeys: DuplicateKey[];
  duplicateScopes: DuplicateScope[];
  /** Trimmed lines between two top-level sections. */
  textBetweenSections: string[];
}

interface Occurrence {
  lines: string[];
}

export function lintDoc(sourceText: string): DocLint {
  const scopeCounts = new Map<string, DuplicateScope>();
  // section → key → occurrences, only for fields directly in a {section}.
  const keys = new Map<string, Map<string, Occurrence[]>>();
  const textBetweenSections: string[] = [];

  let stack: { bracket: string; name: string }[] = [];
  let current: Occurrence | null = null; // the field the following lines belong to
  let seenSection = false;
  let outside: string[] = []; // lines after a section closed, before the next one opens
  let skipping = false;

  for (const rawLine of sourceText.split('\n')) {
    const line = rawLine.trim();
    const command = rawLine.match(COMMAND_LINE)?.[1]?.toLowerCase();
    if (command === 'ignore') break;
    if (command === 'skip') skipping = true;
    if (command === 'endskip') skipping = false;
    if (command === 'end') current = null;
    if (command || skipping) continue;

    const scope = rawLine.match(SCOPE_LINE);
    if (scope) {
      const [, bracket, flags, name] = scope;
      current = null;
      if (!name) {
        stack.pop();
        continue;
      }
      if (flags.includes('.')) {
        stack.push({ bracket, name });
        continue;
      }
      // A new top-level section: text waiting outside was between two sections.
      if (seenSection) textBetweenSections.push(...outside);
      outside = [];
      seenSection = true;
      stack = [{ bracket, name }];

      const fence = bracket === '{' ? `{${name}}` : `[${name}]`;
      const entry = scopeCounts.get(fence) ?? { fence, name, count: 0 };
      entry.count += 1;
      scopeCounts.set(fence, entry);
      continue;
    }

    if (stack.length === 0) {
      // Key lines here are reported by the schema (unknown section / outside a section).
      if (line && !KEY_LINE.test(rawLine)) outside.push(line);
      continue;
    }

    const key = rawLine.match(KEY_LINE)?.[1];
    const inSectionObject = stack.length === 1 && stack[0].bracket === '{';
    if (key && inSectionObject) {
      const section = stack[0].name;
      const sectionKeys = keys.get(section) ?? new Map<string, Occurrence[]>();
      keys.set(section, sectionKeys);
      const occurrences = sectionKeys.get(key) ?? [];
      sectionKeys.set(key, occurrences);
      current = { lines: [line] };
      occurrences.push(current);
      continue;
    }
    if (key) {
      current = null; // list items: a repeated key starts a new item, not a duplicate
      continue;
    }
    if (current && line) current.lines.push(line);
  }

  const duplicateKeys: DuplicateKey[] = [];
  for (const [section, sectionKeys] of keys) {
    for (const [key, occurrences] of sectionKeys) {
      if (occurrences.length < 2) continue;
      duplicateKeys.push({
        section,
        key,
        count: occurrences.length,
        droppedLines: occurrences.slice(0, -1).flatMap((occurrence) => occurrence.lines),
      });
    }
  }

  return {
    duplicateKeys,
    duplicateScopes: [...scopeCounts.values()].filter((scope) => scope.count > 1),
    textBetweenSections,
  };
}
