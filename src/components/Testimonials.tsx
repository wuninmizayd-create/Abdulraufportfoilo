import React from 'react';
import { Star, Quote, CheckCircle } from 'lucide-react';
import { TESTIMONIALS } from '../data/portfolioData';

export const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-20 md:py-28 bg-slate-950 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/2 right-10 w-80 h-80 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-950/80 border border-blue-600/30 text-blue-400 text-xs font-bold uppercase tracking-wider mb-4">
            <Quote className="w-3.5 h-3.5 text-amber-400" />
            <span>Client Reviews</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-heading tracking-tight">
            What Local Business Owners <span className="gold-text">Say</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base mt-3">
            Real feedback from satisfied restaurant managers, salon owners, pastors, and local entrepreneurs.
          </p>
        </div>

        {/* Testimonials Cards Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testi) => (
            <div
              key={testi.id}
              className="glass-card p-8 rounded-3xl border border-slate-800/80 hover:border-amber-400/40 transition-all flex flex-col justify-between relative group"
            >
              <div className="space-y-4">
                {/* Star Rating */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(testi.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <Quote className="w-8 h-8 text-blue-800/40 group-hover:text-amber-500/30 transition-colors" />
                </div>

                {/* Quote text */}
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed italic">
                  "{testi.quote}"
                </p>
              </div>

              {/* Author Info */}
              <div className="pt-6 mt-6 border-t border-slate-800/80 flex items-center gap-4">
                <img
                  src={testi.avatar}
                  alt={testi.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-amber-400/60 shadow-md"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h3 className="text-sm font-bold text-white font-heading flex items-center gap-1.5">
                    <span>{testi.name}</span>
                    <CheckCircle className="w-3.5 h-3.5 text-blue-400" />
                  </h3>
                  <p className="text-[11px] text-amber-400 font-semibold">{testi.role}</p>
                  <p className="text-[10px] text-slate-400">{testi.businessName}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
