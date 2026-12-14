'use client';

import LegalDocumentPage from '@/components/LegalDocumentPage';
import { PAYMENT } from '@/lib/legalPayment';

export default function PaymentPage() {
  return <LegalDocumentPage titleKey="payment" docs={PAYMENT} />;
}
