import { useEffect, useState } from 'react';
import { CaseStudyModal } from './components/CaseStudyModal';
import { ContactSection } from './components/ContactSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { LiveProjectView } from './components/LiveProjectView';
import { MarqueeDivider } from './components/MarqueeDivider';
import { Navbar } from './components/Navbar';
import { ProcessSection } from './components/ProcessSection';
import { type MockupFidelity } from './components/ProjectMockup';
import { SkillsSection } from './components/SkillsSection';
import { WorkShowcase } from './components/WorkShowcase';
import { PROJECTS, type ProjectItem } from './data/portfolioData';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [liveProject, setLiveProject] = useState<ProjectItem | null>(null);
  const [modalFidelity, setModalFidelity] = useState<MockupFidelity>('hifi');

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#live/')) {
        const id = hash.replace('#live/', '');
        const found = PROJECTS.find((p) => p.id === id) || null;
        setLiveProject(found);
      } else {
        setLiveProject(null);
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const handleOpenLive = (project: ProjectItem) => {
    setSelectedProject(null);
    setLiveProject(project);
    window.history.replaceState(null, '', `#live/${project.id}`);
  };

  const handleExitLive = () => {
    setLiveProject(null);
    window.history.replaceState(null, '', `${window.location.pathname}#work`);
  };

  const handleSelectProject = (project: ProjectItem, fidelity: MockupFidelity = 'hifi') => {
    setLiveProject(null);
    setModalFidelity(fidelity);
    setSelectedProject(project);
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#09090B]">
      <Navbar />
      <main>
        <Hero />
        <MarqueeDivider />
        <WorkShowcase
          onOpenLive={handleOpenLive}
          onSelectProject={handleSelectProject}
        />
        <ProcessSection />
        <ExperienceSection />
        <SkillsSection />
        <ContactSection />
      </main>
      <Footer />

      <CaseStudyModal
        project={selectedProject}
        initialFidelity={modalFidelity}
        onClose={() => setSelectedProject(null)}
        onSelectProject={(project) => setSelectedProject(project)}
        onOpenLive={handleOpenLive}
      />

      {liveProject && (
        <LiveProjectView
          project={liveProject}
          onExit={handleExitLive}
          onOpenCaseStudy={(project) => handleSelectProject(project, 'hifi')}
        />
      )}
    </div>
  );
}
