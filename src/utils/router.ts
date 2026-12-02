export type RoutePath =
  | '/'
  | '/services'
  | '/how-it-works'
  | '/pricing'
  | '/about'
  | '/faq'
  | '/book'
  | '/contact'
  | '/privacy-policy'
  | '/cookie-policy'
  | '/terms'
  | '/booking-policy';

export interface RouteMeta {
  path: RoutePath;
  label: string;
  title: string;
  description: string;
}

export const ROUTES: Record<RoutePath, RouteMeta> = {
  '/': {
    path: '/',
    label: 'Home',
    title: 'Flat Pack Guy | JYSK & IKEA Flat-Pack Furniture Assembly in Dublin & Galway',
    description:
      'Professional flat-pack furniture assembly across Dublin and Galway for IKEA, JYSK, Argos, Wayfair, John Lewis and Habitat. Fixed upfront pricing and a tidy finish.',
  },
  '/services': {
    path: '/services',
    label: 'Services',
    title: 'Furniture Assembly Services | Flat Pack Guy Dublin & Galway',
    description:
      'Bedroom wardrobes, IKEA PAX systems, beds, living room units, home office desks, METOD kitchens, and outdoor furniture assembled across Dublin and Galway.',
  },
  '/how-it-works': {
    path: '/how-it-works',
    label: 'How It Works',
    title: 'How It Works | Flat Pack Guy Furniture Assembly',
    description:
      'Learn how to request an upfront quote, schedule an assembly appointment, and prepare your space for a smooth, tidy flat-pack installation.',
  },
  '/pricing': {
    path: '/pricing',
    label: 'Pricing',
    title: 'Pricing & Quote Estimator | Flat Pack Guy Ireland',
    description:
      'Indicative per-item flat-rate assembly pricing from €39, what is included as standard, additional services, and an interactive quote estimator.',
  },
  '/about': {
    path: '/about',
    label: 'About Us',
    title: 'About Us | Flat Pack Guy Ireland',
    description:
      'Learn about Flat Pack Guy’s approach to quality workmanship, transparent pricing, and tidy home assembly across Dublin and Galway.',
  },
  '/faq': {
    path: '/faq',
    label: 'FAQ',
    title: 'Frequently Asked Questions | Flat Pack Guy',
    description:
      'Answers to common questions on flat-pack brands, IKEA PAX assembly, pricing, tools, wall anchoring, packaging removal, and booking across Dublin and Galway.',
  },
  '/book': {
    path: '/book',
    label: 'Book Assembly',
    title: 'Book Assembly or Request a Quote | Flat Pack Guy',
    description:
      'Submit your furniture list, product links, location, and preferred appointment window to request a fixed flat-pack assembly quotation.',
  },
  '/contact': {
    path: '/contact',
    label: 'Contact',
    title: 'Contact Us | Flat Pack Guy Ireland',
    description:
      'Send an enquiry to Flat Pack Guy regarding flat-pack furniture assembly availability in Dublin and Galway.',
  },
  '/privacy-policy': {
    path: '/privacy-policy',
    label: 'Privacy Policy',
    title: 'Privacy Policy (Draft) | Flat Pack Guy',
    description:
      'Draft Irish and EU GDPR Privacy Policy for Flat Pack Guy, marked with owner verification fields prior to publication.',
  },
  '/cookie-policy': {
    path: '/cookie-policy',
    label: 'Cookie Policy',
    title: 'Cookie Policy (Draft) | Flat Pack Guy',
    description:
      'Draft Cookie Policy and cookie preference settings for Flat Pack Guy.',
  },
  '/terms': {
    path: '/terms',
    label: 'Terms and Conditions',
    title: 'Terms and Conditions (Draft) | Flat Pack Guy',
    description:
      'Draft Terms and Conditions for Flat Pack Guy, clearly marked for owner legal review prior to publication.',
  },
  '/booking-policy': {
    path: '/booking-policy',
    label: 'Booking and Cancellation Policy',
    title: 'Booking and Cancellation Policy (Draft) | Flat Pack Guy',
    description:
      'Draft Booking and Cancellation Policy for Flat Pack Guy, marked for owner policy confirmation prior to publication.',
  },
};

export function normalizePath(pathname: string): RoutePath {
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  const aliases: Record<string, RoutePath> = {
    '/home': '/',
    '/about-us': '/about',
    '/faqs': '/faq',
    '/booking': '/book',
    '/privacy': '/privacy-policy',
    '/cookies': '/cookie-policy',
    '/terms-and-conditions': '/terms',
    '/cancellation-policy': '/booking-policy',
  };
  if (cleaned in ROUTES) {
    return cleaned as RoutePath;
  }
  if (cleaned in aliases) {
    return aliases[cleaned];
  }
  return '/';
}

export function applyRouteMetadata(route: RoutePath) {
  const meta = ROUTES[route];
  document.title = meta.title;

  const setMeta = (selector: string, content: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.setAttribute('content', content);
    }
  };

  setMeta('meta[name="description"]', meta.description);
  setMeta('meta[property="og:title"]', meta.title);
  setMeta('meta[property="og:description"]', meta.description);
  setMeta('meta[name="twitter:title"]', meta.title);
  setMeta('meta[name="twitter:description"]', meta.description);

  const canonical = document.querySelector('link[rel="canonical"]');
  if (canonical) {
    const origin =
      typeof window !== 'undefined' && window.location.origin
        ? window.location.origin
        : 'https://flatpackguy.ie';
    canonical.setAttribute('href', `${origin}${route}`);
  }
}
