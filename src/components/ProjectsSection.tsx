import { useState } from 'react';
import { ArrowUpRight, Eye, Github } from 'lucide-react';
import { projectsData } from '../data/portfolioData';
import { LightboxAsset, ProjectItem } from '../types/portfolio';
import { ResilientImage } from './ResilientImage';

interface ProjectsSectionProps {
  onInspectImage: (asset: LightboxAsset) => void;
  onSelectProject: (project: ProjectItem) => void;
}

type ProjectFilter = 'All' | ProjectItem['category'];

const PROJECT_FILTERS: ProjectFilter[] = [
  'All',
  'Full-Stack',
  'SEO & Growth',
  'Backend & Auth',
];

export function ProjectsSection({
  onInspectImage,
  onSelectProject,
}: ProjectsSectionProps) {
  const [filter, setFilter] = useState<ProjectFilter>('All');

  const filteredProjects =
    filter === 'All'
      ? projectsData
      : projectsData.filter((p) => p.category === filter);

  const featuredKindred = filteredProjects.find((p) => p.id === 'kindred-client');
  const otherProjects = filteredProjects.filter((p) => p.id !== 'kindred-client');

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="py-16 md:py-24 border-b border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#090E1A]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header + Filter Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-sm font-semibold text-[#2563EB] dark:text-[#60A5FA]">
              Selected Projects
            </p>
            <h2
              id="projects-heading"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-white text-balance"
            >
              Production builds spanning full-stack web apps, search growth, and authentication.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 self-start md:self-auto"
          >
            {PROJECT_FILTERS.map((item) => {
              const active = filter === item;
              return (
                <button
                  key={item}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setFilter(item)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white dark:bg-slate-800 text-slate-950 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured Kindred Showcase (Image 3 strictly placed on Kindred section) */}
        {featuredKindred && (
          <article className="rounded-2xl bg-[#FAFAFC] dark:bg-[#0D1322] border border-slate-200 dark:border-slate-800 overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              {/* Image 3: Kindred Screenshot */}
              <div className="lg:col-span-7 border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-950">
                <button
                  type="button"
                  onClick={() =>
                    featuredKindred.image &&
                    onInspectImage({
                      src: featuredKindred.image,
                      title: featuredKindred.title,
                      caption: featuredKindred.pitch,
                      meta: `Live: ${featuredKindred.liveUrl}`,
                    })
                  }
                  aria-label="Inspect Kindred platform screenshot"
                  className="group relative w-full h-[250px] sm:h-[300px] lg:h-full block overflow-hidden cursor-zoom-in focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#2563EB]"
                >
                  <ResilientImage
                    src={featuredKindred.image || ''}
                    alt={featuredKindred.imageAlt || featuredKindred.title}
                    loading="lazy"
                    fallbackTitle={featuredKindred.title}
                   className="w-full h-full object-contain p-6 transition-transform duration-500"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/70 via-black/25 to-transparent"
                  />
                  <span className="absolute bottom-4 right-4 text-xs font-medium text-white underline underline-offset-4">
                    Inspect Full Screenshot
                  </span>
                </button>
              </div>

              {/* Kindred Project Details */}
              <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-semibold text-[#2563EB] dark:text-[#60A5FA]">
                      Featured Full-Stack Build
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{featuredKindred.year}</span>
                  </div>

                  <h3 className="font-display text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
                    {featuredKindred.title}
                  </h3>

                  <p className="text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
                    {featuredKindred.pitch}
                  </p>

                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {featuredKindred.problemAndRole}
                  </p>

                  <ul className="space-y-2 pt-2 border-t border-slate-200/80 dark:border-slate-800/80 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                    {featuredKindred.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="text-[#2563EB] dark:text-[#60A5FA] font-bold"
                        >
                          —
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-5 pt-4 border-t border-slate-200/80 dark:border-slate-800/80">
                  <p className="font-mono text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {featuredKindred.techStack.join(' · ')}
                  </p>

                  <div className="flex flex-wrap items-center gap-3">
                    {featuredKindred.liveUrl && (
                      <a
                        href={featuredKindred.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                    {featuredKindred.githubUrl && (
                      <a
                        href={featuredKindred.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
                      >
                        <Github className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>GitHub Repo</span>
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => onSelectProject(featuredKindred)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Case Details</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </article>
        )}

        {/* Secondary Modular Project Cards (loaded dynamically from projects.json) */}
        {otherProjects.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {otherProjects.map((project) => (
              <article
                key={project.id}
                className="p-6 sm:p-7 rounded-2xl bg-[#FAFAFC] dark:bg-[#0D1322] border border-slate-200 dark:border-slate-800 flex flex-col justify-between space-y-6 transition-colors hover:border-slate-300 dark:hover:border-slate-700"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-semibold text-[#2563EB] dark:text-[#60A5FA]">
                      {project.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{project.year}</span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-slate-950 dark:text-white">
                    {project.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {project.pitch}
                  </p>

                  <p className="text-xs sm:text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                    {project.problemAndRole}
                  </p>
                </div>

                <div className="space-y-4 pt-4 border-t border-slate-200/80 dark:border-slate-800/80">
                  <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                    {project.techStack.join(' · ')}
                  </p>

                  <div className="flex flex-wrap items-center gap-3">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
                      >
                        <Github className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>GitHub</span>
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>View Breakdown</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
