import React, { useEffect, useState } from 'react';
import { Download, Eye, FileText, X } from 'lucide-react';
import {
  CERTIFICATES_DATA,
  EVENTS_DATA,
  PERSONAL_INFO,
  PROJECTS_DATA,
  SKILLS_DATA,
} from '../data/portfolioData';

export const ResumeSection: React.FC = () => {
  const [previewOpen, setPreviewOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewOpen(false);
    };
    if (previewOpen) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [previewOpen]);

  const groupedSkills = [
    {
      label: 'Programming',
      items: SKILLS_DATA.filter((s) => s.category === 'Programming').map((s) => s.name),
    },
    {
      label: 'AI & ML',
      items: SKILLS_DATA.filter((s) => s.category === 'AI & ML').map((s) => s.name),
    },
    {
      label: 'Web Development',
      items: SKILLS_DATA.filter((s) => s.category === 'Web Development').map((s) => s.name),
    },
    {
      label: 'Database',
      items: ['MySQL', 'SQL (Basics)'],
    },
    {
      label: 'Tools & Core',
      items: ['Git', 'GitHub', 'VS Code', 'AWS', 'Jupyter Notebook'],
    },
  ];

  return (
    <section id="resume" className="relative py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Resume
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-300">
              A concise overview of my academic background, technical skills, projects, and participation.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setPreviewOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg glass-panel glass-panel-hover text-sm font-medium text-slate-200 hover:text-cyan-300 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <Eye className="w-4 h-4" />
              Preview PDF
            </button>

            <a
              href={PERSONAL_INFO.resumePdf}
              download={PERSONAL_INFO.resumeFilename}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-gradient-to-r from-emerald-500 to-cyan-500 text-[#04100b] font-semibold text-sm hover:from-emerald-400 hover:to-cyan-400 transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
            >
              <Download className="w-4 h-4" />
              Download Resume
            </a>
          </div>
        </div>

        {/* Structured Resume Sheet */}
        <div className="mt-10 glass-panel rounded-2xl p-6 sm:p-10 space-y-8">
          {/* Header Row */}
          <div className="pb-6 border-b border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                {PERSONAL_INFO.name}
              </h3>
              <p className="mt-1 text-sm text-cyan-300">
                {PERSONAL_INFO.roleLine}
              </p>
            </div>
            <div className="text-sm text-slate-300 sm:text-right space-y-0.5">
              <p>{PERSONAL_INFO.location}</p>
              <p>{PERSONAL_INFO.email}</p>
              <p className="font-mono text-xs tabular-nums text-slate-400">
                +91 {PERSONAL_INFO.phone}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
            {/* Left Column */}
            <div className="lg:col-span-7 space-y-8">
              {/* Profile */}
              <div>
                <h4 className="font-display text-lg font-semibold text-emerald-400">
                  Professional Profile
                </h4>
                <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                  {PERSONAL_INFO.careerObjective}
                </p>
              </div>

              {/* Projects */}
              <div>
                <h4 className="font-display text-lg font-semibold text-emerald-400">
                  Projects
                </h4>
                <div className="mt-3 space-y-4">
                  {PROJECTS_DATA.map((project) => (
                    <div
                      key={project.id}
                      className="pb-4 border-b border-white/[0.06] last:border-b-0 last:pb-0"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h5 className="font-display text-base font-semibold text-white">
                          {project.title}
                        </h5>
                        <span className="text-xs text-slate-400">
                          {project.subtitle}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm text-slate-300 leading-relaxed">
                        {project.description}
                      </p>
                      <p className="mt-1.5 font-mono text-xs text-cyan-300/80">
                        {project.techStack.join(' · ')}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="lg:col-span-5 space-y-8">
              {/* Education */}
              <div>
                <h4 className="font-display text-lg font-semibold text-cyan-300">
                  Education
                </h4>
                <div className="mt-2.5">
                  <h5 className="font-display text-base font-semibold text-white">
                    {PERSONAL_INFO.college}
                  </h5>
                  <p className="text-sm text-slate-300 mt-0.5">
                    {PERSONAL_INFO.degree}
                  </p>
                  <p className="font-mono text-xs text-slate-400 mt-1 tabular-nums">
                    {PERSONAL_INFO.batch}
                  </p>
                </div>
              </div>

              {/* Technical Skills */}
              <div>
                <h4 className="font-display text-lg font-semibold text-cyan-300">
                  Technical Skills
                </h4>
                <div className="mt-3 space-y-2.5 text-sm">
                  {groupedSkills.map((group) => (
                    <p key={group.label} className="text-slate-300 leading-relaxed">
                      <span className="font-semibold text-white">
                        {group.label}:{' '}
                      </span>
                      {group.items.join(', ')}
                    </p>
                  ))}
                </div>
              </div>

              {/* Certificates */}
              <div>
                <h4 className="font-display text-lg font-semibold text-cyan-300">
                  Certificates
                </h4>
                <ul className="mt-2.5 space-y-1.5 text-sm text-slate-300">
                  {CERTIFICATES_DATA.map((cert) => (
                    <li key={cert.id} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-2 w-1 h-1 rounded-full bg-emerald-400 shrink-0"
                      />
                      <span>{cert.title}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Workshops & Participation */}
              <div>
                <h4 className="font-display text-lg font-semibold text-cyan-300">
                  Workshops &amp; Participation
                </h4>
                <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                  {EVENTS_DATA.map((e) => e.title).join('  ·  ')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Embedded PDF Preview Modal */}
      {previewOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md"
          onClick={() => setPreviewOpen(false)}
        >
          <div
            className="relative w-full max-w-4xl h-[86vh] rounded-2xl bg-[#0a120f] border border-white/12 flex flex-col overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 border-b border-white/[0.08] flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5 text-white font-display font-semibold">
                <FileText className="w-4 h-4 text-emerald-400" />
                <span id="resume-modal-title">{PERSONAL_INFO.resumeFilename}</span>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={PERSONAL_INFO.resumePdf}
                  download={PERSONAL_INFO.resumeFilename}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500 text-[#04100b] text-xs font-semibold hover:bg-emerald-400 transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download
                </a>
                <button
                  type="button"
                  onClick={() => setPreviewOpen(false)}
                  aria-label="Close resume preview"
                  className="w-9 h-9 rounded-lg border border-white/12 text-slate-300 hover:text-white flex items-center justify-center transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <iframe
              src={PERSONAL_INFO.resumePdf}
              title="Keerthi Bhavana Resume PDF"
              className="w-full flex-1 bg-white"
            />
          </div>
        </div>
      )}
    </section>
  );
};
