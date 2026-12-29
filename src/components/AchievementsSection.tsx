import React, { useState } from 'react';
import { Cloud, Code2, Laptop, Users } from 'lucide-react';
import { EVENTS_DATA, type EventItem } from '../data/portfolioData';

export const AchievementsSection: React.FC = () => {
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});

  const getEventIcon = (id: string) => {
    switch (id) {
      case 'aws-workshop':
        return Cloud;
      case 'hack4hyd':
        return Code2;
      case 'sih-event':
        return Users;
      default:
        return Laptop;
    }
  };

  const getAccentColor = (accent: EventItem['accent']) => {
    switch (accent) {
      case 'emerald':
        return 'text-emerald-400';
      case 'cyan':
        return 'text-cyan-300';
      case 'blue':
        return 'text-blue-400';
    }
  };

  const featuredEvents = EVENTS_DATA.filter((e) => e.image);
  const additionalHackathons = EVENTS_DATA.filter((e) => !e.image);

  return (
    <section id="achievements" className="relative py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Achievements &amp; Events
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-300">
            Hands-on technical workshops and hackathon participation.
          </p>
        </div>

        {/* Featured Workshop & Hackathon Cards with Generated Visuals */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {featuredEvents.map((event) => {
            const Icon = getEventIcon(event.id);
            return (
              <article
                key={event.id}
                className="group glass-panel glass-panel-hover rounded-2xl overflow-hidden flex flex-col"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#08100d]">
                  {event.image && !imageErrors[event.id] ? (
                    <img
                      src={event.image}
                      alt={event.title}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setImageErrors((prev) => ({ ...prev, [event.id]: true }))
                      }
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-emerald-950/70 via-[#08100d] to-cyan-950/70 flex items-center justify-center">
                      <Icon className="w-12 h-12 text-cyan-300/60" />
                    </div>
                  )}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0b110f] via-[#0b110f]/30 to-transparent"
                  />
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center gap-2">
                    <Icon className={`w-4 h-4 ${getAccentColor(event.accent)}`} />
                    <span className={`text-xs font-medium ${getAccentColor(event.accent)}`}>
                      {event.type}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-bold text-white">
                    {event.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base text-slate-300 leading-relaxed">
                    {event.summary}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Additional Hackathon Participation Cards */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          {additionalHackathons.map((event) => {
            const Icon = getEventIcon(event.id);
            return (
              <article
                key={event.id}
                className="glass-panel glass-panel-hover rounded-2xl p-6 flex items-start gap-4"
              >
                <div className="w-11 h-11 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center shrink-0">
                  <Icon className={`w-5 h-5 ${getAccentColor(event.accent)}`} />
                </div>
                <div>
                  <p className={`text-xs font-medium ${getAccentColor(event.accent)}`}>
                    {event.type}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold text-white">
                    {event.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                    {event.summary}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
