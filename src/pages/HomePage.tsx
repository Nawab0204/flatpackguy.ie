import { ArrowRight, Check, MapPin, ShieldCheck, Sparkles, Tag, Wrench } from 'lucide-react';
import {
  COMPATIBLE_BRANDS,
  FAQ_ITEMS,
  IMAGES,
  PRICING_TABLE,
  SERVICE_GROUPS,
  TRUST_INDICATORS,
} from '../data/siteData';
import { RoutePath } from '../utils/router';
import { CTASection } from '../components/CTASection';
import { FAQAccordion } from '../components/FAQAccordion';
import { HeroSlider } from '../components/HeroSlider';
import { SafeImage } from '../components/SafeImage';

interface HomePageProps {
  onNavigate: (path: RoutePath) => void;
  onSelectServiceForBooking: (serviceTitle: string, categoryId: string) => void;
}

const HOME_HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Tell us what you’ve bought.',
    description:
      'Share the furniture brand, item names, or product links along with the rooms they are going into.',
    image: IMAGES.stepTools,
    imageAlt: 'Flat-pack assembly manual and precision tools laid out cleanly on a birch workbench',
  },
  {
    step: '02',
    title: 'Choose a time that works for you.',
    description:
      'Let us know your preferred day and arrival window. Same-day and next-day appointments are available subject to availability across Dublin and Galway.',
    image: IMAGES.stepJoinery,
    imageAlt: 'Assembler hands aligning a wardrobe cabinet hinge with a precision screwdriver',
  },
  {
    step: '03',
    title: 'Sit back while we handle the assembly.',
    description:
      'Your assembler arrives with the required tools, builds your furniture to specification, anchors items where required, and clears away the packaging.',
    image: IMAGES.completedBedroom,
    imageAlt: 'Completed modern bedroom with sliding wardrobes and assembled oak bed frame',
  },
];

const WHY_CARDS = [
  {
    icon: Tag,
    title: 'FIXED, UPFRONT PRICING',
    body: 'Know what you’re paying before the work begins. No hourly clock or unexpected charges when your item description is accurate.',
  },
  {
    icon: ShieldCheck,
    title: 'PROFESSIONAL AND INSURED',
    body: 'A professional service with the insurance and vetting claims identified for owner verification prior to final publication.',
  },
  {
    icon: Wrench,
    title: 'EVERYTHING PROVIDED',
    body: 'Our assemblers arrive with the tools and equipment needed for the job.',
  },
  {
    icon: Sparkles,
    title: 'A TIDY FINISH',
    body: 'Furniture is checked before completion and packaging is removed.',
  },
];

