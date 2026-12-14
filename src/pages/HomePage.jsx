import React from 'react';
import { PROFILE, PRODUCTS, PROJECTS, CASE_STUDIES } from '../data/portfolioData';
import RoleBadge from '../components/RoleBadge';
import { downloadResume } from '../utils/resumeDownload';

export default function HomePage({ navigate }) {
  return (
    <>
      {/* Executive Dark Navy Hero */}
      <section className="hero-dark dark-surface">
        <div className="hero-grid-bg" aria-hidden="true" />
        <div className="container">
          <div className="hero-inner">
            <div className="hero-eyebrow mono-label">
              <span className="pulse-dot" />
              <span>AI Product Leadership · Enterprise Transformation</span>
            </div>

            <h1>
              Building Intelligent Products.{' '}
              <span className="hero-accent">Delivering Business Impact.</span>
            </h1>

            <p className="lead lead--dark" style={{ maxWidth: 760 }}>
              {PROFILE.introStatement}
            </p>

            <div className="cta-row">
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => navigate('products')}
              >
                Explore Products →
              </button>
              <button
                type="button"
                className="btn btn--ghost-dark"
                onClick={() => navigate('projects')}
              >
                View Enterprise Projects
              </button>
              <button
                type="button"
                className="btn btn--ghost-dark"
                onClick={downloadResume}
              >
                Download Resume ↓
              </button>
              <button
                type="button"
                className="btn btn--ghost-dark"
                onClick={() => navigate('contact')}
              >
                Contact Me
              </button>
            </div>

            <div className="kpi-strip">
              {PROFILE.highlights.map((h) => (
                <div key={h.label} className="kpi-card">
                  <div className="mono-label" style={{ color: '#93c5fd' }}>
                    {h.label}
                  </div>
                  <div className="kpi-value">{h.value}</div>
                  <div className="kpi-detail">{h.detail}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Core Expertise Pillars */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="section-head-copy">
              <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                Executive Expertise
              </span>
              <h2>Bridging Strategy, AI Architecture &amp; Enterprise Execution</h2>
              <p className="lead">
                Core domains where I shape product vision, align engineering and business stakeholders, and drive commercialization.
              </p>
            </div>
            <button
              type="button"
              className="btn btn--outline"
              onClick={() => navigate('skills')}
            >
              Full Skills Matrix →
            </button>
          </div>

          <div className="grid-3">
            {PROFILE.coreFocusAreas.map((area, idx) => (
              <article key={area.title} className="card">
                <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                  0{idx + 1}
                </span>
                <h3>{area.title}</h3>
                <p className="body-sm">{area.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Product Portfolio (All 5 Flagship Products) */}
      <section className="section section--subtle">
        <div className="container">
          <div className="section-head">
            <div className="section-head-copy">
              <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                Product Portfolio
              </span>
              <h2>Enterprise AI &amp; Automation Products</h2>
              <p className="lead">
                Each product page details vision, problem statement, architecture blueprint, technology stack, ownership role, and editable impact metrics.
              </p>
            </div>
            <button
              type="button"
              className="btn btn--navy"
              onClick={() => navigate('products')}
            >
              Filter All Products →
            </button>
          </div>

          <div className="grid-3">
            {PRODUCTS.map((product) => (
              <article
                key={product.slug}
                className="card card--interactive"
                onClick={() => navigate('product-detail', product.slug)}
              >
                <div className="card-top-row">
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    {product.category}
                  </span>
                  <RoleBadge role={product.ownershipRole} />
                </div>
                <div>
                  <h3>{product.name}</h3>
                  <div style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--slate-700)', marginTop: 2 }}>
                    {product.tagline}
                  </div>
                </div>
                <p className="body-sm">{product.shortSummary}</p>
                <div className="chip-row" style={{ marginTop: 'auto', paddingTop: 6 }}>
                  {product.techStack.slice(0, 3).map((t) => (
                    <span key={t} className="tech-chip">{t}</span>
                  ))}
                </div>
                <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--blue-600)', marginTop: 4 }}>
                  Open Product Deep-Dive →
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Enterprise Projects & Strategic Case Studies Preview */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="section-head-copy">
              <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                Enterprise Delivery &amp; Case Studies
              </span>
              <h2>Transformation Programs Across Regulated &amp; Complex Industries</h2>
              <p className="lead">
                From BFSI and Healthcare to SAP Transformation and Multi-Agent Enterprise AI.
              </p>
            </div>
            <div className="cta-row" style={{ marginTop: 0 }}>
              <button
                type="button"
                className="btn btn--outline"
                onClick={() => navigate('projects')}
              >
                All Projects
              </button>
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => navigate('case-studies')}
              >
                Read Case Studies →
              </button>
            </div>
          </div>

          <div className="grid-2">
            {PROJECTS.slice(0, 2).map((pr) => (
              <article
                key={pr.slug}
                className="card card--interactive"
                onClick={() => navigate('project-detail', pr.slug)}
              >
                <div className="card-top-row">
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    {pr.domain}
                  </span>
                  <RoleBadge role={pr.ownershipRole} />
                </div>
                <h3>{pr.title}</h3>
                <p className="body-sm">{pr.summary}</p>
                <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--blue-600)', marginTop: 'auto' }}>
                  Inspect Challenge, Solution &amp; Outcomes →
                </div>
              </article>
            ))}
          </div>

          <div style={{ marginTop: 22 }} className="card card--dark dark-surface">
            <div className="card-top-row">
              <span className="mono-label" style={{ color: '#93c5fd' }}>
                Featured Executive Case Study · {CASE_STUDIES[0].tag}
              </span>
              <RoleBadge role={CASE_STUDIES[0].ownershipRole} />
            </div>
            <h3 style={{ color: '#fff', fontSize: '1.35rem' }}>{CASE_STUDIES[0].title}</h3>
            <p className="body-sm" style={{ color: '#cbd5e1', maxWidth: 820 }}>
              {CASE_STUDIES[0].strategy}
            </p>
            <div>
              <button
                type="button"
                className="btn btn--primary btn--sm"
                onClick={() => navigate('case-studies', CASE_STUDIES[0].slug)}
              >
                Read Full Problem → Strategy → Trade-offs → Outcomes →
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
