import { ApplyPage } from '@/components/pages/ApplyPage';
import { getContent } from '@/lib/cms/getContent';
import { CONTACT, EMBEDS } from '@/lib/site';

export default async function Page() {
  const content = await getContent();
  return (
    <ApplyPage
      content={content.program_info}
      form={EMBEDS.applicationForm}
      support={{ email: CONTACT.email, donateUrl: EMBEDS.givebutter.pageUrl }}
    />
  );
}
