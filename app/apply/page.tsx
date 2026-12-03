import { ApplyPage } from '@/components/pages/ApplyPage';
import { getContent } from '@/lib/cms/getContent';
import { EMBEDS } from '@/lib/site';

export default async function Page() {
  const content = await getContent();
  return <ApplyPage content={content.program_info} form={EMBEDS.applicationForm} />;
}
