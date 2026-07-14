import React from 'react';
import Header from './components/Header';
import HeroBanner from './sections/HeroBanner';
import DivineServices from './sections/DevineServices';
import CosmicGuidance from './sections/CosmicGuidance';
import AboutSection from './sections/AboutSection';

export default function App() {
  return (
    <>
      {/* Seamless Outer Canvas Grouping Layer Wrapper Context */}
      <div className="landing-hero-shell">
        <Header />
        <HeroBanner />
      </div>
      
      <main>
        <DivineServices />
        <CosmicGuidance />
        <AboutSection />
        
      </main>
      
      <footer className="text-center py-4 border-top text-muted small bg-white font-serif-headline tracking-widest">
        &copy; {new Date().getFullYear()} SOULFULSSOHINI. ALL RIGHTS RESERVED.
      </footer>
    </>
  );
}