import { FaqPage } from '@/components/pages/FaqPage';
import { getContent } from '@/lib/cms/getContent';
import { CTA_ITEMS } from '@/lib/site';

export default async function Page() {
  const content = await getContent();
  return <FaqPage items={content.faq_list} ctaItems={CTA_ITEMS} />;
}
