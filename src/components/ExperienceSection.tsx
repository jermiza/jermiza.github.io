import { experienceList } from '../data/experience';
import { Reveal } from './Reveal';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      tabIndex={-1}
      className="border-t"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24 lg:px-8 lg:py-28">
        <Reveal>
          <div className="mb-14">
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
          </div>

          <div
            className="relative space-y-12 border-l pl-6 sm:pl-10"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            {experienceList.map((item) => (
              <article key={item.id} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2 sm:-left-[45px]"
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
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                    <div>
                      <h3
                        className="text-xl font-semibold tracking-tight"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {item.organization}
                      </h3>
                      <p
                        className="mt-1 text-sm font-medium"
                        style={{ color: 'var(--accent)' }}
                      >
                        {item.role}
                      </p>
                    </div>

                    {(item.period || item.contextLabel) && (
                      <span
                        className="inline-flex w-fit items-center rounded border px-2.5 py-1 font-mono text-xs"
                        style={{
                          borderColor: 'var(--border-subtle)',
                          backgroundColor: 'var(--bg-secondary)',
                          color: 'var(--text-secondary)',
                        }}
                      >
                        {item.period ?? item.contextLabel}
                      </span>
                    )}
                  </div>

                  <p
                    className="mt-4 text-sm leading-relaxed sm:text-base"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {item.summary}
                  </p>

                  <ul className="mt-6 grid grid-cols-1 gap-2.5 md:grid-cols-2 md:gap-x-8">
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

                  {item.technologies && item.technologies.length > 0 && (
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
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
