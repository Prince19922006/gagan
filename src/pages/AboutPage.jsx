import React from 'react';
import { ABOUT, CERTIFICATIONS, PROFILE } from '../data/portfolioData';
import RoleBadge from '../components/RoleBadge';
import { downloadResume } from '../utils/resumeDownload';

export default function AboutPage({ navigate }) {
  return (
    <>
      <section className="page-band dark-surface">
        <div className="container" style={{ maxWidth: 860 }}>
          <span className="mono-label" style={{ color: '#93c5fd' }}>
            About Me
          </span>
          <h1 style={{ marginTop: 10 }}>
            AI Product Leader Focused on Strategy, Systems &amp; Execution
          </h1>
          <p className="lead lead--dark" style={{ marginTop: 14 }}>
            {PROFILE.corePositioning}
          </p>
          <div className="cta-row" style={{ marginTop: 22 }}>
            <button type="button" className="btn btn--primary" onClick={downloadResume}>
              Download Resume ↓
            </button>
            <button type="button" className="btn btn--ghost-dark" onClick={() => navigate('contact')}>
              Schedule a Conversation
            </button>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container grid-2" style={{ alignItems: 'start' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
              Executive Narrative
            </span>
            <h2>Bridging Vision, Technology &amp; Measurable Outcomes</h2>
            {ABOUT.summaryParagraphs.map((p, idx) => (
              <p
                key={idx}
                className={p.startsWith('[Editable:') ? 'placeholder-inline' : 'body-sm'}
                style={{ fontSize: '0.96rem' }}
              >
                {p}
              </p>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
              Leadership Philosophy
            </span>
            <h2>How I Lead Product &amp; Transformation Teams</h2>
            {ABOUT.leadershipPhilosophy.map((item) => (
              <div key={item.title} className="card" style={{ padding: 18 }}>
                <h3 style={{ fontSize: '1.02rem' }}>{item.title}</h3>
                <p className="body-sm">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Timeline (Zero Fabrication — Editable Slots) */}
      <section className="section section--subtle">
        <div className="container">
          <div className="section-head">
            <div className="section-head-copy">
              <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                Professional Journey
              </span>
              <h2>Experience &amp; Leadership Progression</h2>
              <p className="body-sm">
                Structured for verified roles and measurable outcomes — update directly in{' '}
                <code>src/data/portfolioData.js</code>.
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            {ABOUT.journey.map((item, idx) => (
              <article key={idx} className="card">
                <div className="card-top-row">
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    {item.period}
                  </span>
                  <RoleBadge role={item.ownershipType} />
                </div>
                <h3>{item.role}</h3>
                <div style={{ fontWeight: 600, fontSize: '0.92rem', color: 'var(--slate-700)' }}>
                  {item.organization}
                </div>
                <p className="placeholder-inline">{item.summary}</p>
                <ul className="clean-list">
                  {item.outcomes.map((o, i) => (
                    <li key={i}>{o}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="section-head-copy">
              <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                Credentials
              </span>
              <h2>Certifications &amp; Executive Education</h2>
            </div>
            <button type="button" className="btn btn--outline" onClick={() => navigate('contact')}>
              Contact &amp; Verification →
            </button>
          </div>
          <div className="grid-3">
            {CERTIFICATIONS.map((c, idx) => (
              <article key={idx} className="card">
                <span className="placeholder-tag">Editable Credential</span>
                <h3 style={{ fontSize: '1.05rem' }}>{c.title}</h3>
                <p className="body-sm">
                  {c.issuer} · {c.year}
                </p>
                <p className="mono-label" style={{ color: 'var(--slate-500)', fontSize: '0.7rem' }}>
                  {c.credentialId}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
