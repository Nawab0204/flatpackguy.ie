import { RoutePath } from '../utils/router';

interface CTASectionProps {
  onNavigate: (path: RoutePath) => void;
  heading?: string;
  body?: string;
}

export function CTASection({
  onNavigate,
  heading = 'Ready to Get Your Weekend Back?',
  body = 'Tell us what needs assembling and receive a clear, upfront quotation.',
}: CTASectionProps) {
  return (
    <section className="bg-[#244B3B] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#C49A62] uppercase">
              Dublin &amp; Galway
            </p>
            <h2
              className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white"
              style={{ textWrap: 'balance' }}
            >
              {heading}
            </h2>
            <p className="mt-3 text-base text-white/85 leading-relaxed max-w-xl">
              {body}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 shrink-0">
            <a
              href="/book"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/book');
              }}
              className="px-6 py-3.5 min-h-[44px] inline-flex items-center justify-center text-sm sm:text-base font-semibold bg-white text-[#244B3B] hover:bg-[#EEECE6] rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              Book Assembly
            </a>
            <a
              href="/book"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/book');
              }}
              className="px-6 py-3.5 min-h-[44px] inline-flex items-center justify-center text-sm sm:text-base font-semibold text-white border border-white/35 hover:bg-white/10 rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              Get a Free Quote
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