export function HomePage({ onNavigate, onSelectServiceForBooking }: HomePageProps) {
  const featuredFaqs = FAQ_ITEMS.filter((item) => item.featuredOnHome).slice(0, 6);
  const previewPricing = PRICING_TABLE.slice(0, 4);

  return (
    <div>
      {/* Section 2: Hero Slider */}
      <HeroSlider onNavigate={onNavigate} />

      {/* Section 3: Trust Indicators Bar */}
      <section aria-label="Service highlights" className="bg-white border-b border-[#E6E3DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
            {TRUST_INDICATORS.map((item) => (
              <div key={item.label} className="flex items-start gap-2.5">
                <span className="mt-0.5 w-5 h-5 rounded-full bg-[#EEECE6] text-[#244B3B] flex items-center justify-center shrink-0">
                  <Check className="w-3.5 h-3.5" strokeWidth={2.25} />
                </span>
                <div>
                  <p className="text-sm font-semibold text-[#242424]">{item.label}</p>
                  <p className="text-xs text-[#242424]/60">{item.note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Services Overview */}
      <section className="bg-[#F8F7F4] border-b border-[#E6E3DC] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wide text-[#C49A62]">
                Our Services
              </p>
              <h2
                className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#242424]"
                style={{ textWrap: 'balance' }}
              >
                Everything Assembled. Without the Stress.
              </h2>
              <p className="mt-3 text-base text-[#242424]/75 leading-relaxed">
                From a single bedside table to an entire home setup, we make furniture assembly straightforward.
              </p>
            </div>
            <a
              href="/services"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/services');
              }}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#244B3B] hover:underline whitespace-nowrap shrink-0"
            >
              <span>View all services</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICE_GROUPS.map((group, idx) => (
              <article
                key={group.id}
                className={`bg-white border border-[#E6E3DC] rounded-lg overflow-hidden flex flex-col justify-between ${
                  idx === 0 ? 'lg:col-span-2' : ''
                }`}
              >
                <div>
                  <div className={idx === 0 ? 'h-60 sm:h-64' : 'h-48'}>
                    <SafeImage
                      src={group.image}
                      alt={group.imageAlt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-xl font-bold text-[#242424]">
                      {group.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#242424]/75 leading-relaxed">
                      {group.subtitle}
                    </p>
                    <p className="mt-3 text-xs text-[#567563] font-medium">
                      {group.services.map((s) => s.title).join(' · ')}
                    </p>
                  </div>
                </div>
                <div className="px-6 py-4 bg-[#F8F7F4]/60 border-t border-[#E6E3DC] flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() =>
                      onSelectServiceForBooking(
                        group.title,
                        group.services[0]?.estimatorCategoryId ?? 'medium'
                      )
                    }
                    className="text-sm font-semibold text-[#244B3B] hover:underline inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>Request a Quote</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <a
                    href="/services"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/services');
                    }}
                    className="text-xs font-medium text-[#242424]/70 hover:text-[#242424]"
                  >
                    See items
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: How It Works */}
      <section className="bg-white border-b border-[#E6E3DC] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wide text-[#C49A62]">
                How It Works
              </p>
              <h2
                className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#242424]"
                style={{ textWrap: 'balance' }}
              >
                Three Simple Steps. One Less Thing to Worry About.
              </h2>
            </div>
            <a
              href="/how-it-works"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/how-it-works');
              }}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#244B3B] hover:underline whitespace-nowrap shrink-0"
            >
              <span>Full appointment guide</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
            {HOME_HOW_IT_WORKS.map((item) => (
              <div
                key={item.step}
                className="bg-[#F8F7F4] border border-[#E6E3DC] rounded-lg overflow-hidden flex flex-col"
              >
                <div className="aspect-[4/3] bg-[#EEECE6]">
                  <SafeImage
                    src={item.image}
                    alt={item.imageAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 flex-1">
                  <span className="text-xs font-semibold tracking-wider text-[#244B3B] tabular-nums">
                    STEP {item.step}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-bold text-[#242424]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#242424]/75 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Why Flat Pack Guy? */}
      <section className="bg-[#F8F7F4] border-b border-[#E6E3DC] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#C49A62]">
              Why Flat Pack Guy
            </p>
            <h2
              className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#242424]"
              style={{ textWrap: 'balance' }}
            >
              Built Around Clear Pricing and Careful Workmanship
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {WHY_CARDS.map((card) => {
              const IconComponent = card.icon;
              return (
                <div
                  key={card.title}
                  className="bg-white border border-[#E6E3DC] rounded-lg p-6 sm:p-8"
                >
                  <div className="w-10 h-10 rounded-md bg-[#EEECE6] text-[#244B3B] flex items-center justify-center">
                    <IconComponent className="w-5 h-5" strokeWidth={1.75} />
                  </div>
                  <h3 className="mt-4 font-display text-sm font-bold tracking-wide text-[#242424]">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#242424]/75">
                    {card.body}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 7: Brand Compatibility */}
      <section className="bg-white border-b border-[#E6E3DC] py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#567563]">
              Independent Flat-Pack Assembly
            </p>
            <h2 className="mt-2 font-display text-xl sm:text-2xl font-bold text-[#242424]">
              Furniture We Assemble Every Week
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-[#242424]/65">
              We assemble flat-pack furniture purchased from major UK and Irish retailers (independent service; not affiliated with or endorsed by any listed retailer).
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {COMPATIBLE_BRANDS.map((brand) => (
              <div
                key={brand}
                className="bg-[#F8F7F4] border border-[#E6E3DC] rounded-md py-4 px-3 text-center font-display text-sm sm:text-base font-bold tracking-wider text-[#242424]"
              >
                {brand}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 8: Pricing Preview */}
      <section className="bg-[#F8F7F4] border-b border-[#E6E3DC] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wide text-[#C49A62]">
                Indicative Starting Rates
              </p>
              <h2
                className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#242424]"
                style={{ textWrap: 'balance' }}
              >
                Straightforward Pricing. No Surprises.
              </h2>
              <p className="mt-3 text-base text-[#242424]/75">
                Per-item flat rates based on expected assembly time. Your final fixed quotation is confirmed before booking.
              </p>
            </div>
            <a
              href="/pricing"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/pricing');
              }}
              className="px-5 py-3 min-h-[44px] inline-flex items-center justify-center gap-2 text-sm font-semibold text-white bg-[#244B3B] hover:bg-[#1C3B2E] rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              <span>View All Pricing</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {previewPricing.map((row) => (
              <div
                key={row.id}
                className="bg-white border border-[#E6E3DC] rounded-lg p-6 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#567563]">
                    {row.category}
                  </p>
                  <p className="mt-3 font-display text-3xl font-extrabold text-[#242424] tabular-nums">
                    From {row.priceLabel}
                  </p>
                  <p className="mt-3 text-sm text-[#242424]/75 leading-relaxed">
                    {row.examples}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectServiceForBooking(row.category, row.id)}
                  className="mt-6 pt-4 border-t border-[#E6E3DC] text-left text-sm font-semibold text-[#244B3B] hover:underline flex items-center justify-between cursor-pointer"
                >
                  <span>Quote {row.category}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 9: Service Locations */}
      <section className="bg-white border-b border-[#E6E3DC] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#F8F7F4] border border-[#E6E3DC] rounded-lg p-6 sm:p-10">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-[#244B3B]">
                <MapPin className="w-4 h-4 text-[#C49A62]" />
                <span>Service Areas in Ireland</span>
              </div>
              <h2
                className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#242424]"
                style={{ textWrap: 'balance' }}
              >
                Professional Assembly Across Dublin &amp; Galway.
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#242424]/80 max-w-2xl">
                Flat Pack Guy serves customers across Dublin and Galway. Coverage for specific neighbourhoods, commuter towns, and surrounding areas is confirmed when you send your Eircode with your enquiry.
              </p>
            </div>
            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 lg:justify-end">
              <a
                href="/book"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/book');
                }}
                className="px-5 py-3 min-h-[44px] inline-flex items-center justify-center text-sm font-semibold text-white bg-[#244B3B] hover:bg-[#1C3B2E] rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                Enquire for Your Area
              </a>
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/contact');
                }}
                className="px-5 py-3 min-h-[44px] inline-flex items-center justify-center text-sm font-semibold text-[#242424] bg-white border border-[#E6E3DC] hover:bg-[#EEECE6] rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Section 10: FAQs Preview */}
      <section className="bg-[#F8F7F4] py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-[#C49A62]">
                Common Questions
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#242424]">
                Frequently Asked Questions
              </h2>
            </div>
            <a
              href="/faq"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/faq');
              }}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#244B3B] hover:underline whitespace-nowrap shrink-0"
            >
              <span>View all 20 FAQs</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <FAQAccordion items={featuredFaqs} />
        </div>
      </section>

      {/* Section 11: Final CTA */}
      <CTASection onNavigate={onNavigate} />
    </div>
  );
}
