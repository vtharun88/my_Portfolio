import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import BackdropParticles from './components/three/BackdropParticles';
import CursorGlow from './components/ui/CursorGlow';
import HeroSection from './components/sections/HeroSection';
import AboutSection from './components/sections/AboutSection';
import JourneySection from './components/sections/JourneySection';
import ProjectsSection from './components/sections/ProjectsSection';
import SkillsSection from './components/sections/SkillsSection';
import LeetCodeSection from './components/sections/LeetCodeSection';
import EducationGoalsSection from './components/sections/EducationGoalsSection';
import ContactSection from './components/sections/ContactSection';
import { NAV_ITEMS } from './data/portfolioData';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.05, 0.2, 0.45],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className={`app-shell ${mounted ? 'is-mounted' : ''}`}>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <BackdropParticles />
      <CursorGlow />
      <Navbar activeSection={activeSection} />

      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <JourneySection />
        <ProjectsSection />
        <SkillsSection />
        <LeetCodeSection />
        <EducationGoalsSection />
        <ContactSection />
      </main>
    </div>
  );
}
