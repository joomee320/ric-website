import { describe, expect, test } from 'vitest';
import archieml from 'archieml';
import { checkContent, MESSAGES, type SiteContent } from '../../lib/cms/schema';

const SECTIONS = ['home_page', 'about_us', 'program_info', 'faq_list', 'itinerary'];

// About, program info, and FAQ, appended so a home-only example still satisfies the schema.
const OTHER_SECTIONS = `{about_us}
story_text: Story.
:end
[.team]
name: Sophy Yem
role: Program Director
bio: Bio.
[]
{}

{program_info}
eligibility: Eligible.
:end
[.important_dates]
label: Application deadline
date: March 1, 2027
[]
{}

[faq_list]
question: Do I need a visa?
answer: Yes.
[]
`;

// Itinerary, appended by complete() when a test Doc does not have it.
const ITINERARY_SECTION = `{itinerary}
intro: Intro.
:end
intro_note: Note.
[.stops]
city: Siem Reap
days: Days 1 - 4
description: Stop.
:end
[]
[.activities]
title: Possible NGO visits
description: Activity.
:end
past_examples: One
Two
:end
[]
{}
`;

const itineraryContent = {
  intro: 'Intro.',
  intro_note: 'Note.',
  stops: [{ city: 'Siem Reap', days: 'Days 1 - 4', description: 'Stop.' }],
  activities: [{ title: 'Possible NGO visits', description: 'Activity.', past_examples: 'One\nTwo' }],
};

const aboutContent = {
  story_text: 'Story.',
  team: [{ name: 'Sophy Yem', role: 'Program Director', bio: 'Bio.' }],
};

const programContent = {
  eligibility: 'Eligible.',
  important_dates: [{ label: 'Application deadline', date: 'March 1, 2027' }],
};

function complete(text: string): string {
  let full = `${text.trimEnd()}\n`;
  if (!full.includes('{about_us}')) {
    full += OTHER_SECTIONS.slice(0, OTHER_SECTIONS.indexOf('{program_info}'));
  }
  if (!full.includes('{program_info}')) {
    full += OTHER_SECTIONS.slice(OTHER_SECTIONS.indexOf('{program_info}'), OTHER_SECTIONS.indexOf('[faq_list]'));
  }
  if (!full.includes('[faq_list]') && !full.includes('{faq_list}')) {
    full += OTHER_SECTIONS.slice(OTHER_SECTIONS.indexOf('[faq_list]'));
  }
  if (!full.includes('{itinerary}')) full += ITINERARY_SECTION;
  return full;
}

// Runs a Doc text through the same steps as Publish: archieml, then checkContent.
const check = (text: string) => {
  const full = complete(text);
  return checkContent(archieml.load(full), full);
};

const HOME_KEYS = ['hero_title', 'hero_subtitle', 'mission_headline', 'mission_statement'];

// One-line fields that are not the subject of a given test.
const ONE_LINES = `hero_subtitle: Cultural immersion for Cambodian Americans
mission_headline: Reconnecting young Cambodian Americans with their roots.`;

const VALID_DOC = `{home_page}
hero_title: Rooted in Cambodia
${ONE_LINES}
mission_statement: First paragraph with **bold**, _italic_ and [a link](https://example.org).

Second paragraph.
:end
{}
`;

const issuesOf = (text: string) => {
  const result = check(text);
  if (result.ok) throw new Error('expected validation to fail');
  return result.issues;
};

