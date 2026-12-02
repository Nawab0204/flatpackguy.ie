import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FaqEntry } from '../data/siteData';

interface FAQAccordionProps {
  items: FaqEntry[];
}

export function FAQAccordion({ items }: FAQAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="divide-y divide-[#E6E3DC] border border-[#E6E3DC] rounded-lg bg-white overflow-hidden">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const panelId = `faq-panel-${item.id}`;
        const buttonId = `faq-button-${item.id}`;

        return (
          <div key={item.id}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(item.id)}
                className="w-full px-5 sm:px-6 py-4 sm:py-5 text-left flex items-center justify-between gap-4 hover:bg-[#F8F7F4]/70 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#244B3B]"
              >
                <span className="font-display text-base sm:text-lg font-semibold text-[#242424]">
                  {item.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-[#567563] shrink-0 transition-transform duration-150 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="px-5 sm:px-6 pb-5 pt-1 text-sm sm:text-base leading-relaxed text-[#242424]/80"
            >
              <p>{item.answer}</p>
              {item.needsOwnerConfirmation && (
                <p className="mt-2.5 text-xs font-medium text-[#8C6432] bg-[#EEECE6] border border-[#E6E3DC] rounded px-3 py-2">
                  Internal verification note: This policy answer requires final owner confirmation prior to live publication.
                </p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
