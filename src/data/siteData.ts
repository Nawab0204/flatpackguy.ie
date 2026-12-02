export const IMAGES = {
  heroCraftsman: '/src/assets/images/hero_craftsman_assembly_1796232451378.jpg',
  stepTools: '/src/assets/images/step_tools_instructions_1796232451665.jpg',
  stepJoinery: '/src/assets/images/step_craftsman_joinery_1796232451945.jpg',
  completedBedroom: '/src/assets/images/completed_irish_interior_1796232453151.jpg',
  pricingTools: '/src/assets/images/pricing_tools_closeup_1796232452543.jpg',
  livingOffice: '/src/assets/images/service_living_office_1796232756840.jpg',
  kitchenMetod: '/src/assets/images/service_kitchen_metod_1796232756830.jpg',
  outdoorGarden: '/src/assets/images/service_outdoor_garden_1796232757745.jpg',
} as const;

export const TRUST_INDICATORS = [
  { label: 'Fully Insured', note: 'Owner verification required' },
  { label: 'Tools Included', note: 'Brought to every job' },
  { label: 'Upfront Pricing', note: 'Confirmed before booking' },
  { label: 'Packaging Removed', note: 'Cleared after assembly' },
  { label: 'Dublin & Galway', note: 'Regional service areas' },
];

export const COMPATIBLE_BRANDS = [
  'IKEA',
  'JYSK',
  'ARGOS',
  'WAYFAIR',
  'JOHN LEWIS',
  'HABITAT',
];

export interface ServiceCategoryGroup {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  services: {
    id: string;
    title: string;
    description: string;
    examples: string;
    estimatorCategoryId: EstimatorCategoryId;
  }[];
}

export type EstimatorCategoryId =
  | 'small'
  | 'medium'
  | 'large'
  | 'extra-large'
  | 'kitchen'
  | 'outdoor';

