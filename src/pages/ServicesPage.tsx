import { ArrowRight, Layers } from 'lucide-react';
import { EstimatorCategoryId, SERVICE_GROUPS } from '../data/siteData';
import { RoutePath } from '../utils/router';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CTASection } from '../components/CTASection';
import { SafeImage } from '../components/SafeImage';

interface ServicesPageProps {
  onNavigate: (path: RoutePath) => void;
  onSelectServiceForBooking: (
    serviceTitle: string,
    categoryId: EstimatorCategoryId
  ) => void;
}

export function ServicesPage({
  onNavigate,
  onSelectServiceForBooking,
}: ServicesPageProps) {
  return (
    <div>
      {/* Page Hero */}
      <section className="bg-[#F8F7F4] border-b border-[#E6E3DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <Breadcrumbs currentLabel="Services" onNavigate={onNavigate} />
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#C49A62]">
              Furniture Assembly Services
            </p>
            <h1
              className="mt-2 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#242424]"
              style={{ textWrap: 'balance' }}
            >
              Flat-Pack Assembly for Every Room in Your Home
            </h1>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#242424]/80">
              We assemble flat-pack furniture from IKEA, JYSK, Argos, Wayfair, John Lewis, Habitat and other retailers across Dublin and Galway—bringing all required tools and clearing packaging afterwards.
            </p>
          </div>
        </div>
      </section>

      {/* Category Anchor Strip */}
      <nav
        aria-label="Service categories"
        className="bg-white border-b border-[#E6E3DC]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center gap-2 sm:gap-3">
          {SERVICE_GROUPS.map((group) => (
            <a
              key={group.id}
              href={`#cat-${group.id}`}
              className="px-3 py-1.5 text-xs sm:text-sm font-medium text-[#242424] bg-[#F8F7F4] hover:bg-[#EEECE6] border border-[#E6E3DC] rounded-md transition-colors whitespace-nowrap"
            >
              {group.title}
            </a>
          ))}
        </div>
      </nav>

      {/* Five Service Categories */}
      <div className="bg-[#F8F7F4] divide-y divide-[#E6E3DC]">
        {SERVICE_GROUPS.map((group) => (
          <section
            key={group.id}
            id={`cat-${group.id}`}
            className="py-14 lg:py-20"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-10">
                <div className="lg:col-span-7">
                  <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#242424]">
                    {group.title}
                  </h2>
                  <p className="mt-2 text-base text-[#242424]/75 max-w-2xl">
                    {group.subtitle}
                  </p>
                </div>
                <div className="lg:col-span-5">
                  <div className="aspect-[16/9] rounded-lg overflow-hidden border border-[#E6E3DC] bg-[#EEECE6]">
                    <SafeImage
                      src={group.image}
                      alt={group.imageAlt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {group.services.map((service) => (
                  <article
                    key={service.id}
                    className="bg-white border border-[#E6E3DC] rounded-lg overflow-hidden flex flex-col justify-between"
                  >
                    <div>
                      <div className="h-44 bg-[#EEECE6] border-b border-[#E6E3DC]">
                        <SafeImage
                          src={group.image}
                          alt={`${service.title} assembly service`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-6">
                        <h3 className="font-display text-lg font-bold text-[#242424]">
                          {service.title}
                        </h3>
                        <p className="mt-2 text-sm text-[#242424]/75 leading-relaxed">
                          {service.description}
                        </p>
                        <p className="mt-3 text-xs text-[#242424]/65">
                          <span className="font-semibold text-[#242424]">Examples:</span>{' '}
                          {service.examples}
                        </p>
                      </div>
                    </div>

                    <div className="px-6 py-4 bg-[#F8F7F4]/60 border-t border-[#E6E3DC]">
                      <button
                        type="button"
                        onClick={() =>
                          onSelectServiceForBooking(
                            service.title,
                            service.estimatorCategoryId
                          )
                        }
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#244B3B] hover:underline cursor-pointer"
                      >
                        <span>Request a Quote</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* Multiple Items in One Enquiry Section */}
      <section className="bg-white border-t border-[#E6E3DC] py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#EEECE6] border border-[#E6E3DC] rounded-lg p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-[#244B3B]">
                <Layers className="w-4 h-4 text-[#C49A62]" />
                <span>Full-Room &amp; Multi-Item Setups</span>
              </div>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#242424]">
                Include Multiple Furniture Items in One Enquiry
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#242424]/80 leading-relaxed">
                Furnishing a new apartment, bedroom, or home office? You can combine wardrobes, beds, desks, and living room units into a single quotation request so we can price and schedule everything together.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href="/pricing"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/pricing');
                }}
                className="px-5 py-3 min-h-[44px] inline-flex items-center justify-center text-sm font-semibold text-[#242424] bg-white border border-[#E6E3DC] hover:bg-[#F8F7F4] rounded-md transition-colors whitespace-nowrap"
              >
                Use Quote Estimator
              </a>
              <a
                href="/book"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/book');
                }}
                className="px-5 py-3 min-h-[44px] inline-flex items-center justify-center text-sm font-semibold text-white bg-[#244B3B] hover:bg-[#1C3B2E] rounded-md transition-colors whitespace-nowrap"
              >
                Start Multi-Item Booking
              </a>
            </div>
          </div>
        </div>
      </section>

      <CTASection onNavigate={onNavigate} />
    </div>
  );
}
