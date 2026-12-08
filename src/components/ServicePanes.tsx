'use client';
import { useState } from 'react';
import Link from 'next/link';
import { services } from '@/data/services';

export function ServicePanes() {
  const [activeSlug, setActiveSlug] = useState(services[0].slug);
  const current = services.find((s) => s.slug === activeSlug) ?? services[0];

  return (
    <div className="service-panes">
      <div className="pane-tabs" role="tablist" aria-label="Core Disciplines">
        {services.map((s) => {
          const isSelected = s.slug === current.slug;
          return (
            <button
              key={s.slug}
              type="button"
              role="tab"
              aria-selected={isSelected}
              className={`pane-tab${isSelected ? ' active' : ''}`}
              onClick={() => setActiveSlug(s.slug)}
            >
              <span className="pane-num">{s.num}</span>
              <span>{s.title}</span>
            </button>
          );
        })}
      </div>

      <div className="pane-panel" role="tabpanel">
        <div className="pane-main">
          <div>
            <span className="pill">{current.tag} · {current.timeline}</span>
            <h3 style={{ fontSize: 'clamp(1.5rem, 2.6vw, 2.25rem)', marginTop: '1rem' }}>
              {current.title}
            </h3>
            <p className="muted measure" style={{ marginTop: '0.85rem' }}>
              {current.value}
            </p>
          </div>

          <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap', marginTop: '1.75rem' }}>
            <Link href={`/contact?type=${encodeURIComponent(current.title)}`} className="btn solid">
              Start a {current.title} project
            </Link>
            <Link href="/services" className="btn">
              Full scope & process →
            </Link>
          </div>
        </div>

        <div className="pane-deliverables">
          <p className="mono" style={{ color: 'var(--emerald-bright)', marginBottom: '0.85rem' }}>
            Key Deliverables
          </p>
          <ul>
            {current.deliverables.map((item) => (
              <li key={item}>
                <span style={{ color: 'var(--emerald-bright)' }}>✦</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