export const SERVICE_GROUPS: ServiceCategoryGroup[] = [
  {
    id: 'bedroom',
    title: 'Bedroom Furniture',
    subtitle: 'Careful, level installation for wardrobes, storage beds, and family bedrooms.',
    image: IMAGES.completedBedroom,
    imageAlt: 'Assembled matte white sliding wardrobe and light oak bed frame in an Irish bedroom',
    services: [
      {
        id: 'wardrobes',
        title: 'Wardrobes',
        description:
          'Single, double, and multi-bay hinged or sliding wardrobes assembled squarely with doors aligned.',
        examples: '2-door wardrobes, 3-door units, corner wardrobes',
        estimatorCategoryId: 'large',
      },
      {
        id: 'ikea-pax',
        title: 'IKEA PAX Wardrobes',
        description:
          'Modular PAX frames, sliding tracks, soft-close hinges, internal drawers, and manufacturer-specified wall anchoring.',
        examples: 'PAX 2-door, PAX sliding doors, PAX wall systems',
        estimatorCategoryId: 'extra-large',
      },
      {
        id: 'beds',
        title: 'Beds',
        description:
          'Single, double, king, and ottoman lift-storage bed frames built cleanly with slatted bases secured.',
        examples: 'Divan frames, slatted oak frames, ottoman storage beds',
        estimatorCategoryId: 'large',
      },
      {
        id: 'bunk-beds',
        title: 'Bunk Beds',
        description:
          'Two-tier bunks, mid-sleepers, and loft beds with desk combinations assembled methodically.',
        examples: 'Kids’ bunk beds, loft beds, trundle guest beds',
        estimatorCategoryId: 'large',
      },
    ],
  },
  {
    id: 'living-room',
    title: 'Living Room',
    subtitle: 'Tidy assembly for media walls, seating, and modular storage systems.',
    image: IMAGES.livingOffice,
    imageAlt: 'Assembled Scandinavian living room media bench and shelving alongside a home office desk',
    services: [
      {
        id: 'tv-units',
        title: 'TV Units & Media Cabinets',
        description:
          'Low-profile media benches, glazed display cabinets, and modular living room storage.',
        examples: 'BESTÅ benches, console units, corner TV stands',
        estimatorCategoryId: 'medium',
      },
      {
        id: 'sofas-sectionals',
        title: 'Sofas & Sectionals',
        description:
          'Flat-pack sofas, chaise sectionals, and fold-out sofa beds bolted cleanly and checked for stability.',
        examples: 'Corner sectionals, 3-seater flat-pack sofas, sofa beds',
        estimatorCategoryId: 'large',
      },
      {
        id: 'living-storage',
        title: 'Storage Units',
        description:
          'Cube shelving, sideboards, bookcases, and hallway storage cabinets anchored where required.',
        examples: 'KALLAX shelving, BILLY bookcases, hallway shoe cabinets',
        estimatorCategoryId: 'small',
      },
    ],
  },
  {
    id: 'home-office',
    title: 'Home Office',
    subtitle: 'Practical workspace builds for remote work, study rooms, and commercial offices.',
    image: IMAGES.stepJoinery,
    imageAlt: 'Craftsman aligning a cabinet hinge with a precision screwdriver',
    services: [
      {
        id: 'desks',
        title: 'Desks & Office Furniture',
        description:
          'Standard writing desks, L-shaped corner desks, sit-stand frames, and ergonomic task chairs.',
        examples: 'Standing desks, dual-person desks, ergonomic chairs',
        estimatorCategoryId: 'medium',
      },
      {
        id: 'office-shelving',
        title: 'Shelving & Filing Cabinets',
        description:
          'Lockable drawer pedestals, tall office bookcases, and modular document storage.',
        examples: '3-drawer pedestals, tall bookcases, archive cabinets',
        estimatorCategoryId: 'medium',
      },
    ],
  },
  {
    id: 'kitchen',
    title: 'Kitchen',
    subtitle: 'Carcass assembly, drawer alignment, and island units quoted to your exact plan.',
    image: IMAGES.kitchenMetod,
    imageAlt: 'Modern kitchen with aligned modular flat-pack cabinets and an oak-top kitchen island',
    services: [
      {
        id: 'kitchen-units',
        title: 'Kitchen Units & METOD Cabinets',
        description:
          'Flat-pack kitchen base, wall, and larder carcasses assembled cleanly with drawers and hinges adjusted.',
        examples: 'METOD base cabinets, tall pantry towers, wall units',
        estimatorCategoryId: 'kitchen',
      },
      {
        id: 'kitchen-islands',
        title: 'Kitchen Islands',
        description:
          'Freestanding flat-pack kitchen islands, butcher-block prep carts, and breakfast bar storage.',
        examples: 'Modular island sections, breakfast bar units',
        estimatorCategoryId: 'kitchen',
      },
    ],
  },
  {
    id: 'outdoor-specialised',
    title: 'Outdoor and Specialised',
    subtitle: 'Garden furniture, sheds, play frames, and home gym equipment built cleanly.',
    image: IMAGES.outdoorGarden,
    imageAlt: 'Assembled hardwood outdoor dining set beside a tidy garden shed on a stone patio',
    services: [
      {
        id: 'garden-furniture',
        title: 'Garden Furniture',
        description:
          'Outdoor dining sets, corner rattan lounges, benches, and patio storage boxes.',
        examples: '6-seater patio tables, corner garden sofas, bistro sets',
        estimatorCategoryId: 'outdoor',
      },
      {
        id: 'sheds',
        title: 'Sheds & Outdoor Storage',
        description:
          'Resin, metal, and timber flat-pack garden sheds, bike stores, and bin enclosures.',
        examples: 'Garden sheds, vertical tool stores, wheelie bin sheds',
        estimatorCategoryId: 'outdoor',
      },
      {
        id: 'swing-sets',
        title: 'Swing Sets',
        description:
          'Flat-pack garden swing sets and outdoor play frames assembled to manufacturer specifications.',
        examples: 'Timber swing frames, climbing frames, outdoor play sets',
        estimatorCategoryId: 'outdoor',
      },
      {
        id: 'fitness-equipment',
        title: 'Exercise & Fitness Equipment',
        description:
          'Home gym rigs, weight benches, multi-gyms, exercise bikes, and rowing machines.',
        examples: 'Power racks, multi-gym stations, spin bikes',
        estimatorCategoryId: 'outdoor',
      },
    ],
  },
];

