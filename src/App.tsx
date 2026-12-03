import { useState } from 'react';
import { CaseStudyModal } from './components/CaseStudyModal';
import { ContactSection } from './components/ContactSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { MarqueeDivider } from './components/MarqueeDivider';
import { Navbar } from './components/Navbar';
import { ProcessSection } from './components/ProcessSection';
import { type MockupFidelity } from './components/ProjectMockup';
import { SkillsSection } from './components/SkillsSection';
import { WorkShowcase } from './components/WorkShowcase';
import { type ProjectItem } from './data/portfolioData';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [modalFidelity, setModalFidelity] = useState<MockupFidelity>('hifi');

  const handleSelectProject = (project: ProjectItem, fidelity: MockupFidelity = 'hifi') => {
    setModalFidelity(fidelity);
    setSelectedProject(project);
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#09090B]">
      <Navbar />
      <main>
        <Hero />
        <MarqueeDivider />
        <WorkShowcase onSelectProject={handleSelectProject} />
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
      />
    </div>
  );
}
