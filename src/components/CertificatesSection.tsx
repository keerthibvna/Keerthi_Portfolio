import React, { useEffect, useState } from 'react';
import { Award, Eye, X } from 'lucide-react';
import {
  CERTIFICATES_DATA,
  PERSONAL_INFO,
  type CertificateItem,
} from '../data/portfolioData';

/**
 * Refined dark credential graphic shown until a real certificate scan image is added.
 */
const CertificateVisualFrame: React.FC<{ cert: CertificateItem; large?: boolean }> = ({
  cert,
  large = false,
}) => {
  const accentClasses =
    cert.accent === 'emerald'
      ? {
          gradient: 'from-emerald-500/20 via-[#08120e] to-cyan-500/10',
          border: 'border-emerald-400/25',
          icon: 'text-emerald-400',
          line: 'bg-emerald-400/50',
        }
      : cert.accent === 'cyan'
      ? {
          gradient: 'from-cyan-500/20 via-[#081012] to-blue-500/10',
          border: 'border-cyan-400/25',
          icon: 'text-cyan-300',
          line: 'bg-cyan-400/50',
        }
      : {
          gradient: 'from-blue-500/20 via-[#080d14] to-emerald-500/10',
          border: 'border-blue-400/25',
          icon: 'text-blue-400',
          line: 'bg-blue-400/50',
        };

  if (cert.imagePath) {
    return (
      <img
        src={cert.imagePath}
        alt={cert.title}
        referrerPolicy="no-referrer"
        className="w-full h-full object-cover"
      />
    );
  }

  return (
    <div
      className={`relative w-full h-full bg-gradient-to-br ${accentClasses.gradient} flex flex-col items-center justify-center text-center ${
        large ? 'p-8 sm:p-12' : 'p-5'
      }`}
    >
      {/* Decorative inner certificate frame */}
      <div
        className={`w-full h-full rounded-xl border ${accentClasses.border} flex flex-col items-center justify-center px-4 py-5 bg-[#050807]/45`}
      >
        <Award className={`${accentClasses.icon} ${large ? 'w-12 h-12' : 'w-8 h-8'}`} />
        <p
          className={`mt-3 font-mono text-[10px] sm:text-xs tracking-wider text-slate-400`}
        >
          {cert.category}
        </p>
        <h4
          className={`mt-1.5 font-display font-semibold text-white leading-snug ${
            large ? 'text-xl sm:text-2xl max-w-md' : 'text-sm line-clamp-2'
          }`}
        >
          {cert.title}
        </h4>
        <div className={`mt-3 h-[2px] w-12 rounded-full ${accentClasses.line}`} />
        <p className={`mt-3 text-slate-300 ${large ? 'text-sm' : 'text-[11px]'}`}>
          Presented to {PERSONAL_INFO.name}
        </p>
        <p className="mt-1 text-[10px] text-slate-500">
          Certificate scan placeholder
        </p>
      </div>
    </div>
  );
};

export const CertificatesSection: React.FC = () => {
  const [activeCert, setActiveCert] = useState<CertificateItem | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveCert(null);
    };
    if (activeCert) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [activeCert]);

  return (
    <section id="certificates" className="relative py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Certificates
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-300">
            Hackathon credentials and technical course completions. Click any card to preview in a larger view.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CERTIFICATES_DATA.map((cert) => (
            <article
              key={cert.id}
              className="group glass-panel glass-panel-hover rounded-2xl overflow-hidden flex flex-col"
            >
              <button
                type="button"
                onClick={() => setActiveCert(cert)}
                aria-label={`View ${cert.title} in larger format`}
                className="relative aspect-[16/10] w-full overflow-hidden text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <div className="w-full h-full transition-transform duration-300 group-hover:scale-[1.03]">
                  <CertificateVisualFrame cert={cert} />
                </div>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/35 transition-colors flex items-center justify-center">
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#07110d]/90 border border-cyan-400/40 text-xs font-medium text-cyan-200">
                    <Eye className="w-3.5 h-3.5" />
                    Preview
                  </span>
                </div>
              </button>

              <div className="p-5 flex flex-col flex-1">
                <h3 className="font-display text-lg font-semibold text-white leading-snug">
                  {cert.title}
                </h3>
                <p className="mt-1.5 text-xs text-slate-400 flex-1">
                  {cert.issuer}
                </p>

                <button
                  type="button"
                  onClick={() => setActiveCert(cert)}
                  className="mt-5 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-white/10 text-sm font-medium text-slate-200 hover:text-cyan-300 hover:border-cyan-400/40 hover:bg-cyan-500/5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <Eye className="w-4 h-4" />
                  View Certificate
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Fullscreen Certificate Lightbox */}
      {activeCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-modal-title"
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md"
          onClick={() => setActiveCert(null)}
        >
          <div
            className="relative w-full max-w-3xl rounded-2xl bg-[#0a120f] border border-white/12 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveCert(null)}
              aria-label="Close certificate preview"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/65 border border-white/15 text-slate-200 hover:text-white hover:border-cyan-400/50 flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="aspect-[16/10] w-full bg-[#060c0a]">
              <CertificateVisualFrame cert={activeCert} large />
            </div>

            <div className="p-6 border-t border-white/[0.08]">
              <h3
                id="certificate-modal-title"
                className="font-display text-xl sm:text-2xl font-bold text-white"
              >
                {activeCert.title}
              </h3>
              <p className="mt-1 text-sm text-cyan-300/90">{activeCert.issuer}</p>
              <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                {activeCert.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
