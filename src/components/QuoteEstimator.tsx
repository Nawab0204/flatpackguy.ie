import { useState } from 'react';
import { ArrowRight, Plus, Trash2 } from 'lucide-react';
import { EstimatorCategoryId, PRICING_TABLE } from '../data/siteData';
import { RoutePath } from '../utils/router';

export interface EstimatorLineItem {
  id: string;
  categoryId: EstimatorCategoryId;
  categoryLabel: string;
  itemName: string;
  quantity: number;
  productUrl: string;
  unitStartingPrice: number | null;
}

export interface EstimatorTransferPayload {
  items: EstimatorLineItem[];
  specialRequirements: string;
  includeCollection: boolean;
  includeRemoval: boolean;
}

interface QuoteEstimatorProps {
  onContinueToBooking: (payload: EstimatorTransferPayload) => void;
  onNavigate?: (path: RoutePath) => void;
}

export function QuoteEstimator({ onContinueToBooking }: QuoteEstimatorProps) {
  const [selectedCategoryId, setSelectedCategoryId] =
    useState<EstimatorCategoryId>('large');
  const currentCategory =
    PRICING_TABLE.find((row) => row.id === selectedCategoryId) ?? PRICING_TABLE[0];

  const [selectedItemName, setSelectedItemName] = useState(
    currentCategory.estimatorItems[0]
  );
  const [customItemName, setCustomItemName] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [productUrl, setProductUrl] = useState('');
  const [specialRequirements, setSpecialRequirements] = useState('');
  const [includeCollection, setIncludeCollection] = useState(false);
  const [includeRemoval, setIncludeRemoval] = useState(false);
  const [addedItems, setAddedItems] = useState<EstimatorLineItem[]>([]);
  const [formError, setFormError] = useState<string | null>(null);

  const handleCategoryChange = (nextId: EstimatorCategoryId) => {
    setSelectedCategoryId(nextId);
    const nextCat = PRICING_TABLE.find((row) => row.id === nextId);
    if (nextCat) {
      setSelectedItemName(nextCat.estimatorItems[0]);
    }
    setCustomItemName('');
    setFormError(null);
  };

  const handleAddItem = () => {
    const resolvedName =
      selectedItemName === '__custom__'
        ? customItemName.trim()
        : selectedItemName;

    if (!resolvedName) {
      setFormError('Please enter a furniture item name before adding.');
      return;
    }

    if (quantity < 1 || !Number.isFinite(quantity)) {
      setFormError('Quantity must be at least 1.');
      return;
    }

    setFormError(null);
    const newItem: EstimatorLineItem = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      categoryId: currentCategory.id,
      categoryLabel: currentCategory.category,
      itemName: resolvedName,
      quantity,
      productUrl: productUrl.trim(),
      unitStartingPrice: currentCategory.startingPrice,
    };

    setAddedItems((prev) => [...prev, newItem]);
    setQuantity(1);
    setProductUrl('');
    setCustomItemName('');
  };

  const handleRemoveItem = (id: string) => {
    setAddedItems((prev) => prev.filter((item) => item.id !== id));
  };

  const pricedSubtotal = addedItems.reduce((sum, item) => {
    if (item.unitStartingPrice === null) return sum;
    return sum + item.unitStartingPrice * item.quantity;
  }, 0);

  const hasQuoteItems = addedItems.some((item) => item.unitStartingPrice === null);

  const handleContinue = () => {
    onContinueToBooking({
      items: addedItems,
      specialRequirements: specialRequirements.trim(),
      includeCollection,
      includeRemoval,
    });
  };

  return (
    <div className="bg-white border border-[#E6E3DC] rounded-lg overflow-hidden">
      <div className="px-6 py-5 border-b border-[#E6E3DC] bg-[#F8F7F4]">
        <p className="text-xs font-semibold uppercase tracking-wide text-[#C49A62]">
          Interactive Estimator
        </p>
        <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold text-[#242424]">
          Build Your Assembly Item List
        </h3>
        <p className="mt-1 text-sm text-[#242424]/75">
          Select categories and quantities to calculate an indicative starting subtotal before requesting your confirmed fixed quotation.
        </p>
      </div>

      <div className="p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Item Builder Controls */}
        <div className="lg:col-span-7 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="est-category"
                className="block text-xs font-semibold text-[#242424] mb-1.5"
              >
                1. Furniture Category
              </label>
              <select
                id="est-category"
                value={selectedCategoryId}
                onChange={(e) =>
                  handleCategoryChange(e.target.value as EstimatorCategoryId)
                }
                className="w-full px-3 py-2.5 text-sm bg-white border border-[#E6E3DC] rounded-md text-[#242424] focus:outline-none focus:ring-2 focus:ring-[#244B3B]"
              >
                {PRICING_TABLE.map((row) => (
                  <option key={row.id} value={row.id}>
                    {row.category} ({row.startingPrice ? `From €${row.startingPrice}` : 'Quote'})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="est-item"
                className="block text-xs font-semibold text-[#242424] mb-1.5"
              >
                2. Select Item
              </label>
              <select
                id="est-item"
                value={selectedItemName}
                onChange={(e) => {
                  setSelectedItemName(e.target.value);
                  setFormError(null);
                }}
                className="w-full px-3 py-2.5 text-sm bg-white border border-[#E6E3DC] rounded-md text-[#242424] focus:outline-none focus:ring-2 focus:ring-[#244B3B]"
              >
                {currentCategory.estimatorItems.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
                <option value="__custom__">Other item in this category…</option>
              </select>
            </div>
          </div>

          {selectedItemName === '__custom__' && (
            <div>
              <label
                htmlFor="est-custom-name"
                className="block text-xs font-semibold text-[#242424] mb-1.5"
              >
                Custom Item Name
              </label>
              <input
                id="est-custom-name"
                type="text"
                value={customItemName}
                onChange={(e) => {
                  setCustomItemName(e.target.value);
                  setFormError(null);
                }}
                placeholder="e.g. IKEA HEMNES 6-drawer chest"
                className="w-full px-3 py-2.5 text-sm bg-white border border-[#E6E3DC] rounded-md text-[#242424] placeholder:text-[#242424]/40 focus:outline-none focus:ring-2 focus:ring-[#244B3B]"
              />
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
            <div className="sm:col-span-3">
              <label
                htmlFor="est-qty"
                className="block text-xs font-semibold text-[#242424] mb-1.5"
              >
                3. Quantity
              </label>
              <input
                id="est-qty"
                type="number"
                min={1}
                max={50}
                value={quantity}
                onChange={(e) =>
                  setQuantity(Math.max(1, parseInt(e.target.value || '1', 10)))
                }
                className="w-full px-3 py-2.5 text-sm bg-white border border-[#E6E3DC] rounded-md text-[#242424] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#244B3B]"
              />
            </div>

            <div className="sm:col-span-9">
              <label
                htmlFor="est-url"
                className="block text-xs font-semibold text-[#242424] mb-1.5"
              >
                4. Product Link <span className="font-normal text-[#242424]/55">(optional)</span>
              </label>
              <input
                id="est-url"
                type="url"
                value={productUrl}
                onChange={(e) => setProductUrl(e.target.value)}
                placeholder="https://www.ikea.com/ie/en/p/..."
                className="w-full px-3 py-2.5 text-sm bg-white border border-[#E6E3DC] rounded-md text-[#242424] placeholder:text-[#242424]/40 focus:outline-none focus:ring-2 focus:ring-[#244B3B]"
              />
            </div>
          </div>

          {formError && (
            <p className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded px-3 py-2">
              {formError}
            </p>
          )}

          <div>
            <button
              type="button"
              onClick={handleAddItem}
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] text-sm font-semibold text-[#244B3B] bg-[#EEECE6] hover:bg-[#E6E3DC] border border-[#E6E3DC] rounded-md transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Item to Estimate</span>
            </button>
          </div>

          <div className="pt-4 border-t border-[#E6E3DC] space-y-4">
            <div>
              <label
                htmlFor="est-requirements"
                className="block text-xs font-semibold text-[#242424] mb-1.5"
              >
                5. Special Requirements &amp; Additional Notes
              </label>
              <textarea
                id="est-requirements"
                rows={3}
                value={specialRequirements}
                onChange={(e) => setSpecialRequirements(e.target.value)}
                placeholder="e.g. Wall anchoring needed for wardrobes, stairs to 2nd floor, or specific retailer links."
                className="w-full px-3 py-2.5 text-sm bg-white border border-[#E6E3DC] rounded-md text-[#242424] placeholder:text-[#242424]/40 focus:outline-none focus:ring-2 focus:ring-[#244B3B]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="flex items-start gap-2.5 p-3 rounded-md border border-[#E6E3DC] bg-[#F8F7F4] text-xs sm:text-sm text-[#242424] cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeCollection}
                  onChange={(e) => setIncludeCollection(e.target.checked)}
                  className="mt-0.5 h-4 w-4 accent-[#244B3B]"
                />
                <span>
                  <span className="font-semibold block">Collection &amp; delivery</span>
                  <span className="text-[#242424]/70">Additional service from €69</span>
                </span>
              </label>

              <label className="flex items-start gap-2.5 p-3 rounded-md border border-[#E6E3DC] bg-[#F8F7F4] text-xs sm:text-sm text-[#242424] cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeRemoval}
                  onChange={(e) => setIncludeRemoval(e.target.checked)}
                  className="mt-0.5 h-4 w-4 accent-[#244B3B]"
                />
                <span>
                  <span className="font-semibold block">Old furniture removal</span>
                  <span className="text-[#242424]/70">Additional service, priced individually</span>
                </span>
              </label>
            </div>
          </div>
        </div>

        {/* Right: Indicative Estimate Breakdown */}
        <div className="lg:col-span-5 bg-[#F8F7F4] border border-[#E6E3DC] rounded-lg p-5 sm:p-6 flex flex-col justify-between">
          <div>
            <h4 className="font-display text-lg font-bold text-[#242424]">
              Indicative Estimate Summary
            </h4>
            <p className="mt-1 text-xs text-[#242424]/70">
              Indicative starting prices only — not a final confirmed quotation.
            </p>

            <div className="mt-4 pt-4 border-t border-[#E6E3DC] space-y-3">
              {addedItems.length === 0 ? (
                <p className="text-sm text-[#242424]/65 py-4">
                  No items added yet. Select a furniture category and click “Add Item to Estimate”.
                </p>
              ) : (
                addedItems.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white border border-[#E6E3DC] rounded-md p-3 flex items-start justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#242424]">
                        {item.quantity}× {item.itemName}
                      </p>
                      <p className="text-xs text-[#242424]/65 mt-0.5">
                        {item.categoryLabel}
                        {item.unitStartingPrice === null &&
                          ' · Individual quotation required.'}
                      </p>
                      {item.productUrl && (
                        <p className="text-xs text-[#567563] truncate mt-0.5">
                          {item.productUrl}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-sm font-semibold text-[#242424] tabular-nums">
                        {item.unitStartingPrice !== null
                          ? `€${item.unitStartingPrice * item.quantity}`
                          : 'Quote'}
                      </span>
                      <button
                        type="button"
                        aria-label={`Remove ${item.itemName}`}
                        onClick={() => handleRemoveItem(item.id)}
                        className="p-1.5 text-[#242424]/55 hover:text-red-700 rounded cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-[#E6E3DC]">
            <div className="space-y-1.5 text-sm">
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-[#242424]/75">Indicative assembly subtotal</span>
                <span className="font-display text-lg font-bold text-[#244B3B] tabular-nums">
                  {addedItems.length === 0
                    ? '€0'
                    : pricedSubtotal > 0
                      ? `From €${pricedSubtotal}`
                      : 'Individual quotation required.'}
                </span>
              </div>

              {hasQuoteItems && pricedSubtotal > 0 && (
                <p className="text-xs font-medium text-[#8C6432]">
                  Plus items marked “Individual quotation required.”
                </p>
              )}

              {includeCollection && (
                <p className="text-xs text-[#242424]/70">
                  + Collection &amp; delivery (additional service from €69, confirmed in advance)
                </p>
              )}
              {includeRemoval && (
                <p className="text-xs text-[#242424]/70">
                  + Old furniture removal (additional service, priced individually)
                </p>
              )}
            </div>

            <div className="mt-4 bg-[#EEECE6] border border-[#E6E3DC] rounded p-3 text-xs text-[#242424]/80 leading-relaxed">
              This calculation is an indicative starting guide only and is not a final confirmed quotation. Your exact fixed price will be confirmed by our team before booking.
            </div>

            <button
              type="button"
              onClick={handleContinue}
              className="mt-4 w-full px-5 py-3.5 min-h-[44px] inline-flex items-center justify-center gap-2 text-sm sm:text-base font-semibold text-white bg-[#244B3B] hover:bg-[#1C3B2E] rounded-md transition-colors cursor-pointer"
            >
              <span>Continue to Booking</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
