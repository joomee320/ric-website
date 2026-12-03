import { ContactPage } from '@/components/pages/ContactPage';
import { CONTACT } from '@/lib/site';

export default function Page() {
  return <ContactPage email={CONTACT.email} social={CONTACT.social} />;
}