export interface PricingCategoryRow {
  id: EstimatorCategoryId;
  category: string;
  examples: string;
  startingPrice: number | null;
  priceLabel: string;
  estimatorItems: string[];
}

export const PRICING_TABLE: PricingCategoryRow[] = [
  {
    id: 'small',
    category: 'Small',
    examples: 'Stool, side table, shelf unit',
    startingPrice: 39,
    priceLabel: '€39',
    estimatorItems: [
      'Stool or dining chair',
      'Side table / bedside locker',
      'Compact shelf unit (e.g. 4-cube)',
      'Coffee table',
    ],
  },
  {
    id: 'medium',
    category: 'Medium',
    examples: '3-drawer chest, TV bench, desk',
    startingPrice: 69,
    priceLabel: '€69',
    estimatorItems: [
      '3-drawer chest of drawers',
      'TV bench / media unit',
      'Home office desk',
      'Tall bookcase / cabinet',
    ],
  },
  {
    id: 'large',
    category: 'Large',
    examples: 'IKEA PAX 2-door wardrobe, double bed',
    startingPrice: 89,
    priceLabel: '€89',
    estimatorItems: [
      'IKEA PAX 2-door wardrobe',
      'Double / King bed frame',
      'Ottoman storage bed',
      'Bunk bed',
      'Flat-pack sofa / sectional',
    ],
  },
  {
    id: 'extra-large',
    category: 'Extra Large',
    examples: 'Sliding wardrobe, full wall system',
    startingPrice: 139,
    priceLabel: '€139',
    estimatorItems: [
      'Sliding-door wardrobe (e.g. PAX sliding)',
      'Full bedroom wall wardrobe system',
      'Multi-bay living room media wall',
    ],
  },
  {
    id: 'kitchen',
    category: 'Kitchen Unit',
    examples: 'METOD cabinet, island section',
    startingPrice: null,
    priceLabel: 'Quote',
    estimatorItems: [
      'METOD base or wall cabinet',
      'Tall pantry / appliance cabinet',
      'Kitchen island section',
    ],
  },
  {
    id: 'outdoor',
    category: 'Outdoor / Fitness',
    examples: 'Shed, swing set, multi-gym',
    startingPrice: null,
    priceLabel: 'Quote',
    estimatorItems: [
      'Garden dining set / lounge',
      'Flat-pack garden shed',
      'Swing set / play equipment',
      'Multi-gym / exercise equipment',
    ],
  },
];

export const PRICING_INCLUDED = [
  'Assembly tools and equipment.',
  'Wall anchoring where specified by the manufacturer and agreed with the customer.',
  'Door, drawer and hinge alignment checks.',
  'Removal of cardboard, foam and packaging.',
];

export const HOW_IT_WORKS_JOURNEY = [
  {
    step: '01',
    title: 'Share your furniture details',
    description:
      'Tell us which items you have ordered—whether from IKEA, JYSK, Argos, Wayfair, John Lewis, Habitat or another retailer—and which room they belong in.',
  },
  {
    step: '02',
    title: 'Provide product links or photographs',
    description:
      'Include product names, item numbers, store URLs, or photographs of the boxes so we can assess exact assembly time and hardware requirements.',
  },
  {
    step: '03',
    title: 'We review the requirements',
    description:
      'Our team checks the item list, access details, wall-anchoring requirements, and any optional collection or removal requests.',
  },
  {
    step: '04',
    title: 'Fixed quotation is confirmed',
    description:
      'You receive a clear, upfront per-item price before confirming—with no hourly clock when item descriptions are accurate.',
  },
  {
    step: '05',
    title: 'Choose an appointment',
    description:
      'Select a convenient day and time window. Next-day and advance slots (proposed up to 14 days, subject to owner confirmation) and same-day enquiries are available.',
  },
  {
    step: '06',
    title: 'Assembler arrives with required tools',
    description:
      'Your assembler arrives equipped with cordless drivers, levels, mallets, and specialist bits so you do not need to supply tools.',
  },
  {
    step: '07',
    title: 'Furniture is professionally assembled',
    description:
      'Items are built carefully following the manufacturer’s instructions and secured to the wall where specified and agreed with you.',
  },
  {
    step: '08',
    title: 'Final checks are completed',
    description:
      'Doors, drawers, runners, and hinges are aligned and checked for smooth operation before sign-off.',
  },
  {
    step: '09',
    title: 'Packaging is removed',
    description:
      'Cardboard, foam, and outer packaging are cleared away so your room is left tidy and ready to use.',
  },
];

