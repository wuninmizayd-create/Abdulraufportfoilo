import React from 'react';
import { ArrowUp, Facebook, Instagram, MessageSquare, Linkedin, Video } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const socialLinks = [
    {
      name: 'Facebook',
      icon: Facebook,
      href: '#',
      color: 'hover:text-blue-400 hover:border-blue-400',
    },
    {
      name: 'Instagram',
      icon: Instagram,
      href: '#',
      color: 'hover:text-pink-400 hover:border-pink-400',
    },
    {
      name: 'TikTok',
      icon: Video,
      href: '#',
      color: 'hover:text-cyan-400 hover:border-cyan-400',
    },
    {
      name: 'WhatsApp',
      icon: MessageSquare,
      href: `https://wa.me/${PERSONAL_INFO.whatsappNumber}`,
      color: 'hover:text-emerald-400 hover:border-emerald-400',
    },
    {
      name: 'LinkedIn',
      icon: Linkedin,
      href: '#',
      color: 'hover:text-blue-500 hover:border-blue-500',
    },
  ];

  return (
    <footer className="bg-slate-950 text-slate-400 py-12 border-t border-slate-800 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-8 border-b border-slate-800/80">
          
          {/* Brand & Name */}
          <div className="flex items-center gap-4 text-center md:text-left">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 via-amber-400 to-purple-600 p-0.5 shadow-lg overflow-hidden shrink-0">
              <img
                src={PERSONAL_INFO.profilePic}
                alt={PERSONAL_INFO.fullName}
                className="w-full h-full object-cover rounded-[10px]"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="space-y-0.5">
              <h3 className="text-xl font-extrabold text-white font-heading tracking-tight">
                {PERSONAL_INFO.fullName}
              </h3>
              <p className="text-xs font-semibold text-amber-400">{PERSONAL_INFO.businessName}</p>
              <p className="text-xs text-slate-400">{PERSONAL_INFO.tagline}</p>
            </div>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-3">
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.name}
                  href={social.href}
                  target={social.href.startsWith('http') ? '_blank' : '_self'}
                  rel="noopener noreferrer"
                  title={social.name}
                  className={`w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-300 transition-all duration-200 ${social.color}`}
                >
                  <Icon className="w-5 h-5" />
                </a>
              );
            })}
          </div>

          {/* Back to Top */}
          <button
            onClick={scrollToTop}
            className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-amber-400 font-bold text-xs flex items-center gap-2 transition-all hover:border-amber-400/50"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

        {/* Copyright */}
        <div className="pt-6 text-center text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p>© 2026 {PERSONAL_INFO.fullName} • {PERSONAL_INFO.businessName}. All Rights Reserved.</p>
          <p className="text-[11px] text-slate-400">
            Professional Flyer Design • Photo Editing • Digital Content Marketing
          </p>
        </div>
      </div>
    </footer>
  );
};
