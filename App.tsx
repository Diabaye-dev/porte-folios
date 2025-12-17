import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ChatWidget } from './components/ChatWidget';

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 selection:bg-violet-500/30 selection:text-violet-200 relative">
      <div className="fixed inset-0 bg-grid-pattern bg-grid opacity-[0.03] pointer-events-none z-0"></div>
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <Skills />
        <Projects />
        <About />
        <Contact />
      </main>
      <Footer />
      <ChatWidget />
    </div>
  );
}

export default App;