import { expect, test } from 'vitest';
import { parseExamples } from '../../components/itinerary/parseExamples';

test('Itinerary D15: "Name - description" gives a name and a description', () => {
  expect(parseExamples('Tiny Toones - Youth center using hip-hop.')).toEqual([
    { name: 'Tiny Toones', description: 'Youth center using hip-hop.', subItems: [] },
  ]);
});

test('Itinerary D15: a hyphen inside a word is not a separator', () => {
  expect(parseExamples('Hip-hop night')).toEqual([{ name: 'Hip-hop night', description: '', subItems: [] }]);
});

test('Itinerary D15: en and em dashes also separate, only the first one counts', () => {
  expect(parseExamples('A – first – second')[0]).toMatchObject({ name: 'A', description: 'first – second' });
  expect(parseExamples('B — text')[0]).toMatchObject({ name: 'B', description: 'text' });
});

test('Itinerary D15: "+ " lines are sub-items of the line above; blank lines are ignored', () => {
  expect(parseExamples('Landmarks\n\n+ Royal Palace\n+ Choeung Ek\nDinners - Shared meals.')).toEqual([
    { name: 'Landmarks', description: '', subItems: ['Royal Palace', 'Choeung Ek'] },
    { name: 'Dinners', description: 'Shared meals.', subItems: [] },
  ]);
});

test('Itinerary D15: a sub-item with no item above it is ignored', () => {
  expect(parseExamples('+ Orphan')).toEqual([]);
});
