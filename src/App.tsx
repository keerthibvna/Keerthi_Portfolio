/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { CertificatesSection } from './components/CertificatesSection';
import { AchievementsSection } from './components/AchievementsSection';
import { ResumeSection } from './components/ResumeSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050807] text-[#edf4f1] flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />
        </div>
        <AboutSection />
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />
        </div>
        <SkillsSection />
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />
        </div>
        <ProjectsSection />
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />
        </div>
        <CertificatesSection />
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />
        </div>
        <AchievementsSection />
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />
        </div>
        <ResumeSection />
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />
        </div>
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
