import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 border-t border-white/5 py-12">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-2xl font-bold font-heading text-white mb-2">Pathe.dev</h2>
        <p className="text-slate-500 text-sm mb-8">
          Créé avec passion à Dakar.
        </p>
        
        <div className="flex justify-center gap-6 mb-8 text-sm font-medium text-slate-400">
             <a href="#home" className="hover:text-white transition-colors">Accueil</a>
             <a href="#projects" className="hover:text-white transition-colors">Projets</a>
             <a href="#contact" className="hover:text-white transition-colors">Contact</a>
        </div>

        <p className="text-slate-600 text-xs">
          © {new Date().getFullYear()} Pathe Diabaye. Tous droits réservés.
        </p>
      </div>
    </footer>
  );
};