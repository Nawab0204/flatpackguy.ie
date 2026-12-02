import { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { IMAGES } from '../data/siteData';
import { RoutePath } from '../utils/router';
import { SafeImage } from './SafeImage';

interface HeroSlide {
  id: string;
  indexLabel: string;
  tabLabel: string;
  kicker: string;
  headline: string;
  description: string;
  image: string;
  imageAlt: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'assembly',
    indexLabel: '01',
    tabLabel: 'Home Assembly',
    kicker: 'JYSK & IKEA Flat-Pack Furniture Assembly, Done Right',
    headline: 'Your Furniture. Professionally Assembled. Without the Hassle.',
    description:
      'From IKEA wardrobes to complete bedroom and office setups, Flat Pack Guy makes furniture assembly simple. Professional service, transparent pricing and a tidy finish across Dublin and Galway.',
    image: IMAGES.heroCraftsman,
    imageAlt:
      'Professional furniture assembler building an oak cabinet inside a bright Dublin apartment',
  },
  {
    id: 'bedrooms',
    indexLabel: '02',
    tabLabel: 'PAX & Bedrooms',
    kicker: 'Dublin & Galway · Bedroom & Wardrobe Specialists',
    headline: 'IKEA PAX Wardrobes & Beds, Level, Aligned and Anchored.',
    description:
      'Hinged and sliding wardrobe systems, ottoman beds, and bunk beds built squarely with doors calibrated and wall anchoring completed where specified.',
    image: IMAGES.completedBedroom,
    imageAlt:
      'Completed modern bedroom featuring matte white sliding wardrobes and assembled oak bed frame',
  },
  {
    id: 'living-office',
    indexLabel: '03',
    tabLabel: 'Living & Office',
    kicker: 'IKEA · JYSK · Argos · Wayfair · John Lewis · Habitat',
    headline: 'Living Rooms, Home Offices & Kitchens Built Properly.',
    description:
      'TV benches, desks, modular shelving, and METOD kitchen cabinets assembled cleanly with all tools brought to your door and packaging cleared away.',
    image: IMAGES.livingOffice,
    imageAlt:
      'Bright Irish home office and living space with assembled oak desk, shelving, and media console',
  },
  {
    id: 'outdoor',
    indexLabel: '04',
    tabLabel: 'Outdoor & Sheds',
    kicker: 'Garden, Patio & Specialised Equipment',
    headline: 'Garden Sets, Sheds & Fitness Gear Ready to Use.',
    description:
      'Flat-pack outdoor dining sets, garden sheds, swing sets, and home gym equipment assembled methodically across Dublin and Galway.',
    image: IMAGES.outdoorGarden,
    imageAlt:
      'Assembled hardwood outdoor dining table and garden storage shed on a stone patio',
  },
];

const AUTOPLAY_INTERVAL_MS = 6500;

interface HeroSliderProps {
  onNavigate: (path: RoutePath) => void;
}

