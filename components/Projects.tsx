import React from 'react';
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react';
import { Project } from '../types';

const projects: Project[] = [
  {
    id: 1,
    title: "ImmoConnect",
    description: "Plateforme immobilière moderne avec recherche cartographique et tableau de bord de gestion.",
    tags: ["React", "Node.js", "MongoDB"],
    imageUrl: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    github: "https://github.com",
    link: "#"
  },
  {
    id: 2,
    title: "Portfolio 2024",
    description: "Site personnel interactif avec Chatbot IA (Gemini) et animations fluides.",
    tags: ["React", "Gemini API", "Tailwind"],
    imageUrl: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    github: "https://github.com",
    link: "#"
  },
  {
    id: 3,
    title: "TaskMaster",
    description: "App de gestion de projet collaborative avec système de drag & drop Kanban.",
    tags: ["Angular", "Firebase", "RxJS"],
    imageUrl: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    github: "https://github.com",
    link: "#"
  }
];

export const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-24 bg-slate-900/30">
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">
              Projets <span className="text-cyan-400">Sélectionnés</span>
            </h2>
            <p className="text-slate-400">Découvrez ce que j'ai construit récemment.</p>
          </div>
          <a href="#" className="hidden md:flex items-center gap-2 text-violet-400 hover:text-violet-300 font-medium transition-colors">
            Voir tout <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div key={project.id} className="group relative bg-slate-900 border border-white/5 rounded-3xl overflow-hidden hover:border-violet-500/30 transition-all duration-300 hover:shadow-2xl hover:shadow-violet-900/20">
              {/* Image Area */}
              <div className="aspect-video w-full overflow-hidden relative">
                <img 
                  src={project.imageUrl} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4 backdrop-blur-sm">
                  <a href={project.github} className="p-3 bg-white/10 rounded-full text-white hover:bg-violet-600 transition-colors">
                    <Github className="w-5 h-5" />
                  </a>
                  <a href={project.link} className="p-3 bg-white/10 rounded-full text-white hover:bg-violet-600 transition-colors">
                    <ExternalLink className="w-5 h-5" />
                  </a>
                </div>
              </div>

              {/* Content Area */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-violet-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-4 line-clamp-2">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="px-3 py-1 rounded-full text-xs font-medium bg-slate-800 text-slate-300 border border-slate-700">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};