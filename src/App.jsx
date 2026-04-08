import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import ExperienceSection from './components/ExperienceSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import StarField from './components/StarField';
import ProcessRibbon from './components/ProcessRibbon';
import KineticCursor from './components/KineticCursor';
import Loader from './components/Loader';
import { Toaster } from 'sonner';
import { AnimatePresence } from 'framer-motion';

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden font-sans relative cursor-none">
      <KineticCursor />
      
      <AnimatePresence mode="wait">
        {loading && <Loader key="loader" onComplete={() => setLoading(false)} />}
      </AnimatePresence>
      
      {!loading && (
        <>
          <StarField />
          <ProcessRibbon />
          <Navbar />
          <main>
            <HeroSection />
            <AboutSection />
            <SkillsSection />
            <ProjectsSection />
            <ExperienceSection />
            <ContactSection />
          </main>
          <Footer />
          <Toaster position="bottom-right" theme="dark" />
        </>
      )}
    </div>
  );
}

export default App;
