'use client';

/**
 * Amount buttons and the "Other amount" field, first Donate step (D18).
 * Client component (the third one allowed by D13, with EmbedFrame and NavLinks):
 * the two controls must switch each other off, which needs state.
 *   - typing in "Other amount" outlines the field in green and unselects the presets
 *   - clicking a preset clears the field and selects that preset
 *   - clearing the field brings back the last preset
 * Both controls are plain form inputs, so the choice still travels in the URL as
 * amount=<preset> or other=<number>. With no JavaScript the first preset stays selected.
 */

import { useState } from 'react';
import { formatUsd } from '@/lib/donate';
import { CHOICE_BASE, CHOICE_OFF, CHOICE_ON, FIELD } from './choiceStyles';

export function AmountPicker({ amounts, defaultAmount }: { amounts: readonly number[]; defaultAmount: number }) {
  const [preset, setPreset] = useState(defaultAmount);
  const [other, setOther] = useState('');
  const usingOther = other.trim() !== '';

  return (
    <>
      <fieldset className="mt-5">
        <legend className="sr-only">Amount</legend>
        <div className="grid grid-cols-3 gap-3">
          {amounts.map((amount) => (
            <label key={amount} className="relative">
              <input
                type="radio"
                name="amount"
                value={amount}
                checked={!usingOther && preset === amount}
                onChange={() => {
                  setPreset(amount);
                  setOther('');
                }}
                className="peer sr-only"
              />
              <span className={`${CHOICE_BASE} ${CHOICE_OFF} ${CHOICE_ON}`}>{formatUsd(amount)}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <label className="mt-5 block">
        <span className="sr-only">Other amount (USD)</span>
        <input
          type="text"
          inputMode="decimal"
          name="other"
          placeholder="Other amount (USD)"
          autoComplete="off"
          pattern="[0-9]+(\.[0-9]{1,2})?"
          title="Enter a number, like 75 or 12.50"
          value={other}
          onChange={(event) => setOther(event.target.value)}
          className={`${FIELD} ${usingOther ? 'border-olive ring-1 ring-olive' : 'border-line'}`}
        />
      </label>
    </>
  );
}
