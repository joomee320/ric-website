/**
 * The three-step progress marker at the top of the application form
 * (Figma: hifi Apply). Presentational only. Completed steps show a check.
 */

const STEPS = ['Contact', 'Eligibility', 'Questions'] as const;

export function StepIndicator({ current }: { current: 1 | 2 | 3 }) {
  return (
    <ol className="flex items-start justify-center" aria-label="Application steps">
      {STEPS.map((label, i) => {
        const n = i + 1;
        const done = n < current;
        const active = n === current;
        return (
          <li key={label} className="flex items-start" aria-current={active ? 'step' : undefined}>
            <div className="flex w-20 flex-col items-center gap-1.5">
              <span
                className={`flex size-7 items-center justify-center rounded-full border text-xs font-semibold ${
                  done || active ? 'border-olive bg-olive text-white' : 'border-line bg-white text-muted'
                }`}
              >
                {done ? (
                  <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
                    <path d="m5 12 5 5 9-10" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ) : (
                  n
                )}
              </span>
              <span className={`text-xs ${active ? 'font-semibold text-ink' : 'text-muted'}`}>
                {label}
                {done ? <span className="sr-only"> (completed)</span> : null}
              </span>
            </div>
            {n < STEPS.length ? <span className={`mt-3.5 h-px w-12 ${done ? 'bg-olive' : 'bg-line'}`} aria-hidden="true" /> : null}
          </li>
        );
      })}
    </ol>
  );
}