describe('Content model: home_page', () => {
  test('valid Doc passes and returns the content', () => {
    const result = check(VALID_DOC);
    const expected: SiteContent = {
      home_page: {
        hero_title: 'Rooted in Cambodia',
        hero_subtitle: 'Cultural immersion for Cambodian Americans',
        mission_headline: 'Reconnecting young Cambodian Americans with their roots.',
        mission_statement:
          'First paragraph with **bold**, _italic_ and [a link](https://example.org).\n\nSecond paragraph.',
      },
      about_us: aboutContent,
      program_info: programContent,
      faq_list: [{ question: 'Do I need a visa?', answer: 'Yes.' }],
      itinerary: itineraryContent,
    };
    expect(result).toEqual({ ok: true, content: expected });
  });

  test('editor instructions above the first section and below the last one are allowed', () => {
    const full = `How to edit: change only the words after the colon.\n\n${complete(VALID_DOC)}\nLast edited by Sophy.\n`;
    expect(checkContent(archieml.load(full), full).ok).toBe(true);
  });

  test('values are trimmed', () => {
    const result = check(`{home_page}\nhero_title:   Rooted   \n${ONE_LINES}\nmission_statement: M\n{}\n`);
    expect(result.ok && result.content.home_page.hero_title).toBe('Rooted');
  });

  test('missing hero_title is reported with the key to check', () => {
    expect(issuesOf(`{home_page}\n${ONE_LINES}\nmission_statement: M\n{}\n`)).toEqual([
      MESSAGES.fieldMissing('Home page title', 'hero_title'),
    ]);
  });

  test('empty mission_statement is reported', () => {
    expect(issuesOf(`{home_page}\nhero_title: T\n${ONE_LINES}\nmission_statement:\n{}\n`)).toEqual([
      MESSAGES.fieldEmpty('Home page mission statement', 'mission_statement'),
    ]);
  });

  test('whitespace-only value counts as empty', () => {
    expect(issuesOf(`{home_page}\nhero_title:    \n${ONE_LINES}\nmission_statement: M\n{}\n`)).toEqual([
      MESSAGES.fieldEmpty('Home page title', 'hero_title'),
    ]);
  });

  test('hero_title must be one line', () => {
    expect(issuesOf(`{home_page}\nhero_title: Line one\nLine two\n:end\n${ONE_LINES}\nmission_statement: M\n{}\n`)).toEqual([
      MESSAGES.fieldOneLine('Home page title', 'hero_title'),
    ]);
  });

  test('Doc with no sections reports the missing {home_page} section', () => {
    expect(issuesOf('Just some notes, no sections yet.\n')).toEqual([MESSAGES.sectionMissing('home_page')]);
  });

  test('fields without the {home_page} line are reported as outside the section', () => {
    expect(issuesOf('hero_title: T\nmission_statement: M\n')).toEqual([
      MESSAGES.sectionMissing('home_page'),
      MESSAGES.keyOutsideSection('hero_title', 'home_page'),
      MESSAGES.keyOutsideSection('mission_statement', 'home_page'),
    ]);
  });

  test('all problems are reported at once', () => {
    expect(issuesOf('{home_page}\n{}\n')).toEqual([
      MESSAGES.fieldMissing('Home page title', 'hero_title'),
      MESSAGES.fieldMissing('Home page subtitle', 'hero_subtitle'),
      MESSAGES.fieldMissing('Home page mission headline', 'mission_headline'),
      MESSAGES.fieldMissing('Home page mission statement', 'mission_statement'),
    ]);
  });
});

