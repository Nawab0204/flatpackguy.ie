import { AlertTriangle, SlidersHorizontal } from 'lucide-react';
import { RoutePath } from '../utils/router';
import { Breadcrumbs } from '../components/Breadcrumbs';

export type LegalDocType =
  | '/privacy-policy'
  | '/cookie-policy'
  | '/terms'
  | '/booking-policy';

interface LegalPageProps {
  docType: LegalDocType;
  onNavigate: (path: RoutePath) => void;
  onOpenCookieSettings: () => void;
}

interface LegalSection {
  heading: string;
  body: string[];
}

const LEGAL_DOCS: Record<
  LegalDocType,
  { title: string; breadcrumb: string; intro: string; sections: LegalSection[] }
> = {
  '/privacy-policy': {
    title: 'Privacy Policy (Draft)',
    breadcrumb: 'Privacy Policy',
    intro:
      'Draft GDPR privacy notice prepared for an Irish service business operating under Irish data protection law and the EU General Data Protection Regulation (GDPR). All bracketed fields require owner legal review before publication.',
    sections: [
      {
        heading: '1. Data Controller Identity',
        body: [
          'Business Name: Flat Pack Guy (https://flatpackguy.ie/).',
          'Legal Entity & Registered Correspondence Address: [Owner to confirm registered sole trader or limited company name, CRO number if applicable, and official correspondence address].',
          'Data Protection Contact Email: [Owner to confirm official privacy contact email].',
        ],
      },
      {
        heading: '2. Personal Data We Collect',
        body: [
          'When you submit a booking request or general enquiry, you may provide: your name, email address, phone number, Eircode/address, property access notes, furniture details, and optional photographs of flat-pack items or rooms.',
        ],
      },
      {
        heading: '3. Purpose & Lawful Basis (GDPR Article 6)',
        body: [
          'We process your details to review your furniture assembly request, prepare an upfront quotation, and communicate regarding potential scheduling—relying on steps prior to entering into a contract (Article 6(1)(b)) and legitimate customer service interests (Article 6(1)(f)).',
        ],
      },
      {
        heading: '4. Data Retention, Sharing & Your Rights',
        body: [
          'Retention Period: [Owner to confirm exact retention period for quotations, invoices, and uploaded photographs].',
          'Third-Party Processors: [Owner to confirm hosting, email, CRM, and payment processors once connected].',
          'Under GDPR, you have the right to access, rectify, erase, or restrict processing of your personal data, and the right to lodge a complaint with the Irish Data Protection Commission (DPC).',
        ],
      },
    ],
  },
  '/cookie-policy': {
    title: 'Cookie Policy (Draft)',
    breadcrumb: 'Cookie Policy',
    intro:
      'Draft Cookie Policy explaining how Flat Pack Guy handles essential browser storage and optional preferences in compliance with Irish ePrivacy Regulations and GDPR.',
    sections: [
      {
        heading: '1. Strictly Necessary Storage',
        body: [
          'This website stores your cookie consent decision locally in your browser so your preference is remembered between visits.',
        ],
      },
      {
        heading: '2. Functional & Analytics Cookies',
        body: [
          'Non-essential analytics or marketing tracking scripts are NOT loaded prior to your explicit consent. [Owner to list any approved analytics tools and cookie durations once configured].',
        ],
      },
      {
        heading: '3. Managing Your Preferences',
        body: [
          'You can change or withdraw your cookie preferences at any time using the Cookie Preferences control below or in the site footer.',
        ],
      },
    ],
  },
  '/terms': {
    title: 'Terms and Conditions (Draft)',
    breadcrumb: 'Terms and Conditions',
    intro:
      'Draft service Terms and Conditions for Flat Pack Guy. Operational terms requiring business-owner confirmation have been explicitly marked and left unfabricated.',
    sections: [
      {
        heading: '1. Quotations & Scope of Work',
        body: [
          'Indicative prices shown on the Pricing page are starting guides only. A fixed quotation is provided after reviewing the customer’s accurate description of the furniture items.',
          'Collection, delivery, and old furniture removal are separate additional services.',
        ],
      },
      {
        heading: '2. Customer Responsibilities & Site Readiness',
        body: [
          'Customers should ensure items are delivered (unless collection is arranged), reasonable workspace access is available, and preferred placement—including wall-anchoring approval—is identified.',
        ],
      },
      {
        heading: '3. Payment, Liability, Insurance & Warranties (Owner Confirmation Required)',
        body: [
          'Payment Deadlines & Methods: [Owner to confirm accepted payment methods and whether payment is due upon completion or via deposit].',
          'Workmanship Warranty Period: [Owner to confirm whether any workmanship warranty period applies and its exact terms].',
          'Liability Exclusions & Insurance Terms: [Owner to supply verified public liability policy summary and legal liability wording].',
        ],
      },
    ],
  },
  '/booking-policy': {
    title: 'Booking and Cancellation Policy (Draft)',
    breadcrumb: 'Booking & Cancellation Policy',
    intro:
      'Draft Booking and Cancellation Policy. Specific notice periods, cancellation fees, and refund rules must be set and approved by the business owner before publishing.',
    sections: [
      {
        heading: '1. Booking Requests & Confirmation',
        body: [
          'Submitting the online booking form prepares a quotation and appointment request for review. An appointment is not confirmed until Flat Pack Guy issues confirmation.',
          'Advance Booking Window: Currently framed around a proposed 14-day advance window [Owner to confirm].',
        ],
      },
      {
        heading: '2. Rescheduling & Cancellation Rules (Owner Confirmation Required)',
        body: [
          'Notice Period for Rescheduling: [Owner to confirm minimum notice required to reschedule an appointment].',
          'Cancellation Notice & Fees: [Owner to confirm cancellation window and whether any late-cancellation charge applies].',
          'Refund Rules: [Owner to confirm refund rules if deposits or advance payments are introduced].',
        ],
      },
      {
        heading: '3. Missing Parts or Damaged Boxes (Owner Confirmation Required)',
        body: [
          'Missing Hardware / Damaged Packaging: [Owner to confirm operational procedure and any call-out charge rules if assembly cannot proceed due to missing parts or manufacturer damage].',
        ],
      },
    ],
  },
};

