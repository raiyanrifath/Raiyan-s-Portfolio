import { useState } from 'react';
import { skillGroups } from '../data/portfolioData';
import { SkillCategoryId } from '../types/portfolio';

const FILTER_TABS: { id: SkillCategoryId; label: string }[] = [
  { id: 'all', label: 'All Capabilities' },
  { id: 'fullstack', label: 'Full-Stack' },
  { id: 'seo', label: 'SEO, GEO & Ads' },
  { id: 'databases', label: 'Databases & Tools' },
  { id: 'cs_soft', label: 'CS & Soft Skills' },
];

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<SkillCategoryId>('all');

  const visibleGroups =
    activeCategory === 'all'
      ? skillGroups
      : skillGroups.filter((group) => group.id === activeCategory);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="py-16 md:py-24 border-b border-slate-200/80 dark:border-slate-800/80 bg-[#FAFAFC] dark:bg-[#070B14]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Header + Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-sm font-semibold text-[#2563EB] dark:text-[#60A5FA]">
              Technical Capabilities
            </p>
            <h2
              id="skills-heading"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-white text-balance"
            >
              Full-stack web development paired with modern search &amp; answer engine optimization.
            </h2>
          </div>

          {/* Interactive Category Filter Buttons */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-slate-200/70 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 self-start lg:self-auto"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-white dark:bg-slate-800 text-slate-950 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Categorized Skill Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleGroups.map((group, idx) => (
            <div
              key={group.id}
              className="p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#0D1322] border border-slate-200 dark:border-slate-800 space-y-6"
            >
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800/80">
                <div>
                  <h3 className="font-display text-lg font-semibold text-slate-950 dark:text-white">
                    0{idx + 1}. {group.title}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                    {group.subtitle}
                  </p>
                </div>
                <span className="text-xs font-medium text-[#2563EB] dark:text-[#60A5FA] whitespace-nowrap shrink-0">
                  {group.proficiencyLabel}
                </span>
              </div>

              <div className="space-y-4">
                {group.skills.map((skill) => (
                  <div key={skill.name} className="space-y-1.5">
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                        {skill.name}
                      </span>
                      <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums shrink-0">
                        {skill.level} · {skill.progress}%
                      </span>
                    </div>

                    <div
                      className="w-full h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden"
                      role="progressbar"
                      aria-valuenow={skill.progress}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label={`${skill.name} proficiency`}
                    >
                      <div
                        className="h-full rounded-full bg-[#2563EB] dark:bg-[#3B82F6] transition-all duration-500"
                        style={{ width: `${skill.progress}%` }}
                      />
                    </div>

                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {skill.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
