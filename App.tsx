
import React, { useState, Suspense } from 'react';
import { AnimatePresence } from 'framer-motion';
import Header from './components/Header';
import PortfolioDisplay from './components/PortfolioDisplay';
import Scene from './components/Scene';
import { portfolioData } from './portfolioData';
import ContactModal from './components/ContactModal';

export type Section = 'profile' | 'skills' | 'experience' | 'projects' | 'education' | 'ai';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<Section>('profile');
  const [isContactModalOpen, setContactModalOpen] = useState(false);

  return (
    <main className="relative w-full h-[100dvh] overflow-hidden bg-slate-900 overscroll-none selection:bg-cyan-500/30">
      <div className="absolute top-0 left-0 w-full h-full z-0">
        <Suspense fallback={<div className="w-full h-full flex items-center justify-center bg-gray-900 text-cyan-400"><p>Loading 3D Experience...</p></div>}>
          <Scene />
        </Suspense>
      </div>
      
      <div className="relative z-10 h-full flex flex-col p-2 sm:p-4 md:p-8 max-w-7xl mx-auto">
        <Header 
          name={portfolioData.name}
          title={portfolioData.title}
          contacts={portfolioData.contacts}
          onContactClick={() => setContactModalOpen(true)}
        />
        <PortfolioDisplay 
          activeSection={activeSection}
          setActiveSection={setActiveSection}
          onOpenContact={() => setContactModalOpen(true)}
        />
      </div>

      <AnimatePresence>
        {isContactModalOpen && (
            <ContactModal onClose={() => setContactModalOpen(false)} />
        )}
      </AnimatePresence>
    </main>
  );
};

export default App;
