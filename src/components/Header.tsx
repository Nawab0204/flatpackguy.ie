import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { RoutePath } from '../utils/router';

interface HeaderProps {
  currentRoute: RoutePath;
  onNavigate: (path: RoutePath) => void;
}

const NAV_ITEMS: { label: string; path: RoutePath }[] = [
  { label: 'Home', path: '/' },
  { label: 'Services', path: '/services' },
  { label: 'How It Works', path: '/how-it-works' },
  { label: 'Pricing', path: '/pricing' },
  { label: 'About', path: '/about' },
  { label: 'FAQ', path: '/faq' },
  { label: 'Contact', path: '/contact' },
];

export function Header({ currentRoute, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (path: RoutePath) => {
    setMobileMenuOpen(false);
    onNavigate(path);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#E6E3DC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-6">
        {/* Brand Logo Mark + Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleNav('/');
          }}
          className="inline-flex items-center gap-2.5 text-[#242424] hover:text-[#244B3B] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#244B3B] focus-visible:ring-offset-2 rounded-sm"
        >
          <span
            aria-hidden="true"
            className="w-8 h-8 rounded-md bg-[#244B3B] text-white flex items-center justify-center shrink-0"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="w-4 h-4"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
            </svg>
          </span>
          <span className="font-display text-lg font-extrabold tracking-tight">
            Flat Pack Guy
          </span>
        </a>

        {/* Main Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-5 xl:gap-6 text-sm font-medium text-[#242424]/75"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = currentRoute === item.path;
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(item.path);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`py-1.5 whitespace-nowrap shrink-0 transition-colors border-b-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#244B3B] focus-visible:ring-offset-2 ${
                  isActive
                    ? 'text-[#244B3B] font-semibold border-[#244B3B]'
                    : 'border-transparent hover:text-[#242424] hover:border-[#C49A62]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Primary CTA + Mobile Trigger */}
        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href="/book"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/book');
            }}
            className="px-4 py-2.5 min-h-[40px] inline-flex items-center justify-center text-xs sm:text-sm font-semibold text-white bg-[#244B3B] hover:bg-[#1C3B2E] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#244B3B] focus-visible:ring-offset-2"
          >
            Book Assembly
          </a>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-[#E6E3DC] text-[#242424] hover:bg-[#EEECE6] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#244B3B]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-[#E6E3DC] px-4 py-4">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = currentRoute === item.path;
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(item.path);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`px-3 py-3 rounded-md text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#EEECE6] text-[#244B3B] font-semibold'
                      : 'text-[#242424] hover:bg-[#F8F7F4]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href="/book"
              onClick={(e) => {
                e.preventDefault();
                handleNav('/book');
              }}
              className="mt-2 px-4 py-3 text-center text-base font-semibold text-white bg-[#244B3B] hover:bg-[#1C3B2E] rounded-md transition-colors"
            >
              Book Assembly
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
