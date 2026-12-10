import { useState } from 'react';
import { BarChart3, CheckCircle2, Search } from 'lucide-react';
import { seoShowcase } from '../data/portfolioData';
import { LightboxAsset } from '../types/portfolio';
import { ResilientImage } from './ResilientImage';

interface SeoShowcaseSectionProps {
  onInspectImage: (asset: LightboxAsset) => void;
}

export function SeoShowcaseSection({ onInspectImage }: SeoShowcaseSectionProps) {
  const [activePillarId, setActivePillarId] = useState(seoShowcase.pillars[0].id);

  const activePillar =
    seoShowcase.pillars.find((p) => p.id === activePillarId) ||
    seoShowcase.pillars[0];

  return (
    <section
      id="seo-growth"
      aria-labelledby="seo-heading"
      className="py-16 md:py-24 border-b border-slate-200/80 dark:border-slate-800/80 bg-[#FAFAFC] dark:bg-[#070B14]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-sm font-semibold text-[#2563EB] dark:text-[#60A5FA]">
              SEO, GEO, AEO &amp; Search Performance
            </p>
            <h2
              id="seo-heading"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-white text-balance"
            >
              Measured search visibility backed by Search Console telemetry and structured semantics.
            </h2>
          </div>

          <div className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 flex items-center gap-2 shrink-0">
            <Search className="w-4 h-4 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
            <span>
              Property: <strong className="text-slate-900 dark:text-white">{seoShowcase.domain}</strong>
            </span>
          </div>
        </div>

        {/* Two-column layout: Image 4 (Google Search Console) + Interactive SEO/GEO/AEO Pillars */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Image 4 (SEO Section Screenshot + Real Metrics Strip) */}
          <div className="lg:col-span-7 flex flex-col justify-between rounded-2xl bg-white dark:bg-[#0D1322] border border-slate-200 dark:border-slate-800 overflow-hidden">
            <button
              type="button"
              onClick={() =>
                onInspectImage({
                  src: seoShowcase.image,
                  title: `Google Search Console — ${seoShowcase.domain}`,
                  caption:
                    '98 total clicks, 1.67k total impressions, 5.9% average CTR, and 11.8 average position across the 3-month performance window.',
                  meta: seoShowcase.timeframe,
                })
              }
              aria-label="Inspect Google Search Console performance screenshot for edumanagebd.com"
              className="group relative w-full h-[260px] sm:h-[340px] lg:h-[360px] block bg-slate-100 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 overflow-hidden cursor-zoom-in focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#2563EB]"
            >
              <ResilientImage
                src={seoShowcase.image}
                alt={seoShowcase.imageAlt}
                loading="lazy"
                fallbackTitle="Google Search Console Performance"
                className="w-full h-full object-cover object-left-top transition-transform duration-500 group-hover:scale-[1.015]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/70 via-black/20 to-transparent"
              />
              <span className="absolute bottom-3.5 right-4 text-xs font-medium text-white underline underline-offset-4">
                Expand Search Console Report
              </span>
            </button>

            {/* 4-column Claim-to-Proof Metrics from Screenshot */}
            <div className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 dark:divide-slate-800">
              {seoShowcase.stats.map((stat) => (
                <div key={stat.label} className="p-4 sm:p-5">
                  <p className="font-mono text-xl sm:text-2xl font-bold text-slate-950 dark:text-white tabular-nums">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Interactive SEO / GEO / AEO / Google Ads Methodology Switcher */}
          <div className="lg:col-span-5 p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#0D1322] border border-slate-200 dark:border-slate-800 flex flex-col justify-between space-y-6">
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-lg font-semibold text-slate-950 dark:text-white flex items-center gap-2">
                  <BarChart3 className="w-4 h-4 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
                  <span>Growth Methodology</span>
                </h3>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  MRM Infotech Track
                </span>
              </div>

              {/* Pillar Segmented Tabs */}
              <div
                role="tablist"
                aria-label="Search optimization disciplines"
                className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-1.5 p-1 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
              >
                {seoShowcase.pillars.map((pillar) => {
                  const active = pillar.id === activePillar.id;
                  return (
                    <button
                      key={pillar.id}
                      role="tab"
                      type="button"
                      aria-selected={active}
                      onClick={() => setActivePillarId(pillar.id)}
                      className={`px-3 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-white dark:bg-slate-800 text-slate-950 dark:text-white shadow-xs'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
                      }`}
                    >
                      {pillar.id.toUpperCase()}
                    </button>
                  );
                })}
              </div>

              {/* Active Pillar Content */}
              <div className="space-y-4 pt-2">
                <h4 className="font-display text-xl font-bold text-slate-950 dark:text-white">
                  {activePillar.title}
                </h4>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {activePillar.summary}
                </p>

                <ul className="space-y-2.5 pt-2 border-t border-slate-100 dark:border-slate-800/80">
                  {activePillar.tactics.map((tactic) => (
                    <li
                      key={tactic}
                      className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-[#2563EB] dark:text-[#60A5FA] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{tactic}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 text-xs text-slate-500 dark:text-slate-400">
              {seoShowcase.timeframe} · Verified organic click and impression growth via Search Console
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
