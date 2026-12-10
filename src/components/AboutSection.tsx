import { Compass, Target } from 'lucide-react';
import { profileData } from '../data/portfolioData';
import { LightboxAsset } from '../types/portfolio';
import { ResilientImage } from './ResilientImage';

interface AboutSectionProps {
  onInspectImage: (asset: LightboxAsset) => void;
}

export function AboutSection({ onInspectImage }: AboutSectionProps) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-16 md:py-24 border-b border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#090E1A]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Column: Image 2 (Second Position Portrait) */}
          <div className="lg:col-span-5">
            <button
              type="button"
              onClick={() =>
                onInspectImage({
                  src: profileData.aboutImage,
                  title: 'About Raiyan Chowdhury Rifath',
                  caption: 'CSE Undergraduate · SEO Specialist & Full-Stack Web Developer',
                  meta: 'Sylhet, Bangladesh · Metropolitan University',
                })
              }
              aria-label="View full portrait of Raiyan Chowdhury Rifath"
              className="group relative w-full h-[300px] sm:h-[350px] lg:h-[400px] max-w-[380px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 block text-left cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB]"
            >
              <ResilientImage
                src={profileData.aboutImage}
                alt={profileData.aboutImageAlt}
                loading="lazy"
                fallbackTitle="Raiyan Chowdhury Rifath"
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 via-black/30 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-4">
                <span className="text-xs font-medium text-slate-100">
                  Metropolitan University · CSE 2023–Present
                </span>
                <span className="text-xs font-medium text-white/90 underline underline-offset-4">
                  View Photo
                </span>
              </div>
            </button>
          </div>

          {/* Right Column: Bio, Career Goal & Quick Facts */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
            <div className="space-y-5">
              <div className="space-y-2">
                <p className="text-sm font-semibold text-[#2563EB] dark:text-[#60A5FA]">
                  About Me
                </p>
                <h2
                  id="about-heading"
                  className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-white text-balance"
                >
                  Engineering responsive web apps that search engines understand and users trust.
                </h2>
              </div>

              <div className="space-y-4 text-[15px] sm:text-base leading-relaxed text-slate-600 dark:text-slate-300 max-w-2xl">
                {profileData.aboutBio.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Career Goal & Quick Facts */}
            <div className="space-y-5">
              <div className="p-5 rounded-xl bg-slate-50 dark:bg-[#0D1322] border border-slate-200 dark:border-slate-800 flex items-start gap-3.5">
                <Target
                  className="w-5 h-5 text-[#2563EB] dark:text-[#60A5FA] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Career Focus
                  </p>
                  <p className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white mt-0.5">
                    {profileData.careerGoal}
                  </p>
                </div>
              </div>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {profileData.quickFacts.map((fact) => (
                  <div
                    key={fact.label}
                    className="p-4 rounded-xl bg-white dark:bg-[#0D1322] border border-slate-200 dark:border-slate-800"
                  >
                    <dt className="text-xs font-medium text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                      <Compass className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
                      <span>{fact.label}</span>
                    </dt>
                    <dd className="mt-1.5 text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
