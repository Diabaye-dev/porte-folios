import React, { useState } from 'react';
import { Send, Mail, Phone, ArrowRight } from 'lucide-react';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('success');
    setTimeout(() => setStatus('idle'), 3000);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="py-24 bg-slate-900/20">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="bg-slate-900 border border-white/5 rounded-[3rem] overflow-hidden grid lg:grid-cols-2 shadow-2xl">
          
          {/* Info Side */}
          <div className="p-10 md:p-14 bg-violet-600 text-white flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
            
            <div>
              {/* Profile block: image, name, role, freelance badge */}
              <div className="flex items-center gap-4 mb-6">
                <div className="w-20 h-20 rounded-full overflow-hidden border border-white/10">
                  <img
                    src="/assets/pathe.jpg"
                    alt="Pathe Diabaye"
                    className="w-full h-full object-cover rounded-full"
                    onError={(e) => { e.currentTarget.src = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fit=crop&w=200&q=80"; }}
                  />
                </div>
                <div>
                  <div className="text-xl font-bold">Pathe Diabaye</div>
                  <div className="text-sm text-violet-100">Fullstack Dev</div>
                  <div className="text-xs mt-1 inline-block bg-white/10 text-violet-100 px-2 py-1 rounded">Freelance</div>
                </div>
              </div>

              <h3 className="text-3xl font-bold font-heading mb-6">Parlons de votre projet</h3>
              <p className="text-violet-100 text-lg leading-relaxed mb-12">
                Je suis toujours intéressé par de nouveaux défis. Que vous ayez une question ou juste envie de dire bonjour, je ferai de mon mieux pour vous répondre !
              </p>
              
              <div className="space-y-6">
                <a href="mailto:pathediabaye436@gmail.com" className="flex items-center gap-4 text-violet-100 hover:text-white transition-colors">
                  <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center">
                    <Mail className="w-5 h-5" />
                  </div>
                  <span className="font-medium">pathediabaye436@gmail.com</span>
                </a>
                <a href="tel:+221767866536" className="flex items-center gap-4 text-violet-100 hover:text-white transition-colors">
                  <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center">
                    <Phone className="w-5 h-5" />
                  </div>
                  <span className="font-medium">+221 76 786 65 36</span>
                </a>
              </div>
            </div>

            <div className="mt-12 flex gap-4">
              {/* Socials could go here */}
            </div>
          </div>

          {/* Form Side */}
          <div className="p-10 md:p-14 bg-slate-900">
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="group">
                <label className="block text-sm font-medium text-slate-500 mb-2 group-focus-within:text-violet-500 transition-colors">Votre Nom</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet-600 focus:ring-1 focus:ring-violet-600 transition-all"
                  placeholder="John Doe"
                />
              </div>

              <div className="group">
                <label className="block text-sm font-medium text-slate-500 mb-2 group-focus-within:text-violet-500 transition-colors">Votre Email</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet-600 focus:ring-1 focus:ring-violet-600 transition-all"
                  placeholder="john@example.com"
                />
              </div>

              <div className="group">
                <label className="block text-sm font-medium text-slate-500 mb-2 group-focus-within:text-violet-500 transition-colors">Message</label>
                <textarea
                  rows={4}
                  required
                  value={formData.message}
                  onChange={e => setFormData({...formData, message: e.target.value})}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet-600 focus:ring-1 focus:ring-violet-600 transition-all resize-none"
                  placeholder="Dites-moi tout..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-white text-slate-900 font-bold py-4 rounded-xl hover:bg-slate-200 transition-colors flex items-center justify-center gap-2 group"
              >
                {status === 'success' ? 'Message Envoyé !' : 'Envoyer'} 
                {status !== 'success' && <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />}
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};