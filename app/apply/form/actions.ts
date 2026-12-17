'use server';

/**
 * Sends one application to the Google Form (docs/decisions.md D19).
 * Validates on the server, ignores bots that fill the hidden `website` field,
 * and POSTs to the Form's formResponse address. Logs status only, never answers.
 */

import { APPLICATION } from '@/lib/site';
import { buildFormBody, validateApplication, type ApplyState, type Values } from '@/lib/apply';

const KEYS = [...APPLICATION.fields.map((f) => f.key), ...APPLICATION.eligibility.map((c) => c.key)];

export async function submitApplication(_prev: ApplyState, formData: FormData): Promise<ApplyState> {
  const values: Values = {};
  for (const key of KEYS) {
    const v = formData.get(key);
    values[key] = typeof v === 'string' ? v : '';
  }

  // Honeypot: real people never see this field. Pretend it worked.
  if (String(formData.get('website') ?? '') !== '') return { status: 'success' };

  const fieldErrors = validateApplication(values);
  if (Object.keys(fieldErrors).length > 0) {
    return { status: 'error', message: 'Please fix the highlighted questions.', fieldErrors, values };
  }

  try {
    const res = await fetch(APPLICATION.formResponseUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: buildFormBody(values),
      cache: 'no-store',
      signal: AbortSignal.timeout(15000),
    });
    if (!res.ok) {
      console.error(`[apply] Google Form rejected the submission: status ${res.status}`);
      return { status: 'error', message: 'We could not send your application. Please try again.', values };
    }
    return { status: 'success' };
  } catch (err) {
    console.error(`[apply] Google Form request failed: ${err instanceof Error ? err.name : 'unknown'}`);
    return { status: 'error', message: 'We could not send your application. Please try again.', values };
  }
}
