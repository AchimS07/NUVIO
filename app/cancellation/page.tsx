'use client';

import LegalDocumentPage from '@/components/LegalDocumentPage';
import { CANCELLATION } from '@/lib/legalCancellation';

export default function CancellationPage() {
  return <LegalDocumentPage titleKey="cancellation" docs={CANCELLATION} />;
}
