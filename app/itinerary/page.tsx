import { ItineraryPage } from '@/components/pages/ItineraryPage';
import { getContent } from '@/lib/cms/getContent';
import { ITINERARY_ASSETS } from '@/lib/site';

export default async function Page() {
  const content = await getContent();
  return <ItineraryPage content={content.itinerary} assets={ITINERARY_ASSETS} />;
}