export function HeroSlider({ onNavigate }: HeroSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isInteracting, setIsInteracting] = useState(false);

  const totalSlides = HERO_SLIDES.length;
  const activeSlide = HERO_SLIDES[activeIndex];

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (isPaused || isInteracting || prefersReducedMotion) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % totalSlides);
    }, AUTOPLAY_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [isPaused, isInteracting, totalSlides]);

  const goToPrev = () => {
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const goToNext = () => {
    setActiveIndex((prev) => (prev + 1) % totalSlides);
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Flat Pack Guy featured services"
      onMouseEnter={() => setIsInteracting(true)}
      onMouseLeave={() => setIsInteracting(false)}
      onFocusCapture={() => setIsInteracting(true)}
      onBlurCapture={() => setIsInteracting(false)}
      className="relative bg-[#18221D] text-white overflow-hidden border-b border-[#E6E3DC]"
    >
      {/* Background Slides Stack */}
      <div className="absolute inset-0">
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === activeIndex;
          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                isActive ? 'opacity-100 z-0' : 'opacity-0 -z-10'
              }`}
            >
              <SafeImage
                src={slide.image}
                alt={slide.imageAlt}
                fallbackTitle={slide.headline}
                className={`w-full h-full object-cover object-center transition-transform duration-[6500ms] ease-linear ${
                  isActive ? 'scale-100' : 'scale-105'
                }`}
              />
            </div>
          );
        })}

        {/* Measured Contrast Scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-10 bg-gradient-to-r from-[#141E1A]/92 via-[#141E1A]/72 to-[#141E1A]/30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 z-10 bg-gradient-to-t from-[#141E1A]/85 via-transparent to-[#141E1A]/25"
        />
      </div>

      {/* Foreground Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8 sm:pt-16 sm:pb-10 lg:pt-20 lg:pb-12 min-h-[540px] sm:min-h-[580px] lg:min-h-[620px] flex flex-col justify-between">
        {/* Main Editorial Copy */}
        <div className="max-w-2xl my-auto py-4">
          <p className="text-xs sm:text-sm font-semibold tracking-wide uppercase text-[#C49A62]">
            {activeSlide.kicker}
          </p>

          <h1
            className="mt-3 font-display font-extrabold tracking-tight text-white leading-[1.07]"
            style={{
              fontSize: 'clamp(2.15rem, 4.2vw, 3.6rem)',
              textWrap: 'balance',
            }}
          >
            {activeSlide.headline}
          </h1>

          <p className="mt-5 text-base sm:text-lg leading-relaxed text-white/85 max-w-xl">
            {activeSlide.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="/book"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/book');
              }}
              className="px-6 py-3.5 min-h-[44px] inline-flex items-center justify-center text-sm sm:text-base font-semibold text-white bg-[#244B3B] hover:bg-[#1C3B2E] border border-[#3E765E] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#18221D]"
            >
              Book Your Assembly
            </a>
            <a
              href="/pricing"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/pricing');
              }}
              className="px-6 py-3.5 min-h-[44px] inline-flex items-center justify-center gap-2 text-sm sm:text-base font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/30 rounded-md backdrop-blur-xs transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#18221D]"
            >
              <span>Explore Pricing</span>
              <ArrowRight className="w-4 h-4 text-[#C49A62]" />
            </a>
          </div>

          <p className="mt-6 text-xs sm:text-sm font-medium text-white/75">
            All tools included. Upfront pricing. A professional, tidy finish.
          </p>
        </div>

        {/* Bottom Architectural Slider Controls & Slide Selector */}
        <div className="mt-8 pt-6 border-t border-white/15 flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Slide Selector Tabs */}
          <div
            role="tablist"
            aria-label="Choose hero slide"
            className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 flex-1 max-w-3xl"
          >
            {HERO_SLIDES.map((slide, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(index)}
                  className={`group text-left py-2.5 px-3 rounded-md border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                    isActive
                      ? 'bg-white/15 border-[#C49A62] text-white'
                      : 'bg-white/5 border-white/15 text-white/70 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-[11px] font-semibold tabular-nums">
                    <span className={isActive ? 'text-[#C49A62]' : 'text-white/55'}>
                      {slide.indexLabel}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs font-semibold truncate">
                    {slide.tabLabel}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Prev / Play-Pause / Next Controls */}
          <div className="flex items-center gap-2 shrink-0 self-end md:self-auto">
            <span className="text-xs font-medium text-white/70 tabular-nums mr-1.5">
              {activeSlide.indexLabel} / 0{totalSlides}
            </span>
            <button
              type="button"
              aria-label={isPaused ? 'Resume slideshow' : 'Pause slideshow'}
              onClick={() => setIsPaused((prev) => !prev)}
              className="w-10 h-10 rounded-md border border-white/25 bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
            </button>
            <button
              type="button"
              aria-label="Previous slide"
              onClick={goToPrev}
              className="w-10 h-10 rounded-md border border-white/25 bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              aria-label="Next slide"
              onClick={goToNext}
              className="w-10 h-10 rounded-md border border-white/25 bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
