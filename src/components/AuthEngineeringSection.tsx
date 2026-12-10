import { useState } from 'react';
import { Check, Copy, ShieldCheck } from 'lucide-react';
import { authArchitectureShowcase } from '../data/portfolioData';
import { LightboxAsset } from '../types/portfolio';
import { ResilientImage } from './ResilientImage';

interface AuthEngineeringSectionProps {
  onInspectImage: (asset: LightboxAsset) => void;
}

export function AuthEngineeringSection({
  onInspectImage,
}: AuthEngineeringSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(authArchitectureShowcase.codeSnippet);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="architecture"
      aria-labelledby="architecture-heading"
      className="py-16 md:py-24 border-b border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#090E1A]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="space-y-2 max-w-2xl">
          <p className="text-sm font-semibold text-[#2563EB] dark:text-[#60A5FA]">
            Backend &amp; Authentication Stack
          </p>
          <h2
            id="architecture-heading"
            className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-white text-balance"
          >
            {authArchitectureShowcase.title}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            {authArchitectureShowcase.subtitle}
          </p>
        </div>

        {/* Split Layout: Image 5 (Better Auth Reference) + Practical Implementation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Practical Stack Breakdown & Copyable Code */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6 p-6 sm:p-7 rounded-2xl bg-[#FAFAFC] dark:bg-[#0D1322] border border-slate-200 dark:border-slate-800">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-950 dark:text-white">
                <ShieldCheck className="w-4 h-4 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
                <span>Better Auth · Google OAuth Flow</span>
              </div>

              <dl className="divide-y divide-slate-200/80 dark:divide-slate-800/80">
                {authArchitectureShowcase.highlights.map((item) => (
                  <div key={item.label} className="py-3 first:pt-0 last:pb-0">
                    <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {item.label}
                    </dt>
                    <dd className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Clean Monospace Snippet */}
            <div className="rounded-xl bg-[#0B1220] text-slate-100 border border-slate-800 overflow-hidden">
              <div className="flex items-center justify-between px-4 py-2.5 border-b border-slate-800 text-xs text-slate-400">
                <span className="font-mono">auth-client.ts</span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-white transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="p-4 text-xs font-mono leading-relaxed overflow-x-auto text-slate-200">
                <code>{authArchitectureShowcase.codeSnippet}</code>
              </pre>
            </div>
          </div>

          {/* Right: Image 5 (Better Auth Documentation & Reference Showcase) */}
          <div className="lg:col-span-7 rounded-2xl bg-[#FAFAFC] dark:bg-[#0D1322] border border-slate-200 dark:border-slate-800 overflow-hidden">
            <button
              type="button"
              onClick={() =>
                onInspectImage({
                  src: authArchitectureShowcase.image,
                  title: 'Better Auth Social Sign-In Implementation',
                  caption:
                    'Google OAuth 2.0 integration pattern using createAuthClient and authClient.signIn.social for Node.js & React/Next.js stacks.',
                  meta: 'Better Auth · Express.js · PostgreSQL / MongoDB',
                })
              }
              aria-label="Inspect Better Auth Google OAuth reference screenshot"
              className="group relative w-full h-[280px] sm:h-[380px] lg:h-full block bg-white dark:bg-slate-950 overflow-hidden cursor-zoom-in focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#2563EB]"
            >
              <ResilientImage
                src={authArchitectureShowcase.image}
                alt={authArchitectureShowcase.imageAlt}
                loading="lazy"
                fallbackTitle="Better Auth Reference Architecture"
                className="w-full h-full object-cover object-left-top transition-transform duration-500 group-hover:scale-[1.015]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/80 via-black/35 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-4 text-left">
                <div>
                  <p className="text-sm font-semibold text-white">
                    Better Auth Social Provider Integration
                  </p>
                  <p className="text-xs text-slate-200 mt-0.5">
                    Client-to-server OAuth &amp; ID token flows for modern React &amp; Express APIs
                  </p>
                </div>
                <span className="text-xs font-medium text-white underline underline-offset-4 shrink-0">
                  Expand View
                </span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
