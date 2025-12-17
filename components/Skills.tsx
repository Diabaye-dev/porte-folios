import React from 'react';

const techStack = [
  { name: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
  { name: 'TypeScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
  { name: 'Tailwind', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg' },
  { name: 'Node.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
  { name: 'Angular', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg' },
  { name: 'Firebase', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg' },
  { name: 'Git', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
  { name: 'Figma', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg' },
];

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">
            Ma <span className="text-violet-500">Tech Stack</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            J'utilise les outils les plus modernes et performants du marché pour construire des applications robustes et évolutives.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {techStack.map((tech) => (
            <div 
              key={tech.name} 
              className="group relative bg-slate-900/50 border border-white/5 rounded-2xl p-6 flex flex-col items-center justify-center gap-4 hover:bg-slate-800 transition-all duration-300 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-violet-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              
              <div className="relative w-16 h-16 p-3 bg-slate-950 rounded-xl border border-white/5 shadow-inner group-hover:scale-110 transition-transform duration-300">
                <img src={tech.icon} alt={tech.name} className="w-full h-full object-contain" />
              </div>
              
              <span className="font-semibold text-slate-300 group-hover:text-white transition-colors relative">
                {tech.name}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-8">
           <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 border border-white/5">
              <h3 className="text-xl font-bold text-white mb-2">Frontend</h3>
              <p className="text-slate-400 text-sm">Création d'interfaces réactives et animées avec React et Tailwind.</p>
           </div>
           <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 border border-white/5">
              <h3 className="text-xl font-bold text-white mb-2">Backend</h3>
              <p className="text-slate-400 text-sm">API RESTful, gestion de bases de données et authentification sécurisée.</p>
           </div>
           <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 border border-white/5">
              <h3 className="text-xl font-bold text-white mb-2">Mobile</h3>
              <p className="text-slate-400 text-sm">Applications cross-platform performantes et design adaptatif.</p>
           </div>
        </div>
      </div>
    </section>
  );
};