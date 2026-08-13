import React from 'react';
import { DollarSign, Zap, Award, Smile, Cpu, Smartphone, ShieldCheck } from 'lucide-react';
import { REASONS } from '../data/portfolioData';

export const WhyChooseMe: React.FC = () => {
  const iconMap: Record<string, React.FC<{ className?: string }>> = {
    DollarSign,
    Zap,
    Award,
    Smile,
    Cpu,
    Smartphone,
  };

  return (
    <section id="why-choose-me" className="py-20 md:py-28 bg-slate-900 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-blue-600/10 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-950/80 border border-blue-600/30 text-blue-400 text-xs font-bold uppercase tracking-wider mb-4">
            <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
            <span>Why Choose Me</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-heading tracking-tight">
            Six Reasons Local Businesses <span className="gold-text">Trust Me</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base mt-3">
            Combining graphic design precision with modern digital tools to deliver exceptional value, fast turnarounds, and friendly support.
          </p>
        </div>

        {/* Animated Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {REASONS.map((reason, index) => {
            const IconComponent = iconMap[reason.icon] || Award;

            return (
              <div
                key={reason.id}
                className="glass-card glass-card-hover p-8 rounded-3xl border border-slate-800/80 flex flex-col justify-between group relative overflow-hidden"
              >
                {/* Top Accent Bar on Hover */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 via-amber-400 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                <div>
                  <div className="w-14 h-14 rounded-2xl bg-blue-900/40 border border-blue-500/30 text-amber-400 flex items-center justify-center mb-6 shadow-md group-hover:scale-110 group-hover:bg-amber-500 group-hover:text-slate-950 transition-all duration-300">
                    <IconComponent className="w-7 h-7" />
                  </div>

                  <h3 className="text-xl font-bold text-white font-heading mb-2 group-hover:text-amber-400 transition-colors">
                    {reason.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {reason.description}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-semibold text-slate-400">
                  <span>Standard Feature</span>
                  <span className="text-emerald-400 font-bold">✓ Included</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
