'use client';

/**
 * The three-step application form (Figma: hifi Apply; docs/decisions.md D19).
 * A client component (the fourth one, approved in D19) because it keeps the
 * current step and checks each step before moving on.
 *
 * All steps live in one <form>; inactive steps are hidden, so every answer is
 * still sent when the form is submitted. Answers are checked with the same
 * validateApplication the server action uses (a pure function from lib/apply).
 * The action and the field list arrive as props from the page.
 */

import Link from 'next/link';
import { useActionState, useEffect, useRef, useState, type FormEvent } from 'react';
import { validateApplication, LIMITS, type ApplyState, type Errors, type Values } from '@/lib/apply';
import type { ApplicationField } from '@/lib/site';
import { ApplicationThankYou } from './ApplicationThankYou';
import { StepIndicator } from './StepIndicator';

/** The field list without Google's entry ids: those stay on the server (D19). */
export type WizardField = Omit<ApplicationField, 'entry'>;

type Eligibility = { key: string; label: string; hint?: string };

type Props = {
  action: (prev: ApplyState, formData: FormData) => Promise<ApplyState>;
  fields: readonly WizardField[];
  eligibility: readonly Eligibility[];
  support: { email: string; formUrl: string };
};

const INPUT =
  'mt-2 min-h-11 w-full rounded-md border bg-white px-3 text-base text-ink placeholder:text-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive';
const BUTTON =
  'inline-flex min-h-11 cursor-pointer items-center justify-center rounded-md px-5 text-sm font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive disabled:cursor-not-allowed disabled:opacity-60';

const STEP_INTRO: Record<1 | 2 | 3, { title: string; text: string }> = {
  1: { title: 'Contact', text: 'Tell us how to reach you.' },
  2: { title: 'Eligibility', text: 'A few quick questions to confirm you can join.' },
  3: { title: 'Questions', text: 'There are no wrong answers. We want to get to know you. Share only what you feel comfortable sharing.' },
};

const border = (error?: string) => (error ? 'border-red-700' : 'border-line');

function ErrorText({ id, error }: { id: string; error?: string }) {
  if (!error) return null;
  return (
    <p id={id} role="alert" className="mt-1.5 text-sm text-red-700">
      {error}
    </p>
  );
}

