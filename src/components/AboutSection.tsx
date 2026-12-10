import { Check, GraduationCap } from 'lucide-react';
import { profile } from '../data/profile';
import { Reveal } from './Reveal';

export function AboutSection() {
  return (
    <section
      id="about"
      tabIndex={-1}
      className="mx-auto max-w-6xl px-6 py-20 sm:py-24 lg:px-8 lg:py-28"
    >
      <Reveal>
        <div className="mb-12">
          <p
            className="font-mono text-xs uppercase tracking-[0.14em]"
            style={{ color: 'var(--accent)' }}
          >
            01 / About
          </p>
          <h2
            className="type-section mt-3 font-semibold"
            style={{ color: 'var(--text-primary)' }}
          >
            {profile.about.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="space-y-5 lg:col-span-7">
            {profile.about.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="text-base leading-relaxed"
                style={{ color: 'var(--text-secondary)' }}
              >
                {paragraph}
              </p>
            ))}

            <div
              className="mt-8 rounded-lg border p-5"
              style={{
                borderColor: 'var(--border-subtle)',
                backgroundColor: 'var(--bg-card)',
              }}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <span
                    className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border"
                    style={{
                      borderColor: 'var(--accent-border)',
                      backgroundColor: 'var(--accent-soft)',
                      color: 'var(--accent)',
                    }}
                  >
                    <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p
                      className="font-mono text-[11px] uppercase tracking-[0.12em]"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      Education
                    </p>
                    <h3
                      className="mt-1 text-sm font-semibold"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {profile.about.education.institution}
                    </h3>
                    <p
                      className="mt-0.5 text-sm"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {profile.about.education.degree} · {profile.about.education.location}
                    </p>
                  </div>
                </div>
                <span
                  className="rounded border px-2.5 py-1 font-mono text-xs"
                  style={{
                    borderColor: 'var(--border-subtle)',
                    backgroundColor: 'var(--bg-secondary)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  {profile.about.education.period}
                </span>
              </div>
            </div>

            <dl
              className="grid grid-cols-1 gap-4 rounded-lg border p-5 sm:grid-cols-3"
              style={{
                borderColor: 'var(--border-subtle)',
                backgroundColor: 'var(--bg-card)',
              }}
            >
              {profile.about.languages.map((item) => (
                <div key={item.language}>
                  <dt
                    className="font-mono text-[11px] uppercase tracking-[0.12em]"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {item.language}
                  </dt>
                  <dd
                    className="mt-1 text-sm font-medium"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {item.level}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-5">
            <div
              className="rounded-lg border p-6 sm:p-7"
              style={{
                borderColor: 'var(--border-subtle)',
                backgroundColor: 'var(--bg-card)',
              }}
            >
              <h3
                className="text-base font-semibold tracking-tight"
                style={{ color: 'var(--text-primary)' }}
              >
                {profile.about.subsectionTitle}
              </h3>

              <ul className="mt-5 space-y-3.5">
                {profile.about.capabilities.map((capability) => (
                  <li key={capability} className="flex items-start gap-3">
                    <span
                      className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded border"
                      style={{
                        borderColor: 'var(--accent-border)',
                        backgroundColor: 'var(--accent-soft)',
                        color: 'var(--accent)',
                      }}
                    >
                      <Check className="h-3 w-3" aria-hidden="true" />
                    </span>
                    <span
                      className="text-sm leading-snug"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {capability}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
