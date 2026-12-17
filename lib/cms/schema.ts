// The content schema: the contract between the CMS pipeline and the UI.
// Fields must match docs/content-model.md. Do not change them without updating
// that file (and its changelog) first.
//
// Also turns validation problems into plain-English messages for editors.
// UI code may import the SiteContent type from this file, nothing else.

import { z } from 'zod';
import { findDroppedLines, type DroppedLine } from './droppedText';
import { lintDoc } from './docLint';

const requiredText = () => z.string().trim().min(1);
// Markdown that flatten() writes for bold, italic and links. One-line fields are
// shown as plain text, so formatting there would appear as ** or [] on the page.
const FORMATTING = /\*\*|\[[^\]]*\]\([^)]*\)|(^|[\s(])_[^_\s][^_]*_(?=$|[\s.,;:!?)])/;

const oneLine = () =>
  requiredText()
    .refine((value) => !value.includes('\n'), { message: 'one_line' })
    .refine((value) => !FORMATTING.test(value), { message: 'formatting' });

const teamMember = z.strictObject({
  name: oneLine(),
  role: oneLine(),
  bio: requiredText(),
});

const importantDate = z.strictObject({
  label: oneLine(),
  date: oneLine(),
});

const faqItem = z.strictObject({
  question: oneLine(),
  answer: requiredText(),
});

const itineraryStop = z.strictObject({
  city: oneLine(),
  days: oneLine(),
  description: requiredText(),
});

const itineraryActivity = z.strictObject({
  title: oneLine(),
  description: requiredText(),
  past_examples: requiredText(), // one item per line, plain text (D15)
});

export const SiteContentSchema = z.strictObject({
  home_page: z.strictObject({
    hero_title: oneLine(),
    hero_subtitle: oneLine(),
    mission_headline: oneLine(),
    mission_statement: requiredText(), // Markdown: bold, italic, links
  }),
  about_us: z.strictObject({
    story_text: requiredText(),
    team: z.array(teamMember).min(1),
  }),
  program_info: z.strictObject({
    eligibility: requiredText(),
    important_dates: z.array(importantDate).min(1),
  }),
  faq_list: z.array(faqItem).min(1),
  itinerary: z.strictObject({
    intro: requiredText(),
    intro_note: oneLine(),
    stops: z.array(itineraryStop).min(1),
    activities: z.array(itineraryActivity).min(1),
  }),
});

export type SiteContent = z.infer<typeof SiteContentSchema>;

export type CheckResult =
  | { ok: true; content: SiteContent }
  | { ok: false; issues: string[] };

// ---------------------------------------------------------------------------
// Editor-facing messages. DRAFT wording: the final text is an open question in
// docs/spec.md (to be written with Jeff and checked with Sophy and Navin).
// Every message an editor can see is defined here and nowhere else.
// ---------------------------------------------------------------------------

const SECTION_LABELS: Record<string, string> = {
  home_page: 'Home page',
  about_us: 'About us',
  program_info: 'Program info',
  faq_list: 'FAQ',
  itinerary: 'Itinerary',
};

const FIELD_LABELS: Record<string, string> = {
  'home_page.hero_title': 'Home page title',
  'home_page.hero_subtitle': 'Home page subtitle',
  'home_page.mission_headline': 'Home page mission headline',
  'home_page.mission_statement': 'Home page mission statement',
  'about_us.story_text': 'About us story',
  'program_info.eligibility': 'Program info eligibility',
  'itinerary.intro': 'Itinerary intro',
  'itinerary.intro_note': 'Itinerary intro note',
};

// Repeating blocks. The key is the path up to the array.
const LISTS: Record<string, { item: string; block: string; topLevel?: boolean }> = {
  'about_us.team': { item: 'Team member', block: 'team' },
  'program_info.important_dates': { item: 'Important date', block: 'important_dates' },
  faq_list: { item: 'FAQ', block: 'faq_list', topLevel: true },
  'itinerary.stops': { item: 'Itinerary stop', block: 'stops' },
  'itinerary.activities': { item: 'Itinerary activity', block: 'activities' },
};

