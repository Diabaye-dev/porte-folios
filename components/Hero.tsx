import React from 'react';
import { Github, Linkedin, Mail, ArrowRight, Code2, Sparkles } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section id="home" className="min-h-screen flex items-center pt-24 pb-12 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-violet-600/20 rounded-full blur-[120px] -z-10 animate-pulse-slow"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[120px] -z-10"></div>

      <div className="container mx-auto px-6 grid lg:grid-cols-12 gap-12 items-center">
        
        {/* Text Content */}
        <div className="lg:col-span-7 space-y-8 relative z-10 order-2 lg:order-1">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-300 text-xs font-semibold uppercase tracking-wider backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-violet-500"></span>
            </span>
            Disponible pour Freelance
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold font-heading text-white leading-[1.1] tracking-tight">
            Je transforme vos idées en <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-cyan-400 to-violet-400 animate-shine bg-[length:200%_auto]">
              Réalité Digitale.
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-400 max-w-xl leading-relaxed border-l-2 border-violet-500/30 pl-6">
            Développeur Fullstack passionné par les interfaces modernes. Je conçois des solutions web et mobiles performantes, esthétiques et sur-mesure.
          </p>
          
          <div className="flex flex-wrap gap-4 pt-2">
            <a 
              href="#projects"
              className="group px-8 py-4 rounded-xl bg-violet-600 hover:bg-violet-700 text-white font-semibold flex items-center gap-2 transition-all transform hover:-translate-y-1 shadow-lg shadow-violet-600/25"
            >
              Voir mes projets 
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="#contact"
              className="px-8 py-4 rounded-xl bg-slate-900 border border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white font-semibold transition-all hover:border-slate-500"
            >
              Me contacter
            </a>
          </div>

          <div className="flex items-center gap-6 pt-8 text-slate-500">
             <a href="https://github.com" target="_blank" rel="noreferrer" className="p-2 hover:text-white hover:bg-white/5 rounded-lg transition-all">
               <Github className="h-6 w-6" />
             </a>
             <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="p-2 hover:text-[#0A66C2] hover:bg-white/5 rounded-lg transition-all">
               <Linkedin className="h-6 w-6" />
             </a>
             <a href="mailto:pathediabaye436@gmail.com" className="p-2 hover:text-rose-400 hover:bg-white/5 rounded-lg transition-all">
               <Mail className="h-6 w-6" />
             </a>
          </div>
        </div>

        {/* Visual Content (Profile Image) */}
        <div className="lg:col-span-5 relative flex justify-center lg:justify-end order-1 lg:order-2">
          {/* Main Container - Removed complex tilts/floats for a cleaner look */}
          <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-80 lg:h-80">
            
            {/* Subtle Glow Behind */}
            <div className="absolute top-4 -right-4 w-full h-full bg-violet-600/20 rounded-[2rem] -z-10"></div>
            <div className="absolute -inset-1 bg-gradient-to-tr from-violet-600/50 to-cyan-500/50 rounded-[2.1rem] opacity-30 blur-sm"></div>
            
            {/* Image Frame */}
            <div className="relative h-full w-full rounded-full overflow-hidden border border-white/10 bg-slate-900 shadow-2xl z-10">
              <img 
                src="/assets/pathe.jpg" 
                alt="Pathe Diabaye" 
                className="w-full h-full object-cover object-top rounded-full hover:scale-105 transition-transform duration-700"
                onError={(e) => {
                  e.currentTarget.src = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fit=crop&w=800&q=80";
                }}
              />
            </div>

            {/* Clean Badges */}
            <div className="absolute -top-4 -left-4 z-20 bg-slate-900/95 backdrop-blur-md px-4 py-2.5 rounded-xl border border-white/10 shadow-xl flex items-center gap-3">
              <div className="p-1.5 bg-violet-500/20 rounded-lg text-violet-400">
                <Code2 className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs font-bold text-white">Fullstack Dev</div>
              </div>
            </div>

            <div className="absolute -bottom-4 -right-4 z-20 bg-slate-900/95 backdrop-blur-md px-4 py-2.5 rounded-xl border border-white/10 shadow-xl flex items-center gap-3">
              <div className="p-1.5 bg-cyan-500/20 rounded-lg text-cyan-400">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs font-bold text-white">Freelance</div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};