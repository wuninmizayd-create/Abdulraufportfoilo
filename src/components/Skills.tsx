import React, { useState } from 'react';
import { 
  Code2, Layout, Bot, Sparkles, Video, Search, FolderKanban, 
  Mail, HardDrive, FileText, Users, CheckCircle 
} from 'lucide-react';
import { SKILLS } from '../data/portfolioData';

export const Skills: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Design & Graphics', 'Productivity & Workspace', 'Tech & Communication'];

  const iconMap: Record<string, React.FC<{ className?: string }>> = {
    Layout, Bot, Sparkles, Video, Search, FolderKanban, Mail, HardDrive, FileText, Users
  };

  const filteredSkills = selectedCategory === 'All'
    ? SKILLS
    : SKILLS.filter(skill => skill.category === selectedCategory);

  return (
    <section id="skills" className="py-20 md:py-28 bg-slate-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-950/80 border border-blue-600/30 text-blue-400 text-xs font-bold uppercase tracking-wider mb-4">
            <Code2 className="w-3.5 h-3.5 text-amber-400" />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-heading tracking-tight">
            My Digital & <span className="gold-text">Design Skillset</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base mt-3">
            A comprehensive toolbox covering graphic design, photo editing, office productivity, and cloud workspace tools.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex p-1.5 rounded-2xl bg-slate-900 border border-slate-800 gap-1.5 overflow-x-auto max-w-full">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Skills Cards & Progress Bars Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-6">
          {filteredSkills.map((skill) => {
            const IconComponent = iconMap[skill.icon] || Layout;

            return (
              <div
                key={skill.id}
                className="glass-card p-6 rounded-2xl border border-slate-800/80 hover:border-blue-500/30 transition-all space-y-4"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-900/50 border border-blue-500/30 text-amber-400 flex items-center justify-center shrink-0">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-white font-heading">{skill.name}</h3>
                      <span className="text-[10px] font-semibold text-slate-400">{skill.category}</span>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="text-lg font-extrabold text-amber-400 font-heading">{skill.level}%</span>
                    <p className="text-[10px] text-emerald-400 font-semibold flex items-center gap-1 justify-end">
                      <CheckCircle className="w-3 h-3" />
                      <span>Proficient</span>
                    </p>
                  </div>
                </div>

                {/* Animated Progress Bar */}
                <div className="space-y-1">
                  <div className="w-full h-2.5 rounded-full bg-slate-800 overflow-hidden p-0.5 border border-slate-700/50">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-blue-600 via-amber-400 to-amber-500 transition-all duration-1000 shadow-[0_0_8px_rgba(234,179,8,0.5)]"
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                  <p className="text-[11px] text-slate-300 italic pt-1">{skill.experience}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