/** Max dropped lines listed one by one; the rest are summarised in one message. */
const MAX_DROPPED_LINES_LISTED = 3;
/** Long Doc lines are shortened in messages. */
const MAX_EXCERPT_LENGTH = 60;

export const MESSAGES = {
  sectionMissing: (section: string) =>
    `The ${section} section is missing. Add a line {${section}} before its fields and a line {} after them.`,
  sectionWrongShape: (section: string) =>
    `${section} must be a section: a line {${section}}, then its fields, then a line {}.`,
  unknownSection: (name: string, suggestion: string | null, allowed: string[]) =>
    suggestion
      ? `Unknown section "${name}". Did you mean ${suggestion}?`
      : `Unknown section "${name}". Only these sections can be in the Doc right now: ${allowed.join(', ')}.`,
  keyOutsideSection: (key: string, section: string) =>
    `${key} must be inside the ${section} section: put it between the lines {${section}} and {}.`,
  fieldMissing: (label: string, key: string) =>
    `${label} is missing. Check that the line starts with ${key}:`,
  fieldNotText: (label: string, key: string) =>
    `${label} must be text. Check the line that starts with ${key}:`,
  fieldEmpty: (label: string, key: string) => `${label} is empty. Add text after ${key}:`,
  fieldOneLine: (label: string, key: string) =>
    `${label} must be a single line. Remove the extra lines after ${key}: and the :end line.`,
  listMissing: (item: string, fence: string) =>
    `${item}s are missing. Add a ${fence} block with its fields, then a line [].`,
  listEmpty: (item: string, fence: string) =>
    `${item}s need at least one item. Add a ${fence} block with its fields, then a line [].`,
  listWrongShape: (item: string, fence: string) =>
    `${item}s must be a list. Start with a line ${fence}, then each item's fields, then a line [].`,
  listItemShape: (item: string, index: number) =>
    `${item} ${index} must be a block of fields, not a single value.`,
  unknownKey: (name: string, section: string, suggestion: string | null, allowed: string[]) =>
    suggestion
      ? `${name}: did you mean ${suggestion}? (${section} section)`
      : `The line starting with "${name}:" is read as a field name, but the ${section} section has no field called ${name}. If it is part of the text, type a backslash first: \\${name}: … Otherwise use one of: ${allowed.join(', ')}.`,
  formattedKey: (key: string, section: string) =>
    `The field name ${key} is bold, italic or a link (${section} section). Remove the formatting from ${key}: — only the text after the colon can be formatted.`,
  fieldFormatting: (label: string, key: string) =>
    `${label} can't be bold, italic or a link. Remove the formatting from the text after ${key}:`,
  endTypo: (section: string) =>
    `To end a field with more than one paragraph, write :end (colon first) on its own line. (${section} section)`,
  keyOutsideList: (key: string, fence: string) =>
    `${key} must be inside the ${fence} block: put a line ${fence} before the first item and a line [] after the last one.`,
  nearKey: (excerpt: string, key: string) =>
    `"${excerpt}" looks like the field ${key}, but it is not written correctly, so it was not saved. Write the field name exactly as ${key}: (underscores, no spaces, then a colon).`,
  duplicateKey: (key: string, section: string, count: number) =>
    `${key} appears ${count} times in the ${section} section. Keep one ${key}: line and delete the other${count > 2 ? 's' : ''}.`,
  duplicateSection: (fence: string, count: number) =>
    `The ${fence} line appears ${count} times. Keep one ${fence} section and move any fields from the other into it.`,
  textBetweenSections: (excerpt: string) =>
    `This text is between two sections, so it will not appear on the site: "${excerpt}". Move it into a field or delete it. Notes for editors can go above the first section or below the last one.`,
  droppedText: (section: string, excerpt: string) =>
    `Some text in the ${section} section was not saved: "${excerpt}". If it belongs to a field with more than one paragraph, put :end on its own line after that field's last paragraph.`,
  droppedTextMore: (count: number) =>
    `${count} more line${count === 1 ? ' was' : 's were'} not saved for the same reason.`,
  unexpected: (path: string, detail: string) => `Problem at ${path}: ${detail}`,
};

