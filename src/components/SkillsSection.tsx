import React, { useState } from 'react';
import {
  SKILL_CATEGORIES,
  SKILLS_DATA,
  type SkillItem,
} from '../data/portfolioData';
import { TechBrandIcon } from './TechBrandIcon';

type CategoryFilter = (typeof SKILL_CATEGORIES)[number];

export const SkillsSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All');
  const [focusedSkill, setFocusedSkill] = useState<SkillItem>(SKILLS_DATA[0]);

  const filteredSkills =
    activeCategory === 'All'
      ? SKILLS_DATA
      : SKILLS_DATA.filter((skill) => skill.category === activeCategory);

  return (
    <section id="skills" className="relative py-20 sm:py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Technical Skills
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-300">
              Explore the languages, AI concepts, web technologies, and tools I work with.
            </p>
          </div>

          {/* Interactive Category Filter Buttons */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap items-center gap-1.5"
          >
            {SKILL_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                    isSelected
                      ? 'bg-emerald-500 text-[#04100b] font-semibold'
                      : 'text-slate-300 hover:text-white bg-white/[0.04] hover:bg-white/[0.08]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Floating Technology Icons Constellation */}
        <div className="mt-10 relative rounded-3xl glass-panel overflow-hidden border border-white/[0.08]">
          {/* Subtle inner glow aura */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_35%,rgba(16,185,129,0.12),transparent_55%),radial-gradient(circle_at_75%_60%,rgba(34,211,238,0.12),transparent_55%)]"
          />

          <div className="relative h-[340px] sm:h-[400px] w-full hidden md:block">
            {SKILLS_DATA.map((skill) => {
              const isHighlighted =
                activeCategory === 'All' || skill.category === activeCategory;
              const isFocused = focusedSkill.id === skill.id;

              return (
                <button
                  key={skill.id}
                  type="button"
                  onMouseEnter={() => setFocusedSkill(skill)}
                  onFocus={() => setFocusedSkill(skill)}
                  onClick={() => {
                    setFocusedSkill(skill);
                    setActiveCategory(skill.category);
                  }}
                  style={{
                    left: `${skill.floatPosition.x}%`,
                    top: `${skill.floatPosition.y}%`,
                    animationDelay: skill.floatDelay,
                    boxShadow: isFocused
                      ? `0 0 28px ${skill.accentColor}55, inset 0 0 12px ${skill.accentColor}22`
                      : '0 8px 24px rgba(0, 0, 0, 0.35)',
                    borderColor: isFocused
                      ? `${skill.accentColor}aa`
                      : 'rgba(255,255,255,0.1)',
                  }}
                  className={`-translate-x-1/2 -translate-y-1/2 absolute group flex flex-col items-center justify-center rounded-full border bg-[#07100d]/90 backdrop-blur-md transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                    skill.floatClass
                  } ${
                    isFocused
                      ? 'w-[92px] h-[92px] z-20 scale-110'
                      : 'w-[76px] h-[76px] z-10 hover:scale-110 hover:z-20'
                  } ${isHighlighted ? 'opacity-100' : 'opacity-30'}`}
                  aria-label={`${skill.name} — ${skill.category}`}
                >
                  <span
                    style={{ color: skill.accentColor }}
                    className="transition-transform duration-200 group-hover:scale-110"
                  >
                    <TechBrandIcon iconKey={skill.iconKey} className="w-6 h-6" />
                  </span>
                  <span className="mt-1 text-[10px] font-medium text-slate-200 max-w-[66px] truncate leading-none">
                    {skill.name === 'Artificial Intelligence'
                      ? 'AI'
                      : skill.name === 'Machine Learning'
                      ? 'ML'
                      : skill.name === 'Generative AI'
                      ? 'GenAI'
                      : skill.name === 'Agentic AI'
                      ? 'Agentic'
                      : skill.name === 'JavaScript'
                      ? 'JS'
                      : skill.name}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Node Detail Readout Bar */}
          <div className="relative px-5 sm:px-7 py-4 border-t border-white/[0.07] bg-[#060c0a]/85 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-3">
              <span
                style={{ color: focusedSkill.accentColor }}
                className="w-9 h-9 rounded-full bg-white/[0.04] border border-white/10 flex items-center justify-center shrink-0"
              >
                <TechBrandIcon iconKey={focusedSkill.iconKey} className="w-4 h-4" />
              </span>
              <div>
                <p className="font-display font-semibold text-white text-base leading-tight">
                  {focusedSkill.name}{' '}
                  <span className="text-xs font-sans font-normal text-slate-400">
                    · {focusedSkill.category}
                  </span>
                </p>
                <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
                  {focusedSkill.note}
                </p>
              </div>
            </div>
            <p className="text-xs text-slate-400 hidden md:block">
              Hover or click any floating icon to highlight
            </p>
          </div>
        </div>

        {/* Clean Categorized Skills Grid (No Fake Percentages) */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredSkills.map((skill) => (
            <button
              key={skill.id}
              type="button"
              onClick={() => setFocusedSkill(skill)}
              className={`text-left glass-panel glass-panel-hover rounded-xl p-4 flex items-start gap-3.5 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                focusedSkill.id === skill.id
                  ? 'border-cyan-400/45 bg-[#0f1a16]/90'
                  : ''
              }`}
            >
              <div
                style={{ color: skill.accentColor }}
                className="w-10 h-10 rounded-lg bg-white/[0.04] border border-white/[0.08] flex items-center justify-center shrink-0"
              >
                <TechBrandIcon iconKey={skill.iconKey} className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <h3 className="font-display font-semibold text-white text-base leading-snug truncate">
                  {skill.name}
                </h3>
                <p className="text-xs text-cyan-300/80 mt-0.5">{skill.category}</p>
                <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                  {skill.note}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
