import { FormEvent, useState } from 'react';
import { ArrowRight, CheckCircle2, Clock, Mail, MapPin, MessageSquare, Phone } from 'lucide-react';
import { RoutePath } from '../utils/router';
import { Breadcrumbs } from '../components/Breadcrumbs';

interface ContactPageProps {
  onNavigate: (path: RoutePath) => void;
}

export function ContactPage({ onNavigate }: ContactPageProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [prepared, setPrepared] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!subject.trim()) {
      setError('Please enter a subject.');
      return;
    }
    if (!message.trim()) {
      setError('Please enter your message.');
      return;
    }
    if (!privacyAccepted) {
      setError('Please acknowledge the Privacy Policy notice before submitting.');
      return;
    }
    setError(null);
    setPrepared(true);
  };

  return (
    <div className="bg-[#F8F7F4]">
      <section className="bg-white border-b border-[#E6E3DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <Breadcrumbs currentLabel="Contact" onNavigate={onNavigate} />
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wide text-[#C49A62]">
                Contact Flat Pack Guy
              </p>
              <h1 className="mt-2 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#242424]">
                Get in Touch
              </h1>
              <p className="mt-4 text-base sm:text-lg text-[#242424]/80 leading-relaxed">
                Have a general question about coverage in Dublin or Galway, multi-room assemblies, or custom units? Send an enquiry below or go directly to our booking form.
              </p>
            </div>
            <a
              href="/book"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/book');
              }}
              className="px-6 py-3.5 min-h-[44px] inline-flex items-center justify-center gap-2 text-sm font-semibold text-white bg-[#244B3B] hover:bg-[#1C3B2E] rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              <span>Book Assembly</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Enquiry Form */}
          <div className="lg:col-span-7 bg-white border border-[#E6E3DC] rounded-lg p-6 sm:p-8">
            {prepared ? (
              <div className="py-4">
                <div className="w-11 h-11 rounded-full bg-[#EEECE6] text-[#244B3B] flex items-center justify-center mb-4">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <h2 className="font-display text-2xl font-bold text-[#242424]">
                  Thank you. Your enquiry has been prepared.
                </h2>
                <p className="mt-2 text-sm text-[#242424]/80 leading-relaxed">
                  Development preview notice: No email has been sent yet because an approved production email integration must be connected by the business owner before launch.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setPrepared(false);
                    setSubject('');
                    setMessage('');
                  }}
                  className="mt-6 px-5 py-3 min-h-[44px] text-sm font-semibold text-[#244B3B] bg-[#EEECE6] hover:bg-[#E6E3DC] rounded-md cursor-pointer"
                >
                  Prepare Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <h2 className="font-display text-xl font-bold text-[#242424]">
                  Send an Enquiry
                </h2>

                <div>
                  <label htmlFor="ct-name" className="block text-xs font-semibold text-[#242424] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    id="ct-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E6E3DC] rounded-md focus:outline-none focus:ring-2 focus:ring-[#244B3B]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="ct-email" className="block text-xs font-semibold text-[#242424] mb-1.5">
                      Email Address *
                    </label>
                    <input
                      id="ct-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.ie"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E6E3DC] rounded-md focus:outline-none focus:ring-2 focus:ring-[#244B3B]"
                    />
                  </div>
                  <div>
                    <label htmlFor="ct-phone" className="block text-xs font-semibold text-[#242424] mb-1.5">
                      Phone Number
                    </label>
                    <input
                      id="ct-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="08X XXX XXXX"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E6E3DC] rounded-md focus:outline-none focus:ring-2 focus:ring-[#244B3B]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="ct-subject" className="block text-xs font-semibold text-[#242424] mb-1.5">
                    Subject *
                  </label>
                  <input
                    id="ct-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="e.g. Assembly enquiry for Galway"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E6E3DC] rounded-md focus:outline-none focus:ring-2 focus:ring-[#244B3B]"
                  />
                </div>

                <div>
                  <label htmlFor="ct-message" className="block text-xs font-semibold text-[#242424] mb-1.5">
                    Message *
                  </label>
                  <textarea
                    id="ct-message"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How can we help?"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E6E3DC] rounded-md focus:outline-none focus:ring-2 focus:ring-[#244B3B]"
                  />
                </div>

                <label className="flex items-start gap-2.5 text-xs sm:text-sm text-[#242424]/80 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={privacyAccepted}
                    onChange={(e) => setPrivacyAccepted(e.target.checked)}
                    className="mt-0.5 h-4 w-4 accent-[#244B3B]"
                  />
                  <span>
                    I acknowledge the{' '}
                    <a
                      href="/privacy-policy"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('/privacy-policy');
                      }}
                      className="font-semibold text-[#244B3B] hover:underline"
                    >
                      Privacy Policy (Draft)
                    </a>
                    . *
                  </span>
                </label>

                {error && (
                  <p className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded px-3 py-2">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full sm:w-auto px-6 py-3 min-h-[44px] text-sm font-semibold text-white bg-[#244B3B] hover:bg-[#1C3B2E] rounded-md transition-colors cursor-pointer"
                >
                  Prepare Enquiry
                </button>
              </form>
            )}
          </div>

          {/* Business Information Placeholders (No Invented Details) */}
          <aside className="lg:col-span-5 space-y-4">
            <div className="bg-white border border-[#E6E3DC] rounded-lg p-6">
              <h2 className="font-display text-lg font-bold text-[#242424]">
                Business Contact Details (Owner Placeholders)
              </h2>
              <p className="mt-1 text-xs text-[#242424]/70">
                No contact numbers or email addresses have been invented. Replace these placeholders with verified official details prior to publication:
              </p>

              <dl className="mt-5 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#244B3B] mt-0.5 shrink-0" />
                  <div>
                    <dt className="font-semibold text-[#242424]">Official Telephone</dt>
                    <dd className="text-[#242424]/70">[Owner placeholder — awaiting official number]</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#244B3B] mt-0.5 shrink-0" />
                  <div>
                    <dt className="font-semibold text-[#242424]">Official Email</dt>
                    <dd className="text-[#242424]/70">[Owner placeholder — awaiting official email]</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MessageSquare className="w-4 h-4 text-[#244B3B] mt-0.5 shrink-0" />
                  <div>
                    <dt className="font-semibold text-[#242424]">WhatsApp</dt>
                    <dd className="text-[#242424]/70">[Owner placeholder — awaiting official WhatsApp]</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#244B3B] mt-0.5 shrink-0" />
                  <div>
                    <dt className="font-semibold text-[#242424]">Business Hours</dt>
                    <dd className="text-[#242424]/70">[Owner placeholder — awaiting trading hours]</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#244B3B] mt-0.5 shrink-0" />
                  <div>
                    <dt className="font-semibold text-[#242424]">Known Service Areas</dt>
                    <dd className="text-[#242424]/70">Dublin and Galway, Ireland</dd>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#E6E3DC]">
                  <dt className="font-semibold text-[#242424]">Social Media</dt>
                  <dd className="text-[#242424]/70 text-xs mt-1">
                    [Owner placeholder — awaiting verified Instagram / Facebook / LinkedIn links]
                  </dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
