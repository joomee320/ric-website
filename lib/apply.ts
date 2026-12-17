/**
 * Application form logic (docs/decisions.md D19). Pure functions: no network, no secrets.
 * validateApplication checks the answers; buildFormBody turns them into the
 * request body that Google's formResponse address expects.
 */

import { APPLICATION, type ApplicationField } from '@/lib/site';

export type Values = Record<string, string>;
export type Errors = Record<string, string>;

/** Result of the submit action, shown by the form (D19). */
export type ApplyState =
  | { status: 'idle' }
  | { status: 'success' }
  | { status: 'error'; message: string; fieldErrors?: Errors; values: Values };

export const LIMITS = { text: 300, long: 5000 } as const;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** True for a real calendar date written YYYY-MM-DD, from 1900 up to today. */
function isRealPastDate(value: string, today: Date): boolean {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!m) return false;
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const date = new Date(Date.UTC(y, mo - 1, d));
  if (date.getUTCFullYear() !== y || date.getUTCMonth() !== mo - 1 || date.getUTCDate() !== d) return false;
  return y >= 1900 && date.getTime() <= today.getTime();
}

function checkField(field: ApplicationField, raw: string, today: Date): string | null {
  const value = raw.trim();
  if (!value) return field.required ? 'This question is required.' : null;
  switch (field.kind) {
    case 'email':
      return EMAIL.test(value) && value.length <= LIMITS.text ? null : 'Enter a valid email address.';
    case 'date':
      return isRealPastDate(value, today) ? null : 'Enter a valid date of birth.';
    case 'choice':
      return field.options?.includes(value) ? null : 'Choose one of the options.';
    case 'long':
      return value.length <= LIMITS.long ? null : `Please keep this under ${LIMITS.long} characters.`;
    default:
      return value.length <= LIMITS.text ? null : `Please keep this under ${LIMITS.text} characters.`;
  }
}

/**
 * Returns an error message per field key (and per eligibility key); empty when valid.
 * Every eligibility check must be answered "yes". They are validated here but never sent to Google.
 */
export function validateApplication(values: Values, today: Date = new Date()): Errors {
  const errors: Errors = {};
  for (const field of APPLICATION.fields) {
    const message = checkField(field, values[field.key] ?? '', today);
    if (message) errors[field.key] = message;
  }
  for (const check of APPLICATION.eligibility) {
    const answer = values[check.key] ?? '';
    if (answer !== 'yes') errors[check.key] = answer === 'no' ? 'not-eligible' : 'Please answer this question.';
  }
  return errors;
}

/**
 * The form body for Google. Only Form questions are included: the eligibility
 * checks and the honeypot never leave the server. A date goes as _year/_month/_day.
 */
export function buildFormBody(values: Values): URLSearchParams {
  const body = new URLSearchParams();
  for (const field of APPLICATION.fields) {
    const value = (values[field.key] ?? '').trim();
    if (!value) continue;
    if (field.kind === 'date') {
      const [y, m, d] = value.split('-');
      body.set(`${field.entry}_year`, y);
      body.set(`${field.entry}_month`, String(Number(m)));
      body.set(`${field.entry}_day`, String(Number(d)));
    } else {
      body.set(field.entry, value);
    }
  }
  return body;
}

/** The field list for the browser: Google's entry ids stay on the server (D19). */
export function fieldsForBrowser(): Omit<ApplicationField, 'entry'>[] {
  return APPLICATION.fields.map((f) => Object.fromEntries(Object.entries(f).filter(([k]) => k !== 'entry'))) as Omit<
    ApplicationField,
    'entry'
  >[];
}
