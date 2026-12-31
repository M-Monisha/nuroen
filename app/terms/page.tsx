import type { Metadata } from 'next'
import Link from 'next/link'
import LegalPage, { type LegalDoc } from '@/components/LegalPage'

export const metadata: Metadata = {
  title: 'Terms of Use | Nuroen',
  description:
    'Terms governing access to websites operated by Atlasiops Technologies Private Limited, including nuroen.ai.',
}

const doc: LegalDoc = {
  slug: '/terms',
  title: 'Terms of Use',
  subtitle:
    'Terms governing access to websites operated by Atlasiops Technologies Private Limited, including nuroen.ai. Platform use is covered by the Nuroen Terms of Service or your enterprise agreement.',
  effective: '31 August 2026',
  updated: '31 August 2026',
  intro: (
    <>
      <p>
        These Terms of Use (these “Terms”) govern your access to and use of the websites operated by
        Atlasiops Technologies Private Limited, a company incorporated in India with its registered
        office at 512, Zion Prime, 5th Floor, Near Four Pole Structure, Thaltej, Ahmedabad, Gujarat
        – 380059 (“Atlasiops”, “we”, “us”), including atlasiops.com and nuroen.ai and their
        subdomains (together, the “Website”). By accessing or using the Website, or by clicking to
        accept where that option is presented (for example, when submitting a form), you agree to
        these Terms. If you do not agree, do not use the Website.
      </p>
      <p>
        These Terms cover use of the Website only. Use of the Nuroen AI platform and related paid or
        trial services is governed by the Nuroen Terms of Service or, for enterprise customers, a
        separately signed agreement — not by these Terms. Our collection and use of personal data is
        described in our <Link href="/privacy">Privacy Policy</Link>, which forms part of these
        Terms.
      </p>
      <p>
        Payments, cancellations and refunds are covered by our{' '}
        <Link href="/refund-policy">Refund &amp; Cancellation Policy</Link>.
      </p>
    </>
  ),
  sections: [
    {
      id: 'use-of-website-and-content',
      num: '01',
      title: 'Use of the Website and Content',
      content: (
        <p>
          We grant you a limited, revocable, non-exclusive right to access the Website and to view,
          download, and print its content for your personal or internal business use. Except as
          expressly permitted, you may not copy, republish, distribute, sell, or create derivative
          works from the Website or its content, or remove any copyright, trademark, or other
          proprietary notice from it. Content on the Website is provided for general information only;
          it is not professional advice, and you are responsible for how you use it.
        </p>
      ),
    },
    {
      id: 'registration',
      num: '02',
      title: 'Registration',
      content: (
        <p>
          Parts of the Website (for example, resources, webinars, demos, or trials) may require you
          to register. You agree to provide accurate information, keep your credentials secure, and
          notify us promptly of any unauthorised use of your account. We may decline, suspend, or
          revoke registrations to protect the Website or other users.
        </p>
      ),
    },
    {
      id: 'prohibited-uses',
      num: '03',
      title: 'Prohibited Uses',
      content: (
        <>
          <p>You agree not to:</p>
          <ul>
            <li>use the Website in violation of applicable law or the rights of others;</li>
            <li>
              attempt to gain unauthorised access to the Website, its servers, or connected systems,
              or probe, scan, or test their vulnerability;
            </li>
            <li>
              interfere with the operation of the Website or impose an unreasonable load on its
              infrastructure;
            </li>
            <li>introduce malware or other harmful code;</li>
            <li>
              use any robot, spider, scraper, data-mining tool, or other automated means to access,
              harvest, or index the Website or its content, or use Website content to train,
              fine-tune, or ground artificial-intelligence or machine-learning models, in each case
              without our prior written consent;
            </li>
            <li>frame or mirror the Website; or</li>
            <li>impersonate any person or misrepresent your affiliation.</li>
          </ul>
          <p>We may suspend or terminate access for violations of this Section.</p>
        </>
      ),
    },
    {
      id: 'intellectual-property',
      num: '04',
      title: 'Intellectual Property',
      content: (
        <p>
          The Website and its content — including text, graphics, logos, software, and design — are
          owned by Atlasiops or its licensors and are protected by copyright, trademark, and other
          laws. “Atlasiops”, “Nuroen”, and associated logos are trademarks of Atlasiops. Nothing on
          the Website grants any licence to use any trademark without our prior written consent.
          Other marks appearing on the Website belong to their respective owners.
        </p>
      ),
    },
    {
      id: 'submissions-and-feedback',
      num: '05',
      title: 'Submissions and Feedback',
      content: (
        <p>
          If you submit ideas, suggestions, feedback, or other materials through the Website (other
          than personal data governed by our <Link href="/privacy">Privacy Policy</Link>, or content
          submitted to the Nuroen platform under its own terms), you grant us a perpetual,
          irrevocable, royalty-free licence to use them without restriction or obligation, and they
          will not be treated as confidential.
        </p>
      ),
    },
    {
      id: 'third-party-links',
      num: '06',
      title: 'Third-Party Links',
      content: (
        <p>
          The Website may link to third-party websites and resources. We do not control and are not
          responsible for them, and a link does not imply endorsement. Your use of third-party
          websites is at your own risk and subject to their terms.
        </p>
      ),
    },
    {
      id: 'copyright-complaints',
      num: '07',
      title: 'Copyright Complaints',
      content: (
        <p>
          We respect intellectual property rights. If you believe content on the Website infringes
          your copyright, write to us at <a href="mailto:privacy@nuroen.ai">privacy@nuroen.ai</a>{' '}
          with: identification of the work and the allegedly infringing material (including its URL),
          your contact details, a statement of good-faith belief that the use is unauthorised, and a
          statement, under penalty of perjury where applicable, that the information provided is
          accurate and that you are the owner or authorised to act for the owner. We will
          investigate and take appropriate action, which may include removal of the material.
        </p>
      ),
    },
    {
      id: 'disclaimer-of-warranties',
      num: '08',
      title: 'Disclaimer of Warranties',
      content: (
        <p>
          The Website and its content are provided “as is” and “as available”, without warranties of
          any kind, express or implied, including merchantability, fitness for a particular purpose,
          non-infringement, accuracy, or availability. We do not warrant that the Website will be
          uninterrupted, error-free, or free of viruses or other harmful components. Nothing in
          these Terms excludes warranties that cannot be excluded under applicable law.
        </p>
      ),
    },
    {
      id: 'limitation-of-liability',
      num: '09',
      title: 'Limitation of Liability',
      content: (
        <p>
          To the maximum extent permitted by applicable law: (a) we are not liable for indirect,
          incidental, special, consequential, or punitive damages, or for loss of profits, revenue,
          goodwill, or data, arising out of or relating to the Website or its content; and (b) our
          total liability for all claims relating to the Website is limited to INR 9,000
          (approximately USD 100). These limitations do not apply to liability that cannot be
          limited by law, and they do not affect any rights you have as a consumer under the
          mandatory laws of your country of residence. If you are dissatisfied with the Website,
          your exclusive remedy is to stop using it.
        </p>
      ),
    },
    {
      id: 'indemnification',
      num: '10',
      title: 'Indemnification',
      content: (
        <p>
          If you use the Website on behalf of a business or for commercial purposes, you will
          indemnify Atlasiops and its officers, directors, and employees against third-party claims,
          and related reasonable costs, arising from your breach of these Terms or your misuse of
          the Website. This Section does not apply to individuals using the Website as consumers.
        </p>
      ),
    },
    {
      id: 'changes-and-termination',
      num: '11',
      title: 'Changes and Termination',
      content: (
        <p>
          We may change, suspend, or discontinue any part of the Website at any time. We may also
          update these Terms from time to time; the “Last updated” date above shows the current
          version, and material changes will be posted on the Website. Your continued use of the
          Website after changes take effect constitutes acceptance. Sections 4, 5, and 8 through 12
          survive any termination of access.
        </p>
      ),
    },
    {
      id: 'governing-law-and-general',
      num: '12',
      title: 'Governing Law and General',
      content: (
        <p>
          These Terms are governed by the laws of India, and the courts at Ahmedabad, India have
          exclusive jurisdiction over disputes arising out of or in connection with them, except
          that if you are a consumer, this does not deprive you of the protection of the mandatory
          laws, or the jurisdiction of the courts, of your country of residence. If any provision of
          these Terms is held unenforceable, the remainder remains in effect; our failure to enforce
          a provision is not a waiver. These Terms, together with the policies they reference, are
          the entire agreement between you and us regarding the Website.
        </p>
      ),
    },
    {
      id: 'data-when-plan-or-account-ends',
      num: '13',
      title: 'Your Data When a Plan or Account Ends',
      content: (
        <>
          <p className="lgl-note">
            This section takes effect on the date given in our notice e-mail to customers, at least
            30 days after that notice.
          </p>
          <ul>
            <li>
              Paid plan ends without renewal: your workspace moves to the Free plan. Content within
              the Free plan&apos;s limits stays usable. Content over those limits (for example extra
              agents, workflows, runbooks, connectors or seats) becomes read-only. If you do not
              bring it within the limits or upgrade within 90 days, only the content over the limits
              is deleted. Before that you choose what to keep (by default the most recently used is
              kept), and we e-mail the workspace owners 30, 7 and 1 days before.
            </li>
            <li>
              Unpaid renewal (failed payment not resolved) or a beta that ended without a paid plan:
              after the reminder notices the workspace becomes read-only — the owner can always sign
              in and export. 90 days after it became read-only its content is deleted (agents,
              knowledge, files, connector credentials held in our vault, run inputs and outputs, chat
              history), with notices on day 60 and day 83 and a 7-day window before the deletion in
              which our staff can stop it.
            </li>
            <li>
              Enterprise or dedicated contract ends (no Free plan applies): the workspace is
              read-only for 90 days, with export available throughout, and is then deleted as above
              — unless your contract&apos;s exit clause says otherwise.
            </li>
            <li>
              At any time in those 90 days, paying or re-subscribing restores full access, and
              export is always available.
            </li>
            <li>
              What we keep after a deletion, each for its own legal period: invoices, payments and
              tax records; the audit log (naming people only by a pseudonym); and a record of the
              deletion itself. Data under a legal hold is not deleted until the hold ends. Deleted
              data may remain in our encrypted backups until they expire on their normal cycle (up
              to 35 days).
            </li>
          </ul>
        </>
      ),
    },
    {
      id: 'contact',
      num: '14',
      title: 'Contact',
      content: (
        <p>
          Atlasiops Technologies Private Limited — 512, Zion Prime, 5th Floor, Near Four Pole
          Structure, Thaltej, Ahmedabad, Gujarat – 380059. Questions about these Terms:{' '}
          <a href="mailto:privacy@nuroen.ai">privacy@nuroen.ai</a>. For users in India, our
          Grievance Officer is reachable at <a href="mailto:privacy@nuroen.ai">privacy@nuroen.ai</a>
          ; complaints will be acknowledged and addressed within the timelines required by
          applicable law.
        </p>
      ),
    },
  ],
}

export default function TermsPage() {
  return <LegalPage doc={doc} />
}
