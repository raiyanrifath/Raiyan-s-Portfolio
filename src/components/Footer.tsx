import { ArrowUp, Code2, Github, Linkedin, Mail } from 'lucide-react';
import { profileData } from '../data/portfolioData';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-[#FAFAFC] dark:bg-[#070B14] py-10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="text-center sm:text-left">
          <p className="font-display text-sm font-semibold text-slate-900 dark:text-white">
            {profileData.fullName}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            © {currentYear} {profileData.fullName}. Built in {profileData.location}.
          </p>
        </div>

        <div className="flex items-center gap-5 text-slate-600 dark:text-slate-400">
          <a
            href={profileData.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="hover:text-slate-950 dark:hover:text-white transition-colors"
          >
            <Github className="w-4 h-4" aria-hidden="true" />
          </a>
          <a
            href={profileData.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="hover:text-slate-950 dark:hover:text-white transition-colors"
          >
            <Linkedin className="w-4 h-4" aria-hidden="true" />
          </a>
          <a
            href={profileData.socials.codechef}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="CodeChef"
            className="hover:text-slate-950 dark:hover:text-white transition-colors"
          >
            <Code2 className="w-4 h-4" aria-hidden="true" />
          </a>
          <a
            href={profileData.socials.email}
            aria-label="Email"
            className="hover:text-slate-950 dark:hover:text-white transition-colors"
          >
            <Mail className="w-4 h-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
