import React, { useState, useEffect } from 'react';
import { Home, User, Code, Briefcase, Mail, Menu, X } from 'lucide-react';

const navItems = [
  { label: 'Accueil', href: '#home', icon: <Home className="w-4 h-4" /> },
  { label: 'Compétences', href: '#skills', icon: <Code className="w-4 h-4" /> },
  { label: 'Projets', href: '#projects', icon: <Briefcase className="w-4 h-4" /> },
  { label: 'À propos', href: '#about', icon: <User className="w-4 h-4" /> },
  { label: 'Contact', href: '#contact', icon: <Mail className="w-4 h-4" /> },
];

export const Navbar: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, { threshold: 0.5 });

    navItems.forEach(item => {
      const element = document.querySelector(item.href);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Desktop Floating Navbar */}
      <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 hidden md:block w-auto">
        <nav className="flex items-center gap-1 p-2 bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-full shadow-2xl shadow-black/20">
          <a href="#home" className="mr-4 ml-2 group relative">
             <div className="w-9 h-9 rounded-full overflow-hidden border-2 border-white/10 group-hover:border-violet-500 transition-colors">
               <img 
                src="/assets/pathe.jpg" 
                alt="Profile" 
                className="w-full h-full object-cover rounded-full"
                onError={(e) => { e.currentTarget.src = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fit=crop&w=100&q=80"; }}
               />
             </div>
          </a>
          
          <div className="flex items-center bg-slate-800/50 rounded-full p-1 border border-white/5">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 flex items-center gap-2 ${
                  activeSection === item.href.substring(1)
                    ? 'bg-violet-600 text-white shadow-lg shadow-violet-500/25'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>

          <a
            href="/CV_Pathe_Diabaye.pdf"
            download
            className="ml-2 mr-1 px-5 py-2.5 rounded-full bg-slate-100 text-slate-900 font-bold text-sm hover:bg-white transition-colors shadow-lg"
          >
            CV
          </a>
        </nav>
      </div>

      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-50 px-6 py-4 flex justify-between items-center bg-slate-950/80 backdrop-blur-lg border-b border-white/5">
        <a href="#" className="flex items-center gap-3 font-heading font-bold text-xl">
           <div className="w-8 h-8 rounded-full overflow-hidden border border-white/20">
             <img 
              src="/assets/pathe.jpg" 
              alt="Profile" 
              className="w-full h-full object-cover rounded-full"
              onError={(e) => { e.currentTarget.src = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fit=crop&w=100&q=80"; }}
             />
           </div>
           <span>Pathe<span className="text-violet-500">.</span></span>
        </a>
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 text-slate-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-40 bg-slate-950 pt-24 px-6 animate-in slide-in-from-top-10">
          <div className="flex flex-col gap-2">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`p-4 rounded-xl flex items-center gap-4 text-lg font-medium transition-colors ${
                  activeSection === item.href.substring(1)
                    ? 'bg-violet-600/10 text-violet-400 border border-violet-600/20'
                    : 'bg-slate-900 border border-slate-800 text-slate-400'
                }`}
              >
                <span className={activeSection === item.href.substring(1) ? "text-violet-500" : "text-slate-500"}>
                  {item.icon}
                </span>
                {item.label}
              </a>
            ))}
            <a
              href="/CV_Pathe_Diabaye.pdf"
              download
              className="mt-4 p-4 rounded-xl bg-white text-slate-950 font-bold text-center hover:bg-slate-200 transition-colors"
            >
              Télécharger CV
            </a>
          </div>
        </div>
      )}
    </>
  );
};