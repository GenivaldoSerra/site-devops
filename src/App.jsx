import React from 'react';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import Services from './components/sections/Services';
import Metrics from './components/sections/Metrics';
import TechStack from './components/sections/TechStack';
import Cases from './components/sections/Cases';
import Process from './components/sections/Process';
import Contact from './components/sections/Contact';

function App() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-primary/30 selection:text-white font-sans overflow-x-hidden">
      <Header />
      
      <main>
        <Hero />
        <Services />
        <Metrics />
        <TechStack />
        <Cases />
        <Process />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
