/**
 * Tailwind classes shared by the first Donate step's choice buttons and fields
 * (docs/decisions.md D18). The buttons are hidden radio inputs; the span after
 * each input is what the donor sees, styled by the input's checked state.
 */

export const CHOICE_BASE =
  'flex min-h-11 cursor-pointer items-center justify-center rounded-md border text-sm font-medium peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-olive';
export const CHOICE_OFF = 'border-line bg-white text-olive';
export const CHOICE_ON = 'peer-checked:border-olive peer-checked:bg-olive peer-checked:text-white';
export const FIELD =
  'min-h-11 w-full rounded-md border bg-white px-3 text-base text-ink placeholder:text-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive';