// ---------------------------------------------------------------------------

/**
 * Validates parsed ArchieML against the schema and checks that no Doc text was
 * dropped during parsing (docs/decisions.md D1). Never throws on bad content.
 *
 * @param parsed     what archieml.load() returned
 * @param sourceText the text that was given to archieml.load()
 */
export function checkContent(parsed: unknown, sourceText: string): CheckResult {
  const lint = lintDoc(sourceText);
  const dropped = classifyDropped(findDroppedLines(sourceText, parsed), lint);

  const result = SiteContentSchema.safeParse(parsed);
  const issues = result.success ? [] : schemaIssues(result.error.issues, parsed, dropped.explainedPaths);
  issues.push(...lintIssues(lint));
  issues.push(...dropped.messages);

  if (result.success && issues.length === 0) return { ok: true, content: result.data };
  return { ok: false, issues };
}

function lintIssues(lint: ReturnType<typeof lintDoc>): string[] {
  const duplicatedSections = new Set(lint.duplicateScopes.map((scope) => scope.name));
  return [
    ...lint.duplicateScopes.map((scope) => MESSAGES.duplicateSection(scope.fence, scope.count)),
    ...lint.duplicateKeys
      // A repeated section repeats its keys too; one message for the section is enough.
      .filter((duplicate) => !duplicatedSections.has(duplicate.section))
      .map((duplicate) => MESSAGES.duplicateKey(duplicate.key, sectionLabel(duplicate.section), duplicate.count)),
    ...lint.textBetweenSections.map((line) => MESSAGES.textBetweenSections(excerpt(line))),
  ];
}

function schemaIssues(
  zodIssues: z.core.$ZodIssue[],
  input: unknown,
  explainedPaths: Set<string> = new Set(),
): string[] {
  // A misspelled key shows up twice: as an unknown key and as a missing required
  // key. Report it once, as "did you mean", and drop the matching "missing".
  const explainedByTypo = new Set<string>();
  for (const issue of zodIssues) {
    if (issue.code !== 'unrecognized_keys') continue;
    const allowed = allowedKeysAt(issue.path);
    for (const key of issue.keys) {
      const suggestion = closestKey(key, allowed);
      if (suggestion) explainedByTypo.add(pathKey([...issue.path, suggestion]));
    }
  }

  const messages: string[] = [];
  for (const issue of zodIssues) {
    if (issue.code === 'unrecognized_keys') {
      messages.push(...issue.keys.map((key) => unknownKeyMessage(key, issue.path)));
      continue;
    }
    if (explainedByTypo.has(pathKey(issue.path)) || explainedPaths.has(pathKey(issue.path))) continue;
    messages.push(fieldMessage(issue, input));
  }
  return messages;
}

function unknownKeyMessage(key: string, path: PropertyKey[]): string {
  const allowed = allowedKeysAt(path);
  const suggestion = closestKey(key, allowed);
  if (path.length === 0) {
    // A field written at the top level, e.g. the {home_page} or [faq_list] line was deleted.
    const owner = allowed.find((section) => allowedKeysAt([section]).includes(key));
    if (owner) return MESSAGES.keyOutsideSection(key, owner);
    const list = allowed.find((section) => allowedKeysAt([section, 0]).includes(key));
    if (list) return MESSAGES.keyOutsideList(key, listFence(LISTS[list]));
    return MESSAGES.unknownSection(key, suggestion, allowed);
  }
  const section = sectionLabel(path[0]);
  const bare = withoutFormatting(key);
  if (bare !== key && allowed.includes(bare)) return MESSAGES.formattedKey(bare, section);
  if (key.toLowerCase() === 'end') return MESSAGES.endTypo(section);
  return MESSAGES.unknownKey(key, section, suggestion, allowed);
}

