import { MotionConfig } from 'motion/react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { ExperienceSection } from './components/ExperienceSection';
import { FloatingContact } from './components/FloatingContact';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { OverviewStrip } from './components/OverviewStrip';
import { ProjectsSection } from './components/ProjectsSection';
import { StackSection } from './components/StackSection';
import { navItems } from './data/navigation';
import { useActiveSection } from './hooks/useActiveSection';
import { useTheme } from './hooks/useTheme';

const sectionIds = navItems.map((item) => item.id);

export function App() {
  const { theme, toggleTheme } = useTheme();
  const activeSection = useActiveSection(sectionIds);

  return (
    <MotionConfig reducedMotion="user">
      <div
        className="min-h-dvh"
        style={{
          backgroundColor: 'var(--bg-primary)',
          color: 'var(--text-primary)',
        }}
      >
        <Navbar
          activeSection={activeSection}
          theme={theme}
          onToggleTheme={toggleTheme}
        />

        <main id="main-content" tabIndex={-1}>
          <Hero />
          <OverviewStrip />
          <AboutSection />
          <ExperienceSection />
          <ProjectsSection />
          <StackSection />
          <ContactSection />
        </main>

        <Footer />
        <FloatingContact />
      </div>
    </MotionConfig>
  );
}

export default App;
