import React, { useEffect, useState } from 'react';
import { PRODUCTS } from '../data/portfolioData';
import RoleBadge from '../components/RoleBadge';

export default function ProductDetailPage({ slug, navigate }) {
  const index = PRODUCTS.findIndex((p) => p.slug === slug);
  const product = index >= 0 ? PRODUCTS[index] : PRODUCTS[0];
  const prevProduct = PRODUCTS[(index - 1 + PRODUCTS.length) % PRODUCTS.length];
  const nextProduct = PRODUCTS[(index + 1) % PRODUCTS.length];
  const [activeCategory, setActiveCategory] = useState('ALL');

  useEffect(() => {
    setActiveCategory('ALL');
  }, [slug]);

  const suite = product.suiteDetails;
  const visibleCategories = suite
    ? activeCategory === 'ALL'
      ? suite.categories
      : suite.categories.filter((c) => c.id === activeCategory)
    : [];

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

      {/* SAPSUITE Rich Product Hierarchy, Epics, Features & Positioning */}
      {suite && (
        <>
          {/* Suite Product Portfolio & Hierarchy */}
          <section className="section">
            <div className="container">
              <div className="section-head">
                <div className="section-head-copy">
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    Ecosystem Architecture · Product Portfolio
                  </span>
                  <h2>{product.name} Product Portfolio &amp; Hierarchy</h2>
                  <p className="lead">
                    Structured hierarchy uniting specialized SAP transformation products, enterprise extensions, and a shared AI &amp; governance platform foundation.
                  </p>
                </div>
              </div>

              {/* Portfolio Structure Stats */}
              <div className="suite-stats">
                {suite.portfolioStats.map((stat) => (
                  <div key={stat.label} className="suite-stat-card">
                    <div className="suite-stat-value">{stat.value}</div>
                    <div className="mono-label" style={{ color: 'var(--slate-600)', fontSize: '0.7rem' }}>
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Hierarchy Chain */}
              <div className="card" style={{ marginTop: 22 }}>
                <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                  Product Taxonomy
                </span>
                <div className="suite-hierarchy-chain">
                  {suite.hierarchyChain.map((level, idx) => (
                    <React.Fragment key={level}>
                      <span className="suite-chain-node">{level}</span>
                      {idx < suite.hierarchyChain.length - 1 && (
                        <span className="suite-chain-arrow" aria-hidden="true">→</span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
                <div className="grid-3" style={{ marginTop: 8 }}>
                  {suite.hierarchyDefinitions.map((item) => (
                    <div key={item.level} className="case-block" style={{ padding: 14 }}>
                      <h4>{item.level}</h4>
                      <p className="body-sm">{item.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* A. Core SAP Transformation Products & B. Enterprise Intelligence Extensions */}
              <div className="grid-2" style={{ marginTop: 24, alignItems: 'start' }}>
                <div className="card">
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    A · Core SAP Transformation Products (01–05)
                  </span>
                  <h3>Core Transformation Suite</h3>
                  <div className="suite-table-wrap">
                    <table className="suite-table">
                      <thead>
                        <tr>
                          <th>#</th>
                          <th>Product Name</th>
                          <th>Product Focus</th>
                        </tr>
                      </thead>
                      <tbody>
                        {suite.coreProducts.map((item) => (
                          <tr key={item.name}>
                            <td className="mono-cell">{item.num}</td>
                            <td><strong>{item.name}</strong></td>
                            <td>{item.focus}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="card">
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    B · Enterprise Intelligence &amp; Extension Products (06–12)
                  </span>
                  <h3>Intelligence &amp; BTP Extension Suite</h3>
                  <div className="suite-table-wrap">
                    <table className="suite-table">
                      <thead>
                        <tr>
                          <th>#</th>
                          <th>Product Name</th>
                          <th>Product Focus</th>
                        </tr>
                      </thead>
                      <tbody>
                        {suite.extensionProducts.map((item) => (
                          <tr key={item.name}>
                            <td className="mono-cell">{item.num}</td>
                            <td><strong>{item.name}</strong></td>
                            <td>{item.focus}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {/* C. Shared Platform Foundation */}
              <div className="card card--dark dark-surface" style={{ marginTop: 22 }}>
                <div className="card-top-row">
                  <span className="mono-label" style={{ color: '#93c5fd' }}>
                    C · Shared Platform Foundation
                  </span>
                  <span className="role-badge role-badge--led">Shared Backbone</span>
                </div>
                <h3 style={{ color: '#fff', fontSize: '1.35rem' }}>
                  {suite.sharedFoundation.name} — {suite.sharedFoundation.focus}
                </h3>
                <p className="body-sm" style={{ color: '#cbd5e1' }}>
                  Common enterprise AI foundation powering all 12 {product.name} products with reusable intelligence, unified audit logging, security, access control, human oversight, and enterprise integrations.
                </p>
              </div>
            </div>
          </section>

          {/* Complete Product Hierarchy — Epics & Features (All 7 Epics · 32 Features) */}
          <section className="section section--subtle">
            <div className="container">
              <div className="section-head">
                <div className="section-head-copy">
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    Complete Product Hierarchy · 7 Epics · 32 Features
                  </span>
                  <h2>Epics &amp; Feature Breakdown</h2>
                  <p className="lead">
                    Filter by transformation category to inspect every epic, constituent product, and feature definition.
                  </p>
                </div>
              </div>

              <div className="toolbar">
                <div className="filter-pills" role="group" aria-label="Filter SAPSUITE categories">
                  <button
                    type="button"
                    className={`filter-pill${activeCategory === 'ALL' ? ' active' : ''}`}
                    onClick={() => setActiveCategory('ALL')}
                  >
                    All Categories (A–E)
                  </button>
                  {suite.categories.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      className={`filter-pill${activeCategory === cat.id ? ' active' : ''}`}
                      onClick={() => setActiveCategory(cat.id)}
                    >
                      {cat.code}: {cat.title}
                    </button>
                  ))}
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
                {visibleCategories.map((cat) => (
                  <div key={cat.id} className="suite-category-block">
                    <div className="suite-category-head">
                      <div>
                        <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                          {cat.code}
                        </span>
                        <h3 style={{ fontSize: '1.4rem', marginTop: 4 }}>{cat.title}</h3>
                      </div>
                      <div className="chip-row">
                        {cat.keywords.map((kw) => (
                          <span key={kw} className="tech-chip">{kw}</span>
                        ))}
                      </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                      {cat.epics.map((epic) => (
                        <article key={epic.epicNumber} className="card">
                          <div className="card-top-row">
                            <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                              {epic.epicNumber}
                            </span>
                            <span className="placeholder-tag">{epic.productTag}</span>
                          </div>
                          <h3 style={{ fontSize: '1.25rem' }}>{epic.title}</h3>
                          <p className="body-sm" style={{ fontStyle: 'italic' }}>
                            {epic.summary}
                          </p>

                          {epic.features && (
                            <div className="suite-table-wrap">
                              <table className="suite-table">
                                <thead>
                                  <tr>
                                    <th style={{ width: 64 }}>ID</th>
                                    <th style={{ width: '32%' }}>Feature</th>
                                    <th>Definition (What &amp; Why)</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {epic.features.map((feat) => (
                                    <tr key={feat.id}>
                                      <td className="mono-cell">{feat.id}</td>
                                      <td><strong>{feat.name}</strong></td>
                                      <td>{feat.definition}</td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          )}

                          {epic.subProducts && (
                            <div className="grid-2" style={{ marginTop: 6 }}>
                              {epic.subProducts.map((sp) => (
                                <div key={sp.name} className="suite-subproduct">
                                  <div className="card-top-row">
                                    <span className="mono-label" style={{ color: 'var(--blue-600)', fontSize: '0.7rem' }}>
                                      {sp.productNumber}
                                    </span>
                                    <span className="tech-chip">Feature {sp.feature.id}</span>
                                  </div>
                                  <h4 style={{ fontSize: '1.08rem', color: 'var(--slate-900)' }}>
                                    {sp.name} — <span style={{ color: 'var(--slate-600)', fontWeight: 600 }}>{sp.subtitle}</span>
                                  </h4>
                                  <p className="body-sm">{sp.description}</p>
                                  <div className="suite-subproduct-feat">
                                    <strong>{sp.feature.id} · {sp.feature.name}:</strong> {sp.feature.definition}
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </article>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Consolidated Portfolio & Product Positioning */}
          <section className="section">
            <div className="container">
              <div className="section-head">
                <div className="section-head-copy">
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    Consolidated Overview &amp; Positioning
                  </span>
                  <h2>Consolidated {product.name} Portfolio &amp; Value Proposition</h2>
                </div>
              </div>

              <div className="card" style={{ marginBottom: 24 }}>
                <div className="card-top-row">
                  <h3>Consolidated 12-Product Portfolio</h3>
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    Powered by {suite.sharedFoundation.name}
                  </span>
                </div>
                <div className="suite-table-wrap">
                  <table className="suite-table">
                    <thead>
                      <tr>
                        <th style={{ width: 52 }}>#</th>
                        <th>Product Name</th>
                        <th>Category</th>
                        <th>Primary Business Outcome</th>
                      </tr>
                    </thead>
                    <tbody>
                      {suite.consolidatedPortfolio.map((row) => (
                        <tr key={row.name}>
                          <td className="mono-cell">{row.num}</td>
                          <td><strong>{row.name}</strong></td>
                          <td><span className="tech-chip">{row.category}</span></td>
                          <td>{row.outcome}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="body-sm" style={{ marginTop: 6 }}>
                  <strong>Shared Platform:</strong> {suite.sharedFoundation.name} — AI infrastructure, governance, security, audit and integration.
                </p>
              </div>

              {/* Positioning & 6 Value Pillars */}
              <div className="suite-positioning dark-surface">
                <span className="mono-label" style={{ color: '#93c5fd' }}>
                  Product Positioning Statement
                </span>
                <h2 style={{ color: '#fff', marginTop: 8 }}>{suite.positioningStatement}</h2>
                <p className="lead lead--dark" style={{ marginTop: 6, fontWeight: 600, color: '#93c5fd' }}>
                  {suite.positioningSubline}
                </p>

                <div className="grid-3" style={{ marginTop: 24 }}>
                  {suite.valuePillars.map((pillar, idx) => (
                    <div key={pillar.verb} className="kpi-card">
                      <div className="mono-label" style={{ color: '#93c5fd', fontSize: '0.7rem' }}>
                        0{idx + 1} · {pillar.verb}
                      </div>
                      <p style={{ fontSize: '0.88rem', color: '#cbd5e1', marginTop: 6, lineHeight: 1.55 }}>
                        {pillar.detail}
                      </p>
                    </div>
                  ))}
                </div>

                <p style={{ fontSize: '0.78rem', color: '#94a3b8', marginTop: 20, fontStyle: 'italic' }}>
                  {suite.brandingNote}
                </p>
              </div>
            </div>
          </section>
        </>
      )}

      {/* My Contributions & Business Impact (Editable, Zero Fabrication) */}
      <section className={`section${suite ? ' section--subtle' : ''}`}>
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
