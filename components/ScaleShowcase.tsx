'use client';

import { useState } from 'react';
import { COSMIC_SCALES } from '@/lib/site-config';

export default function ScaleShowcase() {
  const [activeId, setActiveId] = useState<string>(COSMIC_SCALES[0].id);
  const active = COSMIC_SCALES.find((item) => item.id === activeId) ?? COSMIC_SCALES[0];

  return (
    <div className="space-y-6">
      <div
        role="tablist"
        aria-label="Brahmand five-milestone cosmic scale progression"
        className="flex flex-wrap gap-2"
      >
        {COSMIC_SCALES.map((scale) => {
          const isSelected = scale.id === active.id;
          return (
            <button
              key={scale.id}
              type="button"
              role="tab"
              id={`tab-${scale.id}`}
              aria-selected={isSelected}
              aria-controls={`panel-${scale.id}`}
              onClick={() => setActiveId(scale.id)}
              className={
                isSelected
                  ? 'btn-primary rounded-full px-4 py-2 text-xs tracking-wide'
                  : 'btn-secondary rounded-full px-4 py-2 text-xs tracking-wide'
              }
            >
              <span className="font-mono">{scale.milestone}</span>
              <span className="mx-1.5 opacity-60">·</span>
              <span>{scale.scaleLabel}</span>
            </button>
          );
        })}
      </div>

      <article
        role="tabpanel"
        id={`panel-${active.id}`}
        aria-labelledby={`tab-${active.id}`}
        className="glass-card rounded-2xl p-6 sm:p-8"
      >
        <div className="flex flex-wrap items-center gap-3">
          <span className="accent-pill rounded-full px-3 py-1 font-mono text-xs font-semibold">
            {active.milestone}
          </span>
          <span
            className="font-mono text-xs font-medium"
            style={{ color: 'var(--gold-accent)' }}
          >
            {active.scaleLabel}
          </span>
        </div>

        <h3
          className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl"
          style={{ color: 'var(--text-primary)' }}
        >
          {active.title}
        </h3>

        <p
          className="mt-3 max-w-3xl text-base leading-relaxed"
          style={{ color: 'var(--text-secondary)' }}
        >
          {active.summary}
        </p>

        <div className="mt-7 grid gap-5 md:grid-cols-2">
          <div className="glass-subtle rounded-xl p-5">
            <h4
              className="font-mono text-xs font-semibold tracking-wider uppercase"
              style={{ color: 'var(--accent-primary)' }}
            >
              Verified Real-World Datasets
            </h4>
            <ul className="mt-3 space-y-2.5 text-sm" style={{ color: 'var(--text-secondary)' }}>
              {active.datasets.map((dataset) => (
                <li key={dataset} className="flex items-start gap-2.5">
                  <span
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ backgroundColor: 'var(--accent-primary)' }}
                    aria-hidden="true"
                  />
                  <span>{dataset}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-subtle rounded-xl p-5">
            <h4
              className="font-mono text-xs font-semibold tracking-wider uppercase"
              style={{ color: 'var(--gold-accent)' }}
            >
              Deterministic Physics & Math
            </h4>
            <ul className="mt-3 space-y-2.5 text-sm" style={{ color: 'var(--text-secondary)' }}>
              {active.physicsHighlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-2.5">
                  <span
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ backgroundColor: 'var(--gold-accent)' }}
                    aria-hidden="true"
                  />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>
    </div>
  );
}
