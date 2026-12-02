import { Check, Truck, Trash2 } from 'lucide-react';
import { IMAGES, PRICING_INCLUDED, PRICING_TABLE } from '../data/siteData';
import { RoutePath } from '../utils/router';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CTASection } from '../components/CTASection';
import {
  EstimatorTransferPayload,
  QuoteEstimator,
} from '../components/QuoteEstimator';
import { SafeImage } from '../components/SafeImage';

interface PricingPageProps {
  onNavigate: (path: RoutePath) => void;
  onContinueFromEstimator: (payload: EstimatorTransferPayload) => void;
}

export function PricingPage({
  onNavigate,
  onContinueFromEstimator,
}: PricingPageProps) {
  return (
    <div>
      {/* Header Split */}
      <section className="bg-[#F8F7F4] border-b border-[#E6E3DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <Breadcrumbs currentLabel="Pricing" onNavigate={onNavigate} />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-semibold uppercase tracking-wide text-[#C49A62]">
                Per-Item Flat Rates
              </p>
              <h1
                className="mt-2 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#242424]"
                style={{ textWrap: 'balance' }}
              >
                Transparent Pricing. Quoted Before You Book.
              </h1>
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#242424]/80">
                We price per item based on expected assembly time rather than an open-ended hourly clock. When your item description is accurate, you know the price before work begins.
              </p>
              <div className="mt-6 bg-white border border-[#E6E3DC] rounded-md p-4 text-sm text-[#242424]/85">
                These are indicative starting prices. Your final fixed quotation will be confirmed before booking.
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[240px] lg:min-h-[340px] rounded-lg overflow-hidden border border-[#E6E3DC] bg-[#EEECE6]">
                <SafeImage
                  src={IMAGES.pricingTools}
                  alt="Organised assembly tools and hardware on a stone surface"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Indicative Pricing Table */}
      <section className="bg-white border-b border-[#E6E3DC] py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#242424]">
              Indicative Starting Prices
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#242424]/75">
              These are indicative starting prices. Your final fixed quotation will be confirmed before booking.
            </p>
          </div>

          <div className="bg-white border border-[#E6E3DC] rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#F8F7F4] border-b border-[#E6E3DC] text-xs font-semibold uppercase tracking-wide text-[#242424]/70">
                    <th className="py-3.5 px-5">Category</th>
                    <th className="py-3.5 px-5">Examples</th>
                    <th className="py-3.5 px-5 text-right">Starting Price</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E6E3DC] text-sm sm:text-base">
                  {PRICING_TABLE.map((row) => (
                    <tr key={row.id} className="hover:bg-[#F8F7F4]/60 transition-colors">
                      <td className="py-4 px-5 font-display font-bold text-[#242424] whitespace-nowrap">
                        {row.category}
                      </td>
                      <td className="py-4 px-5 text-[#242424]/80">{row.examples}</td>
                      <td className="py-4 px-5 text-right font-display font-bold text-[#244B3B] tabular-nums whitespace-nowrap">
                        {row.priceLabel}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* What's Included + Additional Services */}
      <section className="bg-[#F8F7F4] border-b border-[#E6E3DC] py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-6 bg-white border border-[#E6E3DC] rounded-lg p-6 sm:p-8">
              <h2 className="font-display text-2xl font-bold text-[#242424]">
                What’s Included
              </h2>
              <p className="mt-2 text-sm text-[#242424]/75">
                Standard on every Flat Pack Guy assembly appointment:
              </p>
              <ul className="mt-6 space-y-4">
                {PRICING_INCLUDED.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-[#242424]/85">
                    <span className="mt-0.5 w-5 h-5 rounded-full bg-[#EEECE6] text-[#244B3B] flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5" strokeWidth={2.25} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6 bg-white border border-[#E6E3DC] rounded-lg p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <h2 className="font-display text-2xl font-bold text-[#242424]">
                  Additional Services
                </h2>
                <p className="mt-2 text-sm text-[#242424]/75">
                  Collection, delivery, and old furniture removal are optional additional services and are excluded from the standard per-item assembly rates above.
                </p>

                <div className="mt-6 space-y-4">
                  <div className="border border-[#E6E3DC] bg-[#F8F7F4] rounded-md p-4 flex items-start gap-3.5">
                    <Truck className="w-5 h-5 text-[#244B3B] mt-0.5 shrink-0" />
                    <div>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-display text-base font-bold text-[#242424]">
                          Collection and Delivery
                        </h3>
                        <span className="text-sm font-bold text-[#244B3B] tabular-nums">
                          From €69
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-[#242424]/75">
                        From €69, depending on time and distance, confirmed in advance.
                      </p>
                    </div>
                  </div>

                  <div className="border border-[#E6E3DC] bg-[#F8F7F4] rounded-md p-4 flex items-start gap-3.5">
                    <Trash2 className="w-5 h-5 text-[#244B3B] mt-0.5 shrink-0" />
                    <div>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-display text-base font-bold text-[#242424]">
                          Old Furniture Removal
                        </h3>
                        <span className="text-sm font-bold text-[#244B3B]">
                          Priced individually
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-[#242424]/75">
                        Old furniture removal is priced individually depending on the item size and requirements.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Pricing Estimator */}
      <section id="estimator" className="bg-[#F8F7F4] py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <QuoteEstimator
            onContinueToBooking={onContinueFromEstimator}
            onNavigate={onNavigate}
          />
        </div>
      </section>

      <CTASection onNavigate={onNavigate} />
    </div>
  );
}
