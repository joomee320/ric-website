import { CommunityPage } from '@/components/pages/CommunityPage';
import { CTA_ITEMS, COMMUNITY } from '@/lib/site';

export default function Page() {
  return (
    <CommunityPage
      intro={COMMUNITY.intro}
      cohorts={COMMUNITY.cohorts}
      partners={COMMUNITY.partners}
      ctaItems={CTA_ITEMS}
    />
  );
}
