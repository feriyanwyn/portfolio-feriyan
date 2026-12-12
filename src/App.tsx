import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { Toast } from './components/Toast';
import { profileData } from './data/portfolioData';
import { BackgroundSection } from './sections/BackgroundSection';
import { ContactSection } from './sections/ContactSection';
import { ExperienceSection } from './sections/ExperienceSection';
import { HeroSection } from './sections/HeroSection';
import { ResearchSection } from './sections/ResearchSection';
import { WorkSection } from './sections/WorkSection';
import type { ProjectItem } from './types/portfolio';

const CURRENT_YEAR = new Date().getFullYear();

export function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof document !== 'undefined' && document.documentElement.classList.contains('dark')) {
      return 'dark';
    }
    return 'light';
  });
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('fen-theme', theme);
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--bg)', color: 'var(--text)' }}>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main id="main-content">
        <HeroSection />
        <WorkSection onSelectProject={setSelectedProject} />
        <ResearchSection />
        <ExperienceSection />
        <BackgroundSection />
        <ContactSection onShowToast={setToastMessage} />
      </main>

      <footer
        className="border-t py-8"
        style={{
          borderColor: 'var(--border)',
          backgroundColor: 'var(--surface)',
        }}
      >
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 text-sm sm:flex-row sm:items-center sm:px-8">
          <div className="flex items-center gap-3">
            <span
              className="font-serif-display rounded-sm border px-2 py-0.5 text-xs font-semibold tracking-wider"
              style={{
                borderColor: 'var(--border)',
                color: 'var(--accent)',
              }}
            >
              {profileData.monogram}
            </span>
            <span className="font-medium" style={{ color: 'var(--text)' }}>
              {profileData.name}
            </span>
            <span style={{ color: 'var(--text-muted)' }}>
              {CURRENT_YEAR}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs" style={{ color: 'var(--text-muted)' }}>
            <a
              href={`mailto:${profileData.socialLinks.email}`}
              className="inline-flex min-h-[44px] items-center hover:underline"
            >
              {profileData.socialLinks.email}
            </a>
            <a
              href="#top"
              className="inline-flex min-h-[44px] items-center font-medium hover:underline"
              style={{ color: 'var(--text)' }}
            >
              Back to top
            </a>
          </div>
        </div>
      </footer>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <Toast
        message={toastMessage}
        onClose={() => setToastMessage(null)}
      />
    </div>
  );
}

export default App;
