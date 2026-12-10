import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Download, MapPin } from 'lucide-react';
import { profile } from '../data/profile';
import { Reveal } from './Reveal';
import { SocialIcon } from './SocialIcon';

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback: focus mailto link if clipboard is unavailable.
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section
      id="contact"
      tabIndex={-1}
      className="border-t"
      style={{
        borderColor: 'var(--border-subtle)',
        backgroundColor: 'var(--bg-secondary)',
      }}
    >
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24 lg:px-8 lg:py-28">
        <Reveal>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p
                className="font-mono text-xs uppercase tracking-[0.14em]"
                style={{ color: 'var(--accent)' }}
              >
                05 / Contact
              </p>
              <h2
                className="type-section mt-3 font-semibold"
                style={{ color: 'var(--text-primary)' }}
              >
                Let&apos;s build something reliable.
              </h2>
              <p
                className="mt-4 max-w-xl text-base leading-relaxed"
                style={{ color: 'var(--text-secondary)' }}
              >
                Available for full-time engineering roles, international remote teams, and select
                product-focused freelance collaborations.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-4 text-sm">
                <span
                  className="inline-flex items-center gap-2"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  {profile.location}
                </span>

                {profile.availability.enabled && (
                  <span
                    className="inline-flex items-center gap-2 rounded border px-2.5 py-1 font-mono text-xs"
                    style={{
                      borderColor: 'var(--border-subtle)',
                      backgroundColor: 'var(--bg-card)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: 'var(--accent)' }}
                    />
                    {profile.availability.label}
                  </span>
                )}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div
                className="rounded-lg border p-6"
                style={{
                  borderColor: 'var(--border-subtle)',
                  backgroundColor: 'var(--bg-card)',
                }}
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p
                      className="font-mono text-[11px] uppercase tracking-[0.12em]"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      Direct Email
                    </p>
                    <a
                      href={`mailto:${profile.email}`}
                      className="mt-1 block text-base font-medium transition-opacity hover:opacity-80"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {profile.email}
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-md border px-3 text-xs font-medium transition-colors"
                    style={{
                      borderColor: 'var(--border-subtle)',
                      backgroundColor: 'var(--bg-secondary)',
                      color: 'var(--text-primary)',
                    }}
                    aria-label="Copy email address"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div
                  className="mt-5 flex flex-wrap items-center gap-2.5 border-t pt-5"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  {profile.socialLinks
                    .filter((link) => link.id !== 'email')
                    .map((link) => (
                      <a
                        key={link.id}
                        href={link.href}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex h-9 items-center gap-2 rounded-md border px-3 text-xs font-medium transition-colors hover:opacity-85"
                        style={{
                          borderColor: 'var(--border-subtle)',
                          backgroundColor: 'var(--bg-secondary)',
                          color: 'var(--text-primary)',
                        }}
                      >
                        <SocialIcon id={link.id} className="h-3.5 w-3.5" />
                        <span>{link.label}</span>
                        <ArrowUpRight className="h-3 w-3 opacity-60" aria-hidden="true" />
                      </a>
                    ))}

                  <a
                    href={profile.hero.secondaryCta.href}
                    download={profile.hero.secondaryCta.filename}
                    className="inline-flex h-9 items-center gap-2 rounded-md px-3.5 text-xs font-medium transition-opacity hover:opacity-90"
                    style={{
                      backgroundColor: 'var(--text-primary)',
                      color: 'var(--bg-primary)',
                    }}
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Download CV</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
