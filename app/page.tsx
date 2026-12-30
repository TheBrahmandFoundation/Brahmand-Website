import Image from 'next/image';
import ScaleShowcase from '@/components/ScaleShowcase';
import {
  ARCHITECTURE_PILLARS,
  PLATFORM_MATRIX,
  SITE_CONFIG,
  VERIFIED_METRICS,
} from '@/lib/site-config';

export default function HomePage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pb-12 sm:px-8">
      {/* Hero Section */}
      <section className="pt-14 pb-16 sm:pt-20 sm:pb-20">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="accent-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1 font-mono text-xs font-semibold">
              <span>PURE RUST · WGPU / METAL · ZERO MOCK DATA</span>
            </div>

            <h1
              className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]"
              style={{ color: 'var(--text-primary)' }}
            >
              One continuous, real-physics universe at{' '}
              <span style={{ color: 'var(--accent-primary)' }}>1:1 true scale</span>.
            </h1>

            <p
              className="mt-5 max-w-2xl text-lg leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
            >
              <strong>{SITE_CONFIG.name}</strong> ({SITE_CONFIG.nativeScripts}) is an open-source
              AR/VR and 2D spatial omniverse engine built in Pure Rust. From real-time Earth
              rotation and JPL DE440 planetary mechanics to 3D ESA Gaia stars and Cosmicflows
              galaxies, every frame is computed from verified scientific datasets — never cartoons
              or approximations.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#scales"
                className="btn-primary inline-flex items-center rounded-full px-6 py-3 text-sm no-underline"
              >
                Explore the 5 Cosmic Scales
              </a>
              <a
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary inline-flex items-center rounded-full px-6 py-3 text-sm no-underline"
              >
                View Open-Source Repository
              </a>
            </div>

            <p className="mt-4 text-xs" style={{ color: 'var(--text-muted)' }}>
              Native desktop, mobile, and spatial XR application — showcase website only (the 1:1
              GPU physics engine runs natively on your hardware, never compromised inside a browser
              tab).
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="glass-card relative overflow-hidden rounded-3xl p-8 text-center">
              <div className="mx-auto flex h-44 w-44 items-center justify-center">
                <Image
                  src="/brand/brahmand-white.png"
                  alt="Brahmand Gravitational Lens emblem in light-on-dark colorway"
                  width={176}
                  height={176}
                  priority
                  className="logo-dark-only h-40 w-40 object-contain"
                />
                <Image
                  src="/brand/brahmand-black.png"
                  alt="Brahmand Gravitational Lens emblem in dark-on-light colorway"
                  width={176}
                  height={176}
                  priority
                  className="logo-light-only h-40 w-40 object-contain"
                />
              </div>

              <p
                className="mt-5 font-mono text-xs font-semibold tracking-widest uppercase"
                style={{ color: 'var(--accent-primary)' }}
              >
                The Gravitational Lens
              </p>
              <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                Real-time IAU 2006/2000A Earth rotation, live local day/night alignment, Einstein
                1PN General Relativity, and continuous scale transition from{' '}
                <span className="font-mono">10²⁶ m</span> down to{' '}
                <span className="font-mono">1 mm</span>.
              </p>
            </div>
          </div>
        </div>

        {/* Verified Scientific Highlights Strip */}
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {VERIFIED_METRICS.map((metric) => (
            <div key={metric.unit} className="glass-subtle rounded-2xl p-5">
              <div
                className="font-mono text-2xl font-bold tracking-tight"
                style={{ color: 'var(--accent-primary)' }}
              >
                {metric.value}
              </div>
              <div className="mt-1 text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                {metric.unit}
              </div>
              <div className="mt-1 text-xs" style={{ color: 'var(--text-muted)' }}>
                {metric.detail}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5-Scale Cosmic Progression */}
      <section id="scales" className="scroll-mt-24 py-14">
        <div className="max-w-2xl">
          <p
            className="font-mono text-xs font-semibold tracking-widest uppercase"
            style={{ color: 'var(--accent-primary)' }}
          >
            Five-Milestone Progression
          </p>
          <h2
            className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl"
            style={{ color: 'var(--text-primary)' }}
          >
            From local sky to extragalactic web
          </h2>
          <p className="mt-3 text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            Select any cosmic scale to inspect the authoritative public scientific catalogs and
            real-physics solvers unified inside Brahmand&apos;s native kernel.
          </p>
        </div>

        <div className="mt-8">
          <ScaleShowcase />
        </div>
      </section>

      {/* Core Engineering Pillars */}
      <section id="architecture" className="scroll-mt-24 py-14">
        <div className="max-w-2xl">
          <p
            className="font-mono text-xs font-semibold tracking-widest uppercase"
            style={{ color: 'var(--accent-primary)' }}
          >
            Engine Architecture
          </p>
          <h2
            className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl"
            style={{ color: 'var(--text-primary)' }}
          >
            Engineered for scientific fidelity, not visual tricks
          </h2>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {ARCHITECTURE_PILLARS.map((pillar) => (
            <article key={pillar.title} className="glass-card rounded-2xl p-6">
              <p
                className="font-mono text-xs font-semibold tracking-wider uppercase"
                style={{ color: 'var(--accent-primary)' }}
              >
                {pillar.label}
              </p>
              <h3
                className="mt-2.5 text-xl font-bold tracking-tight"
                style={{ color: 'var(--text-primary)' }}
              >
                {pillar.title}
              </h3>
              <p
                className="mt-2.5 text-sm leading-relaxed"
                style={{ color: 'var(--text-secondary)' }}
              >
                {pillar.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Cross-Platform Native Availability (Zero Fake Download Links) */}
      <section id="platforms" className="scroll-mt-24 py-14">
        <div className="max-w-2xl">
          <p
            className="font-mono text-xs font-semibold tracking-widest uppercase"
            style={{ color: 'var(--accent-primary)' }}
          >
            Cross-Platform & Spatial XR
          </p>
          <h2
            className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl"
            style={{ color: 'var(--text-primary)' }}
          >
            One Rust physics kernel across desktop, mobile & XR
          </h2>
          <p className="mt-3 text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            Brahmand iterates Mac-first on Apple Silicon Metal before rolling out packaged builds
            for Windows, Linux / Omega OS, mobile devices, and spatial XR headsets. Official signed
            releases will be published exclusively via verified foundation channels once Mac
            sign-off is complete.
          </p>
        </div>

        <div className="glass-card mt-8 overflow-x-auto rounded-2xl">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-subtle)' }}>
                <th
                  className="px-6 py-4 font-mono text-xs font-semibold uppercase"
                  style={{ color: 'var(--accent-primary)' }}
                >
                  Platform Family
                </th>
                <th
                  className="px-6 py-4 font-mono text-xs font-semibold uppercase"
                  style={{ color: 'var(--accent-primary)' }}
                >
                  Targets
                </th>
                <th
                  className="px-6 py-4 font-mono text-xs font-semibold uppercase"
                  style={{ color: 'var(--accent-primary)' }}
                >
                  Rendering & Location HAL
                </th>
                <th
                  className="px-6 py-4 font-mono text-xs font-semibold uppercase"
                  style={{ color: 'var(--accent-primary)' }}
                >
                  Current Status
                </th>
              </tr>
            </thead>
            <tbody>
              {PLATFORM_MATRIX.map((row) => (
                <tr
                  key={row.family}
                  className="border-b last:border-b-0"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  <td
                    className="px-6 py-4 font-semibold"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {row.family}
                  </td>
                  <td className="px-6 py-4" style={{ color: 'var(--text-secondary)' }}>
                    {row.targets}
                  </td>
                  <td className="px-6 py-4 font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
                    {row.backend}
                  </td>
                  <td className="px-6 py-4">
                    <span className="accent-pill inline-block rounded-full px-3 py-1 font-mono text-xs font-medium">
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Open Source & NSA CNSA 2.0 Governance */}
      <section id="open-source" className="scroll-mt-24 py-10">
        <div className="glass-card rounded-3xl p-7 sm:p-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <p
                className="font-mono text-xs font-semibold tracking-widest uppercase"
                style={{ color: 'var(--accent-primary)' }}
              >
                Open-Source Forever · Apache-2.0
              </p>
              <h2
                className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl"
                style={{ color: 'var(--text-primary)' }}
              >
                Local-first science, verifiable from source
              </h2>
              <p
                className="mt-3 text-sm leading-relaxed sm:text-base"
                style={{ color: 'var(--text-secondary)' }}
              >
                Everything that runs locally in Brahmand — the Rust simulation kernel, ephemeris
                solvers, real-physics integrators, and this showcase website — is published under
                the Apache-2.0 license by <strong>{SITE_CONFIG.organization}</strong> with NSA CNSA
                2.0 post-quantum release-signing and zero-leak supply-chain governance.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              <a
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-flex items-center rounded-full px-5 py-2.5 text-sm no-underline"
              >
                TheBrahmandFoundation
              </a>
              <a
                href={SITE_CONFIG.innvtUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary inline-flex items-center rounded-full px-5 py-2.5 text-sm no-underline"
              >
                Innvt Ecosystem
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
