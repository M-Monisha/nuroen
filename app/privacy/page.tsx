import type { Metadata } from 'next'
import LegalPage, { type LegalDoc } from '@/components/LegalPage'

export const metadata: Metadata = {
  title: 'Privacy Policy | Nuroen',
  description:
    'How Atlasiops Technologies Private Limited collects, uses, shares, and protects personal data on Nuroen.AI websites and the Nuroen AI platform.',
}

const doc: LegalDoc = {
  slug: '/privacy',
  title: 'Privacy Policy',
  subtitle:
    'How Atlasiops Technologies Private Limited collects, uses, shares, and protects personal data on Nuroen.AI websites and the Nuroen AI platform.',
  effective: '31 August 2026',
  updated: '26 November 2026',
  intro: (
    <p>
      This Privacy Policy describes how Atlasiops Technologies Private Limited, a company
      incorporated in India with its registered office at 512, Zion Prime, 5th Floor, Near Four
      Pole Structure, Thaltej, Ahmedabad, Gujarat – 380059 (“Atlasiops”, “we”, “us”), collects,
      uses, shares, and protects personal data when you visit our websites (including atlasiops.com
      and nuroen.ai), register for content or events, or use the Nuroen AI platform and related
      services (together, the “Services”). It also describes your rights and how to exercise them.
    </p>
  ),
  callout: {
    title: 'Our two roles',
    body: (
      <p>
        For personal data of website visitors, prospects, and individuals who sign up for the
        Services directly, we act as a data controller (data fiduciary under Indian law), and this
        Policy applies in full. Where an enterprise customer uses the Nuroen platform and its
        employees’ or customers’ personal data is processed through it, that enterprise is the
        controller and we act as its processor under our agreement with it — in that case, direct
        your requests to the enterprise, and we will support it in responding (see Section 11).
      </p>
    ),
  },
  sections: [
    {
      id: 'personal-data-we-collect',
      num: '01',
      title: 'Personal Data We Collect',
      content: (
        <>
          <h3>Information you provide</h3>
          <p>
            Name, work email, phone number, company, and role when you create an account, request a
            demo or trial, register for a webinar or event, subscribe to communications, apply for a
            job, or contact us; billing and transaction details when you purchase (payment card
            details are processed by our payment processors, not stored by us); and content you
            submit to the Services, such as prompts, files, knowledge-base content, and agent
            configurations (“Customer Content”).
          </p>

          <h3>Information collected automatically</h3>
          <p>
            Usage and device data when you use the websites or Services — IP address, browser and
            device type, pages viewed, features used, timestamps, and approximate (city-level)
            location derived from IP — collected through logs and cookies and similar technologies
            (see Section 9).
          </p>
          <p>
            Sign-in security notices (a new device, a device approved with a recovery code) show the
            approximate city and country of the signing-in IP address. We look this up on our own
            servers in a downloaded copy of the DB-IP &quot;IP to City Lite&quot; database (licensed
            CC BY 4.0) — the IP address is not sent to DB-IP or any other third party. Of that
            lookup, we keep only the country with the device record (so we can warn you about a
            sign-in from a new country); the city is shown in the notice and not stored.
          </p>

          <h3>Information from other sources</h3>
          <p>
            Data from single sign-on providers you choose to use, from resellers and partners
            through whom you purchase, from your organisation when it provisions your account, and
            from publicly available business sources used to keep our records accurate.
          </p>
        </>
      ),
    },
    {
      id: 'how-we-use-personal-data',
      num: '02',
      title: 'How We Use Personal Data',
      content: (
        <p>
          We use personal data to: provide, operate, secure, and support the Services; create and
          administer accounts; process payments and maintain records; respond to enquiries and
          provide customer support; send service communications (such as security, billing, and
          change notices); send marketing communications you can opt out of at any time; understand
          how the Services are used, through aggregated and anonymised statistics, in order to
          improve them; detect, prevent, and investigate fraud, abuse, and security incidents; and
          comply with legal obligations. We do not use Customer Content to train or improve
          machine-learning models without express consent or opt-in, and we do not sell personal
          data.
        </p>
      ),
    },
    {
      id: 'legal-bases',
      num: '03',
      title: 'Legal Bases',
      content: (
        <p>
          Where laws such as the EU/UK GDPR apply, we process personal data on these bases:
          performance of a contract (providing the Services you or your organisation signed up for);
          legitimate interests (securing and improving the Services, business-to-business marketing,
          and managing our business), balanced against your rights; consent (where required — for
          example, certain cookies and marketing — which you may withdraw at any time); and
          compliance with legal obligations. Under India’s Digital Personal Data Protection Act,
          2023, we process personal data on the basis of your consent or for legitimate uses
          recognised by that Act.
        </p>
      ),
    },
    {
      id: 'how-we-share-personal-data',
      num: '04',
      title: 'How We Share Personal Data',
      content: (
        <p>
          We share personal data with: our affiliates, for the purposes described in this Policy;
          service providers and sub-processors who help us deliver the Services (such as cloud
          hosting, payment processing, analytics, support, and communications providers), bound by
          contracts that limit their use of the data to our instructions — a current list of
          sub-processors is available on request at{' '}
          <a href="mailto:privacy@nuroen.ai">privacy@nuroen.ai</a>; resellers and partners involved
          in your purchase, to the extent needed to manage the relationship; professional advisers
          (lawyers, auditors, insurers) under confidentiality; authorities and other parties where
          required by law, to protect rights and safety, or to detect and prevent fraud or security
          issues; and a successor entity in connection with a merger, acquisition, financing, or
          sale of assets, subject to this Policy. Aggregated or anonymised information that does not
          identify anyone is not personal data and may be shared for any purpose.
        </p>
      ),
    },
    {
      id: 'international-transfers',
      num: '05',
      title: 'International Transfers',
      content: (
        <p>
          We are based in India and use cloud infrastructure that may store or process data in other
          countries, including the United States and Europe. Where personal data protected by the
          GDPR or similar laws is transferred internationally, we rely on appropriate safeguards,
          including the European Commission’s Standard Contractual Clauses and equivalent mechanisms,
          together with technical and organisational protections. Enterprise customers may have
          region-specific hosting or self-hosted deployment options under their agreements.
        </p>
      ),
    },
    {
      id: 'retention',
      num: '06',
      title: 'Retention',
      content: (
        <>
          <p>
            We retain personal data for as long as needed for the purposes described in this Policy:
            for the life of your account plus a reasonable period thereafter; for Customer Content,
            as described in the applicable service agreement (with export and deletion on
            termination); and longer only where required for legal, tax, accounting, or
            dispute-resolution purposes. When retention is no longer justified, we delete or
            anonymise the data, or, where that is not immediately practicable (for example, in
            backups), we isolate it from further processing until deletion is possible.
          </p>
          <p>
            Customer Content in the Nuroen platform is kept for these periods unless your agreement
            says otherwise:
          </p>
          <ul>
            <li>
              Conversation transcripts (chats, console conversations and session messages), channel
              threads with your own customers (WhatsApp, Slack, Teams, e-mail and embedded chat,
              including the end-user identifier), and the inputs and outputs of agent runs: one year
              after the last activity.
            </li>
            <li>
              Approval requests and decisions: as long as your organisation’s audit log is kept (at
              least 365 days).
            </li>
            <li>
              An enterprise agreement may set a longer period. Your organisation’s administrator may
              shorten these periods to no less than 30 days; a shorter period takes effect 7 days
              after it is set, can be cancelled until then, and is recorded in your audit log.
            </li>
            <li>
              When a run’s inputs and outputs are deleted, a record of the run remains (its
              identifier, times, outcome and the cryptographic hashes of its steps) so that its
              tamper-evident history can still be verified; the content itself is gone.
            </li>
            <li>
              Copies made from that content go with it: memory and embeddings built from a deleted
              conversation or run, and unapproved memory suggestions. Agent rules your team approved
              are not deleted by this schedule.
            </li>
            <li>
              Data under a legal hold is not deleted until the hold is released. A data-subject
              erasure request still applies before these periods end. Billing and usage records
              follow their own legal retention (eight years).
            </li>
            <li>
              Deleted data leaves our database backups within 35 days, as the backups expire.
            </li>
          </ul>
          <p>
            When a plan or account ends — how long we keep a workspace&apos;s data after its plan
            ends or it is locked:
          </p>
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
      id: 'security',
      num: '07',
      title: 'Security',
      content: (
        <p>
          We maintain administrative, technical, and organisational measures designed to protect
          personal data — including encryption in transit, access controls, logging, and monitoring
          — aligned with recognised industry frameworks, and we test and review these measures
          periodically. No method of transmission or storage is completely secure, so we cannot
          guarantee absolute security; we will notify affected customers and authorities of
          personal-data breaches as required by applicable law.
        </p>
      ),
    },
    {
      id: 'your-rights',
      num: '08',
      title: 'Your Rights',
      content: (
        <p>
          Subject to applicable law, you may: access the personal data we hold about you and request
          a copy; correct inaccurate or incomplete data; request deletion; object to or request
          restriction of processing; receive your data in a portable format; withdraw consent at any
          time (without affecting prior processing); nominate, under Indian law, another individual
          to exercise your rights in the event of death or incapacity; and complain to a supervisory
          authority — including, in India, the Data Protection Board of India, or in the EU/UK, your
          national data protection authority. To exercise rights, contact us as described in Section
          12; we will respond within the time required by applicable law (and in any case within 30
          days where feasible). We may need to verify your identity before acting on a request.
          Opting out of marketing is available in every marketing email or by writing to us; you will
          still receive service communications.
        </p>
      ),
    },
    {
      id: 'cookies',
      num: '09',
      title: 'Cookies',
      content: (
        <>
          <p>
            We use cookies and similar technologies: strictly necessary cookies that make the
            websites work; functional cookies that remember preferences; analytics cookies that help
            us understand usage; and, where used, marketing cookies — the latter categories only
            with consent where required by law. You can manage cookies through our consent banner
            and through your browser settings; disabling some cookies may affect functionality.
          </p>
          <p>The cookies our marketing website sets:</p>
          <ul>
            <li>
              <code>nuroen_consent</code> (strictly necessary, set by us): remembers your cookie
              choice. Kept for 6 months, then we ask again.
            </li>
            <li>
              <code>_ga</code> (analytics, set by Google Analytics, only after you accept
              analytics): distinguishes one visitor from another so that visits can be counted. Kept
              for up to 2 years.
            </li>
            <li>
              <code>_ga_&lt;id&gt;</code> (analytics, set by Google Analytics, only after you accept
              analytics; <code>&lt;id&gt;</code> is our Google Analytics property): keeps the state
              of your current visit (session). Kept for up to 2 years.
            </li>
            <li>
              Until you accept analytics, Google Analytics is not loaded at all and these two
              cookies are not set. If you later reject analytics from “Cookie settings”, we stop
              Google Analytics on the page and delete them.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: 'children',
      num: '10',
      title: 'Children',
      content: (
        <p>
          The Services are intended for business and professional use and are not directed to
          children. We do not knowingly collect personal data from anyone under 18. If you believe a
          child has provided us personal data, contact us and we will delete it.
        </p>
      ),
    },
    {
      id: 'notice-to-end-users',
      num: '11',
      title: 'Notice to End Users of Our Customers',
      content: (
        <p>
          If you use the Nuroen platform through your employer or another organisation, or interact
          with an AI agent operated by one of our customers, that organisation controls the personal
          data processed through the platform and its privacy notices apply. Please direct privacy
          requests to that organisation; we will refer requests we receive to it and support its
          response as its processor.
        </p>
      ),
    },
    {
      id: 'contact-and-grievance-officer',
      num: '12',
      title: 'Contact and Grievance Officer',
      content: (
        <p>
          Questions, requests, and complaints:{' '}
          <a href="mailto:privacy@nuroen.ai">privacy@nuroen.ai</a>, or by post to Atlasiops
          Technologies Private Limited (512, Zion Prime, 5th Floor, Near Four Pole Structure,
          Thaltej, Ahmedabad, Gujarat – 380059). In accordance with Indian law, our Grievance
          Officer is reachable at <a href="mailto:privacy@nuroen.ai">privacy@nuroen.ai</a>; we will
          acknowledge grievances promptly and resolve them within the timelines required by
          applicable law.
        </p>
      ),
    },
    {
      id: 'region-specific-notices',
      num: '13',
      title: 'Region-Specific Notices',
      content: (
        <>
          <h3>California (CCPA/CPRA)</h3>
          <p>
            In the preceding 12 months we have collected the categories of personal information
            described in Section 1 (identifiers, commercial information, internet activity,
            approximate geolocation, professional information, and inferences drawn for service
            improvement), for the purposes in Section 2, sharing them as described in Section 4. We
            do not sell personal information or share it for cross-context behavioural advertising.
            California residents may exercise the rights to know, access, correct, delete, and
            non-discrimination by contacting{' '}
            <a href="mailto:privacy@nuroen.ai">privacy@nuroen.ai</a>; authorised agents may submit
            requests with proof of authorisation.
          </p>

          <h3>EU / UK</h3>
          <p>
            The controller for data covered by this Policy is Atlasiops Technologies Private
            Limited. You may lodge a complaint with your local supervisory authority, though we
            would welcome the chance to address concerns first.
          </p>
        </>
      ),
    },
    {
      id: 'changes-to-this-policy',
      num: '14',
      title: 'Changes to This Policy',
      content: (
        <p>
          We may update this Policy from time to time. The “Last updated” date shows the current
          version; material changes will be notified on the websites or by email before they take
          effect. Your continued use of the Services after changes take effect constitutes
          acknowledgement of the updated Policy.
        </p>
      ),
    },
  ],
}

export default function PrivacyPage() {
  return <LegalPage doc={doc} />
}
