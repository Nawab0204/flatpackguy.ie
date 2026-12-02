import { useEffect, useState } from 'react';
import { CookieConsent, CookiePreferences } from './components/CookieConsent';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { EstimatorTransferPayload } from './components/QuoteEstimator';
import { EstimatorCategoryId } from './data/siteData';
import { AboutPage } from './pages/AboutPage';
import { BookingPage, BookingPrefill } from './pages/BookingPage';
import { ContactPage } from './pages/ContactPage';
import { FAQPage } from './pages/FAQPage';
import { HomePage } from './pages/HomePage';
import { HowItWorksPage } from './pages/HowItWorksPage';
import { LegalPage } from './pages/LegalPage';
import { PricingPage } from './pages/PricingPage';
import { ServicesPage } from './pages/ServicesPage';
import {
  applyRouteMetadata,
  normalizePath,
  RoutePath,
} from './utils/router';

const COOKIE_STORAGE_KEY = 'fpg_cookie_consent_v1';

function loadCookiePreferences(): CookiePreferences | null {
  try {
    const raw = window.localStorage.getItem(COOKIE_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CookiePreferences;
    if (parsed && parsed.necessary === true) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<RoutePath>(() =>
    typeof window !== 'undefined' ? normalizePath(window.location.pathname) : '/'
  );
  const [bookingPrefill, setBookingPrefill] = useState<BookingPrefill | null>(null);
  const [cookiePreferences, setCookiePreferences] =
    useState<CookiePreferences | null>(() => loadCookiePreferences());
  const [cookieModalOpen, setCookieModalOpen] = useState(false);

  useEffect(() => {
    applyRouteMetadata(currentRoute);
  }, [currentRoute]);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentRoute(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (path: RoutePath) => {
    if (path !== currentRoute) {
      window.history.pushState({}, '', path);
      setCurrentRoute(path);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectServiceForBooking = (
    serviceTitle: string,
    categoryId: EstimatorCategoryId | string
  ) => {
    setBookingPrefill({ serviceTitle, categoryId });
    navigate('/book');
  };

  const handleContinueFromEstimator = (payload: EstimatorTransferPayload) => {
    setBookingPrefill({ estimatorPayload: payload });
    navigate('/book');
  };

  const handleSaveCookies = (prefs: CookiePreferences) => {
    setCookiePreferences(prefs);
    try {
      window.localStorage.setItem(COOKIE_STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // Ignore storage quota errors cleanly
    }
  };

  const renderPage = () => {
    switch (currentRoute) {
      case '/':
        return (
          <HomePage
            onNavigate={navigate}
            onSelectServiceForBooking={handleSelectServiceForBooking}
          />
        );
      case '/services':
        return (
          <ServicesPage
            onNavigate={navigate}
            onSelectServiceForBooking={handleSelectServiceForBooking}
          />
        );
      case '/how-it-works':
        return <HowItWorksPage onNavigate={navigate} />;
      case '/pricing':
        return (
          <PricingPage
            onNavigate={navigate}
            onContinueFromEstimator={handleContinueFromEstimator}
          />
        );
      case '/about':
        return <AboutPage onNavigate={navigate} />;
      case '/faq':
        return <FAQPage onNavigate={navigate} />;
      case '/book':
        return <BookingPage onNavigate={navigate} prefill={bookingPrefill} />;
      case '/contact':
        return <ContactPage onNavigate={navigate} />;
      case '/privacy-policy':
      case '/cookie-policy':
      case '/terms':
      case '/booking-policy':
        return (
          <LegalPage
            docType={currentRoute}
            onNavigate={navigate}
            onOpenCookieSettings={() => setCookieModalOpen(true)}
          />
        );
      default:
        return (
          <HomePage
            onNavigate={navigate}
            onSelectServiceForBooking={handleSelectServiceForBooking}
          />
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F4] text-[#242424]">
      <Header currentRoute={currentRoute} onNavigate={navigate} />

      <main className="flex-1">{renderPage()}</main>

      <Footer
        onNavigate={navigate}
        onOpenCookieSettings={() => setCookieModalOpen(true)}
      />

      <CookieConsent
        preferences={cookiePreferences}
        forceOpenSettings={cookieModalOpen}
        onCloseSettings={() => setCookieModalOpen(false)}
        onSavePreferences={handleSaveCookies}
        onNavigate={navigate}
      />
    </div>
  );
}
