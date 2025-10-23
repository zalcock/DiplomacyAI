import { notFound } from 'next/navigation';
import {
  getContactById,
  getDiplomatProfileAsString,
  getContactProfileAsString,
} from '@/lib/data';
import { generateRapportTalkingPoints } from '@/lib/actions';
import { ContactView } from '@/components/dashboard/contact-view';

export const dynamic = 'force-dynamic';

export default async function ContactDetailPage({
  params,
}: {
  params: { contactId: string };
}) {
  const contact = getContactById(params.contactId);

  if (!contact) {
    notFound();
  }

  const diplomatProfile = getDiplomatProfileAsString();
  const contactProfile = getContactProfileAsString(contact);

  const initialTalkingPointsData = await generateRapportTalkingPoints({
    diplomatProfile,
    contactProfile,
    tone: 'informal',
  });
  
  const professionalDataString = getContactProfileAsString(contact);

  return (
    <main className="flex-1 p-4 md:p-6">
      <ContactView
        contact={contact}
        initialTalkingPoints={initialTalkingPointsData.talkingPoints}
        professionalData={professionalDataString}
      />
    </main>
  );
}