describe('Done #2 / spec Error handling: unknown keys', () => {
  test('typo hero_titel gets one "did you mean" message, not also "missing"', () => {
    expect(issuesOf(`{home_page}\nhero_titel: Rooted\n${ONE_LINES}\nmission_statement: M\n{}\n`)).toEqual([
      'hero_titel: did you mean hero_title? (Home page section)',
    ]);
  });

  test('auto-capitalised key Hero_title suggests hero_title (Editor rule 6)', () => {
    expect(issuesOf(`{home_page}\nHero_title: Rooted\n${ONE_LINES}\nmission_statement: M\n{}\n`)).toEqual([
      MESSAGES.unknownKey('Hero_title', 'Home page', 'hero_title', HOME_KEYS),
    ]);
  });

  test('unrelated unknown key lists the allowed keys', () => {
    expect(issuesOf(`{home_page}\nhero_title: T\n${ONE_LINES}\nmission_statement: M\nbutton_text: Go\n{}\n`)).toEqual([
      MESSAGES.unknownKey('button_text', 'Home page', null, HOME_KEYS),
    ]);
  });

  test('a section outside current scope (donate) is rejected', () => {
    expect(issuesOf(`${VALID_DOC}\n{donate}\ngoal: 100\n{}\n`)).toEqual([
      MESSAGES.unknownSection('donate', null, SECTIONS),
    ]);
  });

  test('misspelled section name gets one "did you mean", not also "section missing"', () => {
    expect(issuesOf('{homepage}\nhero_title: T\nmission_statement: M\n{}\n')).toEqual([
      MESSAGES.unknownSection('homepage', 'home_page', SECTIONS),
    ]);
  });

  test('"Word:" line inside a :end field is caught as an unknown key (Editor rule 3)', () => {
    const issues = issuesOf(`{home_page}\nhero_title: T\n${ONE_LINES}\nmission_statement: First.\n\nNote: second.\n:end\n{}\n`);
    expect(issues).toEqual([
      MESSAGES.unknownKey('Note', 'Home page', null, HOME_KEYS),
    ]);
  });
});

describe('Done #3 / D1: text dropped by a missing :end', () => {
  test('second paragraph without :end is reported', () => {
    const text = `{home_page}\nhero_title: T\n${ONE_LINES}\nmission_statement: First paragraph.\n\nSecond paragraph.\n{}\n`;
    expect(issuesOf(text)).toEqual([MESSAGES.droppedText('Home page', 'Second paragraph.')]);
  });

  test('only the first 3 dropped lines are listed, the rest are counted', () => {
    const text = `{home_page}\nhero_title: T\n${ONE_LINES}\nmission_statement: P1\n\nP2\n\nP3\n\nP4\n\nP5\n{}\n`;
    expect(issuesOf(text)).toEqual([
      MESSAGES.droppedText('Home page', 'P2'),
      MESSAGES.droppedText('Home page', 'P3'),
      MESSAGES.droppedText('Home page', 'P4'),
      MESSAGES.droppedTextMore(1),
    ]);
  });

  test('long dropped lines are shortened in the message', () => {
    const long = 'x'.repeat(100);
    const [issue] = issuesOf(`{home_page}\nhero_title: T\n${ONE_LINES}\nmission_statement: P1\n\n${long}\n{}\n`);
    expect(issue).toBe(MESSAGES.droppedText('Home page', `${'x'.repeat(59)}…`));
  });

  test('escaped "\\Note:" line inside :end is kept, not reported (Editor rule 3)', () => {
    expect(check(`{home_page}\nhero_title: T\n${ONE_LINES}\nmission_statement: First.\n\n\\Note: second.\n:end\n{}\n`).ok).toBe(true);
  });

  test('uppercase :END works like :end', () => {
    expect(check(`{home_page}\nhero_title: T\n${ONE_LINES}\nmission_statement: First.\n\nSecond.\n:END\n{}\n`).ok).toBe(true);
  });

  test('text inside :skip ... :endskip is intentionally hidden, not reported', () => {
    expect(check(`{home_page}\n:skip\nnote to self\n:endskip\nhero_title: T\n${ONE_LINES}\nmission_statement: M\n{}\n`).ok).toBe(true);
  });
});