export function LegalPage({
  docType,
  onNavigate,
  onOpenCookieSettings,
}: LegalPageProps) {
  const doc = LEGAL_DOCS[docType];

  return (
    <div className="bg-[#F8F7F4] py-12 lg:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs currentLabel={doc.breadcrumb} onNavigate={onNavigate} />

        <div className="bg-white border border-[#E6E3DC] rounded-lg p-6 sm:p-10">
          <div className="bg-[#EEECE6] border border-[#E6E3DC] rounded-md p-4 mb-6 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-[#C49A62] shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm text-[#242424]/85 leading-relaxed">
              <strong>Draft Document — Owner Legal Review Required:</strong> This page is a structured draft and not formal legal advice or legal certification. All bracketed policies and business identifiers must be confirmed by the owner before public launch.
            </p>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#242424]">
            {doc.title}
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#242424]/80 leading-relaxed">
            {doc.intro}
          </p>

          <div className="mt-8 space-y-8 border-t border-[#E6E3DC] pt-8">
            {doc.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-display text-lg sm:text-xl font-bold text-[#242424]">
                  {section.heading}
                </h2>
                <div className="mt-2.5 space-y-2.5 text-sm sm:text-base text-[#242424]/80 leading-relaxed">
                  {section.body.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          {docType === '/cookie-policy' && (
            <div className="mt-8 pt-6 border-t border-[#E6E3DC]">
              <button
                type="button"
                onClick={onOpenCookieSettings}
                className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] text-sm font-semibold text-white bg-[#244B3B] hover:bg-[#1C3B2E] rounded-md transition-colors cursor-pointer"
              >
                <SlidersHorizontal className="w-4 h-4" />
                <span>Manage Cookie Preferences</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
