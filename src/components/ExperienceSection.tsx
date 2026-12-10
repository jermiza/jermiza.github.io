import { useMemo, useState } from 'react';
import { Globe2, MapPin } from 'lucide-react';
import { experienceList, type ExperienceTrack } from '../data/experience';
import { Reveal } from './Reveal';

type TrackFilter = 'all' | ExperienceTrack;

export function ExperienceSection() {
  const [activeTrack, setActiveTrack] = useState<TrackFilter>('all');

  const counts = useMemo(() => {
    return {
      all: experienceList.length,
      core: experienceList.filter((item) => item.track === 'core').length,
      remote: experienceList.filter((item) => item.track === 'remote').length,
    };
  }, []);

  const visibleExperience = useMemo(() => {
    if (activeTrack === 'all') return experienceList;
    return experienceList.filter((item) => item.track === activeTrack);
  }, [activeTrack]);

  const filterButtons: { id: TrackFilter; label: string; count: number }[] = [
    { id: 'all', label: 'All Roles', count: counts.all },
    { id: 'core', label: 'Core & Freelance', count: counts.core },
    { id: 'remote', label: 'International Remote', count: counts.remote },
  ];

  return (
    <section
      id="experience"
      tabIndex={-1}
      className="border-t"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24 lg:px-8 lg:py-28">
        <Reveal>
          <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p
                className="font-mono text-xs uppercase tracking-[0.14em]"
                style={{ color: 'var(--accent)' }}
              >
                02 / Experience
              </p>
              <h2
                className="type-section mt-3 font-semibold"
                style={{ color: 'var(--text-primary)' }}
              >
                Professional career.
              </h2>
              <p
                className="mt-3 max-w-2xl text-sm leading-relaxed"
                style={{ color: 'var(--text-secondary)' }}
              >
                Ordered from most recent to earliest, including concurrent international remote
                engagements alongside local and independent work.
              </p>
            </div>

            <div
              className="flex flex-wrap items-center gap-2"
              role="group"
              aria-label="Filter experience by engagement track"
            >
              {filterButtons.map((btn) => {
                const isSelected = activeTrack === btn.id;
                return (
                  <button
                    key={btn.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setActiveTrack(btn.id)}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-md border px-3 py-2 text-xs font-medium transition-colors"
                    style={{
                      borderColor: isSelected ? 'var(--accent-border)' : 'var(--border-subtle)',
                      backgroundColor: isSelected ? 'var(--accent-soft)' : 'var(--bg-card)',
                      color: isSelected ? 'var(--text-primary)' : 'var(--text-secondary)',
                    }}
                  >
                    <span>{btn.label}</span>
                    <span
                      className="font-mono text-[11px]"
                      style={{
                        color: isSelected ? 'var(--accent)' : 'var(--text-muted)',
                      }}
                    >
                      {btn.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div
            className="relative space-y-8 border-l pl-6 sm:pl-10"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            {visibleExperience.map((item) => {
              const isRemote = item.track === 'remote';
              return (
                <article key={item.id} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[29px] top-6 h-2.5 w-2.5 rounded-full border-2 sm:-left-[45px]"
                    style={{
                      borderColor: 'var(--accent)',
                      backgroundColor: 'var(--bg-primary)',
                    }}
                  />

                  <div
                    className="rounded-lg border p-6 sm:p-8"
                    style={{
                      borderColor: 'var(--border-subtle)',
                      backgroundColor: 'var(--bg-card)',
                    }}
                  >
                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3
                            className="text-xl font-semibold tracking-tight"
                            style={{ color: 'var(--text-primary)' }}
                          >
                            {item.organization}
                          </h3>
                          <span
                            className="inline-flex items-center gap-1 rounded border px-2 py-0.5 font-mono text-[11px]"
                            style={{
                              borderColor: isRemote
                                ? 'var(--accent-border)'
                                : 'var(--border-subtle)',
                              backgroundColor: isRemote
                                ? 'var(--accent-soft)'
                                : 'var(--bg-secondary)',
                              color: isRemote ? 'var(--accent)' : 'var(--text-secondary)',
                            }}
                          >
                            {isRemote && <Globe2 className="h-3 w-3" aria-hidden="true" />}
                            <span>{item.trackLabel}</span>
                          </span>
                        </div>

                        <p
                          className="mt-1.5 text-sm font-medium"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          {item.role}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 sm:flex-col sm:items-end">
                        <span
                          className="inline-flex w-fit items-center rounded border px-2.5 py-1 font-mono text-xs"
                          style={{
                            borderColor: 'var(--border-subtle)',
                            backgroundColor: 'var(--bg-secondary)',
                            color: 'var(--text-primary)',
                          }}
                        >
                          {item.period}
                        </span>
                        <span
                          className="inline-flex items-center gap-1 font-mono text-[11px]"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          <MapPin className="h-3 w-3" aria-hidden="true" />
                          <span>{item.location}</span>
                        </span>
                      </div>
                    </div>

                    <p
                      className="mt-4 text-sm leading-relaxed sm:text-base"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {item.summary}
                    </p>

                    {item.projects && item.projects.length > 0 && (
                      <div className="mt-4 flex flex-wrap items-center gap-2">
                        <span
                          className="font-mono text-[11px] uppercase tracking-wider"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          Projects:
                        </span>
                        {item.projects.map((proj) => (
                          <span
                            key={proj}
                            className="rounded border px-2 py-0.5 text-xs font-medium"
                            style={{
                              borderColor: 'var(--border-subtle)',
                              backgroundColor: 'var(--bg-secondary)',
                              color: 'var(--text-primary)',
                            }}
                          >
                            {proj}
                          </span>
                        ))}
                      </div>
                    )}

                    <ul className="mt-5 grid grid-cols-1 gap-2.5 md:grid-cols-2 md:gap-x-8">
                      {item.responsibilities.map((entry) => (
                        <li
                          key={entry}
                          className="flex items-start gap-2.5 text-sm leading-relaxed"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1 w-1 shrink-0 rounded-full"
                            style={{ backgroundColor: 'var(--text-muted)' }}
                          />
                          <span>{entry}</span>
                        </li>
                      ))}
                    </ul>

                    {item.technologies.length > 0 && (
                      <div
                        className="mt-6 flex flex-wrap gap-2 border-t pt-5"
                        style={{ borderColor: 'var(--border-subtle)' }}
                      >
                        {item.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded border px-2.5 py-1 font-mono text-xs"
                            style={{
                              borderColor: 'var(--border-subtle)',
                              backgroundColor: 'var(--bg-secondary)',
                              color: 'var(--text-secondary)',
                            }}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
