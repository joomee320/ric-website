import { PhotoArchivePage } from '@/components/pages/PhotoArchivePage';
import { CTA_ITEMS, PHOTO_ARCHIVE } from '@/lib/site';

export default function Page() {
  return <PhotoArchivePage groups={PHOTO_ARCHIVE} ctaItems={CTA_ITEMS} />;
}
