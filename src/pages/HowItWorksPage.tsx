import { CheckCircle2 } from 'lucide-react';
import {
  HOW_IT_WORKS_JOURNEY,
  IMAGES,
  PREPARATION_CHECKLIST,
} from '../data/siteData';
import { RoutePath } from '../utils/router';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CTASection } from '../components/CTASection';
import { SafeImage } from '../components/SafeImage';

interface HowItWorksPageProps {
  onNavigate: (path: RoutePath) => void;
}

export function HowItWorksPage({ onNavigate }: HowItWorksPageProps) {
  return (
    <div>
      {/* Header */}
      <section className="bg-[#F8F7F4] border-b border-[#E6E3DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <Breadcrumbs currentLabel="How It Works" onNavigate={onNavigate} />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-semibold uppercase tracking-wide text-[#C49A62]">
                Step-by-Step Process
              </p>
              <h1
                className="mt-2 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#242424]"
                style={{ textWrap: 'balance' }}
              >
                From Flat-Pack Boxes to a Finished Room
              </h1>
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#242424]/80">
                Every appointment follows a clear nine-stage process—from reviewing your item list and confirming your fixed price to final hinge checks and packaging removal.
              </p>
              <div className="mt-7 flex flex-wrap gap-3.5">
                <a
                  href="/book"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/book');
                  }}
                  className="px-6 py-3.5 min-h-[44px] inline-flex items-center justify-center text-sm font-semibold text-white bg-[#244B3B] hover:bg-[#1C3B2E] rounded-md transition-colors"
                >
                  Request Assembly Quote
                </a>
                <a
                  href="/pricing"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/pricing');
                  }}
                  className="px-5 py-3.5 min-h-[44px] inline-flex items-center justify-center text-sm font-semibold text-[#242424] bg-white border border-[#E6E3DC] hover:bg-[#EEECE6] rounded-md transition-colors"
                >
                  View Pricing
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[260px] lg:min-h-[360px] rounded-lg overflow-hidden border border-[#E6E3DC] bg-[#EEECE6]">
                <SafeImage
                  src={IMAGES.stepTools}
                  alt="Assembly manual and tools neatly arranged for furniture installation"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9-Step Customer Journey */}
      <section className="bg-white border-b border-[#E6E3DC] py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#242424]">
              The Customer Journey
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#242424]/75">
              How every Flat Pack Guy quotation and assembly visit works from start to finish.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {HOW_IT_WORKS_JOURNEY.map((item) => (
              <div
                key={item.step}
                className="bg-[#F8F7F4] border border-[#E6E3DC] rounded-lg p-6"
              >
                <span className="font-display text-xs font-bold tracking-wider text-[#244B3B] tabular-nums">
                  STEP {item.step}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-[#242424]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#242424]/75">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How to Prepare for Your Assembly Appointment */}
      <section className="bg-[#F8F7F4] py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-[#C49A62]">
                Before We Arrive
              </p>
              <h2
                className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#242424]"
                style={{ textWrap: 'balance' }}
              >
                How to Prepare for Your Assembly Appointment
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#242424]/75 leading-relaxed">
                A few practical checks ahead of your appointment help the build go smoothly without delays.
              </p>
              <div className="mt-6 rounded-lg overflow-hidden border border-[#E6E3DC] aspect-[4/3] bg-[#EEECE6]">
                <SafeImage
                  src={IMAGES.stepJoinery}
                  alt="Assembler calibrating a wardrobe door hinge"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              {PREPARATION_CHECKLIST.map((check) => (
                <div
                  key={check.title}
                  className="bg-white border border-[#E6E3DC] rounded-lg p-5 sm:p-6 flex items-start gap-4"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#244B3B] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-display text-base sm:text-lg font-bold text-[#242424]">
                      {check.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#242424]/75">
                      {check.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTASection onNavigate={onNavigate} />
    </div>
  );
}
