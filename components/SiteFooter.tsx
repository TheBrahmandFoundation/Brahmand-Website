import Image from 'next/image';
import { SITE_CONFIG } from '@/lib/site-config';

export default function SiteFooter() {
  return (
    <footer className="mt-20 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3.5">
          <Image
            src="/brand/brahmand-logo.svg"
            alt="Brahmand emblem"
            width={28}
            height={28}
            className="h-7 w-7 shrink-0"
          />
          <div>
            <p className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
              {SITE_CONFIG.name} · {SITE_CONFIG.nativeScripts}
            </p>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
              Open-source under Apache-2.0 · {SITE_CONFIG.organization} · Part of the{' '}
              <a
                href={SITE_CONFIG.innvtUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2"
                style={{ color: 'var(--accent-primary)' }}
              >
                {SITE_CONFIG.ecosystem}
              </a>{' '}
              ecosystem.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs" style={{ color: 'var(--text-muted)' }}>
          <span>NSA CNSA 2.0 Security Standard</span>
          <span>Local-First · Zero Mock Data</span>
          <a
            href={SITE_CONFIG.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium underline underline-offset-2"
            style={{ color: 'var(--text-secondary)' }}
          >
            TheBrahmandFoundation/Brahmand
          </a>
        </div>
      </div>
    </footer>
  );
}
