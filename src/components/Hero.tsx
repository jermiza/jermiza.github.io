import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Download } from 'lucide-react';
import { motion } from 'motion/react';
import { profile } from '../data/profile';
import { SocialIcon } from './SocialIcon';

export function Hero() {
  const [imageUnavailable, setImageUnavailable] = useState(false);

  return (
    <section
      id="top"
      tabIndex={-1}
      className="mx-auto max-w-6xl px-6 pb-16 pt-14 sm:pb-20 sm:pt-20 lg:px-8 lg:pb-24 lg:pt-24"
    >
      <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:items-center lg:gap-14">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <span
              className="font-mono text-xs uppercase tracking-[0.14em]"
              style={{ color: 'var(--text-secondary)' }}
            >
              {profile.hero.eyebrow}
            </span>

            {profile.availability.enabled && (
              <span
                className="inline-flex items-center gap-2 rounded-md border px-2.5 py-1 font-mono text-[11px] tracking-wide"
                style={{
                  borderColor: 'var(--border-subtle)',
                  backgroundColor: 'var(--bg-secondary)',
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

          <h1
            className="type-hero font-semibold tracking-tight"
            style={{ color: 'var(--text-primary)' }}
          >
            {profile.hero.heading}
          </h1>

          <div
            className="type-lead mt-6 max-w-2xl space-y-4"
            style={{ color: 'var(--text-secondary)' }}
          >
            {profile.hero.supportingParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href={profile.hero.primaryCta.href}
              className="inline-flex h-11 items-center gap-2 rounded-md px-5 text-sm font-medium transition-opacity hover:opacity-90"
              style={{
                backgroundColor: 'var(--text-primary)',
                color: 'var(--bg-primary)',
              }}
            >
              <span>{profile.hero.primaryCta.label}</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={profile.hero.secondaryCta.href}
              download={profile.hero.secondaryCta.filename}
              className="inline-flex h-11 items-center gap-2 rounded-md border px-5 text-sm font-medium transition-colors hover:opacity-90"
              style={{
                borderColor: 'var(--border-subtle)',
                backgroundColor: 'var(--bg-card)',
                color: 'var(--text-primary)',
              }}
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>{profile.hero.secondaryCta.label}</span>
            </a>
          </div>

          <div
            className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t pt-6"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            {profile.socialLinks.map((link) => {
              const isExternal = link.id !== 'email';
              return (
                <a
                  key={link.id}
                  href={link.href}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noreferrer noopener' : undefined}
                  className="inline-flex items-center gap-2 text-sm transition-colors hover:opacity-80"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  <SocialIcon id={link.id} className="h-4 w-4" />
                  <span>{link.label}</span>
                  {isExternal && (
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                  )}
                </a>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <figure className="mx-auto max-w-sm lg:ml-auto lg:max-w-none">
            <div
              className="relative aspect-[4/5] w-full overflow-hidden rounded-lg border"
              style={{
                borderColor: 'var(--border-subtle)',
                backgroundColor: 'var(--bg-card)',
              }}
            >
              {!imageUnavailable ? (
                <img
                  src={profile.hero.portrait.src}
                  alt={profile.hero.portrait.alt}
                  width={816}
                  height={1020}
                  onError={() => setImageUnavailable(true)}
                  className="h-full w-full object-cover object-center"
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                />
              ) : (
                <div
                  className="flex h-full w-full flex-col justify-between p-7 sm:p-8"
                  style={{ backgroundColor: 'var(--bg-secondary)' }}
                  aria-label={`${profile.name} portrait placeholder`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="font-mono text-[11px] uppercase tracking-[0.16em]"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {profile.domain}
                    </span>
                    <span
                      className="font-mono text-[11px] uppercase tracking-[0.16em]"
                      style={{ color: 'var(--accent)' }}
                    >
                      41.7151° N, 44.8271° E
                    </span>
                  </div>

                  <div className="my-auto flex flex-col items-start">
                    <div
                      className="font-sans text-6xl font-semibold tracking-[-0.04em] sm:text-7xl"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {profile.initials}
                      <span style={{ color: 'var(--accent)' }}>.</span>
                    </div>
                    <p
                      className="mt-4 text-sm font-medium"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {profile.name}
                    </p>
                    <p
                      className="mt-1 text-xs"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {profile.title}
                    </p>
                  </div>

                  <div
                    className="border-t pt-4 font-mono text-[11px]"
                    style={{
                      borderColor: 'var(--border-subtle)',
                      color: 'var(--text-muted)',
                    }}
                  >
                    Portrait path: {profile.hero.portrait.src}
                  </div>
                </div>
              )}
            </div>

            <figcaption
              className="mt-3 font-mono text-xs"
              style={{ color: 'var(--text-secondary)' }}
            >
              {profile.hero.portrait.caption}
            </figcaption>
          </figure>
        </motion.div>
      </div>
    </section>
  );
}
