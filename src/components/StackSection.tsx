import { skillCategories, skillTierLegend, type SkillProficiencyTier } from '../data/skills';
import { Reveal } from './Reveal';

function getTierStyles(tier: SkillProficiencyTier) {
  if (tier === 'core') {
    return {
      borderColor: 'var(--border-strong)',
      backgroundColor: 'var(--bg-secondary)',
      color: 'var(--text-primary)',
      borderStyle: 'solid' as const,
      dotColor: 'var(--accent)',
    };
  }
  if (tier === 'applied') {
    return {
      borderColor: 'var(--border-subtle)',
      backgroundColor: 'var(--bg-primary)',
      color: 'var(--text-secondary)',
      borderStyle: 'solid' as const,
      dotColor: 'var(--text-muted)',
    };
  }
  return {
    borderColor: 'var(--border-subtle)',
    backgroundColor: 'transparent',
    color: 'var(--text-secondary)',
    borderStyle: 'dashed' as const,
    dotColor: undefined,
  };
}

export function StackSection() {
  return (
    <section
      id="stack"
      tabIndex={-1}
      className="border-t"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24 lg:px-8 lg:py-28">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p
                className="font-mono text-xs uppercase tracking-[0.14em]"
                style={{ color: 'var(--accent)' }}
              >
                04 / Technical Expertise
              </p>
              <h2
                className="type-section mt-3 font-semibold"
                style={{ color: 'var(--text-primary)' }}
              >
                Tools I build with.
              </h2>
            </div>

            <div
              className="flex flex-wrap gap-x-5 gap-y-2 rounded-lg border px-4 py-3 text-xs"
              style={{
                borderColor: 'var(--border-subtle)',
                backgroundColor: 'var(--bg-card)',
              }}
              aria-label="Skill tier legend"
            >
              {skillTierLegend.map((entry) => {
                const styles = getTierStyles(entry.tier);
                return (
                  <div
                    key={entry.tier}
                    className="flex items-center gap-2"
                    title={entry.description}
                  >
                    <span
                      aria-hidden="true"
                      className="inline-flex h-2.5 w-2.5 rounded-full border"
                      style={{
                        borderColor:
                          entry.tier === 'emerging'
                            ? 'var(--text-muted)'
                            : styles.dotColor ?? 'var(--border-strong)',
                        backgroundColor:
                          entry.tier === 'emerging'
                            ? 'transparent'
                            : styles.dotColor ?? 'transparent',
                        borderStyle: entry.tier === 'emerging' ? 'dashed' : 'solid',
                      }}
                    />
                    <span style={{ color: 'var(--text-secondary)' }}>{entry.label}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {skillCategories.map((category, idx) => {
              const spanFullRow =
                idx === skillCategories.length - 1 && skillCategories.length % 3 === 1;
              return (
                <div
                  key={category.id}
                  className={`flex flex-col justify-between rounded-lg border p-6 ${
                    spanFullRow ? 'md:col-span-2 lg:col-span-3' : ''
                  }`}
                  style={{
                    borderColor: 'var(--border-subtle)',
                    backgroundColor: 'var(--bg-card)',
                  }}
                >
                <div>
                  <h3
                    className="text-base font-semibold tracking-tight"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {category.title}
                  </h3>
                  <p
                    className="mt-1.5 text-xs leading-relaxed"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {category.subtitle}
                  </p>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {category.items.map((skill) => {
                      const style = getTierStyles(skill.tier);
                      return (
                        <li
                          key={skill.name}
                          className="inline-flex items-center gap-1.5 rounded border px-2.5 py-1 text-xs font-medium"
                          style={{
                            borderColor: style.borderColor,
                            backgroundColor: style.backgroundColor,
                            color: style.color,
                            borderStyle: style.borderStyle,
                          }}
                        >
                          {style.dotColor && (
                            <span
                              aria-hidden="true"
                              className="h-1.5 w-1.5 rounded-full"
                              style={{ backgroundColor: style.dotColor }}
                            />
                          )}
                          <span>{skill.name}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
