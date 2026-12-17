import { describe, expect, test } from 'vitest';
import { buildFormBody, fieldsForBrowser, validateApplication, type Values } from '../../lib/apply';
import { APPLICATION } from '../../lib/site';

const TODAY = new Date('2026-12-16T00:00:00Z');

function valid(): Values {
  const v: Values = {};
  for (const f of APPLICATION.fields) {
    v[f.key] =
      f.kind === 'email' ? 'a@example.com' : f.kind === 'date' ? '2002-03-09' : f.kind === 'choice' ? 'No' : 'answer';
  }
  for (const c of APPLICATION.eligibility) v[c.key] = 'yes';
  return v;
}

describe('D19: application field list', () => {
  test('keys and entry ids are unique', () => {
    const keys = APPLICATION.fields.map((f) => f.key);
    const entries = APPLICATION.fields.map((f) => f.entry);
    expect(new Set(keys).size).toBe(keys.length);
    expect(new Set(entries).size).toBe(entries.length);
  });

  test('matches the Google Form: 18 questions plus email, 17 required', () => {
    expect(APPLICATION.fields).toHaveLength(19);
    expect(APPLICATION.fields.filter((f) => f.required)).toHaveLength(17);
  });
});

describe('D19: validateApplication', () => {
  test('a fully answered application has no errors', () => {
    expect(validateApplication(valid(), TODAY)).toEqual({});
  });

  test('a missing required answer is reported, optional ones are not', () => {
    const v = valid();
    v.firstName = '  ';
    v.social = '';
    v.feedback = '';
    expect(Object.keys(validateApplication(v, TODAY))).toEqual(['firstName']);
  });

  test('a bad email is reported', () => {
    const v = valid();
    v.email = 'not-an-email';
    expect(validateApplication(v, TODAY).email).toMatch(/valid email/);
  });

  test('an impossible or future date of birth is reported', () => {
    for (const bad of ['2002-02-31', '2030-01-01', '03/09/2002', '1800-01-01']) {
      const v = valid();
      v.dob = bad;
      expect(validateApplication(v, TODAY).dob, bad).toBeDefined();
    }
  });

  test('a choice outside the options is reported', () => {
    const v = valid();
    v.beenToCambodia = 'Maybe';
    expect(validateApplication(v, TODAY).beenToCambodia).toBeDefined();
  });

  test('an over-long paragraph is reported', () => {
    const v = valid();
    v.meaning = 'x'.repeat(5001);
    expect(validateApplication(v, TODAY).meaning).toMatch(/5000/);
  });

  test('an eligibility answer of no is flagged, an unanswered one asks for an answer', () => {
    const v = valid();
    v.canAttend = 'no';
    v.isAgeEligible = '';
    const errors = validateApplication(v, TODAY);
    expect(errors.canAttend).toBe('not-eligible');
    expect(errors.isAgeEligible).toMatch(/answer/);
  });
});

describe('D19: buildFormBody', () => {
  test('sends entry ids, emailAddress and the date as year, month, day', () => {
    const body = buildFormBody(valid());
    expect(body.get('emailAddress')).toBe('a@example.com');
    expect(body.get('entry.1218638841')).toBe('answer');
    expect(body.get('entry.1317945654_year')).toBe('2002');
    expect(body.get('entry.1317945654_month')).toBe('3');
    expect(body.get('entry.1317945654_day')).toBe('9');
    expect(body.get('entry.256190224')).toBe('No');
  });

  test('never sends the eligibility checks or the honeypot', () => {
    const v = { ...valid(), website: 'spam' };
    const text = buildFormBody(v).toString();
    expect(text).not.toMatch(/isCambodianAmerican|isAgeEligible|canAttend|website|yes/i);
  });

  test('skips empty optional answers and trims others', () => {
    const v = valid();
    v.social = '';
    v.firstName = '  Sara  ';
    const body = buildFormBody(v);
    expect(body.has('entry.90072302')).toBe(false);
    expect(body.get('entry.1218638841')).toBe('Sara');
  });
});

describe('D19: fieldsForBrowser', () => {
  test('keeps every field but drops the Google entry ids', () => {
    const fields = fieldsForBrowser();
    expect(fields).toHaveLength(APPLICATION.fields.length);
    expect(JSON.stringify(fields)).not.toMatch(/entry|emailAddress/);
    expect(fields[0]).toMatchObject({ key: 'firstName', label: 'First name', required: true });
  });
});
