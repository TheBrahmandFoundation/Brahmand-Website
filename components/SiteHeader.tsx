import Image from 'next/image';
import Link from 'next/link';
import ThemeToggle from '@/components/ThemeToggle';
import { SITE_CONFIG } from '@/lib/site-config';

const NAV_LINKS = [
  { href: '#scales', label: 'Cosmic Scales' },
  { href: '#architecture', label: 'Architecture' },
  { href: '#platforms', label: 'Platforms' },
  { href: '#open-source', label: 'Open Source' },
] as const;

export default function SiteHeader() {
  return (
    <header className="site-nav sticky top-0 z-40">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
        <Link
          href="/"
          className="flex items-center gap-3 no-underline"
          aria-label={`${SITE_CONFIG.name} home`}
        >
          <Image
            src="/brand/brahmand-logo.svg"
            alt="Brahmand Gravitational Lens emblem"
            width={34}
            height={34}
            priority
            className="h-8 w-8 shrink-0"
          />
          <div className="flex flex-col leading-tight">
            <span
              className="text-base font-bold tracking-tight"
              style={{ color: 'var(--text-primary)' }}
            >
              {SITE_CONFIG.name}
            </span>
            <span
              className="font-mono text-[10px] tracking-widest uppercase"
              style={{ color: 'var(--accent-primary)' }}
            >
              1:1 Spatial Omniverse
            </span>
          </div>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium no-underline transition-opacity hover:opacity-80"
              style={{ color: 'var(--text-secondary)' }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <ThemeToggle />
          <a
            href={SITE_CONFIG.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary hidden rounded-full px-4 py-1.5 text-xs no-underline sm:inline-flex"
          >
            GitHub Source
          </a>
        </div>
      </div>
    </header>
  );
}