function fieldMessage(issue: z.core.$ZodIssue, input: unknown): string {
  const { path } = issue;
  const key = String(path.at(-1));
  const missing = valueAt(input, path) === undefined;

  const list = listAt(path);
  if (path.length === 1 && !list) {
    const section = String(path[0]);
    return missing ? MESSAGES.sectionMissing(section) : MESSAGES.sectionWrongShape(section);
  }

  if (list && list.index === undefined) {
    const fence = listFence(list.info);
    if (missing) return MESSAGES.listMissing(list.info.item, fence);
    if (issue.code === 'too_small') return MESSAGES.listEmpty(list.info.item, fence);
    if (issue.code === 'invalid_type') return MESSAGES.listWrongShape(list.info.item, fence);
  }
  if (list?.index !== undefined && list.field === undefined) {
    return MESSAGES.listItemShape(list.info.item, list.index + 1);
  }

  const label = list?.field
    ? `${list.info.item} ${list.index! + 1} ${list.field}`
    : FIELD_LABELS[pathKey(path)];
  const fieldKey = list?.field ?? key;
  if (label) {
    if (issue.code === 'invalid_type') {
      return missing ? MESSAGES.fieldMissing(label, fieldKey) : MESSAGES.fieldNotText(label, fieldKey);
    }
    if (issue.code === 'too_small') return MESSAGES.fieldEmpty(label, fieldKey);
    if (issue.code === 'custom' && issue.message === 'one_line') return MESSAGES.fieldOneLine(label, fieldKey);
    if (issue.code === 'custom' && issue.message === 'formatting') return MESSAGES.fieldFormatting(label, fieldKey);
  }
  return MESSAGES.unexpected(pathKey(path) || '(top level)', issue.message);
}

// Turns dropped lines into messages. Lines already explained by another message
// (a duplicate field or section) are left out; lines that look like a mistyped
// field name or :end get a message for that mistake instead of the :end hint.
function classifyDropped(
  dropped: DroppedLine[],
  lint: ReturnType<typeof lintDoc>,
): { messages: string[]; explainedPaths: Set<string> } {
  const duplicatedSections = new Set(lint.duplicateScopes.map((scope) => scope.name));
  const duplicateLines = new Set(lint.duplicateKeys.flatMap((duplicate) => duplicate.droppedLines));
  const explainedPaths = new Set<string>();
  const specific: string[] = [];
  const plain: DroppedLine[] = [];

  for (const line of dropped) {
    if (duplicatedSections.has(line.section) || duplicateLines.has(line.text)) continue;
    if (/^end$/i.test(withoutFormatting(line.text))) {
      specific.push(MESSAGES.endTypo(sectionLabel(line.section)));
      continue;
    }
    const near = nearKey(line);
    if (near) {
      specific.push(MESSAGES.nearKey(excerpt(line.text), near.key));
      // The field counts as written, so do not also report it as missing.
      if (near.path) explainedPaths.add(near.path);
      continue;
    }
    plain.push(line);
  }

  const messages = [
    ...specific,
    ...plain
      .slice(0, MAX_DROPPED_LINES_LISTED)
      .map((line) => MESSAGES.droppedText(sectionLabel(line.section), excerpt(line.text))),
  ];
  const rest = plain.length - MAX_DROPPED_LINES_LISTED;
  if (rest > 0) messages.push(MESSAGES.droppedTextMore(rest));
  return { messages, explainedPaths };
}

