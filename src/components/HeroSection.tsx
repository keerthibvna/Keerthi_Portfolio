import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Code2,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  GraduationCap,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const HeroSection: React.FC = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [imgError, setImgError] = useState(false);

  // Smooth typing effect cycling through AI & ML roles
  useEffect(() => {
    const roles = PERSONAL_INFO.typingRoles;
    const currentRole = roles[roleIndex];

    const speed = isDeleting ? 38 : 72;
    let pauseTimer: number | undefined;

    const timer = window.setTimeout(() => {
      if (!isDeleting && displayText.length < currentRole.length) {
        setDisplayText(currentRole.slice(0, displayText.length + 1));
      } else if (!isDeleting && displayText.length === currentRole.length) {
        pauseTimer = window.setTimeout(() => setIsDeleting(true), 1500);
      } else if (isDeleting && displayText.length > 0) {
        setDisplayText(currentRole.slice(0, displayText.length - 1));
      } else if (isDeleting && displayText.length === 0) {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }
    }, speed);

    return () => {
      window.clearTimeout(timer);
      if (pauseTimer !== undefined) window.clearTimeout(pauseTimer);
    };
  }, [displayText, isDeleting, roleIndex]);

  const socialLinks = [
    {
      label: 'GitHub',
      href: PERSONAL_INFO.socials.github,
      icon: Github,
      external: true,
    },
    {
      label: 'LinkedIn',
      href: PERSONAL_INFO.socials.linkedin,
      icon: Linkedin,
      external: true,
    },
    {
      label: 'LeetCode',
      href: PERSONAL_INFO.socials.leetcode,
      icon: Code2,
      external: true,
    },
    {
      label: 'Email',
      href: `mailto:${PERSONAL_INFO.email}`,
      icon: Mail,
      external: false,
    },
    {
      label: 'Phone',
      href: `tel:+91${PERSONAL_INFO.phone}`,
      icon: Phone,
      external: false,
    },
  ];

  return (
    <section
      id="home"
      className="relative min-h-[calc(100svh-4rem)] pt-28 pb-20 sm:pt-32 sm:pb-24 flex items-center overflow-hidden bg-subtle-grid"
    >
      {/* Ambient emerald / cyan glow backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 w-[540px] h-[540px] rounded-full bg-emerald-500/12 blur-[120px] animate-ambient-glow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/6 w-[480px] h-[480px] rounded-full bg-cyan-500/10 blur-[120px] animate-ambient-glow"
        style={{ animationDelay: '2.2s' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#050807] to-transparent"
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* LEFT: Circular Profile Portrait with Soft Cyan-Emerald Halo */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-[340px] md:h-[340px] flex items-center justify-center">
              {/* Outer subtle glowing ring */}
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-full bg-gradient-to-tr from-emerald-500/35 via-cyan-400/30 to-blue-500/25 blur-2xl opacity-75 animate-ambient-glow"
              />
              {/* Crisp hairline ring */}
              <div
                aria-hidden="true"
                className="absolute -inset-1.5 rounded-full bg-gradient-to-tr from-emerald-400/70 via-cyan-300/60 to-blue-500/60 p-[1.5px]"
              >
                <div className="w-full h-full rounded-full bg-[#050807]" />
              </div>

              {/* Portrait Circle — carefully framed around head & shoulders */}
              <div className="relative w-full h-full rounded-full overflow-hidden bg-[#0c1411] border border-white/10">
                {!imgError ? (
                  <img
                    src={PERSONAL_INFO.profilePhoto}
                    alt={`${PERSONAL_INFO.name} portrait`}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="absolute max-w-none w-[240%] h-auto -left-[74%] -top-[46%] select-none"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-emerald-950 via-[#0a1310] to-cyan-950">
                    <span className="font-display text-5xl font-bold text-cyan-300">
                      {PERSONAL_INFO.shortMark}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Quiet Social Row underneath portrait on desktop, unified below */}
            <div className="mt-8 flex flex-col items-center gap-3">
              <span className="text-xs font-medium tracking-wider text-slate-400">
                Connect
              </span>
              <div className="flex items-center gap-3">
                {socialLinks.map(({ label, href, icon: Icon, external }) => (
                  <a
                    key={label}
                    href={href}
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noopener noreferrer' : undefined}
                    aria-label={label}
                    title={label}
                    className="w-11 h-11 rounded-full glass-panel flex items-center justify-center text-slate-300 hover:text-cyan-300 hover:border-cyan-400/50 hover:shadow-[0_0_20px_rgba(34,211,238,0.28)] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT: Headline, Typing Role, Lead Copy, Info Grid & CTAs */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <h1 className="font-display font-bold tracking-tight text-white text-[clamp(2.3rem,4.5vw,3.9rem)] leading-[1.12]">
              Hello, I&apos;m{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-cyan-300 to-blue-400">
                {PERSONAL_INFO.name}
              </span>
            </h1>

            {/* Animated Typing Role Line */}
            <div className="mt-4 min-h-[2.25rem] flex items-center justify-center lg:justify-start">
              <p className="font-display text-xl sm:text-2xl font-medium text-cyan-200/95 tracking-tight">
                <span>{displayText || '\u00A0'}</span>
                <span
                  aria-hidden="true"
                  className="inline-block w-[2px] h-6 ml-1 align-middle bg-emerald-400 animate-cursor-blink"
                />
              </p>
            </div>

            <p className="mt-4 max-w-2xl mx-auto lg:mx-0 text-base sm:text-lg text-slate-300 leading-relaxed">
              {PERSONAL_INFO.heroLead}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a
                href={PERSONAL_INFO.resumePdf}
                download={PERSONAL_INFO.resumeFilename}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-lg bg-gradient-to-r from-emerald-500 to-cyan-500 text-[#04100b] font-semibold text-sm hover:from-emerald-400 hover:to-cyan-400 transition-all duration-200 shadow-[0_0_24px_rgba(16,185,129,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 whitespace-nowrap"
              >
                <Download className="w-4 h-4" />
                Download Resume
              </a>

              <a
                href="#projects"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg glass-panel glass-panel-hover text-white font-medium text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 whitespace-nowrap"
              >
                View My Projects
                <ArrowRight className="w-4 h-4 text-cyan-300" />
              </a>
            </div>

            {/* Clean Info Strip (Location, Education, Contact) */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-3.5 text-left">
              <div className="glass-panel rounded-xl px-4 py-3.5">
                <div className="flex items-center gap-2 text-xs text-emerald-400 font-medium">
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                  Location
                </div>
                <p className="mt-1 text-sm text-slate-200 truncate">
                  {PERSONAL_INFO.location}
                </p>
              </div>

              <div className="glass-panel rounded-xl px-4 py-3.5">
                <div className="flex items-center gap-2 text-xs text-cyan-400 font-medium">
                  <GraduationCap className="w-3.5 h-3.5 shrink-0" />
                  College
                </div>
                <p className="mt-1 text-sm text-slate-200 truncate">
                  {PERSONAL_INFO.college}
                </p>
              </div>

              <div className="glass-panel rounded-xl px-4 py-3.5">
                <div className="flex items-center gap-2 text-xs text-blue-400 font-medium">
                  <Mail className="w-3.5 h-3.5 shrink-0" />
                  Contact
                </div>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="mt-1 block text-sm text-slate-200 hover:text-cyan-300 transition-colors truncate"
                >
                  {PERSONAL_INFO.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
