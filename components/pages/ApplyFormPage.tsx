/**
 * Application form page (/apply/form, docs/decisions.md D19): a "Back to site" link
 * and the three-step form. Presentational only; the server action, the field list
 * and the support details arrive as props from the route file.
 */

import Link from 'next/link';
import { ApplicationWizard } from '@/components/apply/ApplicationWizard';

type WizardProps = React.ComponentProps<typeof ApplicationWizard>;

export function ApplyFormPage(props: WizardProps) {
  return (
    <main>
      <div className="mx-auto max-w-6xl px-5 pt-6 md:px-8">
        <Link href="/apply" className="text-sm text-muted underline-offset-4 hover:underline">
          ← Back to site
        </Link>
      </div>
      <ApplicationWizard {...props} />
    </main>
  );
}
