import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import {
  formatCategoryPhrase,
  getEnabledPartners,
} from '../data/travelData';

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

function buildFaqItems(): FaqItem[] {
  const enabled = getEnabledPartners();
  const phrase = formatCategoryPhrase(true);
  const onlyFlights =
    enabled.length === 1 && enabled[0].id === 'aviasales';

  return [
    {
      id: 'faq-how',
      question: onlyFlights
        ? 'How does QuickyFlight find flight deals?'
        : `How does QuickyFlight compare ${phrase}?`,
      answer: onlyFlights
        ? 'QuickyFlight connects directly to our flight comparison partner so you can check live fares across airlines and travel agencies and book straight with your chosen provider.'
        : `QuickyFlight connects directly to trusted partners covering ${phrase}. Pick a route or curated deal and compare live availability straight with the booking provider.`,
    },
    {
      id: 'faq-timing',
      question: 'When is the best time to book international flights?',
      answer:
        "Expedia's 2026 report found international trips booked 15 to 30 days ahead saved the most on average compared with about six months ahead. These are averages, so start checking much earlier for holidays and busy dates.",
    },
    {
      id: 'faq-pricing',
      question: 'Are prices confirmed on QuickyFlight or the booking partner?',
      answer:
        'QuickyFlight does not show fixed ticket prices. Live seat availability, baggage allowances, taxes, and final checkout totals are always confirmed directly on the booking partner page.',
    },
    {
      id: 'faq-save',
      question: 'Can I save routes and compare them before booking?',
      answer: onlyFlights
        ? 'Yes. Use the bookmark icon on any flight route card to save it to your Saved Trips drawer and check live prices anytime in your browser.'
        : `Yes. Use the bookmark icon on any ${phrase} card to save it to your Saved Trips drawer and check live prices anytime in your browser.`,
    },
    {
      id: 'faq-cost',
      question: 'Does booking through QuickyFlight cost extra?',
      answer:
        'No. You pay the exact rate listed by the provider. Some outbound links are partner links, meaning we may earn a small commission at no additional cost to you.',
    },
  ];
}

export function TravelFaqSection() {
  const faqItems = buildFaqItems();
  const [openId, setOpenId] = useState<string>(faqItems[0].id);

  return (
    <section id="faq" className="py-16 sm:py-20 bg-white border-t border-slate-200/80">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
        <div className="lg:col-span-4">
          <p className="text-xs font-medium text-slate-500 mb-2">
            Planning Essentials · FAQ
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-slate-900 [text-wrap:balance] mb-3">
            Common questions before you book
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed max-w-sm">
            Straightforward answers on comparing international fares, shoulder-season booking windows, and direct partner reservations.
          </p>
        </div>

        <div className="lg:col-span-8 divide-y divide-slate-200 border-t border-b border-slate-200">
          {faqItems.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`${item.id}-panel`}
                  onClick={() => setOpenId(isOpen ? '' : item.id)}
                  className="w-full py-5 flex items-center justify-between gap-6 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded"
                >
                  <span className="text-base font-medium text-slate-900 leading-snug">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-brand' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div
                    id={`${item.id}-panel`}
                    className="pb-5 pr-8 text-sm text-slate-600 leading-relaxed max-w-2xl"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
