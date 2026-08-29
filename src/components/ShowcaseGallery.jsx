import React, { useState } from 'react';
import { SHOWCASE_PROJECTS } from '../data/toolsData';
import { Sparkles, Heart, Eye, ArrowUpRight, Play, Filter } from 'lucide-react';

export default function ShowcaseGallery({ onLaunchProject }) {
  const [activeFilter, setActiveFilter] = useState('all');

  const filters = [
    { id: 'all', label: 'All Creations' },
    { id: 'game', label: '3D Games' },
    { id: 'video', label: 'AI Video' },
    { id: 'website', label: 'Web Apps' },
    { id: 'agent', label: 'Agent Swarms' }
  ];

  const filteredProjects = activeFilter === 'all'
    ? SHOWCASE_PROJECTS
    : SHOWCASE_PROJECTS.filter((p) => p.type === activeFilter);

  return (
    <section id="showcase" className="relative py-20 sm:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Glow Backdrop */}
      <div className="absolute top-1/2 right-10 w-96 h-96 bg-cyan-600/10 rounded-full blur-[140px] pointer-events-none -z-10" />

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-mono tracking-wider uppercase mb-3">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>Community Gallery</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-syne font-extrabold text-white tracking-tight">
            Created with{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400">
              Nova Hub AI
            </span>
          </h2>
          <p className="mt-3 text-slate-400 font-jakarta text-base sm:text-lg max-w-xl">
            Explore live interactive web apps, 3D worlds, and generative media forged by creators worldwide.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {filters.map((f) => (
            <button
              key={f.id}
              onClick={() => setActiveFilter(f.id)}
              className={`px-4 py-2 rounded-xl text-xs font-mono transition-all whitespace-nowrap ${
                activeFilter === f.id
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/40 shadow-sm'
                  : 'bg-white/5 text-slate-400 hover:text-white border border-white/5'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            onClick={() => onLaunchProject && onLaunchProject(project)}
            className="group relative rounded-3xl bg-[#0a1026]/80 backdrop-blur-xl border border-white/10 overflow-hidden hover:border-cyan-400/50 hover:shadow-[0_20px_50px_rgba(34,211,238,0.2)] transition-all duration-500 cursor-pointer flex flex-col justify-between"
          >
            {/* Image Thumbnail with Overlay */}
            <div className="relative h-64 sm:h-72 w-full overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a1026] via-transparent to-transparent" />

              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 rounded-full text-xs font-mono font-medium bg-black/60 backdrop-blur-md border border-white/10 text-cyan-300">
                  {project.badge}
                </span>
              </div>

              {/* Hover Launch Trigger */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40 backdrop-blur-xs">
                <div className="px-5 py-2.5 rounded-2xl bg-cyan-500 text-slate-950 font-syne font-bold text-xs flex items-center gap-2 shadow-[0_0_25px_#22d3ee]">
                  <Play className="w-4 h-4 fill-slate-950" />
                  <span>Launch Live Preview</span>
                </div>
              </div>
            </div>

            {/* Card Content */}
            <div className="p-6 sm:p-7 flex flex-col justify-between flex-1">
              <div>
                <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-2">
                  <span>By {project.author}</span>
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1">
                      <Heart className="w-3.5 h-3.5 text-pink-400" />
                      {project.likes}
                    </span>
                    <span className="flex items-center gap-1">
                      <Eye className="w-3.5 h-3.5 text-cyan-400" />
                      {project.views}
                    </span>
                  </div>
                </div>

                <h3 className="text-xl sm:text-2xl font-syne font-bold text-white group-hover:text-cyan-300 transition-colors">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm text-slate-400 font-jakarta leading-relaxed">
                  {project.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-cyan-400">
                <span>View project architecture</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
