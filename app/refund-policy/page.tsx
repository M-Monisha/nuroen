import type { Metadata } from 'next'
import LegalPage, { type LegalDoc } from '@/components/LegalPage'

export const metadata: Metadata = {
  title: 'Refund & Cancellation Policy | Nuroen',
  description:
    'How cancellations, refunds of billing errors, credit packs and plan payments work on Nuroen AI.',
}

const doc: LegalDoc = {
  slug: '/refund-policy',
  title: 'Refund & Cancellation Policy',
  subtitle:
    'How cancellations, refunds of billing errors, credit packs and plan payments work on Nuroen AI.',
  effective: '4 November 2026',
  updated: '4 November 2026',
  intro: (
    <p>
      Cancel anytime: your access runs to the end of the period you paid for. There are no pro-rata
      or credit refunds. Billing errors are corrected within 7 business days.
    </p>
  ),
  sections: [
    {
      id: 'what-is-not-refunded',
      num: '01',
      title: 'What is not refunded',
      content: (
        <>
          <p>There are no refunds for:</p>
          <ul>
            <li>change of mind;</li>
            <li>unused time in a period;</li>
            <li>a mid-cycle downgrade or cancellation (access runs to the period end);</li>
            <li>unused or consumed credits;</li>
            <li>model calls that reached the provider.</li>
          </ul>
        </>
      ),
    },
    {
      id: 'billing-errors-we-correct',
      num: '02',
      title: 'Billing errors we correct',
      content: (
        <>
          <ul>
            <li>
              <strong>Duplicate</strong> — the same organisation charged twice for the same plan,
              period or order.
            </li>
            <li>
              <strong>Not delivered</strong> — a payment was captured and nothing was provisioned.
            </li>
            <li>
              <strong>Charged after cancel</strong> — a charge made after a cancellation or a
              replaced subscription.
            </li>
            <li>
              <strong>Overcharge</strong> — above the quote or invoice (price, currency, tax): the
              difference only is refunded.
            </li>
            <li>
              <strong>Fraud or legal</strong> — a confirmed unauthorised payment, a regulator or
              court order, or a lost dispute.
            </li>
          </ul>
          <p>Anything else is refused.</p>
        </>
      ),
    },
    {
      id: 'credit-packs',
      num: '03',
      title: 'Credit packs',
      content: (
        <>
          <p>
            Refunded credit packs remove their unused credits; credits already used are not
            refunded.
          </p>
          <h3>Included credits</h3>
          <p>
            Included credits reset monthly; unused included credits don&apos;t carry over. Purchased
            credits don&apos;t expire.
          </p>
        </>
      ),
    },
    {
      id: 'plan-payments',
      num: '04',
      title: 'Plan payments',
      content: (
        <p>
          A refunded plan payment ends the plan immediately unless another payment covers the
          period; your data is kept.
        </p>
      ),
    },
    {
      id: 'credits-reserved-for-a-model-call',
      num: '05',
      title: 'Credits reserved for a model call',
      content: (
        <p>
          Credits reserved for a model call are consumed if the call reaches the model provider,
          including when the result is not delivered because of a timeout or interruption. Charges
          never exceed the amount reserved for that call.
        </p>
      ),
    },
    {
      id: 'how-a-refund-reaches-you',
      num: '06',
      title: 'How a refund reaches you',
      content: (
        <p>
          A refund is returned to the original payment method in 5–7 business days, and a credit
          note is issued against the original invoice. Questions:{' '}
          <a href="mailto:privacy@nuroen.ai">privacy@nuroen.ai</a>.
        </p>
      ),
    },
  ],
}

export default function RefundPolicyPage() {
  return <LegalPage doc={doc} />
}