export function ApplicationWizard({ action, fields, eligibility, support }: Props) {
  const [state, formAction, pending] = useActionState(action, { status: 'idle' } as ApplyState);
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [errors, setErrors] = useState<Errors>({});
  const [answered, setAnswered] = useState(0);
  // Rows that opened because of an error stay open while the person types.
  const [forcedOpen, setForcedOpen] = useState<string[]>([]);
  const formRef = useRef<HTMLFormElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    headingRef.current?.focus();
  }, [step]);

  if (state.status === 'success') return <ApplicationThankYou email={support.email} />;

  const saved: Values = state.status === 'error' ? state.values : {};
  const stepFields = (n: number) => fields.filter((f) => f.step === n);
  const stepKeys = (n: number) => [...stepFields(n).map((f) => f.key), ...(n === 2 ? eligibility.map((e) => e.key) : [])];

  function readValues(): Values {
    const values: Values = {};
    const data = new FormData(formRef.current!);
    for (const [key, v] of data.entries()) if (typeof v === 'string') values[key] = v;
    return values;
  }

  /** Errors for the given steps only, from the same rules the server uses. */
  function check(steps: number[]): Errors {
    const all = validateApplication(readValues());
    const keys = steps.flatMap(stepKeys);
    return Object.fromEntries(Object.entries(all).filter(([k]) => keys.includes(k)));
  }

  function next() {
    const found = check([step]);
    setErrors(found);
    if (Object.keys(found).length === 0) setStep((step + 1) as 2 | 3);
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    const found = check([1, 2, 3]);
    setErrors(found);
    if (Object.keys(found).length === 0) return;
    event.preventDefault();
    setForcedOpen((prev) => [...new Set([...prev, ...Object.keys(found)])]);
    const firstKey = Object.keys(found)[0];
    const bad = [1, 2, 3].find((n) => stepKeys(n).includes(firstKey));
    if (bad) setStep(bad as 1 | 2 | 3);
  }

  function onChange(event: FormEvent<HTMLFormElement>) {
    const name = (event.target as HTMLInputElement).name;
    if (name && errors[name]) setErrors((prev) => Object.fromEntries(Object.entries(prev).filter(([k]) => k !== name)));
    const values = readValues();
    setAnswered(stepFields(3).filter((f) => f.required && (values[f.key] ?? '').trim()).length);
  }

  const notEligible = eligibility.some((e) => errors[e.key] === 'not-eligible');
  const required3 = stepFields(3).filter((f) => f.required).length;
  const intro = STEP_INTRO[step];
  const serverFieldNames =
    state.status === 'error' && state.fieldErrors
      ? Object.keys(state.fieldErrors).map((k) => fields.find((f) => f.key === k)?.label ?? k)
      : [];

  function renderField(f: WizardField) {
    const error = errors[f.key];
    const id = `f-${f.key}`;
    const common = {
      id,
      name: f.key,
      defaultValue: saved[f.key] ?? '',
      'aria-invalid': error ? true : undefined,
      'aria-describedby': error ? `${id}-error` : undefined,
    };
    const label = (
      <label htmlFor={id} className="block text-sm font-medium text-ink">
        {f.label}
        {f.required ? null : <span className="font-normal text-muted"> (optional)</span>}
      </label>
    );
    if (f.kind === 'choice') {
      return (
        <fieldset key={f.key}>
          <legend className="text-sm font-medium text-ink">{f.label}</legend>
          <div className="mt-2 flex gap-6">
            {f.options?.map((opt) => (
              <label key={opt} className="flex min-h-11 cursor-pointer items-center gap-2 text-sm text-ink">
                <input type="radio" name={f.key} value={opt} defaultChecked={saved[f.key] === opt} className="size-4 accent-olive" />
                {opt}
              </label>
            ))}
          </div>
          <ErrorText id={`${id}-error`} error={error} />
        </fieldset>
      );
    }
    if (f.kind === 'long') {
      return (
        <div key={f.key}>
          {label}
          <textarea {...common} rows={7} maxLength={LIMITS.long} className={`${INPUT} py-2 ${border(error)}`} />
          <ErrorText id={`${id}-error`} error={error} />
        </div>
      );
    }
    const type = f.kind === 'email' ? 'email' : f.kind === 'date' ? 'date' : f.key === 'phone' ? 'tel' : 'text';
    const autoComplete: Record<string, string> = {
      firstName: 'given-name',
      lastName: 'family-name',
      email: 'email',
      phone: 'tel',
      address: 'street-address',
      dob: 'bday',
    };
    return (
      <div key={f.key}>
        {label}
        <input
          {...common}
          type={type}
          maxLength={LIMITS.text}
          autoComplete={autoComplete[f.key]}
          placeholder={f.key === 'email' ? 'example@gmail.com' : undefined}
          className={`${INPUT} ${border(error)}`}
        />
        {f.key === 'email' ? (
          <p className="mt-1.5 text-sm text-muted">
            We’ll send a copy of your application here. It comes from Google Forms, so check your spam or promotions folder
            if you don’t see it.
          </p>
        ) : null}
        <ErrorText id={`${id}-error`} error={error} />
      </div>
    );
  }

  return (
    <>
      <div className="mx-auto max-w-6xl px-5 pt-6 md:px-8">
        <Link href="/apply" className="text-sm text-muted underline-offset-4 hover:underline">
          ← Back to site
        </Link>
      </div>
      <section className="bg-white">
        <div className="mx-auto max-w-2xl px-5 py-10 md:py-14">
          <form
            ref={formRef}
            action={formAction}
            onSubmit={onSubmit}
            onChange={onChange}
            noValidate
            className="rounded-2xl border border-line bg-white p-6 md:p-8"
          >
            <StepIndicator current={step} />
            <h1 ref={headingRef} tabIndex={-1} className="mt-8 font-serif text-3xl tracking-tight text-ink outline-none">
              {intro.title}
            </h1>
            <p className="mt-1 text-sm text-muted">{intro.text}</p>

            {state.status === 'error' ? (
              <div role="alert" className="mt-5 rounded-md border border-red-700 bg-red-50 p-3 text-sm text-red-800">
                <p>{state.message}</p>
                {serverFieldNames.length > 0 ? <p className="mt-1">Check: {serverFieldNames.join(', ')}.</p> : null}
                <p className="mt-1">
                  You can also{' '}
                  <a href={support.formUrl} className="underline">
                    apply directly on Google Forms
                  </a>
                  .
                </p>
              </div>
            ) : null}

            {/* Step 1 */}
            <div hidden={step !== 1} className="mt-6 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                {renderField(fields.find((f) => f.key === 'firstName')!)}
                {renderField(fields.find((f) => f.key === 'lastName')!)}
              </div>
              {stepFields(1)
                .filter((f) => f.key !== 'firstName' && f.key !== 'lastName')
                .map(renderField)}
            </div>

            {/* Step 2 */}
            <div hidden={step !== 2} className="mt-6 space-y-6">
              {eligibility.map((e) => (
                <fieldset key={e.key}>
                  <legend className="text-sm font-medium text-ink">{e.label}</legend>
                  <div className="mt-2 flex gap-6">
                    {(['yes', 'no'] as const).map((v) => (
                      <label key={v} className="flex min-h-11 cursor-pointer items-center gap-2 text-sm text-ink">
                        <input type="radio" name={e.key} value={v} defaultChecked={saved[e.key] === v} className="size-4 accent-olive" />
                        {v === 'yes' ? 'Yes' : 'No'}
                      </label>
                    ))}
                  </div>
                  {e.hint ? <p className="text-sm text-muted">{e.hint}</p> : null}
                  {errors[e.key] && errors[e.key] !== 'not-eligible' ? <ErrorText id={`${e.key}-error`} error={errors[e.key]} /> : null}
                </fieldset>
              ))}
              {notEligible ? (
                <p role="alert" className="rounded-md border border-red-700 bg-red-50 p-3 text-sm text-red-800">
                  Based on your answers you may not be eligible for this program. Please check the eligibility details on the
                  Apply page, or email us at{' '}
                  <a href={`mailto:${support.email}`} className="underline">
                    {support.email}
                  </a>{' '}
                  if you have questions.
                </p>
              ) : null}
              {stepFields(2).map(renderField)}
            </div>

            {/* Step 3 */}
            <div hidden={step !== 3} className="mt-6 space-y-3">
              {stepFields(3).map((f) =>
                f.kind === 'long' ? (
                  <details
                    key={f.key}
                    open={forcedOpen.includes(f.key) ? true : undefined}
                    className="group rounded-md border border-line bg-white open:shadow-sm"
                  >
                    <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between px-4 text-sm font-medium text-ink [&::-webkit-details-marker]:hidden">
                      <span>
                        {f.title}
                        {f.required ? <span className="text-red-700"> *</span> : <span className="font-normal text-muted"> (optional)</span>}
                      </span>
                      <svg viewBox="0 0 24 24" className="size-4 shrink-0 transition-transform group-open:rotate-180" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </summary>
                    <div className="border-t border-line p-4">{renderField(f)}</div>
                  </details>
                ) : (
                  <div key={f.key} className="pt-2">
                    {renderField(f)}
                  </div>
                ),
              )}
              <p className="text-sm text-muted" aria-live="polite">
                {answered} of {required3} required long answers completed.
              </p>
            </div>

            {/* Honeypot: hidden from people, filled in by bots (D19). */}
            <div aria-hidden="true" className="absolute -left-[9999px]">
              <label>
                Website
                <input type="text" name="website" tabIndex={-1} autoComplete="off" />
              </label>
            </div>

            <div className="mt-8 flex items-center justify-end gap-3">
              {step > 1 ? (
                <button key="back" type="button" onClick={() => setStep((step - 1) as 1 | 2)} className={`${BUTTON} border border-line bg-white text-ink hover:bg-band`}>
                  Back
                </button>
              ) : null}
              {/* Each button has its own key. Without it React reuses one element and flips its
                  type to "submit" during the click that moves to step 3, which submits the form. */}
              {step < 3 ? (
                <button key="next" type="button" onClick={next} className={`${BUTTON} bg-olive text-white hover:bg-olive/90`}>
                  Next →
                </button>
              ) : (
                <button key="submit" type="submit" disabled={pending} className={`${BUTTON} bg-olive text-white hover:bg-olive/90`}>
                  {pending ? 'Sending…' : 'Submit Application'}
                </button>
              )}
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
