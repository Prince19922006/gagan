import React from 'react';
import { PRODUCTS } from '../data/portfolioData';
import RoleBadge from '../components/RoleBadge';

export default function ProductDetailPage({ slug, navigate }) {
  const index = PRODUCTS.findIndex((p) => p.slug === slug);
  const product = index >= 0 ? PRODUCTS[index] : PRODUCTS[0];
  const prevProduct = PRODUCTS[(index - 1 + PRODUCTS.length) % PRODUCTS.length];
  const nextProduct = PRODUCTS[(index + 1) % PRODUCTS.length];

  return (
    <>
      <section className="page-band dark-surface">
        <div className="container" style={{ maxWidth: 940 }}>
          <button
            type="button"
            className="btn btn--ghost-dark btn--sm"
            style={{ marginBottom: 18 }}
            onClick={() => navigate('products')}
          >
            ← Back to Product Portfolio
          </button>

          <div className="card-top-row" style={{ marginBottom: 12 }}>
            <span className="mono-label" style={{ color: '#93c5fd' }}>
              {product.category}
            </span>
            <RoleBadge role={product.ownershipRole} />
          </div>

          <h1>
            {product.name} — <span className="hero-accent">{product.tagline}</span>
          </h1>
          <p className="lead lead--dark" style={{ marginTop: 14 }}>
            {product.shortSummary}
          </p>
          <p className="mono-label" style={{ color: '#94a3b8', marginTop: 14, fontSize: '0.72rem' }}>
            {product.roleEditableHint} in src/data/portfolioData.js
          </p>
        </div>
      </section>

      {/* Vision & Problem Statement */}
      <section className="section">
        <div className="container grid-2">
          <article className="card">
            <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
              01 · Product Vision
            </span>
            <h2>Strategic Vision</h2>
            <p className="body-sm" style={{ fontSize: '0.96rem' }}>
              {product.vision}
            </p>
          </article>

          <article className="card">
            <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
              02 · Problem Statement
            </span>
            <h2>Enterprise Challenge Addressed</h2>
            <p className="body-sm" style={{ fontSize: '0.96rem' }}>
              {product.problemStatement}
            </p>
          </article>
        </div>
      </section>

      {/* Features & Architecture Blueprint */}
      <section className="section section--subtle">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'start' }}>
            <div className="card">
              <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                03 · Product Capabilities
              </span>
              <h2>Key Features</h2>
              <ul className="clean-list">
                {product.features.map((f, idx) => (
                  <li key={idx}>{f}</li>
                ))}
              </ul>

              <div style={{ marginTop: 12, paddingTop: 14, borderTop: '1px solid var(--slate-200)' }}>
                <div className="mono-label" style={{ color: 'var(--slate-500)', marginBottom: 10 }}>
                  Technology Stack
                </div>
                <div className="chip-row">
                  {product.techStack.map((tech) => (
                    <span key={tech} className="tech-chip">{tech}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="arch-panel">
              <div className="card-top-row">
                <span className="mono-label" style={{ color: '#93c5fd' }}>
                  04 · Reference Architecture
                </span>
                <span className="mono-label" style={{ color: '#64748b', fontSize: '0.7rem' }}>
                  {product.name.toUpperCase()} STACK
                </span>
              </div>
              <h2 style={{ color: '#fff', fontSize: '1.35rem' }}>
                Layered System Blueprint
              </h2>
              {product.architectureLayers.map((layer) => (
                <div key={layer.layer} className="arch-layer">
                  <div className="arch-layer-name">{layer.layer}</div>
                  <div className="arch-nodes">
                    {layer.nodes.map((node) => (
                      <span key={node} className="arch-node">{node}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* My Contributions & Business Impact (Editable, Zero Fabrication) */}
      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'start' }}>
            <article className="card">
              <div className="card-top-row">
                <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                  05 · Ownership &amp; Contributions
                </span>
                <RoleBadge role={product.ownershipRole} />
              </div>
              <h2>My Contributions</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {product.contributions.map((item, idx) => (
                  <div key={idx} className="placeholder-inline">
                    {item}
                  </div>
                ))}
              </div>
            </article>

            <article className="card">
              <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                06 · Measurable Value
              </span>
              <h2>Business Impact</h2>
              <p className="body-sm">
                Verified metrics slot cleanly below — no numbers have been fabricated.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {product.businessImpact.map((b, idx) => (
                  <div key={idx} className="placeholder-inline">
                    <div className="mono-label" style={{ color: 'var(--blue-600)', fontSize: '0.7rem' }}>
                      {b.label}
                    </div>
                    <div style={{ fontWeight: 700, color: 'var(--slate-900)', marginTop: 3 }}>
                      {b.metric}
                    </div>
                  </div>
                ))}
              </div>
            </article>
          </div>

          {/* Product Switcher */}
          <div
            style={{
              marginTop: 42,
              paddingTop: 24,
              borderTop: '1px solid var(--slate-200)',
              display: 'flex',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 12,
            }}
          >
            <button
              type="button"
              className="btn btn--outline"
              onClick={() => navigate('product-detail', prevProduct.slug)}
            >
              ← Previous: {prevProduct.name}
            </button>
            <button
              type="button"
              className="btn btn--navy"
              onClick={() => navigate('product-detail', nextProduct.slug)}
            >
              Next Product: {nextProduct.name} →
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
