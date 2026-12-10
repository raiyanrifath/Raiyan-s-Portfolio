import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AuthEngineeringSection } from './components/AuthEngineeringSection';
import { ContactSection } from './components/ContactSection';
import { ExperienceEducationSection } from './components/ExperienceEducationSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { CvModal, LightboxModal, ProjectDetailModal } from './components/Modals';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { SeoShowcaseSection } from './components/SeoShowcaseSection';
import { SkillsSection } from './components/SkillsSection';
import { LightboxAsset, ProjectItem } from './types/portfolio';

const THEME_STORAGE_KEY = 'raiyan-portfolio-theme';

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark')
        ? 'dark'
        : 'light';
    }
    return 'light';
  });

  const [lightboxAsset, setLightboxAsset] = useState<LightboxAsset | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [isCvModalOpen, setIsCvModalOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFC] text-[#0B1220] dark:bg-[#070B14] dark:text-[#F8FAFC] transition-colors duration-200">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#2563EB] focus:text-white focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>

      <Navbar
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onOpenCvModal={() => setIsCvModalOpen(true)}
      />

      <main id="main-content" className="flex-1">
        {/* 1. Hero Section (Image 1) */}
        <HeroSection
          theme={theme}
          onToggleTheme={handleToggleTheme}
          onOpenCvModal={() => setIsCvModalOpen(true)}
          onInspectImage={setLightboxAsset}
        />

        {/* 2. About Me Section (Image 2) */}
        <AboutSection onInspectImage={setLightboxAsset} />

        {/* 3. Skills & Technical Capabilities */}
        <SkillsSection />

        {/* 4. Projects Section (Image 3 on Kindred + projects.json) */}
        <ProjectsSection
          onInspectImage={setLightboxAsset}
          onSelectProject={setSelectedProject}
        />

        {/* 5. SEO, GEO, AEO & Search Console Section (Image 4) */}
        <SeoShowcaseSection onInspectImage={setLightboxAsset} />

        {/* 6. Backend & Authentication Architecture Section (Image 5) */}
        <AuthEngineeringSection onInspectImage={setLightboxAsset} />

        {/* 7. Experience, Education & Certifications */}
        <ExperienceEducationSection />

        {/* 8. Contact Form & Direct Links */}
        <ContactSection />
      </main>

      <Footer />

      {/* Interactive Lightbox, Project Case Modal, and Downloadable CV Modal */}
      <LightboxModal
        asset={lightboxAsset}
        onClose={() => setLightboxAsset(null)}
      />
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <CvModal
        isOpen={isCvModalOpen}
        onClose={() => setIsCvModalOpen(false)}
      />
    </div>
  );
}