// "hero title: …", "hero_title …" or "Hero-Title …": a line that starts with an
// allowed field name written slightly wrong. Only called for dropped lines.
function nearKey(line: DroppedLine): { key: string; path: string | null } | null {
  const scopePath = line.scopes.length > 1 ? [line.scopes[0], line.scopes.at(-1)!] : line.scopes;
  const objectPath = allowedKeysAt(scopePath).length > 0 ? scopePath : [...scopePath, 0];
  const allowed = allowedKeysAt(objectPath);
  if (allowed.length === 0) return null;

  const text = withoutFormatting(line.text);
  const words = text.split(/\s+/);
  const candidates = [
    text.includes(':') ? text.slice(0, text.indexOf(':')) : '',
    ...[1, 2, 3].map((count) => words.slice(0, count).join(' ')),
  ];
  for (const candidate of candidates) {
    const normalised = candidate.trim().toLowerCase().replace(/[\s-]+/g, '_');
    const key = allowed.find((name) => name === normalised);
    if (!key) continue;
    // Only fields directly in a section can be "missing"; list items are numbered.
    const path = objectPath.includes(0) ? null : pathKey([...objectPath, key]);
    return { key, path };
  }
  return null;
}

function withoutFormatting(text: string): string {
  return text.replace(/^[*_]+|[*_]+$/g, '');
}

// --- helpers ---------------------------------------------------------------

function sectionLabel(section: PropertyKey): string {
  return SECTION_LABELS[String(section)] ?? String(section);
}

function pathKey(path: PropertyKey[]): string {
  return path.map(String).join('.');
}

function excerpt(text: string): string {
  return text.length > MAX_EXCERPT_LENGTH ? `${text.slice(0, MAX_EXCERPT_LENGTH - 1)}…` : text;
}

function valueAt(input: unknown, path: PropertyKey[]): unknown {
  let current = input;
  for (const segment of path) {
    if (!current || typeof current !== 'object') return undefined;
    current = (current as Record<PropertyKey, unknown>)[segment];
  }
  return current;
}

// Keys the schema allows in the object at `path`.
function isIndex(segment: PropertyKey): boolean {
  return typeof segment === 'number' || (typeof segment === 'string' && /^\d+$/.test(segment));
}

function listFence(info: { block: string; topLevel?: boolean }): string {
  return info.topLevel ? `[${info.block}]` : `[.${info.block}]`;
}

function listAt(path: PropertyKey[]): {
  info: { item: string; block: string; topLevel?: boolean };
  index?: number;
  field?: string;
} | null {
  for (let i = 0; i < path.length; i++) {
    if (!isIndex(path[i])) continue;
    const info = LISTS[path.slice(0, i).map(String).join('.')];
    if (!info) return null;
    const field = path[i + 1];
    return { info, index: Number(path[i]), field: field === undefined ? undefined : String(field) };
  }
  const info = LISTS[path.map(String).join('.')];
  return info ? { info } : null;
}

function allowedKeysAt(path: PropertyKey[]): string[] {
  let schema: z.ZodType = SiteContentSchema;
  for (const segment of path) {
    if (schema instanceof z.ZodObject) {
      const next = schema.shape[String(segment)];
      if (!next) return [];
      schema = next;
      continue;
    }
    if (schema instanceof z.ZodArray && isIndex(segment)) {
      schema = schema.element as z.ZodType;
      continue;
    }
    return [];
  }
  return schema instanceof z.ZodObject ? Object.keys(schema.shape) : [];
}

// The allowed key a typo most likely meant, or null if none is close.
// Case-only differences (Hero_title) always match; otherwise up to 2 edits.
function closestKey(rawKey: string, allowed: string[]): string | null {
  const key = withoutFormatting(rawKey);
  const sameIgnoringCase = allowed.find((candidate) => candidate.toLowerCase() === key.toLowerCase());
  if (sameIgnoringCase) return sameIgnoringCase;

  let best: string | null = null;
  let bestDistance = 3;
  for (const candidate of allowed) {
    const distance = editDistance(key.toLowerCase(), candidate.toLowerCase());
    if (distance < bestDistance) {
      best = candidate;
      bestDistance = distance;
    }
  }
  return best;
}

// Damerau-Levenshtein distance (optimal string alignment), so a swap of two
// neighbouring letters (titel → title) counts as one edit.
function editDistance(a: string, b: string): number {
  const d: number[][] = Array.from({ length: a.length + 1 }, (_, i) =>
    Array.from({ length: b.length + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0)),
  );
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
      }
    }
  }
  return d[a.length][b.length];
}
