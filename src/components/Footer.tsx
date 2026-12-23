import { useState } from 'react';
import { Check } from 'lucide-react';
import type { AffiliateConfig } from '../types';

interface FooterProps {
  config: AffiliateConfig;
}

export function Footer({ config }: FooterProps) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Enter a valid email address for fare alerts.');
      return;
    }
    setError(null);
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-slate-950 text-slate-300">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          <div className="lg:col-span-5">
            <p className="font-display text-2xl font-medium text-white mb-3">
              Wayfare
            </p>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Independent travel curation powered by the Travelpayouts partner network. Compare flights, stays, tours, cars, and eSIMs directly with verified booking partners.
            </p>
          </div>

          <div className="lg:col-span-3 space-y-2.5 text-sm">
            <p className="font-medium text-white mb-3">Explore</p>
            <ul className="space-y-2 text-slate-400">
              <li>
                <a href="#search" className="hover:text-white transition-colors">
                  Flight & Stay Search
                </a>
              </li>
              <li>
                <a href="#deals" className="hover:text-white transition-colors">
                  Curated Deals
                </a>
              </li>
              <li>
                <a href="#destinations" className="hover:text-white transition-colors">
                  Destination Guides
                </a>
              </li>
              <li>
                <a href="#partners" className="hover:text-white transition-colors">
                  Partner Network
                </a>
              </li>
              <li>
                <a href="#setup" className="hover:text-white transition-colors">
                  Marker & Link Setup
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4">
            <p className="font-medium text-white text-sm mb-2">
              Weekly Fare Alerts
            </p>
            <p className="text-sm text-slate-400 mb-4">
              Seasonal flight drops and shoulder-season hotel windows, sent once a week.
            </p>

            {subscribed ? (
              <div className="flex items-center gap-2 text-sm text-emerald-300 bg-emerald-950/50 border border-emerald-800/70 rounded-md px-3.5 py-2.5">
                <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>You are subscribed to weekly fare alerts.</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-2" noValidate>
                <div className="flex flex-col sm:flex-row gap-2">
                  <label htmlFor="alert-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="alert-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="flex-1 h-11 px-3.5 rounded-md bg-slate-900 border border-slate-700 text-sm text-white placeholder:text-slate-500 focus:border-white focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="h-11 px-5 rounded-md bg-white text-slate-950 hover:bg-slate-200 text-sm font-medium transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Subscribe
                  </button>
                </div>
                {error && (
                  <p role="alert" className="text-xs text-red-400">
                    {error}
                  </p>
                )}
              </form>
            )}
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p className="max-w-2xl leading-relaxed">
            Affiliate disclosure: Some links on Wayfare use Travelpayouts affiliate tracking (marker{' '}
            <span className="font-mono text-slate-400">{config.marker}</span>). If you book through a partner link, we may earn a small commission at no additional cost to you.
          </p>
          <p className="whitespace-nowrap">© {new Date().getFullYear()} Wayfare</p>
        </div>
      </div>
    </footer>
  );
}
