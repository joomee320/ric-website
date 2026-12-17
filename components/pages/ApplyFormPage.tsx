/**
 * Application form page (/apply/form, docs/decisions.md D19): the three-step form
 * (its "Back to site" link lives in the wizard, so the thank-you screen has none).
 * Presentational only; the server action, the field list and the support details
 * arrive as props from the route file.
 */

import { ApplicationWizard } from '@/components/apply/ApplicationWizard';

type WizardProps = React.ComponentProps<typeof ApplicationWizard>;

export function ApplyFormPage(props: WizardProps) {
  return (
    <main>
      <ApplicationWizard {...props} />
    </main>
  );
}
