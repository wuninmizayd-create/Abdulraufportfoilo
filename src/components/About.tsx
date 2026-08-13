import React from 'react';
import { User, Award, Target, Check, Sparkles, Building } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const About: React.FC = () => {
  const highlights = [
    { title: 'Goal-Oriented', desc: 'Designs built to drive foot traffic and social engagement' },
    { title: 'Fast & Precise Execution', desc: 'Leveraging top digital tools for fast background removal & content creation' },
    { title: 'Local Business Focus', desc: 'Tailored for restaurants, schools, churches, clinics & stores' },
    { title: 'Unbeatable Value', desc: 'Premium agency-level design quality at friendly freelancer rates' },
  ];

  return (
    <section id="about" className="py-20 md:py-28 bg-slate-900/90 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-950/80 border border-blue-600/30 text-blue-400 text-xs font-bold uppercase tracking-wider mb-4">
            <User className="w-3.5 h-3.5 text-amber-400" />
            <span>About Me</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-heading tracking-tight">
            Crafting Eye-Catching <span className="gold-text">Digital Designs</span> & Marketing Solutions
          </h2>
        </div>

        {/* About Grid */}
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: Visual Highlight Card */}
          <div className="lg:col-span-5">
            <div className="glass-card-blue p-8 rounded-3xl border border-blue-500/30 relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl pointer-events-none"></div>

              <div className="flex items-center gap-4 mb-6">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-600 via-amber-400 to-purple-600 p-0.5 shadow-xl shrink-0 overflow-hidden group">
                  <img
                    src={PERSONAL_INFO.profilePic}
                    alt={PERSONAL_INFO.fullName}
                    className="w-full h-full object-cover rounded-[14px] group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white font-heading">{PERSONAL_INFO.fullName}</h3>
                  <p className="text-xs font-semibold text-amber-400">{PERSONAL_INFO.title}</p>
                  <p className="text-[11px] text-slate-400 flex items-center gap-1 mt-1">
                    <Building className="w-3 h-3 text-blue-400" />
                    <span>{PERSONAL_INFO.businessName}</span>
                  </p>
                </div>
              </div>

              {/* Personal Statement */}
              <blockquote className="text-sm text-slate-200 leading-relaxed italic border-l-2 border-amber-400 pl-4 py-1 mb-6 bg-slate-950/40 rounded-r-xl">
                "{PERSONAL_INFO.aboutIntroduction}"
              </blockquote>

              <div className="space-y-3 pt-2 border-t border-slate-800">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400">Services Scope:</span>
                  <span className="font-semibold text-slate-200">Flyers, Edits & Marketing</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400">Response Rate:</span>
                  <span className="font-bold text-emerald-400">Under 1 Hour</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400">Direct Contact:</span>
                  <span className="font-semibold text-amber-400">{PERSONAL_INFO.phone}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Values & Mission */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-white font-heading flex items-center gap-2">
                <Target className="w-6 h-6 text-amber-400" />
                <span>Empowering Local Businesses to Grow & Stand Out</span>
              </h3>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                In today's fast-paced digital world, local businesses need high-quality marketing visuals to win customer trust. Whether you run a bustling restaurant, a private school, a local clinic, or a boutique, I provide creative graphic designs and smart digital marketing content that gives your business an instant competitive edge.
              </p>
            </div>

            {/* Grid of Highlights */}
            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              {highlights.map((item, idx) => (
                <div
                  key={idx}
                  className="glass-card p-4 rounded-2xl border border-slate-800/80 hover:border-blue-500/30 transition-all flex items-start gap-3"
                >
                  <div className="w-8 h-8 rounded-lg bg-blue-900/60 border border-blue-500/30 text-amber-400 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white font-heading">{item.title}</h4>
                    <p className="text-xs text-slate-400 mt-0.5 leading-snug">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Callout Bar */}
            <div className="p-4 rounded-2xl bg-gradient-to-r from-blue-900/40 via-slate-800 to-amber-950/30 border border-amber-500/30 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white">Need a flyer or photo edit done urgently?</p>
                  <p className="text-[11px] text-slate-300">Fast 24-hour express turnaround available.</p>
                </div>
              </div>

              <a
                href="#contact"
                className="gold-button px-4 py-2 rounded-xl text-xs font-bold shrink-0"
              >
                Let's Talk
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
