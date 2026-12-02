import { useState } from 'react';
import { FAQ_ITEMS } from '../data/siteData';
import { RoutePath } from '../utils/router';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CTASection } from '../components/CTASection';
import { FAQAccordion } from '../components/FAQAccordion';

interface FAQPageProps {
  onNavigate: (path: RoutePath) => void;
}

export function FAQPage({ onNavigate }: FAQPageProps) {
  const [filterMode, setFilterMode] = useState<'all' | 'confirmed'>('all');

  const visibleFaqs =
    filterMode === 'all'
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((item) => !item.needsOwnerConfirmation);

  return (
    <div>
      <section className="bg-[#F8F7F4] border-b border-[#E6E3DC]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <Breadcrumbs currentLabel="FAQ" onNavigate={onNavigate} />
          <p className="text-xs font-semibold uppercase tracking-wide text-[#C49A62]">
            Frequently Asked Questions
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#242424]">
            Questions &amp; Answers
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#242424]/80 leading-relaxed">
            Clear answers based on confirmed Flat Pack Guy service details. Items marked for owner confirmation will be updated with verified business policies before public launch.
          </p>

          <div className="mt-6 inline-flex items-center gap-1 p-1 bg-[#EEECE6] border border-[#E6E3DC] rounded-md">
            <button
              type="button"
              onClick={() => setFilterMode('all')}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded transition-colors cursor-pointer ${
                filterMode === 'all'
                  ? 'bg-white text-[#242424] shadow-sm'
                  : 'text-[#242424]/70 hover:text-[#242424]'
              }`}
            >
              All 20 Questions
            </button>
            <button
              type="button"
              onClick={() => setFilterMode('confirmed')}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded transition-colors cursor-pointer ${
                filterMode === 'confirmed'
                  ? 'bg-white text-[#242424] shadow-sm'
                  : 'text-[#242424]/70 hover:text-[#242424]'
              }`}
            >
              Confirmed Details Only
            </button>
          </div>
        </div>
      </section>

      <section className="bg-[#F8F7F4] py-12 lg:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <FAQAccordion items={visibleFaqs} />
        </div>
      </section>

      <CTASection onNavigate={onNavigate} />
    </div>
  );
}
