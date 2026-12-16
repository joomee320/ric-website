/**
 * Reads itinerary.activities[].past_examples (docs/decisions.md D15).
 * One item per line. "Name - description" gives the item a description shown
 * when the card is expanded; a line without " - " is a name only. A line that
 * starts with "+ " is a sub-item of the line above it.
 * A hyphen, en dash or em dash with a space on each side all work as the separator.
 * (A colon cannot be used: ArchieML would read "Name: text" as a new field.)
 */

export type Example = { name: string; description: string; subItems: string[] };

const SEPARATOR = /\s[-–—]\s/;

export function parseExamples(text: string): Example[] {
  const examples: Example[] = [];
  for (const raw of text.split('\n')) {
    const line = raw.trim();
    if (!line) continue;
    if (line.startsWith('+ ')) {
      const subItem = line.slice(2).trim();
      const last = examples.at(-1);
      if (last && subItem) last.subItems.push(subItem);
      continue;
    }
    const match = SEPARATOR.exec(line);
    if (match) {
      examples.push({
        name: line.slice(0, match.index).trim(),
        description: line.slice(match.index + match[0].length).trim(),
        subItems: [],
      });
    } else {
      examples.push({ name: line, description: '', subItems: [] });
    }
  }
  return examples;
}
