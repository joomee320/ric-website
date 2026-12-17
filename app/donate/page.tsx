import { DonatePage } from '@/components/pages/DonatePage';
import { DONATE } from '@/lib/site';

export default function Page() {
  return (
    <DonatePage
      campaign={{ image: DONATE.image, raised: DONATE.raised, goal: DONATE.goal, whereItGoes: DONATE.whereItGoes }}
      amounts={DONATE.amounts}
      defaultAmount={DONATE.defaultAmount}
      nextHref="/donate/details"
    />
  );
}
