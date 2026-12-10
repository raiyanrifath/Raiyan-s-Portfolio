import { Award, Briefcase, ExternalLink, GraduationCap } from 'lucide-react';
import {
  certificationsData,
  educationData,
  experienceData,
} from '../data/portfolioData';

export function ExperienceEducationSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="py-16 md:py-24 border-b border-slate-200/80 dark:border-slate-800/80 bg-[#FAFAFC] dark:bg-[#070B14]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Section Heading */}
        <div className="space-y-2 max-w-2xl">
          <p className="text-sm font-semibold text-[#2563EB] dark:text-[#60A5FA]">
            Background &amp; Credentials
          </p>
          <h2
            id="experience-heading"
            className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-white text-balance"
          >
            Experience, academic timeline, and verified certifications.
          </h2>
        </div>

        {/* Two-Column Split: Experience & Education Timelines */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">
          {/* Column 1: Experience & Achievements */}
          <div className="space-y-6">
            <div className="flex items-center gap-2.5 pb-3 border-b border-slate-200 dark:border-slate-800">
              <Briefcase
                className="w-4 h-4 text-[#2563EB] dark:text-[#60A5FA]"
                aria-hidden="true"
              />
              <h3 className="font-display text-lg font-semibold text-slate-950 dark:text-white">
                Experience &amp; Campus Involvement
              </h3>
            </div>

            <ol className="space-y-6">
              {experienceData.map((item) => (
                <li
                  key={item.id}
                  className="p-6 rounded-2xl bg-white dark:bg-[#0D1322] border border-slate-200 dark:border-slate-800 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-semibold text-[#2563EB] dark:text-[#60A5FA]">
                      {item.type}
                    </span>
                    <span className="font-mono tabular-nums">{item.period}</span>
                  </div>

                  <div>
                    <h4 className="font-display text-base sm:text-lg font-bold text-slate-950 dark:text-white">
                      {item.role}
                    </h4>
                    <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
                      {item.organization}
                    </p>
                  </div>

                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {item.description}
                  </p>

                  <ul className="space-y-1.5 pt-2 border-t border-slate-100 dark:border-slate-800/80 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                    {item.highlights.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="text-[#2563EB] dark:text-[#60A5FA] font-bold"
                        >
                          —
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>

          {/* Column 2: Education Timeline */}
          <div className="space-y-6">
            <div className="flex items-center gap-2.5 pb-3 border-b border-slate-200 dark:border-slate-800">
              <GraduationCap
                className="w-4 h-4 text-[#2563EB] dark:text-[#60A5FA]"
                aria-hidden="true"
              />
              <h3 className="font-display text-lg font-semibold text-slate-950 dark:text-white">
                Education Timeline
              </h3>
            </div>

            <ol className="space-y-6">
              {educationData.map((edu) => (
                <li
                  key={edu.id}
                  className="p-6 rounded-2xl bg-white dark:bg-[#0D1322] border border-slate-200 dark:border-slate-800 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-mono font-semibold text-[#2563EB] dark:text-[#60A5FA] tabular-nums">
                      {edu.period}
                    </span>
                    <span className="font-mono font-semibold text-slate-800 dark:text-slate-200 tabular-nums">
                      {edu.score}
                    </span>
                  </div>

                  <div>
                    <h4 className="font-display text-base sm:text-lg font-bold text-slate-950 dark:text-white">
                      {edu.degree}
                    </h4>
                    <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
                      {edu.institution} · {edu.location}
                    </p>
                  </div>

                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {edu.notes}
                  </p>

                  {edu.coursework && edu.coursework.length > 0 && (
                    <div className="pt-2 border-t border-slate-100 dark:border-slate-800/80">
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                        Relevant Coursework
                      </p>
                      <p className="font-mono text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                        {edu.coursework.join(' · ')}
                      </p>
                    </div>
                  )}
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Certifications Strip */}
        <div id="certifications" className="space-y-6 pt-4">
          <div className="flex items-center gap-2.5 pb-3 border-b border-slate-200 dark:border-slate-800">
            <Award
              className="w-4 h-4 text-[#2563EB] dark:text-[#60A5FA]"
              aria-hidden="true"
            />
            <h3 className="font-display text-lg font-semibold text-slate-950 dark:text-white">
              Certifications &amp; Verified Milestones
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {certificationsData.map((cert) => (
              <div
                key={cert.id}
                className="p-5 rounded-xl bg-white dark:bg-[#0D1322] border border-slate-200 dark:border-slate-800 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span>{cert.issuer}</span>
                    <span className="font-mono tabular-nums">{cert.year}</span>
                  </div>
                  <h4 className="font-display text-sm font-bold text-slate-950 dark:text-white leading-snug">
                    {cert.title}
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {cert.credentialNote}
                  </p>
                </div>

                {cert.verifyUrl && (
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA] hover:underline underline-offset-4 pt-2 border-t border-slate-100 dark:border-slate-800/80"
                  >
                    <span>Verify Profile</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
