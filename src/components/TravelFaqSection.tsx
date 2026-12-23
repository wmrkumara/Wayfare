import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-how',
    question: 'How does Wayfare find flight and hotel deals?',
    answer:
      'Wayfare connects directly to trusted flight, hotel, tour, car rental, airport transfer, and travel eSIM providers. Pick a route or curated deal and compare live availability straight with the booking partner.',
  },
  {
    id: 'faq-timing',
    question: 'When is the best time to book international flights?',
    answer:
      'For most European and Asian routes, booking 6 to 10 weeks in advance for shoulder-season travel (March through May or September through November) typically balances lower airfares with quieter destinations.',
  },
  {
    id: 'faq-pricing',
    question: 'Are prices confirmed on Wayfare or the booking partner?',
    answer:
      'Prices shown across our featured cards are curated starting estimates. Live seat availability, baggage allowances, local resort taxes, and final checkout totals are always confirmed directly on the partner booking page.',
  },
  {
    id: 'faq-save',
    question: 'Can I save routes and compare them before booking?',
    answer:
      'Yes. Use the bookmark icon on any flight, boutique stay, guided experience, or car rental card to save it to your Saved Trips drawer and review your combined starting estimate anytime in your browser.',
  },
  {
    id: 'faq-cost',
    question: 'Does booking through Wayfare cost extra?',
    answer:
      'No. You pay the exact rate listed by the airline, hotel, or experience provider. Some outbound links are partner links, meaning we may earn a small commission at no additional cost to you.',
  },
];

export function TravelFaqSection() {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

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
            Straightforward answers on comparing international fares, shoulder-season booking windows, cancellations, and direct partner reservations.
          </p>
        </div>

        <div className="lg:col-span-8 divide-y divide-slate-200 border-t border-b border-slate-200">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`${item.id}-panel`}
                  onClick={() => setOpenId(isOpen ? '' : item.id)}
                  className="w-full py-5 flex items-center justify-between gap-6 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt rounded"
                >
                  <span className="text-base font-medium text-slate-900 leading-snug">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-cobalt' : ''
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
