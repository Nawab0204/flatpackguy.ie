import { RoutePath } from '../utils/router';

interface FooterProps {
  onNavigate: (path: RoutePath) => void;
  onOpenCookieSettings: () => void;
}

export function Footer({ onNavigate, onOpenCookieSettings }: FooterProps) {
  const currentYear = Math.max(2026, new Date().getFullYear());

  const linkClass =
    'text-sm text-[#242424]/75 hover:text-[#244B3B] transition-colors cursor-pointer text-left';

  const handleLink = (e: React.MouseEvent, path: RoutePath) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="bg-white border-t border-[#E6E3DC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 pb-10 border-b border-[#E6E3DC]">
          {/* Brand & Service Areas */}
          <div className="md:col-span-4">
            <a
              href="/"
              onClick={(e) => handleLink(e, '/')}
              className="inline-flex items-center gap-2.5 text-[#242424] hover:text-[#244B3B] transition-colors"
            >
              <span
                aria-hidden="true"
                className="w-7 h-7 rounded-md bg-[#244B3B] text-white flex items-center justify-center shrink-0"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="w-3.5 h-3.5"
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

            <p className="mt-3 text-sm leading-relaxed text-[#242424]/75 max-w-sm">
              JYSK &amp; IKEA flat-pack furniture assembly, done right. Tools included, manufacturer-specified wall anchoring available, and packaging removed after completion.
            </p>

            <div className="mt-4 pt-4 border-t border-[#E6E3DC] text-xs text-[#242424]/70 space-y-1">
              <p>
                <span className="font-semibold text-[#242424]">Service Areas:</span>{' '}
                Dublin and Galway (Ireland)
              </p>
              <p>
                <span className="font-semibold text-[#242424]">Brands:</span>{' '}
                IKEA · JYSK · Argos · Wayfair · John Lewis · Habitat
              </p>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-2">
            <h3 className="text-sm font-bold text-[#242424] mb-3">Navigation</h3>
            <ul className="space-y-2">
              <li>
                <a href="/" onClick={(e) => handleLink(e, '/')} className={linkClass}>
                  Home
                </a>
              </li>
              <li>
                <a href="/services" onClick={(e) => handleLink(e, '/services')} className={linkClass}>
                  Services
                </a>
              </li>
              <li>
                <a href="/how-it-works" onClick={(e) => handleLink(e, '/how-it-works')} className={linkClass}>
                  How It Works
                </a>
              </li>
              <li>
                <a href="/pricing" onClick={(e) => handleLink(e, '/pricing')} className={linkClass}>
                  Pricing
                </a>
              </li>
              <li>
                <a href="/about" onClick={(e) => handleLink(e, '/about')} className={linkClass}>
                  About Us
                </a>
              </li>
              <li>
                <a href="/faq" onClick={(e) => handleLink(e, '/faq')} className={linkClass}>
                  FAQ
                </a>
              </li>
              <li>
                <a href="/book" onClick={(e) => handleLink(e, '/book')} className={linkClass}>
                  Book Assembly
                </a>
              </li>
            </ul>
          </div>

          {/* Service Categories */}
          <div className="md:col-span-3">
            <h3 className="text-sm font-bold text-[#242424] mb-3">Services</h3>
            <ul className="space-y-2">
              <li>
                <a href="/services" onClick={(e) => handleLink(e, '/services')} className={linkClass}>
                  Bedroom &amp; IKEA PAX Wardrobes
                </a>
              </li>
              <li>
                <a href="/services" onClick={(e) => handleLink(e, '/services')} className={linkClass}>
                  Beds &amp; Bunk Beds
                </a>
              </li>
              <li>
                <a href="/services" onClick={(e) => handleLink(e, '/services')} className={linkClass}>
                  Living Room &amp; Media Units
                </a>
              </li>
              <li>
                <a href="/services" onClick={(e) => handleLink(e, '/services')} className={linkClass}>
                  Home Office Desks &amp; Shelving
                </a>
              </li>
              <li>
                <a href="/services" onClick={(e) => handleLink(e, '/services')} className={linkClass}>
                  METOD Kitchens &amp; Islands
                </a>
              </li>
              <li>
                <a href="/services" onClick={(e) => handleLink(e, '/services')} className={linkClass}>
                  Outdoor, Sheds &amp; Fitness
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Placeholders & Legal */}
          <div className="md:col-span-3">
            <h3 className="text-sm font-bold text-[#242424] mb-3">Contact &amp; Legal</h3>
            <div className="text-xs text-[#242424]/75 bg-[#F8F7F4] border border-[#E6E3DC] rounded-md p-3.5 space-y-1.5">
              <p>
                <span className="font-semibold text-[#242424]">Telephone:</span>{' '}
                [Owner confirmation required]
              </p>
              <p>
                <span className="font-semibold text-[#242424]">Email:</span>{' '}
                [Owner confirmation required]
              </p>
              <p>
                <span className="font-semibold text-[#242424]">Hours:</span>{' '}
                [Owner confirmation required]
              </p>
              <p className="pt-1">
                <a
                  href="/contact"
                  onClick={(e) => handleLink(e, '/contact')}
                  className="font-semibold text-[#244B3B] hover:underline"
                >
                  Open Contact Enquiry Form →
                </a>
              </p>
            </div>

            <ul className="mt-4 space-y-1.5">
              <li>
                <a href="/privacy-policy" onClick={(e) => handleLink(e, '/privacy-policy')} className={linkClass}>
                  Privacy Policy (Draft)
                </a>
              </li>
              <li>
                <a href="/cookie-policy" onClick={(e) => handleLink(e, '/cookie-policy')} className={linkClass}>
                  Cookie Policy (Draft)
                </a>
              </li>
              <li>
                <a href="/terms" onClick={(e) => handleLink(e, '/terms')} className={linkClass}>
                  Terms &amp; Conditions (Draft)
                </a>
              </li>
              <li>
                <a href="/booking-policy" onClick={(e) => handleLink(e, '/booking-policy')} className={linkClass}>
                  Booking &amp; Cancellation Policy (Draft)
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#242424]/65">
          <p>Copyright © {currentYear} Flat Pack Guy. All rights reserved.</p>
          <button
            type="button"
            onClick={onOpenCookieSettings}
            className="text-xs font-medium text-[#244B3B] hover:underline cursor-pointer"
          >
            Cookie Preferences
          </button>
        </div>
      </div>
    </footer>
  );
}