describe('Content model: about_us and program_info', () => {
  test('a team member missing name is reported with the item number', () => {
    const doc = `{home_page}
hero_title: T
${ONE_LINES}
mission_statement: M
{}
{about_us}
story_text: Story.
:end
[.team]
role: Program Director
bio: Bio.
[]
{}
{program_info}
eligibility: Eligible.
:end
[.important_dates]
label: Application deadline
date: March 1, 2027
[]
{}
`;
    expect(issuesOf(doc)).toEqual([MESSAGES.fieldMissing('Team member 1 name', 'name')]);
  });

  test('an empty team list is reported', () => {
    const doc = `{home_page}
hero_title: T
${ONE_LINES}
mission_statement: M
{}
{about_us}
story_text: Story.
:end
[.team]
[]
{}
{program_info}
eligibility: Eligible.
:end
[.important_dates]
label: Deadline
date: March 1, 2027
[]
{}
`;
    expect(issuesOf(doc)).toEqual([MESSAGES.listEmpty('Team member', '[.team]')]);
  });

  test('a typo inside a team block suggests the key', () => {
    const doc = `{home_page}
hero_title: T
${ONE_LINES}
mission_statement: M
{}
{about_us}
story_text: Story.
:end
[.team]
nam: Sophy Yem
role: Program Director
bio: Bio.
[]
{}
{program_info}
eligibility: Eligible.
:end
[.important_dates]
label: Deadline
date: March 1, 2027
[]
{}
`;
    expect(issuesOf(doc)).toEqual(['nam: did you mean name? (About us section)']);
  });
});

