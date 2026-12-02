import { useState } from 'react';
import { SlidersHorizontal, X } from 'lucide-react';
import { RoutePath } from '../utils/router';

export interface CookiePreferences {
  necessary: true;
  functional: boolean;
  analytics: boolean;
  updatedAt: string;
}

interface CookieConsentProps {
  preferences: CookiePreferences | null;
  forceOpenSettings: boolean;
  onCloseSettings: () => void;
  onSavePreferences: (prefs: CookiePreferences) => void;
  onNavigate: (path: RoutePath) => void;
}

export function CookieConsent({
  preferences,
  forceOpenSettings,
  onCloseSettings,
  onSavePreferences,
  onNavigate,
}: CookieConsentProps) {
  const [functional, setFunctional] = useState(preferences?.functional ?? false);
  const [analytics, setAnalytics] = useState(preferences?.analytics ?? false);
  const [showCustomize, setShowCustomize] = useState(false);

  const isBannerVisible = preferences === null && !forceOpenSettings;
  const isModalVisible = forceOpenSettings || showCustomize;

  const handleAcceptAll = () => {
    onSavePreferences({
      necessary: true,
      functional: true,
      analytics: true,
      updatedAt: new Date().toISOString(),
    });
    setShowCustomize(false);
    onCloseSettings();
  };

  const handleEssentialOnly = () => {
    onSavePreferences({
      necessary: true,
      functional: false,
      analytics: false,
      updatedAt: new Date().toISOString(),
    });
    setShowCustomize(false);
    onCloseSettings();
  };

  const handleSaveCustom = () => {
    onSavePreferences({
      necessary: true,
      functional,
      analytics,
      updatedAt: new Date().toISOString(),
    });
    setShowCustomize(false);
    onCloseSettings();
  };

  if (isModalVisible) {
    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#242424]/50"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cookie-settings-title"
      >
        <div className="w-full max-w-lg bg-white border border-[#E6E3DC] rounded-lg shadow-xl overflow-hidden">
          <div className="px-6 py-4 border-b border-[#E6E3DC] flex items-center justify-between gap-4">
            <h2 id="cookie-settings-title" className="font-display text-lg font-bold text-[#242424]">
              Cookie Preferences
            </h2>
            <button
              type="button"
              aria-label="Close cookie preferences"
              onClick={() => {
                setShowCustomize(false);
                onCloseSettings();
              }}
              className="w-9 h-9 rounded-md border border-[#E6E3DC] flex items-center justify-center text-[#242424] hover:bg-[#EEECE6] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-6 space-y-4 text-sm">
            <p className="text-[#242424]/80 leading-relaxed">
              Non-essential cookies are not enabled unless you opt in. Read our{' '}
              <a
                href="/cookie-policy"
                onClick={(e) => {
                  e.preventDefault();
                  setShowCustomize(false);
                  onCloseSettings();
                  onNavigate('/cookie-policy');
                }}
                className="font-semibold text-[#244B3B] hover:underline"
              >
                Cookie Policy (Draft)
              </a>
              .
            </p>

            <div className="border border-[#E6E3DC] rounded-md p-4 bg-[#F8F7F4]">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="font-semibold text-[#242424]">Strictly Necessary</p>
                  <p className="text-xs text-[#242424]/70 mt-0.5">
                    Required to store your privacy consent choice and support basic form state.
                  </p>
                </div>
                <span className="text-xs font-semibold text-[#244B3B]">Always active</span>
              </div>
            </div>

            <label className="border border-[#E6E3DC] rounded-md p-4 flex items-start justify-between gap-4 cursor-pointer">
              <div>
                <p className="font-semibold text-[#242424]">Functional Preferences</p>
                <p className="text-xs text-[#242424]/70 mt-0.5">
                  Remembers your pricing estimator selections across page visits.
                </p>
              </div>
              <input
                type="checkbox"
                checked={functional}
                onChange={(e) => setFunctional(e.target.checked)}
                className="mt-1 h-4 w-4 accent-[#244B3B]"
              />
            </label>

            <label className="border border-[#E6E3DC] rounded-md p-4 flex items-start justify-between gap-4 cursor-pointer">
              <div>
                <p className="font-semibold text-[#242424]">Analytics (Optional)</p>
                <p className="text-xs text-[#242424]/70 mt-0.5">
                  No third-party tracking scripts are loaded in this build prior to owner approval and consent.
                </p>
              </div>
              <input
                type="checkbox"
                checked={analytics}
                onChange={(e) => setAnalytics(e.target.checked)}
                className="mt-1 h-4 w-4 accent-[#244B3B]"
              />
            </label>
          </div>

          <div className="px-6 py-4 bg-[#F8F7F4] border-t border-[#E6E3DC] flex flex-wrap items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={handleEssentialOnly}
              className="px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#242424] bg-white border border-[#E6E3DC] hover:bg-[#EEECE6] rounded-md cursor-pointer"
            >
              Essential Only
            </button>
            <button
              type="button"
              onClick={handleSaveCustom}
              className="px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#244B3B] hover:bg-[#1C3B2E] rounded-md cursor-pointer"
            >
              Save Preferences
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!isBannerVisible) return null;

  return (
    <aside
      aria-label="Cookie consent"
      className="fixed bottom-3 right-3 left-3 sm:left-auto sm:max-w-md z-40 bg-white border border-[#E6E3DC] rounded-lg shadow-lg p-4"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold text-[#242424]">Cookie Preferences</p>
          <p className="mt-1 text-xs leading-relaxed text-[#242424]/75">
            We only use essential storage by default. Non-essential tracking scripts remain disabled unless enabled by you.
          </p>
        </div>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={handleAcceptAll}
          className="px-3 py-1.5 text-xs font-semibold text-white bg-[#244B3B] hover:bg-[#1C3B2E] rounded cursor-pointer"
        >
          Accept All
        </button>
        <button
          type="button"
          onClick={handleEssentialOnly}
          className="px-3 py-1.5 text-xs font-semibold text-[#242424] bg-[#EEECE6] hover:bg-[#E6E3DC] rounded cursor-pointer"
        >
          Essential Only
        </button>
        <button
          type="button"
          onClick={() => setShowCustomize(true)}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-[#244B3B] hover:underline cursor-pointer"
        >
          <SlidersHorizontal className="w-3.5 h-3.5" />
          <span>Manage</span>
        </button>
      </div>
    </aside>
  );
}
