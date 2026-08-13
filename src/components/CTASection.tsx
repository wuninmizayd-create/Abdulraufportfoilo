import React from 'react';
import { ArrowRight, Sparkles, MessageSquare } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const CTASection: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-blue-950 via-slate-900 to-slate-950 relative overflow-hidden border-t border-blue-900/40">
      {/* Background Decor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-amber-500/10 rounded-full blur-[160px] pointer-events-none"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div className="glass-card-blue p-8 sm:p-14 rounded-3xl border border-amber-400/30 shadow-2xl space-y-6 relative overflow-hidden">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-4 h-4" />
            <span>Take Your Brand to the Next Level</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-heading tracking-tight">
            Ready to Grow <span className="gold-text">Your Business?</span>
          </h2>

          <p className="text-slate-200 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Let's work together to create professional designs and engaging content that helps your business stand out.
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#contact"
              className="gold-button px-8 py-4 rounded-xl text-sm font-extrabold flex items-center justify-center gap-2 shadow-xl shadow-amber-500/25 transition-transform hover:scale-105"
            >
              <span>Hire Me Today</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href={`https://wa.me/${PERSONAL_INFO.whatsappNumber}?text=Hi%20Abdul-Rauf,%20I'm%20ready%20to%20grow%20my%20business%20with%20your%20services!`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-xl bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-500/40 text-emerald-400 font-bold text-sm flex items-center justify-center gap-2 transition-all hover:scale-105"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Instant WhatsApp Chat</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
