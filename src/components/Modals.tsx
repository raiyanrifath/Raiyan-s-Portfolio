import { useEffect } from 'react';
import { ArrowUpRight, Download, Github, Printer, X } from 'lucide-react';
import {
  certificationsData,
  educationData,
  experienceData,
  profileData,
  projectsData,
} from '../data/portfolioData';
import { LightboxAsset, ProjectItem } from '../types/portfolio';
import { ResilientImage } from './ResilientImage';

interface LightboxModalProps {
  asset: LightboxAsset | null;
  onClose: () => void;
}

export function LightboxModal({ asset, onClose }: LightboxModalProps) {
  useEffect(() => {
    if (!asset) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [asset, onClose]);

  if (!asset) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={asset.title}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-5xl w-full bg-[#0B1220] border border-slate-800 rounded-2xl overflow-hidden shadow-2xl"
      >
        <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-slate-800">
          <div className="min-w-0">
            <h3 className="font-display text-sm sm:text-base font-semibold text-white truncate">
              {asset.title}
            </h3>
            <p className="text-xs text-slate-400 truncate">{asset.meta}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close image preview"
            className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-slate-700 text-white inline-flex items-center justify-center transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="bg-black flex items-center justify-center max-h-[72vh] overflow-hidden">
          <ResilientImage
            src={asset.src}
            alt={asset.title}
            loading="eager"
            className="max-h-[72vh] w-auto object-contain"
          />
        </div>

        <div className="px-5 py-3.5 border-t border-slate-800 bg-[#0D1322]">
          <p className="text-xs sm:text-sm text-slate-300">{asset.caption}</p>
        </div>
      </div>
    </div>
  );
}

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDetailModal({
  project,
  onClose,
}: ProjectDetailModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white dark:bg-[#0D1322] border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl p-6 sm:p-8 space-y-6"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA]">
              {project.category} · {project.year}
            </p>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-950 dark:text-white">
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 inline-flex items-center justify-center transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {project.image && (
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 max-h-64">
            <ResilientImage
              src={project.image}
              alt={project.imageAlt || project.title}
              className="w-full h-full object-cover object-top"
            />
          </div>
        )}

        <div className="space-y-4">
          <div>
            <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
              Overview
            </h4>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed">
              {project.pitch}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
              Problem Solved &amp; Engineering Role
            </h4>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {project.problemAndRole}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
              Key Implementation Highlights
            </h4>
            <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
              {project.highlights.map((item) => (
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

          <div className="pt-3 border-t border-slate-200 dark:border-slate-800">
            <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
              Technology Stack
            </h4>
            <p className="font-mono text-xs text-slate-700 dark:text-slate-300">
              {project.techStack.join(' · ')}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-slate-200 dark:border-slate-800">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors"
            >
              <span>Visit Live App</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-slate-800 dark:text-slate-100 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors"
            >
              <Github className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Source Code</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

interface CvModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CvModal({ isOpen, onClose }: CvModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleDownloadTextResume = () => {
    const lines = [
      profileData.fullName,
      profileData.title,
      `${profileData.location} | ${profileData.email}`,
      `GitHub: ${profileData.socials.github}`,
      `LinkedIn: ${profileData.socials.linkedin}`,
      `CodeChef: ${profileData.socials.codechef}`,
      '',
      'SUMMARY',
      profileData.summary,
      '',
      'EXPERIENCE & INVOLVEMENT',
      ...experienceData.map(
        (exp) => `- ${exp.role} | ${exp.organization} (${exp.period})\n  ${exp.description}`
      ),
      '',
      'EDUCATION',
      ...educationData.map(
        (edu) => `- ${edu.degree} | ${edu.institution} (${edu.period}) — ${edu.score}`
      ),
      '',
      'SELECTED PROJECTS',
      ...projectsData.map(
        (p) =>
          `- ${p.title}: ${p.pitch} [${p.techStack.join(', ')}]${
            p.liveUrl ? ` | Live: ${p.liveUrl}` : ''
          }${p.githubUrl ? ` | Repo: ${p.githubUrl}` : ''}`
      ),
      '',
      'CERTIFICATIONS',
      ...certificationsData.map((c) => `- ${c.title} (${c.issuer}, ${c.year})`),
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Raiyan_Chowdhury_Rifath_CV.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Curriculum Vitae — Raiyan Chowdhury Rifath"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white dark:bg-[#0D1322] border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl"
      >
        {/* Modal Header */}
        <div className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 px-6 py-4 bg-white/95 dark:bg-[#0D1322]/95 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800 no-print">
          <h3 className="font-display text-base font-bold text-slate-950 dark:text-white">
            Curriculum Vitae Preview
          </h3>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Print / Save PDF</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadTextResume}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-800 dark:text-slate-100 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Download .TXT</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close CV preview"
              className="w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* ATS-Clean Resume Body */}
        <div className="p-6 sm:p-8 space-y-6 text-slate-800 dark:text-slate-200">
          <div className="pb-4 border-b border-slate-200 dark:border-slate-800">
            <h4 className="font-display text-2xl font-bold text-slate-950 dark:text-white">
              {profileData.fullName}
            </h4>
            <p className="text-sm font-medium text-[#2563EB] dark:text-[#60A5FA] mt-0.5">
              {profileData.title}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
              {profileData.location} · {profileData.email} · GitHub: raiyanrifath · LinkedIn: ryanrifath · CodeChef: raiyan_210
            </p>
          </div>

          <div>
            <h5 className="text-xs font-bold tracking-wider uppercase text-slate-500 dark:text-slate-400 mb-1.5">
              Professional Summary
            </h5>
            <p className="text-sm leading-relaxed">{profileData.summary}</p>
          </div>

          <div>
            <h5 className="text-xs font-bold tracking-wider uppercase text-slate-500 dark:text-slate-400 mb-2">
              Experience &amp; Achievements
            </h5>
            <div className="space-y-3">
              {experienceData.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between gap-2 text-sm font-semibold text-slate-950 dark:text-white">
                    <span>
                      {exp.role} — {exp.organization}
                    </span>
                    <span className="font-mono text-xs text-slate-500 shrink-0">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-0.5">
                    {exp.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h5 className="text-xs font-bold tracking-wider uppercase text-slate-500 dark:text-slate-400 mb-2">
              Education
            </h5>
            <div className="space-y-2.5">
              {educationData.map((edu) => (
                <div key={edu.id} className="flex flex-wrap justify-between gap-2 text-sm">
                  <div>
                    <span className="font-semibold text-slate-950 dark:text-white">
                      {edu.degree}
                    </span>{' '}
                    <span className="text-slate-600 dark:text-slate-300">
                      · {edu.institution}
                    </span>
                  </div>
                  <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                    {edu.period} · {edu.score}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h5 className="text-xs font-bold tracking-wider uppercase text-slate-500 dark:text-slate-400 mb-2">
              Technical Skills
            </h5>
            <p className="text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              HTML, CSS, JavaScript, React.js, Next.js, Tailwind CSS, DaisyUI, Node.js, Express.js, REST APIs, Better Auth, MongoDB, PostgreSQL, MySQL, Git/GitHub, Postman, Figma, Vercel, SEO, GEO, AEO, Google Ads, DSA, OOP, DBMS, OS.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
