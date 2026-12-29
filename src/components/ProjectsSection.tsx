import React, { useEffect, useState } from 'react';
import { ArrowUpRight, ExternalLink, Github, X } from 'lucide-react';
import { PROJECTS_DATA, type ProjectItem } from '../data/portfolioData';

export const ProjectsSection: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    if (selectedProject) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  const accentText = (accent: ProjectItem['accent']) => {
    switch (accent) {
      case 'emerald':
        return 'text-emerald-400';
      case 'cyan':
        return 'text-cyan-300';
      case 'blue':
        return 'text-blue-400';
    }
  };

  return (
    <section id="projects" className="relative py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Featured Projects
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-300">
            Selected academic and hackathon builds exploring accessible AI, crowd safety, and land governance.
          </p>
        </div>

        {/* 3-Column Modern Project Showcase Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {PROJECTS_DATA.map((project) => (
            <article
              key={project.id}
              className="group glass-panel glass-panel-hover rounded-2xl overflow-hidden flex flex-col h-full"
            >
              {/* Project Visual Frame */}
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#08100d]">
                {!imageErrors[project.id] ? (
                  <img
                    src={project.image}
                    alt={`${project.title} — ${project.subtitle}`}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setImageErrors((prev) => ({ ...prev, [project.id]: true }))
                    }
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-emerald-950/80 via-[#08100d] to-cyan-950/80 flex items-center justify-center p-6 text-center">
                    <span className="font-display text-xl font-semibold text-white">
                      {project.title}
                    </span>
                  </div>
                )}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0b110f] via-[#0b110f]/20 to-transparent"
                />
              </div>

              {/* Project Details */}
              <div className="p-6 flex flex-col flex-1">
                <p className={`text-xs font-medium ${accentText(project.accent)}`}>
                  {project.subtitle}
                </p>
                <h3 className="mt-1.5 font-display text-xl font-bold text-white group-hover:text-cyan-200 transition-colors">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm text-slate-300 leading-relaxed flex-1">
                  {project.description}
                </p>

                {/* Clean unboxed technology stack metadata */}
                <p className="mt-5 text-xs font-mono text-slate-400 leading-relaxed">
                  {project.techStack.join('  ·  ')}
                </p>

                {/* Action Row */}
                <div className="mt-6 pt-4 border-t border-white/[0.08] flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500 hover:text-[#04100b] text-sm font-medium transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                  >
                    View Project
                    <ArrowUpRight className="w-4 h-4" />
                  </button>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-white/10 text-slate-200 hover:text-cyan-300 hover:border-cyan-400/40 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                  >
                    <Github className="w-4 h-4" />
                    GitHub
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Project Detail Lightbox / Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#0a120f] border border-white/12 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/60 border border-white/15 text-slate-200 hover:text-white hover:border-cyan-400/50 flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative aspect-[16/9] w-full bg-[#060c0a] overflow-hidden">
              {!imageErrors[selectedProject.id] ? (
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-emerald-950 via-[#08100d] to-cyan-950 flex items-center justify-center">
                  <span className="font-display text-3xl font-bold text-white">
                    {selectedProject.title}
                  </span>
                </div>
              )}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0a120f] via-transparent to-black/30"
              />
            </div>

            <div className="p-6 sm:p-8">
              <p className={`text-xs font-medium ${accentText(selectedProject.accent)}`}>
                {selectedProject.subtitle}
              </p>
              <h3
                id="project-modal-title"
                className="mt-1 font-display text-2xl sm:text-3xl font-bold text-white"
              >
                {selectedProject.title}
              </h3>

              <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
                {selectedProject.description}
              </p>

              <div className="mt-6">
                <h4 className="font-display text-sm font-semibold text-white">
                  Project Focus
                </h4>
                <ul className="mt-3 space-y-2.5 text-sm text-slate-300">
                  {selectedProject.overview.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0"
                      />
                      <span className="leading-relaxed">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-5 border-t border-white/[0.08]">
                <h4 className="text-xs font-medium text-slate-400">
                  Technology Stack
                </h4>
                <p className="mt-1.5 text-sm font-mono text-cyan-200/90">
                  {selectedProject.techStack.join('  ·  ')}
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-500 text-[#04100b] hover:bg-emerald-400 font-semibold text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
                >
                  <Github className="w-4 h-4" />
                  Open GitHub Repository
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="px-5 py-2.5 rounded-lg border border-white/12 text-slate-300 hover:text-white hover:border-white/25 text-sm font-medium transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
