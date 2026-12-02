import { ChangeEvent, FormEvent, useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Plus,
  Trash2,
  Upload,
} from 'lucide-react';
import { RoutePath } from '../utils/router';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { EstimatorTransferPayload } from '../components/QuoteEstimator';

export interface BookingPrefill {
  serviceTitle?: string;
  categoryId?: string;
  estimatorPayload?: EstimatorTransferPayload;
}

interface BookingPageProps {
  onNavigate: (path: RoutePath) => void;
  prefill: BookingPrefill | null;
}

interface FurnitureEntry {
  id: string;
  category: string;
  brand: string;
  productName: string;
  productUrl: string;
  quantity: number;
}

interface UploadedPhoto {
  id: string;
  name: string;
  sizeLabel: string;
  previewUrl: string;
}

const STEP_LABELS = [
  'Customer details',
  'Furniture details',
  'Location',
  'Appointment',
  'Additional services',
  'Photos',
  'Additional notes',
  'Review & submit',
];

const FURNITURE_CATEGORIES = [
  'Bedroom (Wardrobe / Bed)',
  'IKEA PAX System',
  'Living Room (TV Unit / Sofa / Storage)',
  'Home Office (Desk / Shelving / Cabinet)',
  'Kitchen (METOD / Island)',
  'Outdoor / Fitness (Garden / Shed / Swing / Gym)',
  'Mixed / Multiple Rooms',
];

const BRAND_OPTIONS = [
  'IKEA',
  'JYSK',
  'Argos',
  'Wayfair',
  'John Lewis',
  'Habitat',
  'Other Retailer',
];

const MAX_FILE_BYTES = 5 * 1024 * 1024; // 5MB
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

function formatDateOffset(days: number): string {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().split('T')[0];
}

