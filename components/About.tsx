import React from 'react';
import { GraduationCap, Briefcase, Heart, Globe } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold font-heading mb-12 text-center">
          À Propos de <span className="text-violet-500">Moi</span>
        </h2>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 auto-rows-[180px]">
          
          {/* Main Bio - Large Block */}
          <div className="md:col-span-2 md:row-span-2 p-8 rounded-3xl bg-slate-900/80 border border-white/5 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-violet-600/20 blur-3xl rounded-full -mr-10 -mt-10"></div>
            <h3 className="text-2xl font-bold text-white mb-4">Qui suis-je ?</h3>
            <p className="text-slate-400 leading-relaxed mb-4">
              Je suis <strong className="text-white">Pathe Diabaye</strong>, un développeur passionné basé à Dakar.
              Mon objectif est de simplifier la technologie pour créer des produits utiles et agréables à utiliser.
            </p>
            <p className="text-slate-400 leading-relaxed">
              Spécialisé dans l'écosystème React, je m'efforce d'écrire du code propre et maintenable.
            </p>
          </div>

          {/* Education Block */}
          <div className="md:col-span-1 p-6 rounded-3xl bg-slate-900/50 border border-white/5 flex flex-col justify-center items-center text-center hover:bg-slate-800/50 transition-colors">
            <div className="w-12 h-12 bg-violet-500/10 rounded-xl flex items-center justify-center text-violet-500 mb-4">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div className="font-bold text-white text-lg">Licence</div>
            <div className="text-sm text-slate-500">Informatique & Dev Web</div>
          </div>

          {/* Experience Block */}
          <div className="md:col-span-1 p-6 rounded-3xl bg-slate-900/50 border border-white/5 flex flex-col justify-center items-center text-center hover:bg-slate-800/50 transition-colors">
            <div className="w-12 h-12 bg-cyan-500/10 rounded-xl flex items-center justify-center text-cyan-500 mb-4">
              <Briefcase className="w-6 h-6" />
            </div>
            <div className="font-bold text-white text-lg">Freelance</div>
            <div className="text-sm text-slate-500">Disponible pour missions</div>
          </div>

          {/* Location Block */}
          <div className="md:col-span-1 p-6 rounded-3xl bg-slate-800/50 border border-white/5 relative overflow-hidden">
             <div className="absolute inset-0 opacity-50 bg-[url('https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80')] bg-cover bg-center mix-blend-overlay"></div>
             <div className="relative z-10 h-full flex flex-col justify-end">
                <Globe className="w-6 h-6 text-white mb-2" />
                <div className="font-bold text-white">Dakar, SN</div>
                <div className="text-xs text-slate-300">Basé au Sénégal</div>
             </div>
          </div>

          {/* Hobbies / Soft Skills Block */}
          <div className="md:col-span-1 md:col-start-4 p-6 rounded-3xl bg-gradient-to-br from-violet-600 to-violet-800 text-white flex flex-col justify-between">
             <Heart className="w-6 h-6 text-violet-200" />
             <div>
               <div className="font-bold text-2xl mb-1">Passion</div>
               <div className="text-violet-200 text-sm">UI/UX Design, Open Source, Innovation</div>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};