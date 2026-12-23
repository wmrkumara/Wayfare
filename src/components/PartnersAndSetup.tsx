import { useState } from 'react';
import { Check, Copy, ExternalLink, RotateCcw } from 'lucide-react';
import type { AffiliateConfig, PartnerId } from '../types';
import {
  buildTravelpayoutsUrl,
  buildWidgetEmbedSnippet,
  DEFAULT_AFFILIATE_CONFIG,
  PARTNER_LIST,
} from '../data/travelData';

interface PartnersAndSetupProps {
  config: AffiliateConfig;
  onChangeConfig: (next: AffiliateConfig) => void;
}

export function PartnersAndSetup({
  config,
  onChangeConfig,
}: PartnersAndSetupProps) {
  const [selectedPartner, setSelectedPartner] = useState<PartnerId>('aviasales');
  const [customTargetUrl, setCustomTargetUrl] = useState(
    'https://www.aviasales.com/search/JFK1205LIS19051',
  );
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const generatedLink = buildTravelpayoutsUrl(
    selectedPartner,
    customTargetUrl.trim() || PARTNER_LIST.find((p) => p.id === selectedPartner)!.baseUrl,
    config,
  );
  const widgetSnippet = buildWidgetEmbedSnippet(config);

  const handlePartnerSelect = (partnerId: PartnerId) => {
    setSelectedPartner(partnerId);
    const program = PARTNER_LIST.find((p) => p.id === partnerId);
    if (program) {
      setCustomTargetUrl(program.baseUrl);
    }
  };

  const handleCopy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      setCopiedKey(null);
    }
  };

  return (
    <>
      <section id="partners" className="py-16 sm:py-20 bg-white">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-xl">
              <p className="text-xs font-medium text-slate-500 mb-2">
                Partner Network · Active Integrations
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-slate-900 [text-wrap:balance]">
                Travelpayouts programs powering this site
              </h2>
            </div>
            <a
              href={`https://app.travelpayouts.com/dashboard?source=${encodeURIComponent(config.marker || '622630')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-cobalt hover:text-cobalt-dark inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              Open Travelpayouts Dashboard
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="overflow-x-auto border border-slate-200 rounded-xl">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="border-b border-slate-200 bg-mist text-xs font-medium text-slate-600">
                  <th className="py-3.5 px-5">Partner</th>
                  <th className="py-3.5 px-5">Category</th>
                  <th className="py-3.5 px-5">Program ID</th>
                  <th className="py-3.5 px-5">Typical Rate</th>
                  <th className="py-3.5 px-5">Cookie Window</th>
                  <th className="py-3.5 px-5 text-right">Tracked Link</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {PARTNER_LIST.map((partner) => (
                  <tr key={partner.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-4 px-5">
                      <p className="font-semibold text-slate-900">{partner.name}</p>
                      <p className="text-xs text-slate-500 mt-0.5 max-w-xs">
                        {partner.summary}
                      </p>
                    </td>
                    <td className="py-4 px-5 text-slate-700 whitespace-nowrap">
                      {partner.category}
                    </td>
                    <td className="py-4 px-5 font-mono text-xs text-slate-600 tabular-nums whitespace-nowrap">
                      {partner.programId}
                    </td>
                    <td className="py-4 px-5 text-slate-700 tabular-nums whitespace-nowrap">
                      {partner.typicalRate}
                    </td>
                    <td className="py-4 px-5 text-slate-600 tabular-nums whitespace-nowrap">
                      {partner.cookieWindow}
                    </td>
                    <td className="py-4 px-5 text-right whitespace-nowrap">
                      <a
                        href={buildTravelpayoutsUrl(partner.id, partner.baseUrl, config)}
                        target="_blank"
                        rel="noopener noreferrer sponsored"
                        className="text-sm font-medium text-cobalt hover:text-cobalt-dark inline-flex items-center gap-1"
                      >
                        Visit
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section id="setup" className="py-16 sm:py-20 bg-mist border-t border-slate-200/80">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-slate-500 mb-2">
                Affiliate Configuration · Source 622630 Connected
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-slate-900 [text-wrap:balance]">
                Marker settings & deep-link builder
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-2">
                Every search bar dispatch, featured deal card, and destination guide on this page updates automatically with your Travelpayouts tracking parameters saved in this browser.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onChangeConfig(DEFAULT_AFFILIATE_CONFIG)}
              className="px-3.5 py-2 text-sm font-medium text-slate-700 hover:text-slate-900 bg-white border border-slate-300 rounded-md inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              Reset to 622630
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <h3 className="text-base font-semibold text-slate-900">
                1. Tracking Parameters
              </h3>

              <div>
                <label
                  htmlFor="tp-marker"
                  className="block text-xs font-medium text-slate-700 mb-1.5"
                >
                  Travelpayouts Marker / Source ID
                </label>
                <input
                  id="tp-marker"
                  type="text"
                  value={config.marker}
                  onChange={(e) =>
                    onChangeConfig({ ...config, marker: e.target.value })
                  }
                  placeholder="622630"
                  className="w-full h-11 px-3 rounded-md border border-slate-300 bg-white text-sm font-mono text-slate-900 focus:border-cobalt focus:outline-none focus:ring-2 focus:ring-cobalt/20"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="tp-trs"
                    className="block text-xs font-medium text-slate-700 mb-1.5"
                  >
                    TRS Project ID (optional)
                  </label>
                  <input
                    id="tp-trs"
                    type="text"
                    value={config.trs}
                    onChange={(e) =>
                      onChangeConfig({ ...config, trs: e.target.value })
                    }
                    placeholder="From dashboard link"
                    className="w-full h-11 px-3 rounded-md border border-slate-300 bg-white text-sm font-mono text-slate-900 focus:border-cobalt focus:outline-none focus:ring-2 focus:ring-cobalt/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="tp-subid"
                    className="block text-xs font-medium text-slate-700 mb-1.5"
                  >
                    Sub ID Tag
                  </label>
                  <input
                    id="tp-subid"
                    type="text"
                    value={config.subId}
                    onChange={(e) =>
                      onChangeConfig({ ...config, subId: e.target.value })
                    }
                    placeholder="wayfare_web"
                    className="w-full h-11 px-3 rounded-md border border-slate-300 bg-white text-sm font-mono text-slate-900 focus:border-cobalt focus:outline-none focus:ring-2 focus:ring-cobalt/20"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="tp-whitelabel"
                  className="block text-xs font-medium text-slate-700 mb-1.5"
                >
                  White-Label Flight Domain (optional)
                </label>
                <input
                  id="tp-whitelabel"
                  type="text"
                  value={config.whiteLabelHost}
                  onChange={(e) =>
                    onChangeConfig({ ...config, whiteLabelHost: e.target.value })
                  }
                  placeholder="flights.yourdomain.com"
                  className="w-full h-11 px-3 rounded-md border border-slate-300 bg-white text-sm text-slate-900 focus:border-cobalt focus:outline-none focus:ring-2 focus:ring-cobalt/20"
                />
                <p className="text-xs text-slate-500 mt-1.5">
                  Leave blank to route flight searches directly through Travelpayouts <span className="font-mono">tp.media</span> tracking links.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-6">
              <div className="space-y-4">
                <h3 className="text-base font-semibold text-slate-900">
                  2. Deep-Link Generator
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label
                      htmlFor="builder-partner"
                      className="block text-xs font-medium text-slate-700 mb-1.5"
                    >
                      Partner Program
                    </label>
                    <select
                      id="builder-partner"
                      value={selectedPartner}
                      onChange={(e) =>
                        handlePartnerSelect(e.target.value as PartnerId)
                      }
                      className="w-full h-11 px-3 rounded-md border border-slate-300 bg-white text-sm text-slate-900 focus:border-cobalt focus:outline-none focus:ring-2 focus:ring-cobalt/20"
                    >
                      {PARTNER_LIST.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name} ({p.category})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="builder-target"
                      className="block text-xs font-medium text-slate-700 mb-1.5"
                    >
                      Destination Partner URL
                    </label>
                    <input
                      id="builder-target"
                      type="url"
                      value={customTargetUrl}
                      onChange={(e) => setCustomTargetUrl(e.target.value)}
                      className="w-full h-11 px-3 rounded-md border border-slate-300 bg-white text-sm font-mono text-slate-900 focus:border-cobalt focus:outline-none focus:ring-2 focus:ring-cobalt/20"
                    />
                  </div>
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <code className="text-xs font-mono text-slate-800 break-all leading-relaxed">
                    {generatedLink}
                  </code>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleCopy(generatedLink, 'deep-link')}
                      className="px-3 py-1.5 text-xs font-medium text-white bg-cobalt hover:bg-cobalt-dark rounded-md inline-flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer min-h-[36px]"
                    >
                      {copiedKey === 'deep-link' ? (
                        <>
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          Copy URL
                        </>
                      )}
                    </button>
                    <a
                      href={generatedLink}
                      target="_blank"
                      rel="noopener noreferrer sponsored"
                      className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-md inline-flex items-center gap-1 whitespace-nowrap min-h-[36px]"
                    >
                      Test
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-5 border-t border-slate-200 space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-base font-semibold text-slate-900">
                    3. Embeddable Search Widget Script
                  </h3>
                  <button
                    type="button"
                    onClick={() => handleCopy(widgetSnippet, 'widget')}
                    className="text-xs font-medium text-cobalt hover:text-cobalt-dark inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                  >
                    {copiedKey === 'widget' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                        Copied Snippet
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        Copy HTML
                      </>
                    )}
                  </button>
                </div>
                <pre className="bg-slate-900 text-slate-100 rounded-lg p-4 text-xs font-mono overflow-x-auto leading-relaxed">
                  <code>{widgetSnippet}</code>
                </pre>
                <p className="text-xs text-slate-500">
                  Tip: Replace <span className="font-mono">YOUR_TRS_ID</span> with the <span className="font-mono">trs</span> number from any generated widget inside your Travelpayouts dashboard to track script impressions accurately.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
