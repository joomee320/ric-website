// Runs the pipeline against real Docs API output (tests/fixtures/real-doc.json,
// saved by scripts/fetch-doc-fixture.mjs). Hand-made fixtures in the other tests
// only contain the fields we expected; this one has everything the API returns.
// Assertions check behaviour, not the full text, so editing the Doc copy and
// re-fetching does not require rewriting these tests.

import { describe, expect, test } from 'vitest';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import realDoc from '../fixtures/real-doc.json';
import { RichText } from '../../components/ui/RichText';
import archieml from 'archieml';
import { flatten, type DocsDocument } from '../../lib/cms/flatten';
import { loadContent } from '../../lib/cms/loadContent';
import { MESSAGES } from '../../lib/cms/schema';

const document = realDoc as DocsDocument;

describe('Real Doc fixture: flatten()', () => {
  const { text, skipped } = flatten(document);

  test('only the leading sectionBreak is skipped', () => {
    expect(skipped).toEqual({ sectionBreak: 1 });
  });

  test('a bold run becomes **…**', () => {
    expect(text).toContain('mission_statement: **Rooted in Cambodia** is a');
  });

  test('an italic run with a trailing space keeps the space outside the markers', () => {
    expect(text).toContain('allows _first time travelers to Cambodia_ to engage');
  });

  test('Shift+Enter (\\u000b) becomes a newline', () => {
    expect(text).not.toContain('\u000b');
    expect(text).toContain('in Cambodia.\nRooted in Cambodia cohorts');
  });
});

// The saved fixture predates hero_subtitle and mission_headline. Read the mission
// text from the flattened Doc so the formatting checks do not depend on the
// fixture passing the newer schema.
function missionFromFixture(): string {
  const { text } = flatten(document);
  const parsed = archieml.load(text) as { home_page?: { mission_statement?: string } };
  return parsed.home_page?.mission_statement ?? '';
}

describe('Real Doc fixture: loadContent()', () => {
  test('reports the home fields and sections the Doc does not have yet, and no dropped text (D1)', async () => {
    const result = await loadContent(async () => document);
    expect(result).toEqual({
      ok: false,
      error: 'invalid',
      issues: [
        MESSAGES.fieldMissing('Home page subtitle', 'hero_subtitle'),
        MESSAGES.fieldMissing('Home page mission headline', 'mission_headline'),
        MESSAGES.sectionMissing('about_us'),
        MESSAGES.sectionMissing('program_info'),
        MESSAGES.listMissing('FAQ', '[faq_list]'),
        MESSAGES.sectionMissing('itinerary'),
      ],
    });
  });

  test('mission_statement keeps both paragraphs and the formatting', () => {
    const mission = missionFromFixture();
    expect(mission.startsWith('**Rooted in Cambodia**')).toBe(true);
    expect(mission).toContain('_first time travelers to Cambodia_');
    expect(mission.split('\n\n')).toHaveLength(2);
  });

  test('D7: on the page, the Shift+Enter break shows as <br> and formatting as tags', () => {
    const html = renderToStaticMarkup(
      createElement(RichText, { markdown: missionFromFixture() }),
    );
    expect(html).toContain('<strong>Rooted in Cambodia</strong> is a');
    expect(html).toContain('<em>first time travelers to Cambodia</em> to engage');
    expect(html).toContain('in Cambodia.<br/>\nRooted in Cambodia cohorts');
    expect(html.match(/<p>/g)).toHaveLength(2);
  });
});
