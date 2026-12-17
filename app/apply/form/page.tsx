import type { Metadata } from 'next';
import { ApplyFormPage } from '@/components/pages/ApplyFormPage';
import { APPLICATION, CONTACT, EMBEDS } from '@/lib/site';
import { fieldsForBrowser } from '@/lib/apply';
import { submitApplication } from './actions';

export const metadata: Metadata = { title: 'Apply | Rooted in Cambodia' };

export default function Page() {
  return (
    <ApplyFormPage
      action={submitApplication}
      fields={fieldsForBrowser()}
      eligibility={APPLICATION.eligibility}
      support={{ email: CONTACT.email, formUrl: EMBEDS.applicationForm.pageUrl }}
    />
  );
}
