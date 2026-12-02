import { AlertCircle, Check } from 'lucide-react';
import { IMAGES } from '../data/siteData';
import { RoutePath } from '../utils/router';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CTASection } from '../components/CTASection';
import { SafeImage } from '../components/SafeImage';

interface AboutPageProps {
  onNavigate: (path: RoutePath) => void;
}

const PHILOSOPHY_PILLARS = [
  {
    title: 'Quality Workmanship',
    description:
      'Furniture is assembled methodically following manufacturer instructions, with hinges, doors, and drawer runners checked before completion.',
  },
  {
    title: 'Clear Communication',
    description:
      'From initial item review to confirmed pricing and scheduling, we keep communication direct and straightforward.',
  },
  {
    title: 'Convenient Appointments',
    description:
      'Flexible booking requests across Dublin and Galway, including same-day and next-day availability where slots allow.',
  },
  {
    title: 'Transparent Pricing',
    description:
      'Per-item flat rates confirmed before you book, rather than unpredictable open-ended hourly billing.',
  },
  {
    title: 'Respect for Customers’ Homes',
    description:
      'Careful assembly inside residential properties, including manufacturer-specified wall anchoring where agreed with the customer.',
  },
  {
    title: 'Professional and Tidy Service',
    description:
      'Assemblers bring the required equipment and remove cardboard, foam, and packaging so the room is ready to use.',
  },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div>
      {/* Header */}
      <section className="bg-[#F8F7F4] border-b border-[#E6E3DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <Breadcrumbs currentLabel="About Us" onNavigate={onNavigate} />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-semibold uppercase tracking-wide text-[#C49A62]">
                About Flat Pack Guy
              </p>
              <h1
                className="mt-2 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#242424]"
                style={{ textWrap: 'balance' }}
              >
                Making Furniture Assembly One Less Thing to Worry About.
              </h1>
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#242424]/80">
                Flat Pack Guy is an Irish flat-pack furniture assembly service covering Dublin and Galway. We assemble items from IKEA, JYSK, Argos, Wayfair, John Lewis, Habitat and more with tools included and packaging removed.
              </p>
            </div>
            <div className="lg:col-span-6">
              <div className="h-full min-h-[260px] lg:min-h-[340px] rounded-lg overflow-hidden border border-[#E6E3DC] bg-[#EEECE6]">
                <SafeImage
                  src={IMAGES.completedBedroom}
                  alt="Finished modern Irish bedroom after professional flat-pack assembly"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Philosophy */}
      <section className="bg-white border-b border-[#E6E3DC] py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#242424]">
              Our Service Philosophy
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#242424]/75">
              Six practical principles behind every quote and home visit.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PHILOSOPHY_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="bg-[#F8F7F4] border border-[#E6E3DC] rounded-lg p-6"
              >
                <div className="w-8 h-8 rounded-full bg-[#EEECE6] text-[#244B3B] flex items-center justify-center mb-3">
                  <Check className="w-4 h-4" />
                </div>
                <h3 className="font-display text-lg font-bold text-[#242424]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#242424]/75">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Owner-Editable Information Sections */}
      <section className="bg-[#F8F7F4] py-14 lg:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="bg-white border border-[#E6E3DC] rounded-lg p-6 sm:p-8">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-[#C49A62] shrink-0 mt-0.5" />
              <div>
                <h2 className="font-display text-xl font-bold text-[#242424]">
                  Owner-Provided Company Background (Pending Completion)
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#242424]/75">
                  To avoid inventing unverified facts, this section is reserved for owner-supplied company details prior to public launch:
                </p>
                <ul className="mt-4 space-y-2.5 text-sm text-[#242424]/80 list-disc pl-5">
                  <li>
                    <strong>Company story &amp; founder background:</strong> [Owner to supply verified founding story and year established.]
                  </li>
                  <li>
                    <strong>Team &amp; vetting standards:</strong> [Owner to confirm exact identity-verification and background-checking procedures.]
                  </li>
                  <li>
                    <strong>Insurance details:</strong> [Owner to confirm public liability insurance provider/statement for publication.]
                  </li>
                  <li>
                    <strong>Dublin &amp; Galway team coverage:</strong> [Owner to confirm exact coverage zones and travel boundaries.]
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection onNavigate={onNavigate} />
    </div>
  );
}
