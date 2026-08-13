import React from 'react';
import { ArrowRight, Eye, Sparkles, CheckCircle2, ShieldCheck, Zap, Star } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Hero: React.FC = () => {
  const stats = [
    { value: '250+', label: 'Projects Completed', icon: CheckCircle2 },
    { value: '99%', label: 'Happy Clients', icon: Star },
    { value: '24 hrs', label: 'Fast Delivery', icon: Zap },
    { value: '100%', label: 'Quality Service', icon: Sparkles },
  ];

  return (
    <section id="home" className="relative pt-28 sm:pt-36 pb-20 md:pb-28 overflow-hidden bg-slate-900">
      {/* Background Decorative Glow Elements */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[140px] pointer-events-none"></div>
      <div className="absolute top-10 right-10 w-96 h-96 bg-amber-500/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-slate-900 to-transparent pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headline & Content */}
          <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6">
            
            {/* Badge */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-blue-950/80 border border-blue-600/40 text-blue-300 text-xs font-semibold shadow-inner">
              <div className="w-6 h-6 rounded-full overflow-hidden border border-amber-400/80 shrink-0">
                <img
                  src={PERSONAL_INFO.profilePic}
                  alt={PERSONAL_INFO.fullName}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="text-amber-400 font-bold uppercase tracking-wider text-[11px]">{PERSONAL_INFO.title}</span>
              <span className="text-slate-400">•</span>
              <span className="text-slate-300">Available for New Projects</span>
            </div>

            {/* Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.15] font-heading">
              Helping Local Businesses Grow with <span className="gold-text">Digital Solutions</span>
            </h1>

            {/* Small Text / Subtext */}
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed font-normal">
              {PERSONAL_INFO.heroSubtext}
            </p>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-4 w-full sm:w-auto">
              <a
                href="#contact"
                className="gold-button px-7 py-3.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2.5 shadow-xl shadow-amber-500/25 w-full sm:w-auto group"
              >
                <span>Hire Me</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#portfolio"
                className="px-7 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700/80 text-white font-semibold text-sm border border-slate-700 flex items-center justify-center gap-2.5 transition-all hover:border-blue-500/50 w-full sm:w-auto"
              >
                <Eye className="w-4 h-4 text-amber-400" />
                <span>View My Work</span>
              </a>
            </div>

            {/* Micro Trust Indicators */}
            <div className="pt-4 flex flex-wrap items-center gap-y-2 gap-x-6 text-xs text-slate-400 font-medium">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>100% Satisfaction Guaranteed</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-amber-400" />
                <span>Affordable & Fast Turnaround</span>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Illustration & Glassmorphism Badge */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="relative w-full max-w-lg lg:max-w-none">
              
              {/* Decorative Frame */}
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 via-amber-500 to-blue-800 rounded-3xl blur-xl opacity-40 animate-pulse-glow"></div>

              {/* Card Wrapper */}
              <div className="relative glass-card-blue rounded-3xl p-3 shadow-2xl border border-blue-500/30 overflow-hidden">
                <img
                  src={PERSONAL_INFO.heroImage}
                  alt="Abdul-Rauf Zayd Wuni-nmi Freelance Digital Services"
                  className="w-full h-auto rounded-2xl object-cover shadow-md aspect-[16/10] sm:aspect-[4/3] hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />

                {/* Glass Floating Badge 1 */}
                <div className="absolute top-6 left-6 glass-card p-3 rounded-2xl border border-slate-700/60 shadow-xl flex items-center gap-3 backdrop-blur-xl animate-bounce-slow">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white">Digital Skills</p>
                    <p className="text-[10px] text-slate-300">Flyers & Marketing</p>
                  </div>
                </div>

                {/* Glass Floating Badge 2 */}
                <div className="absolute bottom-6 right-6 glass-card p-3.5 rounded-2xl border border-slate-700/60 shadow-xl flex items-center gap-3 backdrop-blur-xl">
                  <div className="w-10 h-10 rounded-xl overflow-hidden border border-amber-400/50 shadow-md shrink-0">
                    <img
                      src={PERSONAL_INFO.profilePic}
                      alt={PERSONAL_INFO.businessName}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-amber-400">Abdul-Rauf Tech Hub</p>
                    <p className="text-[10px] text-slate-300">Trusted Digital Freelancer</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stat Counter Grid */}
        <div className="mt-16 sm:mt-24 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="glass-card glass-card-hover p-5 rounded-2xl border border-slate-800 flex items-center gap-4"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-900/50 border border-blue-500/30 text-amber-400 flex items-center justify-center shrink-0">
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-heading leading-none">
                    {stat.value}
                  </h3>
                  <p className="text-xs font-medium text-slate-400 mt-1">{stat.label}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
