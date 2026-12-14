import React from 'react';
import { SKILLS } from '../data/portfolioData';

export default function SkillsPage({ navigate }) {
  return (
    <>
      <section className="page-band dark-surface">
        <div className="container" style={{ maxWidth: 860 }}>
          <span className="mono-label" style={{ color: '#93c5fd' }}>
            Skills &amp; Expertise
          </span>
          <h1 style={{ marginTop: 10 }}>
            Product Strategy, AI Systems, Enterprise Architecture &amp; Delivery
          </h1>
          <p className="lead lead--dark" style={{ marginTop: 14 }}>
            Structured capability matrix connecting C-suite product vision with deep applied AI architecture and enterprise program execution.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-2">
            {SKILLS.map((group) => (
              <article key={group.category} className="card">
                <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                  Pillar {group.icon}
                </span>
                <h2>{group.category}</h2>
                <p className="body-sm">{group.subtitle}</p>
                <div className="chip-row" style={{ marginTop: 8 }}>
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="tech-chip"
                      style={{ fontSize: '0.82rem', padding: '7px 12px', background: 'var(--slate-50)' }}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div
            className="card card--dark dark-surface"
            style={{ marginTop: 32, display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 18 }}
          >
            <div style={{ maxWidth: 640 }}>
              <span className="mono-label" style={{ color: '#93c5fd' }}>
                From Capabilities to Proof
              </span>
              <h3 style={{ color: '#fff', fontSize: '1.3rem', marginTop: 4 }}>
                See These Capabilities Applied in Flagship Products &amp; Case Studies
              </h3>
            </div>
            <div className="cta-row" style={{ marginTop: 0 }}>
              <button type="button" className="btn btn--primary" onClick={() => navigate('products')}>
                Explore Products
              </button>
              <button type="button" className="btn btn--ghost-dark" onClick={() => navigate('case-studies')}>
                Read Case Studies
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
