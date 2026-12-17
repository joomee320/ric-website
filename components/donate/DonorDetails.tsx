/**
 * Left column of the second Donate step: "Your information" and "Payment method"
 * (Figma: hifi Donate → details). Presentational only.
 * PROTOTYPE (D18): the fields have no name attribute, so nothing typed here is
 * sent anywhere, and the payment buttons do nothing. No payment is taken.
 * The radio rows are hidden radio inputs styled with CSS (no client JavaScript, D13):
 * the chosen method's circle is filled green; the row itself keeps its grey border.
 */

const FIELD =
  'min-h-11 w-full rounded-md border border-line bg-white px-3 text-base text-ink placeholder:text-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive';
const WALLET =
  'min-h-11 cursor-pointer rounded-md border border-line bg-white px-4 text-sm font-medium text-olive focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive';

export function DonorDetails({ paymentMethods }: { paymentMethods: readonly string[] }) {
  return (
    <div>
      <h2 className="font-serif text-3xl tracking-tight text-ink">Your information</h2>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <label>
          <span className="sr-only">First name</span>
          <input type="text" placeholder="First name" autoComplete="given-name" className={FIELD} />
        </label>
        <label>
          <span className="sr-only">Last name</span>
          <input type="text" placeholder="Last name" autoComplete="family-name" className={FIELD} />
        </label>
        <label className="sm:col-span-2">
          <span className="sr-only">Email</span>
          <input type="email" placeholder="Email" autoComplete="email" className={FIELD} />
        </label>
      </div>

      <h2 className="mt-12 font-serif text-3xl tracking-tight text-ink">Payment method</h2>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <button type="button" className={WALLET}>
          Apple Pay
        </button>
        <button type="button" className={WALLET}>
          Google Pay
        </button>
      </div>

      <div className="my-5 flex items-center gap-4 text-sm text-muted" aria-hidden="true">
        <span className="h-px flex-1 bg-line" />
        or pay another way
        <span className="h-px flex-1 bg-line" />
      </div>

      <fieldset>
        <legend className="sr-only">Payment method</legend>
        <div className="flex flex-col gap-3">
          {paymentMethods.map((method) => (
            <label key={method} className="group relative block">
              <input type="radio" name="method" value={method} className="peer sr-only" />
              <span className="flex min-h-14 cursor-pointer items-center gap-3 rounded-md border border-line bg-white px-4 text-base text-ink peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-olive">
                <span
                  className="size-5 shrink-0 rounded-full border border-muted/60 bg-white group-has-[:checked]:border-olive group-has-[:checked]:bg-olive"
                  aria-hidden="true"
                />
                {method}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
    </div>
  );
}
