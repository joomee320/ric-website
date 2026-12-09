import { AboutPage } from '@/components/pages/AboutPage';
import { getContent } from '@/lib/cms/getContent';
import { CTA_ITEMS, PHOTOS } from '@/lib/site';

export default async function Page() {
  const content = await getContent();
  return (
    <AboutPage
      content={content.about_us}
      ctaItems={CTA_ITEMS}
      storyImage={PHOTOS.story}
      teamPhotos={PHOTOS.team}
    />
  );
}
