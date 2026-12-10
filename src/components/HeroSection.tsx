import {
  ArrowRight,
  Code2,
  FileText,
  Github,
  Linkedin,
  Mail,
  Moon,
  Send,
  Sun,
} from 'lucide-react';
import { motion } from 'motion/react';
import { profileData } from '../data/portfolioData';
import { LightboxAsset } from '../types/portfolio';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onOpenCvModal: () => void;
  onInspectImage: (asset: LightboxAsset) => void;
}

export function HeroSection({
  theme,
  onToggleTheme,
  onOpenCvModal,
  onInspectImage,
}: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative border-b border-slate-200/80 dark:border-slate-800/80 bg-architectural-grid"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 md:pt-16 md:pb-20">
        {/* Subtle top utility bar: Location metadata + Theme switcher */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-8 border-b border-slate-200/80 dark:border-slate-800/80">
          <div className="flex flex-wrap items-center gap-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            <span className="font-medium text-slate-900 dark:text-slate-200">
              {profileData.location}
            </span>
            <span aria-hidden="true">·</span>
            <span>CSE Undergraduate at Metropolitan University</span>
            <span aria-hidden="true" className="hidden sm:inline">
              ·
            </span>
            <span className="hidden sm:inline">Part-Time @ MRM Infotech</span>
          </div>

          <div
            role="group"
            aria-label="Color theme toggle"
            className="inline-flex items-center p-1 rounded-lg bg-slate-200/70 dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
          >
            <button
              type="button"
              onClick={() => theme === 'dark' && onToggleTheme()}
              aria-pressed={theme === 'light'}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                theme === 'light'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Sun className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Light</span>
            </button>
            <button
              type="button"
              onClick={() => theme === 'light' && onToggleTheme()}
              aria-pressed={theme === 'dark'}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                theme === 'dark'
                  ? 'bg-slate-800 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Moon className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Dark</span>
            </button>
          </div>
        </div>

        {/* Split Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Typographic Hierarchy & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-between space-y-8"
          >
            <div className="space-y-5">
              <p className="text-sm font-semibold tracking-wide text-[#2563EB] dark:text-[#60A5FA]">
                Full-Stack Developer &amp; SEO Specialist
              </p>

              <h1 className="font-display text-[clamp(2.25rem,4.4vw,3.75rem)] font-bold tracking-tight leading-[1.08] text-slate-950 dark:text-white text-balance">
                {profileData.fullName}
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300 max-w-2xl">
                {profileData.summary}
              </p>
            </div>

            <div className="space-y-6">
              {/* Primary & Secondary Action Buttons */}
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                >
                  <span>View Projects</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={onOpenCvModal}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-slate-900 dark:text-slate-100 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                >
                  <FileText className="w-4 h-4" aria-hidden="true" />
                  <span>Download CV</span>
                </button>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors whitespace-nowrap shrink-0"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>Contact Me</span>
                </a>
              </div>

              {/* Social Links Row */}
              <div className="flex flex-wrap items-center gap-5 pt-2 text-sm text-slate-600 dark:text-slate-400">
                <a
                  href={profileData.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex items-center gap-2 hover:text-slate-950 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
                >
                  <Github className="w-4 h-4" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
                <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                  /
                </span>
                <a
                  href={profileData.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex items-center gap-2 hover:text-slate-950 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
                >
                  <Linkedin className="w-4 h-4" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
                <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                  /
                </span>
                <a
                  href={profileData.socials.codechef}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="CodeChef profile"
                  className="inline-flex items-center gap-2 hover:text-slate-950 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
                >
                  <Code2 className="w-4 h-4" aria-hidden="true" />
                  <span>CodeChef</span>
                </a>
                <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                  /
                </span>
                <a
                  href={profileData.socials.email}
                  aria-label="Send email to Raiyan"
                  className="inline-flex items-center gap-2 hover:text-slate-950 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>{profileData.email}</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Image 1 (First Position Portrait) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <button
              type="button"
              onClick={() =>
                onInspectImage({
                  src: profileData.heroImage,
                  title: profileData.fullName,
                  caption: 'Full-Stack Developer & SEO Specialist · Sylhet, Bangladesh',
                  meta: 'Portrait · Metropolitan University CSE Undergraduate',
                })
              }
              aria-label="Inspect portrait photo of Raiyan Chowdhury Rifath"
              className="group relative w-full h-[380px] sm:h-[440px] lg:h-full min-h-[400px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 block text-left cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB]"
            >
              <ResilientImage
                src={profileData.heroImage}
                alt={profileData.heroImageAlt}
                loading="eager"
                fallbackTitle="Raiyan Chowdhury Rifath"
                className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/80 via-black/35 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-white">
                    {profileData.fullName}
                  </p>
                  <p className="text-xs text-slate-200 mt-0.5">
                    Sylhet, Bangladesh · Building for Web &amp; Search
                  </p>
                </div>
                <span className="text-xs font-medium text-white/90 group-hover:text-white underline underline-offset-4 shrink-0">
                  Expand
                </span>
              </div>
            </button>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Key Metrics Strip */}
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 pt-8 border-t border-slate-200/80 dark:border-slate-800/80">
          {profileData.metrics.map((metric) => (
            <div
              key={metric.label}
              className="p-4 sm:p-5 rounded-xl bg-white dark:bg-[#0D1322] border border-slate-200/90 dark:border-slate-800/90"
            >
              <p className="font-mono text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-white tabular-nums">
                {metric.value}
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-800 dark:text-slate-200">
                {metric.label}
              </p>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                {metric.context}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
