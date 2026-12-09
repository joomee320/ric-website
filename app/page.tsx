import { HomePage } from '@/components/pages/HomePage';
import { getContent } from '@/lib/cms/getContent';
import { CTA_ITEMS, PHOTOS } from '@/lib/site';

export default async function Page() {
  const content = await getContent();
  return <HomePage content={content.home_page} ctaItems={CTA_ITEMS} heroImage={PHOTOS.hero} />;
}
