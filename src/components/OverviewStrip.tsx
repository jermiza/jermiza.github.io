import { profile } from '../data/profile';
import { Reveal } from './Reveal';

export function OverviewStrip() {
  return (
    <section
      aria-label="Professional overview"
      className="border-y"
      style={{
        borderColor: 'var(--border-subtle)',
        backgroundColor: 'var(--bg-secondary)',
      }}
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal>
          <div
            className="grid grid-cols-1 divide-y sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            {profile.overview.map((item, idx) => (
              <div
                key={item.label}
                className="py-6 sm:px-6 lg:py-7 first:sm:pl-0 last:lg:pr-0"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <div
                  className="font-mono text-[11px] uppercase tracking-[0.14em]"
                  style={{ color: 'var(--text-muted)' }}
                >
                  0{idx + 1}
                </div>
                <p
                  className="mt-2 text-sm font-medium leading-snug"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {item.label}
                </p>
                <p
                  className="mt-1 text-xs leading-relaxed"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