export function BookingPage({ onNavigate, prefill }: BookingPageProps) {
  const [step, setStep] = useState(1);

  // Step 1: Customer details
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  // Step 2: Furniture details
  const [furnitureList, setFurnitureList] = useState<FurnitureEntry[]>([
    {
      id: 'item-1',
      category: 'Bedroom (Wardrobe / Bed)',
      brand: 'IKEA',
      productName: '',
      productUrl: '',
      quantity: 1,
    },
  ]);

  // Step 3: Location
  const [townOrCity, setTownOrCity] = useState('Dublin');
  const [eircode, setEircode] = useState('');
  const [propertyType, setPropertyType] = useState('House');
  const [room, setRoom] = useState('');
  const [accessInfo, setAccessInfo] = useState('');

  // Step 4: Appointment preferences
  const [preferredDate, setPreferredDate] = useState('');
  const [alternativeDate, setAlternativeDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('Morning (09:00 – 12:00)');
  const [sameDayRequest, setSameDayRequest] = useState(false);

  // Step 5: Additional services
  const [collectionDelivery, setCollectionDelivery] = useState(false);
  const [oldFurnitureRemoval, setOldFurnitureRemoval] = useState(false);
  const [specialRequirements, setSpecialRequirements] = useState('');

  // Step 6: Upload photographs
  const [photos, setPhotos] = useState<UploadedPhoto[]>([]);
  const [photoError, setPhotoError] = useState<string | null>(null);

  // Step 7: Additional notes
  const [additionalNotes, setAdditionalNotes] = useState('');

  // Step 8: Review & submit
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [stepError, setStepError] = useState<string | null>(null);
  const [isPrepared, setIsPrepared] = useState(false);

  // Apply incoming prefill from Services or Pricing Estimator
  useEffect(() => {
    if (!prefill) return;
    if (prefill.estimatorPayload) {
      const payload = prefill.estimatorPayload;
      if (payload.items.length > 0) {
        setFurnitureList(
          payload.items.map((item, index) => ({
            id: `prefill-${index}-${item.id}`,
            category: item.categoryLabel,
            brand: 'IKEA',
            productName: item.itemName,
            productUrl: item.productUrl,
            quantity: item.quantity,
          }))
        );
      }
      setCollectionDelivery(payload.includeCollection);
      setOldFurnitureRemoval(payload.includeRemoval);
      if (payload.specialRequirements) {
        setSpecialRequirements(payload.specialRequirements);
      }
    } else if (prefill.serviceTitle) {
      setFurnitureList([
        {
          id: 'prefill-service-1',
          category: FURNITURE_CATEGORIES[0],
          brand: 'IKEA',
          productName: prefill.serviceTitle,
          productUrl: '',
          quantity: 1,
        },
      ]);
    }
  }, [prefill]);

  const minDate = formatDateOffset(0);
  const maxDate = formatDateOffset(14);

  const updateFurnitureItem = (
    id: string,
    field: keyof FurnitureEntry,
    value: string | number
  ) => {
    setFurnitureList((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
    setStepError(null);
  };

  const addFurnitureItem = () => {
    setFurnitureList((prev) => [
      ...prev,
      {
        id: `item-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        category: FURNITURE_CATEGORIES[0],
        brand: 'IKEA',
        productName: '',
        productUrl: '',
        quantity: 1,
      },
    ]);
  };

  const removeFurnitureItem = (id: string) => {
    if (furnitureList.length <= 1) return;
    setFurnitureList((prev) => prev.filter((item) => item.id !== id));
  };

  const handlePhotoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setPhotoError(null);
    const nextPhotos: UploadedPhoto[] = [];
    const errors: string[] = [];

    Array.from(files).forEach((file) => {
      if (!ALLOWED_TYPES.includes(file.type)) {
        errors.push(`${file.name}: Only JPG, PNG, or WebP images are supported.`);
        return;
      }
      if (file.size > MAX_FILE_BYTES) {
        errors.push(`${file.name}: Maximum file size is 5 MB.`);
        return;
      }
      const previewUrl = URL.createObjectURL(file);
      const sizeKb = Math.round(file.size / 1024);
      const sizeLabel =
        sizeKb >= 1024 ? `${(sizeKb / 1024).toFixed(1)} MB` : `${sizeKb} KB`;
      nextPhotos.push({
        id: `${Date.now()}-${file.name}-${Math.random().toString(36).slice(2, 6)}`,
        name: file.name,
        sizeLabel,
        previewUrl,
      });
    });

    if (errors.length > 0) {
      setPhotoError(errors.join(' '));
    }
    if (nextPhotos.length > 0) {
      setPhotos((prev) => [...prev, ...nextPhotos]);
    }
    e.target.value = '';
  };

  const removePhoto = (id: string) => {
    setPhotos((prev) => {
      const target = prev.find((p) => p.id === id);
      if (target) {
        URL.revokeObjectURL(target.previewUrl);
      }
      return prev.filter((p) => p.id !== id);
    });
  };

  const validateCurrentStep = (): string | null => {
    if (step === 1) {
      if (!fullName.trim()) return 'Please enter your full name.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        return 'Please enter a valid email address.';
      }
      if (phone.replace(/\D/g, '').length < 7) {
        return 'Please enter a valid telephone number.';
      }
    }

    if (step === 2) {
      const missingName = furnitureList.some((item) => !item.productName.trim());
      if (missingName) {
        return 'Please enter a product name for each furniture item.';
      }
    }

    if (step === 3) {
      if (!townOrCity.trim()) return 'Please enter your town or city.';
    }

    if (step === 4) {
      if (!sameDayRequest && !preferredDate) {
        return 'Please choose a preferred date or select a same-day request.';
      }
    }

    if (step === 8) {
      if (!privacyAccepted) {
        return 'Please confirm you have read the Privacy Policy notice before preparing your request.';
      }
    }

    return null;
  };

  const handleNext = () => {
    const error = validateCurrentStep();
    if (error) {
      setStepError(error);
      return;
    }
    setStepError(null);
    setStep((prev) => Math.min(8, prev + 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBack = () => {
    setStepError(null);
    setStep((prev) => Math.max(1, prev - 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const error = validateCurrentStep();
    if (error) {
      setStepError(error);
      return;
    }
    setStepError(null);
    setIsPrepared(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetForm = () => {
    setIsPrepared(false);
    setStep(1);
    setPrivacyAccepted(false);
  };

  return (
    <div className="bg-[#F8F7F4] min-h-[75vh]">
      <section className="border-b border-[#E6E3DC] bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
          <Breadcrumbs currentLabel="Book Assembly" onNavigate={onNavigate} />
          <p className="text-xs font-semibold uppercase tracking-wide text-[#C49A62]">
            Booking &amp; Quotation Request
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#242424]">
            Request Your Assembly Appointment
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[#242424]/75 max-w-2xl">
            Complete the eight short steps below so our team can review your furniture list and send a fixed upfront quotation before confirming your appointment.
          </p>

          {/* 8-Step Progress Indicator */}
          {!isPrepared && (
            <div className="mt-8">
              <div className="flex items-center justify-between text-xs font-semibold text-[#242424]/70 mb-2">
                <span>
                  Step {step} of 8: <span className="text-[#244B3B]">{STEP_LABELS[step - 1]}</span>
                </span>
                <span className="tabular-nums">{Math.round((step / 8) * 100)}%</span>
              </div>
              <div className="w-full h-2 bg-[#EEECE6] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#244B3B] transition-all duration-200"
                  style={{ width: `${(step / 8) * 100}%` }}
                />
              </div>

              <div className="mt-4 hidden md:grid grid-cols-8 gap-1.5">
                {STEP_LABELS.map((label, index) => {
                  const stepNum = index + 1;
                  const isCurrent = step === stepNum;
                  const isDone = step > stepNum;
                  return (
                    <button
                      key={label}
                      type="button"
                      disabled={stepNum > step}
                      onClick={() => {
                        if (stepNum <= step) {
                          setStepError(null);
                          setStep(stepNum);
                        }
                      }}
                      className={`text-left px-2 py-1.5 rounded text-[11px] font-medium truncate transition-colors ${
                        isCurrent
                          ? 'bg-[#244B3B] text-white'
                          : isDone
                            ? 'bg-[#EEECE6] text-[#244B3B] cursor-pointer hover:bg-[#E6E3DC]'
                            : 'bg-[#F8F7F4] text-[#242424]/45 cursor-not-allowed'
                      }`}
                    >
                      {stepNum}. {label}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        {isPrepared ? (
          <div className="bg-white border border-[#E6E3DC] rounded-lg p-6 sm:p-10">
            <div className="w-12 h-12 rounded-full bg-[#EEECE6] text-[#244B3B] flex items-center justify-center mb-5">
              <CheckCircle2 className="w-6 h-6" />
            </div>

            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#242424]">
              Thank you. Your request has been prepared. The business will need to review and confirm your appointment and quotation.
            </h2>

            <div className="mt-4 bg-[#EEECE6] border border-[#E6E3DC] rounded-md p-4 text-xs sm:text-sm text-[#242424]/85 leading-relaxed">
              <strong>Development Preview Notice:</strong> No email has been sent and no booking is confirmed yet. In production, submitting this form connects to an approved backend endpoint so Flat Pack Guy can review your request and issue a confirmed quotation.
            </div>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 text-sm border-t border-[#E6E3DC] pt-6">
              <div>
                <h3 className="font-display font-bold text-[#242424] mb-2">
                  Customer &amp; Location
                </h3>
                <p className="text-[#242424]/80">{fullName}</p>
                <p className="text-[#242424]/80">{email} · {phone}</p>
                <p className="text-[#242424]/80 mt-1">
                  {townOrCity} {eircode && `(${eircode.toUpperCase()})`} · {propertyType}
                </p>
              </div>
              <div>
                <h3 className="font-display font-bold text-[#242424] mb-2">
                  Items &amp; Schedule Preference
                </h3>
                <ul className="space-y-1 text-[#242424]/80">
                  {furnitureList.map((item) => (
                    <li key={item.id}>
                      {item.quantity}× {item.productName} ({item.brand})
                    </li>
                  ))}
                </ul>
                <p className="mt-2 text-[#242424]/80">
                  Timing: {sameDayRequest ? 'Same-day enquiry' : preferredDate} · {preferredTime}
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={resetForm}
                className="px-5 py-3 min-h-[44px] text-sm font-semibold text-[#242424] bg-[#EEECE6] hover:bg-[#E6E3DC] rounded-md transition-colors cursor-pointer"
              >
                Edit or Prepare Another Request
              </button>
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/');
                }}
                className="px-5 py-3 min-h-[44px] inline-flex items-center text-sm font-semibold text-white bg-[#244B3B] hover:bg-[#1C3B2E] rounded-md transition-colors"
              >
                Return to Home
              </a>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="bg-white border border-[#E6E3DC] rounded-lg p-6 sm:p-8 lg:p-10"
          >
            {/* STEP 1: Customer details */}
            {step === 1 && (
              <div className="space-y-5">
                <div>
                  <h2 className="font-display text-2xl font-bold text-[#242424]">
                    Step 1: Your Contact Details
                  </h2>
                  <p className="mt-1 text-sm text-[#242424]/70">
                    So we know who to send your fixed quotation and appointment updates to.
                  </p>
                </div>

                <div>
                  <label htmlFor="bk-name" className="block text-xs font-semibold text-[#242424] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    id="bk-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      setStepError(null);
                    }}
                    placeholder="Your full name"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E6E3DC] rounded-md focus:outline-none focus:ring-2 focus:ring-[#244B3B]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="bk-email" className="block text-xs font-semibold text-[#242424] mb-1.5">
                      Email Address *
                    </label>
                    <input
                      id="bk-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        setStepError(null);
                      }}
                      placeholder="name@example.ie"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E6E3DC] rounded-md focus:outline-none focus:ring-2 focus:ring-[#244B3B]"
                    />
                  </div>
                  <div>
                    <label htmlFor="bk-phone" className="block text-xs font-semibold text-[#242424] mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      id="bk-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        setStepError(null);
                      }}
                      placeholder="08X XXX XXXX"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E6E3DC] rounded-md focus:outline-none focus:ring-2 focus:ring-[#244B3B]"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* STEP 2: Furniture details */}
            {step === 2 && (
              <div className="space-y-6">
                <div>
                  <h2 className="font-display text-2xl font-bold text-[#242424]">
                    Step 2: Furniture Details
                  </h2>
                  <p className="mt-1 text-sm text-[#242424]/70">
                    Add every flat-pack item you would like assembled. Multiple items can be added below.
                  </p>
                </div>

                <div className="space-y-5">
                  {furnitureList.map((entry, idx) => (
                    <div
                      key={entry.id}
                      className="bg-[#F8F7F4] border border-[#E6E3DC] rounded-lg p-5 space-y-4"
                    >
                      <div className="flex items-center justify-between gap-4">
                        <span className="text-xs font-bold uppercase tracking-wide text-[#244B3B]">
                          Item {idx + 1}
                        </span>
                        {furnitureList.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeFurnitureItem(entry.id)}
                            className="inline-flex items-center gap-1 text-xs font-medium text-red-700 hover:underline cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Remove</span>
                          </button>
                        )}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-[#242424] mb-1.5">
                            Furniture Category
                          </label>
                          <select
                            value={entry.category}
                            onChange={(e) =>
                              updateFurnitureItem(entry.id, 'category', e.target.value)
                            }
                            className="w-full px-3 py-2.5 text-sm bg-white border border-[#E6E3DC] rounded-md focus:outline-none focus:ring-2 focus:ring-[#244B3B]"
                          >
                            {FURNITURE_CATEGORIES.map((cat) => (
                              <option key={cat} value={cat}>
                                {cat}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-[#242424] mb-1.5">
                            Brand / Retailer
                          </label>
                          <select
                            value={entry.brand}
                            onChange={(e) =>
                              updateFurnitureItem(entry.id, 'brand', e.target.value)
                            }
                            className="w-full px-3 py-2.5 text-sm bg-white border border-[#E6E3DC] rounded-md focus:outline-none focus:ring-2 focus:ring-[#244B3B]"
                          >
                            {BRAND_OPTIONS.map((brand) => (
                              <option key={brand} value={brand}>
                                {brand}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                        <div className="sm:col-span-9">
                          <label className="block text-xs font-semibold text-[#242424] mb-1.5">
                            Product Name / Model *
                          </label>
                          <input
                            type="text"
                            value={entry.productName}
                            onChange={(e) =>
                              updateFurnitureItem(entry.id, 'productName', e.target.value)
                            }
                            placeholder="e.g. PAX 2-door wardrobe with 4 drawers"
                            className="w-full px-3 py-2.5 text-sm bg-white border border-[#E6E3DC] rounded-md focus:outline-none focus:ring-2 focus:ring-[#244B3B]"
                          />
                        </div>
                        <div className="sm:col-span-3">
                          <label className="block text-xs font-semibold text-[#242424] mb-1.5">
                            Quantity
                          </label>
                          <input
                            type="number"
                            min={1}
                            max={50}
                            value={entry.quantity}
                            onChange={(e) =>
                              updateFurnitureItem(
                                entry.id,
                                'quantity',
                                Math.max(1, parseInt(e.target.value || '1', 10))
                              )
                            }
                            className="w-full px-3 py-2.5 text-sm bg-white border border-[#E6E3DC] rounded-md tabular-nums focus:outline-none focus:ring-2 focus:ring-[#244B3B]"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#242424] mb-1.5">
                          Product URL <span className="font-normal text-[#242424]/55">(optional)</span>
                        </label>
                        <input
                          type="url"
                          value={entry.productUrl}
                          onChange={(e) =>
                            updateFurnitureItem(entry.id, 'productUrl', e.target.value)
                          }
                          placeholder="https://www.ikea.com/ie/en/..."
                          className="w-full px-3 py-2.5 text-sm bg-white border border-[#E6E3DC] rounded-md focus:outline-none focus:ring-2 focus:ring-[#244B3B]"
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={addFurnitureItem}
                  className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] text-sm font-semibold text-[#244B3B] bg-[#EEECE6] hover:bg-[#E6E3DC] border border-[#E6E3DC] rounded-md transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Additional Furniture Item</span>
                </button>
              </div>
            )}

            {/* STEP 3: Location */}
            {step === 3 && (
              <div className="space-y-5">
                <div>
                  <h2 className="font-display text-2xl font-bold text-[#242424]">
                    Step 3: Property Location &amp; Access
                  </h2>
                  <p className="mt-1 text-sm text-[#242424]/70">
                    Flat Pack Guy currently covers Dublin and Galway. Include your Eircode so we can confirm coverage.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="bk-city" className="block text-xs font-semibold text-[#242424] mb-1.5">
                      Town or City *
                    </label>
                    <input
                      id="bk-city"
                      type="text"
                      value={townOrCity}
                      onChange={(e) => setTownOrCity(e.target.value)}
                      placeholder="Dublin / Galway"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E6E3DC] rounded-md focus:outline-none focus:ring-2 focus:ring-[#244B3B]"
                    />
                  </div>
                  <div>
                    <label htmlFor="bk-eircode" className="block text-xs font-semibold text-[#242424] mb-1.5">
                      Eircode
                    </label>
                    <input
                      id="bk-eircode"
                      type="text"
                      value={eircode}
                      onChange={(e) => setEircode(e.target.value)}
                      placeholder="e.g. D06 X2Y4"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E6E3DC] rounded-md uppercase focus:outline-none focus:ring-2 focus:ring-[#244B3B]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="bk-prop" className="block text-xs font-semibold text-[#242424] mb-1.5">
                      Property Type
                    </label>
                    <select
                      id="bk-prop"
                      value={propertyType}
                      onChange={(e) => setPropertyType(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E6E3DC] rounded-md focus:outline-none focus:ring-2 focus:ring-[#244B3B]"
                    >
                      <option value="House">House</option>
                      <option value="Apartment (Lift access)">Apartment (Lift access)</option>
                      <option value="Apartment (Stairs only)">Apartment (Stairs only)</option>
                      <option value="Commercial / Office">Commercial / Office</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="bk-room" className="block text-xs font-semibold text-[#242424] mb-1.5">
                      Room(s) for Assembly
                    </label>
                    <input
                      id="bk-room"
                      type="text"
                      value={room}
                      onChange={(e) => setRoom(e.target.value)}
                      placeholder="e.g. Master bedroom (upstairs)"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E6E3DC] rounded-md focus:outline-none focus:ring-2 focus:ring-[#244B3B]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="bk-access" className="block text-xs font-semibold text-[#242424] mb-1.5">
                    Access &amp; Parking Information
                  </label>
                  <textarea
                    id="bk-access"
                    rows={3}
                    value={accessInfo}
                    onChange={(e) => setAccessInfo(e.target.value)}
                    placeholder="e.g. Visitor parking at front gate, intercom code needed, narrow landing stairs."
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E6E3DC] rounded-md focus:outline-none focus:ring-2 focus:ring-[#244B3B]"
                  />
                </div>
              </div>
            )}

            {/* STEP 4: Appointment preferences */}
            {step === 4 && (
              <div className="space-y-5">
                <div>
                  <h2 className="font-display text-2xl font-bold text-[#242424]">
                    Step 4: Appointment Preferences
                  </h2>
                  <p className="mt-1 text-sm text-[#242424]/70">
                    The proposed booking calendar allows dates up to 14 days ahead (subject to owner confirmation). Same-day requests can also be noted below.
                  </p>
                </div>

                <label className="flex items-start gap-3 p-4 rounded-md border border-[#E6E3DC] bg-[#F8F7F4] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={sameDayRequest}
                    onChange={(e) => {
                      setSameDayRequest(e.target.checked);
                      setStepError(null);
                    }}
                    className="mt-0.5 h-4 w-4 accent-[#244B3B]"
                  />
                  <span className="text-sm text-[#242424]">
                    <span className="font-semibold block">Same-day assembly enquiry</span>
                    <span className="text-xs text-[#242424]/70">
                      Same-day slots are subject to current availability in Dublin or Galway.
                    </span>
                  </span>
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="bk-date" className="block text-xs font-semibold text-[#242424] mb-1.5">
                      Preferred Date {!sameDayRequest && '*'}
                    </label>
                    <input
                      id="bk-date"
                      type="date"
                      min={minDate}
                      max={maxDate}
                      value={preferredDate}
                      onChange={(e) => {
                        setPreferredDate(e.target.value);
                        setStepError(null);
                      }}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E6E3DC] rounded-md focus:outline-none focus:ring-2 focus:ring-[#244B3B]"
                    />
                  </div>
                  <div>
                    <label htmlFor="bk-alt-date" className="block text-xs font-semibold text-[#242424] mb-1.5">
                      Alternative Date <span className="font-normal text-[#242424]/55">(optional)</span>
                    </label>
                    <input
                      id="bk-alt-date"
                      type="date"
                      min={minDate}
                      max={maxDate}
                      value={alternativeDate}
                      onChange={(e) => setAlternativeDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E6E3DC] rounded-md focus:outline-none focus:ring-2 focus:ring-[#244B3B]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="bk-time" className="block text-xs font-semibold text-[#242424] mb-1.5">
                    Preferred Time Window
                  </label>
                  <select
                    id="bk-time"
                    value={preferredTime}
                    onChange={(e) => setPreferredTime(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E6E3DC] rounded-md focus:outline-none focus:ring-2 focus:ring-[#244B3B]"
                  >
                    <option value="Morning (09:00 – 12:00)">Morning (09:00 – 12:00)</option>
                    <option value="Afternoon (12:00 – 16:00)">Afternoon (12:00 – 16:00)</option>
                    <option value="Late Afternoon / Evening">Late Afternoon / Evening</option>
                    <option value="Flexible all day">Flexible all day</option>
                  </select>
                </div>
              </div>
            )}

            {/* STEP 5: Additional services */}
            {step === 5 && (
              <div className="space-y-5">
                <div>
                  <h2 className="font-display text-2xl font-bold text-[#242424]">
                    Step 5: Additional Services &amp; Requirements
                  </h2>
                  <p className="mt-1 text-sm text-[#242424]/70">
                    Collection/delivery and old furniture removal are optional additional services outside standard assembly pricing.
                  </p>
                </div>

                <div className="space-y-3">
                  <label className="flex items-start gap-3 p-4 rounded-md border border-[#E6E3DC] bg-[#F8F7F4] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={collectionDelivery}
                      onChange={(e) => setCollectionDelivery(e.target.checked)}
                      className="mt-0.5 h-4 w-4 accent-[#244B3B]"
                    />
                    <span className="text-sm text-[#242424]">
                      <span className="font-semibold block">
                        Collection and delivery (From €69)
                      </span>
                      <span className="text-xs text-[#242424]/70">
                        Quoted based on time and distance, confirmed in advance.
                      </span>
                    </span>
                  </label>

                  <label className="flex items-start gap-3 p-4 rounded-md border border-[#E6E3DC] bg-[#F8F7F4] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={oldFurnitureRemoval}
                      onChange={(e) => setOldFurnitureRemoval(e.target.checked)}
                      className="mt-0.5 h-4 w-4 accent-[#244B3B]"
                    />
                    <span className="text-sm text-[#242424]">
                      <span className="font-semibold block">
                        Old furniture removal (Priced individually)
                      </span>
                      <span className="text-xs text-[#242424]/70">
                        Please describe the old items below so we can quote accurately.
                      </span>
                    </span>
                  </label>
                </div>

                <div>
                  <label htmlFor="bk-special" className="block text-xs font-semibold text-[#242424] mb-1.5">
                    Special Requirements (e.g., Wall Type, Anchoring Preferences, Removal Details)
                  </label>
                  <textarea
                    id="bk-special"
                    rows={3}
                    value={specialRequirements}
                    onChange={(e) => setSpecialRequirements(e.target.value)}
                    placeholder="e.g. Plasterboard / masonry wall for PAX anchoring, or 1 old 2-door wardrobe to remove."
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E6E3DC] rounded-md focus:outline-none focus:ring-2 focus:ring-[#244B3B]"
                  />
                </div>
              </div>
            )}

            {/* STEP 6: Upload photographs */}
            {step === 6 && (
              <div className="space-y-5">
                <div>
                  <h2 className="font-display text-2xl font-bold text-[#242424]">
                    Step 6: Upload Photographs (Optional)
                  </h2>
                  <p className="mt-1 text-sm text-[#242424]/70">
                    Upload photos of your flat-pack boxes, order screenshots, or the room/wall space (JPG, PNG, or WebP, max 5 MB per file).
                  </p>
                </div>

                <label
                  htmlFor="bk-photos"
                  className="block border-2 border-dashed border-[#E6E3DC] hover:border-[#244B3B] bg-[#F8F7F4] rounded-lg p-8 text-center cursor-pointer transition-colors"
                >
                  <Upload className="w-7 h-7 text-[#244B3B] mx-auto mb-2" />
                  <p className="text-sm font-semibold text-[#242424]">
                    Click to select photographs
                  </p>
                  <p className="mt-1 text-xs text-[#242424]/65">
                    Supports multiple JPG, PNG, or WebP files up to 5 MB each
                  </p>
                  <input
                    id="bk-photos"
                    type="file"
                    multiple
                    accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
                    onChange={handlePhotoUpload}
                    className="sr-only"
                  />
                </label>

                {photoError && (
                  <p className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded px-3 py-2">
                    {photoError}
                  </p>
                )}

                {photos.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {photos.map((photo) => (
                      <div
                        key={photo.id}
                        className="flex items-center justify-between gap-3 p-2.5 bg-[#F8F7F4] border border-[#E6E3DC] rounded-md"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <img
                            src={photo.previewUrl}
                            alt={photo.name}
                            className="w-12 h-12 rounded object-cover border border-[#E6E3DC] shrink-0"
                          />
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-[#242424] truncate">
                              {photo.name}
                            </p>
                            <p className="text-[11px] text-[#242424]/60 tabular-nums">
                              {photo.sizeLabel}
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          aria-label={`Remove ${photo.name}`}
                          onClick={() => removePhoto(photo.id)}
                          className="p-2 text-[#242424]/60 hover:text-red-700 cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* STEP 7: Additional notes */}
            {step === 7 && (
              <div className="space-y-5">
                <div>
                  <h2 className="font-display text-2xl font-bold text-[#242424]">
                    Step 7: Additional Notes
                  </h2>
                  <p className="mt-1 text-sm text-[#242424]/70">
                    Add any extra details about delivery timing, room layout, or questions for our team.
                  </p>
                </div>

                <div>
                  <label htmlFor="bk-notes" className="block text-xs font-semibold text-[#242424] mb-1.5">
                    Additional Notes
                  </label>
                  <textarea
                    id="bk-notes"
                    rows={6}
                    value={additionalNotes}
                    onChange={(e) => setAdditionalNotes(e.target.value)}
                    placeholder="Share anything else that will help us prepare your quotation and appointment..."
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E6E3DC] rounded-md focus:outline-none focus:ring-2 focus:ring-[#244B3B]"
                  />
                </div>
              </div>
            )}

            {/* STEP 8: Review and submit */}
            {step === 8 && (
              <div className="space-y-6">
                <div>
                  <h2 className="font-display text-2xl font-bold text-[#242424]">
                    Step 8: Review &amp; Submit Request
                  </h2>
                  <p className="mt-1 text-sm text-[#242424]/70">
                    Check your details below before preparing your booking and quotation request.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div className="bg-[#F8F7F4] border border-[#E6E3DC] rounded-md p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-display font-bold text-[#242424]">Customer</h3>
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="text-xs font-semibold text-[#244B3B] hover:underline cursor-pointer"
                      >
                        Edit
                      </button>
                    </div>
                    <p>{fullName}</p>
                    <p className="text-[#242424]/75">{email}</p>
                    <p className="text-[#242424]/75">{phone}</p>
                  </div>

                  <div className="bg-[#F8F7F4] border border-[#E6E3DC] rounded-md p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-display font-bold text-[#242424]">Location &amp; Timing</h3>
                      <button
                        type="button"
                        onClick={() => setStep(3)}
                        className="text-xs font-semibold text-[#244B3B] hover:underline cursor-pointer"
                      >
                        Edit
                      </button>
                    </div>
                    <p>
                      {townOrCity} {eircode && `· ${eircode.toUpperCase()}`}
                    </p>
                    <p className="text-[#242424]/75">{propertyType}{room ? ` · ${room}` : ''}</p>
                    <p className="text-[#242424]/75 mt-1">
                      {sameDayRequest ? 'Same-day request' : preferredDate} ({preferredTime})
                    </p>
                  </div>
                </div>

                <div className="bg-[#F8F7F4] border border-[#E6E3DC] rounded-md p-4 text-sm">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-display font-bold text-[#242424]">
                      Furniture List ({furnitureList.length})
                    </h3>
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="text-xs font-semibold text-[#244B3B] hover:underline cursor-pointer"
                    >
                      Edit
                    </button>
                  </div>
                  <ul className="space-y-1.5 text-[#242424]/85">
                    {furnitureList.map((item) => (
                      <li key={item.id}>
                        <strong>{item.quantity}×</strong> {item.productName} ({item.brand} · {item.category})
                      </li>
                    ))}
                  </ul>
                  {(collectionDelivery || oldFurnitureRemoval || specialRequirements || photos.length > 0) && (
                    <div className="mt-3 pt-3 border-t border-[#E6E3DC] text-xs text-[#242424]/75 space-y-1">
                      {collectionDelivery && <p>• Additional service: Collection &amp; delivery</p>}
                      {oldFurnitureRemoval && <p>• Additional service: Old furniture removal</p>}
                      {specialRequirements && <p>• Requirements: {specialRequirements}</p>}
                      {photos.length > 0 && <p>• Photographs attached: {photos.length} file(s)</p>}
                      {additionalNotes && <p>• Notes: {additionalNotes}</p>}
                    </div>
                  )}
                </div>

                <label className="flex items-start gap-3 p-4 rounded-md border border-[#E6E3DC] bg-white cursor-pointer">
                  <input
                    type="checkbox"
                    checked={privacyAccepted}
                    onChange={(e) => {
                      setPrivacyAccepted(e.target.checked);
                      setStepError(null);
                    }}
                    className="mt-0.5 h-4 w-4 accent-[#244B3B]"
                  />
                  <span className="text-xs sm:text-sm text-[#242424]/85">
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
                    </a>{' '}
                    and understand this submission prepares an assembly quotation request for business review rather than an instant confirmed booking. *
                  </span>
                </label>
              </div>
            )}

            {stepError && (
              <p className="mt-5 text-xs sm:text-sm font-medium text-red-700 bg-red-50 border border-red-200 rounded px-3.5 py-2.5">
                {stepError}
              </p>
            )}

            {/* Navigation Footer Controls */}
            <div className="mt-8 pt-6 border-t border-[#E6E3DC] flex items-center justify-between gap-4">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={handleBack}
                  className="inline-flex items-center gap-2 px-4 py-3 min-h-[44px] text-sm font-semibold text-[#242424] bg-[#EEECE6] hover:bg-[#E6E3DC] rounded-md transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Previous</span>
                </button>
              ) : (
                <span />
              )}

              {step < 8 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] text-sm font-semibold text-white bg-[#244B3B] hover:bg-[#1C3B2E] rounded-md transition-colors cursor-pointer"
                >
                  <span>Next Step</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] text-sm font-semibold text-white bg-[#244B3B] hover:bg-[#1C3B2E] rounded-md transition-colors cursor-pointer"
                >
                  <Check className="w-4 h-4" />
                  <span>Submit Quotation Request</span>
                </button>
              )}
            </div>
          </form>
        )}
      </section>
    </div>
  );
}
