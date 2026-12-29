import React from 'react';
import { GraduationCap, MapPin, Target, Compass } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="relative py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            About Me
          </h2>
          <p className="mt-2 text-sm text-cyan-300/90 font-medium">
            {PERSONAL_INFO.roleLine}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Introduction & Career Objective */}
          <div className="lg:col-span-7 space-y-6">
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-prose">
              {PERSONAL_INFO.aboutParagraph}
            </p>

            <div className="glass-panel rounded-2xl p-6">
              <div className="flex items-center gap-2.5 text-emerald-400 font-display font-semibold text-lg">
                <Target className="w-5 h-5" />
                <h3>Career Objective</h3>
              </div>
              <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                {PERSONAL_INFO.careerObjective}
              </p>
            </div>

            {/* Clean unboxed typographic lists */}
            <div className="pt-2 space-y-4">
              <div>
                <h4 className="text-sm font-semibold text-white">
                  Areas of Interest
                </h4>
                <p className="mt-1.5 text-sm text-slate-300 leading-relaxed">
                  {PERSONAL_INFO.areasOfInterest.join('  ·  ')}
                </p>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white">
                  Core Foundations
                </h4>
                <p className="mt-1.5 text-sm text-slate-300 leading-relaxed">
                  {PERSONAL_INFO.coreFoundations.join('  ·  ')}
                </p>
              </div>
            </div>
          </div>

          {/* Right: Education Details Card */}
          <div className="lg:col-span-5 space-y-5">
            <div className="glass-panel glass-panel-hover rounded-2xl p-6 sm:p-7">
              <div className="flex items-center gap-2.5 text-cyan-300 font-display font-semibold text-lg">
                <GraduationCap className="w-5 h-5" />
                <h3>Education</h3>
              </div>

              <div className="mt-5 space-y-4">
                <div>
                  <h4 className="font-display text-lg font-semibold text-white">
                    {PERSONAL_INFO.college}
                  </h4>
                  <p className="mt-1 text-sm text-slate-300 leading-relaxed">
                    {PERSONAL_INFO.degree}
                  </p>
                  <p className="mt-2 font-mono text-xs text-emerald-400 tabular-nums">
                    {PERSONAL_INFO.batch}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/[0.08] flex items-start gap-2.5 text-sm text-slate-300">
                  <MapPin className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <span>{PERSONAL_INFO.location}</span>
                </div>
              </div>
            </div>

            <div className="glass-panel rounded-2xl p-6">
              <div className="flex items-center gap-2.5 text-blue-400 font-display font-semibold text-base">
                <Compass className="w-4 h-4" />
                <h3>Soft Skills</h3>
              </div>
              <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                {PERSONAL_INFO.softSkills.join('  ·  ')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