describe('Editor messages: common Doc mistakes get a direct explanation', () => {
  const HOME = (fields: string) => `{home_page}\n${fields}\n{}\n`;
  const REST = `${ONE_LINES}\nmission_statement: M`;

  test('the same field twice: one duplicate message, not a dropped-text hint', () => {
    const issues = issuesOf(HOME(`hero_title: T\n${REST}\nhero_subtitle: New subtitle`));
    expect(issues).toEqual([MESSAGES.duplicateKey('hero_subtitle', 'Home page', 2)]);
  });

  test('the same section twice: one message for the section', () => {
    const issues = issuesOf(`${VALID_DOC}\n{home_page}\nhero_title: Again\n{}\n`);
    expect(issues).toEqual([MESSAGES.duplicateSection('{home_page}', 2)]);
  });

  test('a bold or italic field name says to remove the formatting', () => {
    expect(issuesOf(HOME(`**hero_title:** T\n${REST}`))).toEqual([
      MESSAGES.formattedKey('hero_title', 'Home page'),
    ]);
    expect(issuesOf(HOME(`**hero_title: T**\n${REST}`))).toEqual([
      MESSAGES.formattedKey('hero_title', 'Home page'),
    ]);
    expect(issuesOf(HOME(`_hero_title_: T\n${REST}`))).toEqual([
      MESSAGES.formattedKey('hero_title', 'Home page'),
    ]);
  });

  test('bold, italic or a link in a one-line field is rejected (it would show as ** on the page)', () => {
    expect(issuesOf(HOME(`hero_title: **Rooted** in Cambodia\n${REST}`))).toEqual([
      MESSAGES.fieldFormatting('Home page title', 'hero_title'),
    ]);
    expect(issuesOf(HOME(`hero_title: _Rooted_\n${REST}`))).toEqual([
      MESSAGES.fieldFormatting('Home page title', 'hero_title'),
    ]);
    const faq = `${complete(VALID_DOC).replace('question: Do I need a visa?', 'question: Do I need a [visa](https://example.org)?')}`;
    const result = checkContent(archieml.load(faq), faq);
    expect(result.ok ? [] : result.issues).toEqual([MESSAGES.fieldFormatting('FAQ 1 question', 'question')]);
  });

  test('plain underscores in a one-line field are fine; rich text fields keep formatting', () => {
    expect(check(HOME(`hero_title: Rooted_in_Cambodia 2027\n${REST}`)).ok).toBe(true);
    expect(check(VALID_DOC).ok).toBe(true); // mission_statement has bold, italic and a link
  });

  test('"Note:" inside text explains the backslash escape (Editor rule 3)', () => {
    const message = MESSAGES.unknownKey('Note', 'FAQ', null, ['question', 'answer']);
    expect(message).toContain('type a backslash first: \\Note:');
    expect(message).toContain('question, answer');
  });

  test('a field name with a space or without the colon is named, not reported as missing', () => {
    expect(issuesOf(HOME(`hero title: Rooted\n${REST}`))).toEqual([
      MESSAGES.nearKey('hero title: Rooted', 'hero_title'),
    ]);
    expect(issuesOf(HOME(`hero_title Rooted\n${REST}`))).toEqual([
      MESSAGES.nearKey('hero_title Rooted', 'hero_title'),
    ]);
  });

  test('a mistyped field name inside a list item is named too', () => {
    const text = complete(VALID_DOC).replace('answer: Yes.', 'answer Yes.');
    const result = checkContent(archieml.load(text), text);
    expect(result.ok ? [] : result.issues).toContain(MESSAGES.nearKey('answer Yes.', 'answer'));
  });

  test('"end:" or "end" instead of ":end" explains how to write :end', () => {
    const withEndKey = `{home_page}\nhero_title: T\n${ONE_LINES}\nmission_statement: First.\nend:\n{}\n`;
    expect(issuesOf(withEndKey)).toEqual([MESSAGES.endTypo('Home page')]);
    const withEndWord = `{home_page}\nhero_title: T\n${ONE_LINES}\nmission_statement: First.\n\nSecond.\nend\n{}\n`;
    expect(issuesOf(withEndWord)).toEqual([
      MESSAGES.endTypo('Home page'),
      MESSAGES.droppedText('Home page', 'Second.'),
    ]);
  });

  test('list fields without their [faq_list] line say which block they belong in', () => {
    const text = complete(VALID_DOC).replace('[faq_list]\n', '');
    const result = checkContent(archieml.load(text), text);
    expect(result.ok ? [] : result.issues).toEqual([
      MESSAGES.listMissing('FAQ', '[faq_list]'),
      MESSAGES.keyOutsideList('question', '[faq_list]'),
      MESSAGES.keyOutsideList('answer', '[faq_list]'),
    ]);
  });

  test('text between two sections is reported, since it never reaches the page', () => {
    const text = complete(`${VALID_DOC}\nSome note to self\n`);
    const result = checkContent(archieml.load(text), text);
    expect(result.ok ? [] : result.issues).toEqual([MESSAGES.textBetweenSections('Some note to self')]);
  });

  test('a repeated key inside a list item starts a new item, not a duplicate message', () => {
    const text = complete(VALID_DOC).replace('answer: Yes.', 'answer: Yes.\nquestion: Second?\nanswer: Also yes.');
    expect(checkContent(archieml.load(text), text).ok).toBe(true);
  });
});

describe('Content model: itinerary (D15)', () => {
  test('valid Doc keeps past_examples as one item per line', () => {
    const result = check(VALID_DOC);
    expect(result.ok && result.content.itinerary.activities[0].past_examples).toBe('One\nTwo');
  });

  test('a Doc without the itinerary section says the section is missing', () => {
    const full = complete(VALID_DOC).replace(ITINERARY_SECTION, '');
    const result = checkContent(archieml.load(full), full);
    expect(result).toEqual({ ok: false, issues: [MESSAGES.sectionMissing('itinerary')] });
  });

  test('a misspelled stop key gets a "did you mean" hint', () => {
    const full = complete(VALID_DOC).replace('city: Siem Reap', 'cty: Siem Reap');
    const result = checkContent(archieml.load(full), full);
    expect(result.ok).toBe(false);
    expect(!result.ok && result.issues.some((issue) => issue.includes('did you mean city'))).toBe(true);
  });

  test('past_examples without :end reports the dropped line', () => {
    const full = complete(VALID_DOC).replace('Two\n:end\n[]\n{}', 'Two\n[]\n{}');
    const result = checkContent(archieml.load(full), full);
    expect(result.ok).toBe(false);
  });
});
