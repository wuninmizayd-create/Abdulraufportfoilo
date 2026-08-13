import React, { useState } from 'react';
import { Briefcase, Eye, X, Check, ArrowRight, ExternalLink } from 'lucide-react';
import { PORTFOLIO_PROJECTS } from '../data/portfolioData';
import { ProjectItem } from '../types';

export const Portfolio: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<string>('All');
  const [activeProjectModal, setActiveProjectModal] = useState<ProjectItem | null>(null);

  const filters = ['All', 'Flyer Design', 'Poster Design', 'Photo Editing', 'Digital Marketing'];

  const filteredProjects = selectedFilter === 'All'
    ? PORTFOLIO_PROJECTS
    : PORTFOLIO_PROJECTS.filter(p => p.category === selectedFilter);

  return (
    <section id="portfolio" className="py-20 md:py-28 bg-slate-900 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-950/80 border border-blue-600/30 text-blue-400 text-xs font-bold uppercase tracking-wider mb-4">
            <Briefcase className="w-3.5 h-3.5 text-amber-400" />
            <span>Featured Portfolio</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-heading tracking-tight">
            Recent Work & <span className="gold-text">Client Projects</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base mt-3">
            Explore sample flyer designs, photo retouches, and social media campaign materials created for local businesses.
          </p>
        </div>

        {/* Filters */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex p-1.5 rounded-2xl bg-slate-800/80 border border-slate-700 gap-1.5 overflow-x-auto max-w-full">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setSelectedFilter(filter)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                  selectedFilter === filter
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                    : 'text-slate-400 hover:text-white hover:bg-slate-700/60'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Portfolio Projects Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="glass-card glass-card-hover rounded-3xl overflow-hidden border border-slate-800 flex flex-col justify-between group"
            >
              {/* Image Preview Container */}
              <div className="relative h-56 overflow-hidden bg-slate-950">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-slate-950/40 group-hover:bg-slate-950/20 transition-colors"></div>

                <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-slate-900/80 backdrop-blur-md border border-slate-700 text-amber-400 text-[11px] font-bold">
                  {project.category}
                </div>

                <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-blue-900/80 backdrop-blur-md border border-blue-500/30 text-blue-300 text-[10px] font-semibold">
                  {project.clientType}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="text-lg font-bold text-white font-heading group-hover:text-amber-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed mt-2 line-clamp-3">
                    {project.description}
                  </p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="px-2 py-0.5 rounded bg-slate-800 text-slate-400 text-[10px] font-medium">
                      #{tag}
                    </span>
                  ))}
                </div>

                {/* View Button */}
                <div className="pt-4 border-t border-slate-800">
                  <button
                    onClick={() => setActiveProjectModal(project)}
                    className="w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-blue-600 text-white font-bold text-xs flex items-center justify-center gap-2 transition-all hover:shadow-lg hover:shadow-blue-600/30"
                  >
                    <Eye className="w-4 h-4 text-amber-400 group-hover:text-white" />
                    <span>View Project Details</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Detailed View Modal */}
      {activeProjectModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xl animate-fadeIn">
          <div className="glass-card-blue max-w-2xl w-full rounded-3xl border border-blue-500/40 p-6 sm:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setActiveProjectModal(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-6">
              <div className="rounded-2xl overflow-hidden h-64 sm:h-80 border border-slate-700 relative">
                <img
                  src={activeProjectModal.image}
                  alt={activeProjectModal.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-400 text-xs font-bold border border-amber-500/30">
                    {activeProjectModal.category}
                  </span>
                  <span className="text-xs text-slate-400">• {activeProjectModal.clientType}</span>
                </div>

                <h3 className="text-2xl font-extrabold text-white font-heading">
                  {activeProjectModal.title}
                </h3>

                <p className="text-sm text-slate-300 leading-relaxed mt-3">
                  {activeProjectModal.description}
                </p>
              </div>

              {/* Features Included */}
              <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-2">
                <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                  Deliverables & Highlights:
                </h4>
                <div className="space-y-1.5">
                  {activeProjectModal.features.map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-slate-200">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-2 border-t border-slate-800">
                <button
                  onClick={() => setActiveProjectModal(null)}
                  className="px-5 py-2.5 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700 text-xs font-semibold"
                >
                  Close
                </button>
                <a
                  href="#contact"
                  onClick={() => setActiveProjectModal(null)}
                  className="gold-button px-5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2"
                >
                  <span>Request Similar Design</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