export const PREPARATION_CHECKLIST = [
  {
    title: 'Ensure furniture items are delivered',
    description:
      'Confirm all boxes from the retailer have arrived prior to the scheduled assembly visit, unless you have arranged collection and delivery in advance.',
  },
  {
    title: 'Keep assembly instructions available if possible',
    description:
      'Leave the printed instruction booklets inside the packaging or nearby—though we are familiar with major ranges, manufacturer leaflets confirm exact fittings.',
  },
  {
    title: 'Ensure reasonable access to the assembly area',
    description:
      'Clear enough floor space in the target room so large panels (such as wardrobe frames or bed headboards) can be laid flat safely during assembly.',
  },
  {
    title: 'Inform us of access restrictions',
    description:
      'Let us know in advance about apartment stairs, lift access, narrow hallways, or parking arrangements so we can plan accordingly.',
  },
  {
    title: 'Identify the preferred furniture placement',
    description:
      'Decide where each item should stand—particularly wardrobes or shelving that require wall anchoring—before assembly begins.',
  },
];

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
  featuredOnHome?: boolean;
  needsOwnerConfirmation?: boolean;
}

export const FAQ_ITEMS: FaqEntry[] = [
  {
    id: 'brands',
    question: 'Which furniture brands do you assemble?',
    answer:
      'We assemble flat-pack furniture from IKEA, JYSK, Argos, Wayfair, John Lewis, Habitat, and other major furniture retailers.',
    featuredOnHome: true,
  },
  {
    id: 'ikea-pax',
    question: 'Do you assemble IKEA PAX wardrobes?',
    answer:
      'Yes. We assemble IKEA PAX 2-door wardrobes, hinged systems, sliding-door PAX wardrobes, and full wall wardrobe configurations, including internal fittings and manufacturer-specified wall anchoring where agreed.',
    featuredOnHome: true,
  },
  {
    id: 'tools',
    question: 'Do you bring your own tools?',
    answer:
      'Yes. Assemblers arrive with all necessary tools and assembly equipment, so you do not need to provide tools yourself.',
    featuredOnHome: true,
  },
  {
    id: 'cost',
    question: 'How much does furniture assembly cost?',
    answer:
      'Indicative starting prices are €39 for Small items (stool, side table, shelf unit), €69 for Medium items (3-drawer chest, TV bench, desk), €89 for Large items (IKEA PAX 2-door wardrobe, double bed), and €139 for Extra Large items (sliding wardrobe, full wall system). Kitchen units and outdoor/fitness items are quoted individually. Your final fixed price is always confirmed before booking.',
    featuredOnHome: true,
  },
  {
    id: 'fixed-prices',
    question: 'Are your prices fixed?',
    answer:
      'Yes. We price per item based on expected assembly time rather than an open-ended hourly clock. Provided your description of the items is accurate, the confirmed quotation is the price you pay for the agreed scope.',
    featuredOnHome: true,
  },
  {
    id: 'same-day',
    question: 'Is same-day assembly available?',
    answer:
      'Same-day and next-day assembly slots are offered subject to availability across Dublin and Galway. You can note a same-day request on our booking form and our team will confirm whether a slot is open.',
  },
  {
    id: 'advance-booking',
    question: 'How far ahead can I book?',
    answer:
      'Bookings are currently structured around a proposed 14-day advance booking window (subject to final confirmation by the business owner). If you have a later delivery date, you can still send your item list for an advance quote.',
    needsOwnerConfirmation: true,
  },
  {
    id: 'packaging',
    question: 'Do you remove packaging?',
    answer:
      'Yes. Removal of cardboard, foam, and packaging from your furniture assembly is included as part of our standard tidy finish.',
    featuredOnHome: true,
  },
  {
    id: 'wall-anchoring',
    question: 'Do you anchor furniture to walls?',
    answer:
      'Yes, where wall anchoring is specified by the manufacturer and agreed with you on site.',
  },
  {
    id: 'multiple-items',
    question: 'Can you assemble multiple items?',
    answer:
      'Yes. You can include everything from a single bedside table to a multi-room home or office setup within a single quotation and appointment request.',
  },
  {
    id: 'collection-delivery',
    question: 'Do you offer collection and delivery?',
    answer:
      'Yes, collection and delivery is available as an additional service starting from €69, charged based on time and distance and confirmed in advance.',
  },
  {
    id: 'old-removal',
    question: 'Do you remove old furniture?',
    answer:
      'Yes, old furniture removal is available as an additional service and is priced individually per item.',
  },
  {
    id: 'areas-covered',
    question: 'Which areas do you cover?',
    answer:
      'Our known service areas are Dublin and Galway. Specific coverage boundaries and outer-county enquiries are subject to confirmation—please include your Eircode when requesting a quote.',
    needsOwnerConfirmation: true,
  },
  {
    id: 'present',
    question: 'Do I need to be present?',
    answer:
      'Owner confirmation required: Please confirm whether the customer or an authorised representative must be present at arrival, for wall-anchoring approval, and at completion sign-off.',
    needsOwnerConfirmation: true,
  },
  {
    id: 'request-quote',
    question: 'How do I request a quote?',
    answer:
      'Use our Book Assembly form or Pricing Estimator to submit your item names, brand, product links, or box photos along with your location. We will review your list and send a clear upfront quotation before any booking is confirmed.',
  },
  {
    id: 'missing-parts',
    question: 'What happens if parts are missing?',
    answer:
      'Owner confirmation required: Operational policy on missing manufacturer hardware or call-out adjustments is awaiting final owner approval prior to publication.',
    needsOwnerConfirmation: true,
  },
  {
    id: 'damaged-furniture',
    question: 'What happens if furniture arrives damaged?',
    answer:
      'Owner confirmation required: Policy regarding pre-existing transit damage discovered upon opening flat-pack boxes is awaiting final owner confirmation.',
    needsOwnerConfirmation: true,
  },
  {
    id: 'payment-methods',
    question: 'Which payment methods do you accept?',
    answer:
      'Owner confirmation required: Accepted payment methods (e.g., card, bank transfer, cash) and payment timing are awaiting confirmation by the business owner.',
    needsOwnerConfirmation: true,
  },
  {
    id: 'reschedule',
    question: 'Can I reschedule?',
    answer:
      'Owner confirmation required: Notice period and terms for rescheduling an appointment are awaiting confirmation by the business owner.',
    needsOwnerConfirmation: true,
  },
  {
    id: 'cancellation',
    question: 'What is the cancellation policy?',
    answer:
      'Owner confirmation required: Cancellation notice windows and any applicable fee rules have not been published yet and require formal confirmation from the business owner.',
    needsOwnerConfirmation: true,
  },
];

export const OWNER_CHECKLIST_ITEMS = [
  'Official business telephone number, official email address, WhatsApp number, and social media links.',
  'Official business trading hours and same-day request cut-off times.',
  'Registered business entity details (sole trader / limited company name, CRO/VAT number if applicable, and registered correspondence address for legal pages).',
  'Verification and exact policy wording for public liability insurance and assembler vetting/background-check claims.',
  'Exact Dublin and Galway coverage boundaries / Eircode zones and any travel surcharge rules.',
  'Confirmation of the 14-day advance booking limit and appointment arrival window policy.',
  'Accepted payment methods and payment timing (on completion vs deposit).',
  'Formal cancellation, rescheduling, refund, missing-parts, and transit-damage policies.',
  'Approval of draft Privacy Policy, Cookie Policy, Terms and Conditions, and Booking & Cancellation Policy before going live.',
  'Connection of the booking and contact forms to an approved production email/CRM endpoint.',
];
