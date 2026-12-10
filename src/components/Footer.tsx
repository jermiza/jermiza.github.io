import { navItems } from '../data/navigation';
import { profile } from '../data/profile';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="border-t"
      style={{
        borderColor: 'var(--border-subtle)',
        backgroundColor: 'var(--bg-primary)',
      }}
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between lg:px-8">
        <div>
          <a
            href="#top"
            className="text-sm font-semibold tracking-[-0.03em]"
            style={{ color: 'var(--text-primary)' }}
          >
            {profile.brand}
          </a>
          <p
            className="mt-1 font-mono text-xs"
            style={{ color: 'var(--text-muted)' }}
          >
            © {year} {profile.name} · {profile.domain}
          </p>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="text-xs transition-colors hover:opacity-80"
              style={{ color: 'var(--text-secondary)' }}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
