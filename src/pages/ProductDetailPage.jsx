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
  const brief = product.productBrief;
  const da = product.dataAlignBrief;
  const cr = product.codeRenewBrief;
  const mo = product.machineOpsBrief;
  const orch = product.orchestrationBrief;
  const vi = product.visionIncBrief;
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
            {product.roleEditableHint.startsWith('Editable')
              ? `${product.roleEditableHint} in src/data/portfolioData.js`
              : product.roleEditableHint}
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

      {/* Rich Full-Insights Product Brief & Contribution */}
      {brief && (
        <>
          {/* Problem Drivers & Target Users */}
          <section className="section">
            <div className="container">
              <div className="section-head">
                <div className="section-head-copy">
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    Product Brief · Problem &amp; Personas
                  </span>
                  <h2>Why {product.name} Exists &amp; Who It Serves</h2>
                  <p className="lead">{brief.overviewSub}</p>
                </div>
              </div>

              <div className="grid-2" style={{ alignItems: 'start' }}>
                <article className="card">
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    Problem Breakdown (7 Core Gaps)
                  </span>
                  <h3>Why Enterprise Decisions Stall</h3>
                  <ul className="clean-list">
                    {brief.problemDrivers.map((d) => (
                      <li key={d.title}>
                        <strong>{d.title}:</strong> {d.detail}
                      </li>
                    ))}
                  </ul>
                </article>

                <article className="card">
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    Target Users (7 Personas)
                  </span>
                  <h3>Executive &amp; Operational Personas</h3>
                  <div className="suite-table-wrap">
                    <table className="suite-table">
                      <thead>
                        <tr>
                          <th>Persona</th>
                          <th>Primary Use Cases</th>
                        </tr>
                      </thead>
                      <tbody>
                        {brief.targetUsers.map((u) => (
                          <tr key={u.persona}>
                            <td><strong>{u.persona}</strong></td>
                            <td>{u.useCases}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </article>
              </div>
            </div>
          </section>

          {/* 10 Core Product Capabilities */}
          <section className="section section--subtle">
            <div className="container">
              <div className="section-head">
                <div className="section-head-copy">
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    Platform Depth · 10 Core Capability Pillars
                  </span>
                  <h2>Core Product Capabilities</h2>
                  <p className="lead">
                    End-to-end decision-intelligence architecture from conversational querying and live cross-source connectivity to sandboxed analytical execution and enterprise governance.
                  </p>
                </div>
              </div>

              <div className="grid-2">
                {brief.coreCapabilities.map((cap) => (
                  <article key={cap.num} className="card">
                    <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                      {cap.num} · Capability Pillar
                    </span>
                    <h3>{cap.title}</h3>
                    <ul className="clean-list">
                      {cap.items.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* My Product Leadership Contribution & Customer Outcomes */}
          <section className="section">
            <div className="container">
              <div className="section-head">
                <div className="section-head-copy">
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    Leadership Ownership · Product Management
                  </span>
                  <h2>My Product Leadership Contribution</h2>
                  <p className="lead">
                    End-to-end ownership spanning strategy, discovery, cross-functional execution, GTM adoption, and outcome realisation.
                  </p>
                </div>
                <RoleBadge role={product.ownershipRole} />
              </div>

              <div className="grid-3">
                {brief.leadershipContributions.map((c, idx) => (
                  <article key={c.pillar} className="card">
                    <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                      0{idx + 1}
                    </span>
                    <h3>{c.pillar}</h3>
                    <ul className="clean-list">
                      {c.points.map((pt, i) => (
                        <li key={i}>{pt}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>

              {/* Customer Outcomes & Voice */}
              <div className="grid-2" style={{ marginTop: 28, alignItems: 'start' }}>
                <article className="card">
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    Customer Outcomes · Operational Improvements
                  </span>
                  <h3>Operational Transformation</h3>
                  <ul className="clean-list">
                    {brief.operationalImprovements.map((op) => (
                      <li key={op.title}>
                        <strong>{op.title}:</strong> {op.detail}
                      </li>
                    ))}
                  </ul>
                  <div className="suite-quote" style={{ marginTop: 10 }}>
                    <p>“{brief.customerVoice.quote}”</p>
                    <div className="mono-label" style={{ color: 'var(--blue-600)', marginTop: 8, fontSize: '0.7rem' }}>
                      — {brief.customerVoice.attribution}
                    </div>
                  </div>
                </article>

                <article className="card">
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    Reported Impact &amp; Measurement
                  </span>
                  <h3>Quantified Business Impact</h3>
                  <div className="suite-table-wrap">
                    <table className="suite-table">
                      <thead>
                        <tr>
                          <th>Metric</th>
                          <th>Reported Outcome</th>
                        </tr>
                      </thead>
                      <tbody>
                        {brief.quantifiedImpact.map((row) => (
                          <tr key={row.metric}>
                            <td><strong>{row.metric}</strong></td>
                            <td className="mono-cell">{row.outcome}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div style={{ marginTop: 10 }}>
                    <div className="mono-label" style={{ color: 'var(--slate-500)', marginBottom: 8 }}>
                      Customer Success Measurement
                    </div>
                    <ul className="clean-list">
                      {brief.successMeasurement.map((m, idx) => (
                        <li key={idx}>{m}</li>
                      ))}
                    </ul>
                    <p style={{ fontSize: '0.8rem', color: 'var(--slate-500)', fontStyle: 'italic', marginTop: 8 }}>
                      {brief.measurementNote}
                    </p>
                  </div>
                </article>
              </div>
            </div>
          </section>

          {/* Differentiators, Business Value, Strategic Scope & Product Success Metrics */}
          <section className="section section--subtle">
            <div className="container">
              <div className="grid-2" style={{ alignItems: 'start' }}>
                <article className="card">
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    Competitive Edge (7 Differentiators)
                  </span>
                  <h3>Key Product Differentiators</h3>
                  <ul className="clean-list">
                    {brief.differentiators.map((d) => (
                      <li key={d.title}>
                        <strong>{d.title}:</strong> {d.detail}
                      </li>
                    ))}
                  </ul>
                </article>

                <article className="card">
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    Enterprise Impact Matrix
                  </span>
                  <h3>Business Value</h3>
                  <div className="suite-table-wrap">
                    <table className="suite-table">
                      <thead>
                        <tr>
                          <th>Dimension</th>
                          <th>Expected Outcome</th>
                        </tr>
                      </thead>
                      <tbody>
                        {brief.businessValueTable.map((row) => (
                          <tr key={row.dimension}>
                            <td><strong>{row.dimension}</strong></td>
                            <td>{row.outcome}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </article>
              </div>

              <div className="grid-2" style={{ marginTop: 24, alignItems: 'start' }}>
                <article className="card">
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    Product Discipline · Trade-offs
                  </span>
                  <h3>Strategic Scope</h3>
                  <div className="case-block">
                    <h4>Core Focus</h4>
                    <p className="body-sm">{brief.strategicScope.coreFocus}</p>
                  </div>
                  <div style={{ marginTop: 6 }}>
                    <div className="mono-label" style={{ color: 'var(--slate-500)', marginBottom: 8 }}>
                      Intentionally Deferred Capabilities
                    </div>
                    <ul className="clean-list">
                      {brief.strategicScope.deferred.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </article>

                <article className="card">
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    North Star &amp; Telemetry (10 KPIs)
                  </span>
                  <h3>Product Success Metrics</h3>
                  <ul className="clean-list">
                    {brief.productSuccessMetrics.map((m, idx) => (
                      <li key={idx}>{m}</li>
                    ))}
                  </ul>
                </article>
              </div>

              {/* Product Summary Banner */}
              <div className="suite-positioning dark-surface" style={{ marginTop: 28 }}>
                <span className="mono-label" style={{ color: '#93c5fd' }}>
                  Product Summary
                </span>
                <h2 style={{ color: '#fff', marginTop: 8 }}>{brief.summaryHeadline}</h2>
                <p className="lead lead--dark" style={{ marginTop: 10 }}>
                  {brief.summaryBody}
                </p>
                <p style={{ fontWeight: 700, color: '#93c5fd', marginTop: 14, fontSize: '1.05rem' }}>
                  {brief.summaryTagline}
                </p>
              </div>
            </div>
          </section>
        </>
      )}

      {/* Rich DATAALIGN Product Brief & PM Contribution */}
      {da && (
        <>
          {/* Positioning, Workflow Chain & Strategic Pillars */}
          <section className="section">
            <div className="container">
              <div className="suite-positioning dark-surface" style={{ marginBottom: 26 }}>
                <span className="mono-label" style={{ color: '#93c5fd' }}>
                  {da.positioning}
                </span>
                <h2 style={{ color: '#fff', marginTop: 8 }}>{da.corePrinciple}</h2>
                <p className="lead lead--dark" style={{ marginTop: 6, fontWeight: 600, color: '#93c5fd' }}>
                  {da.corePromise}
                </p>

                <div style={{ marginTop: 22 }}>
                  <div className="mono-label" style={{ color: '#94a3b8', fontSize: '0.7rem', marginBottom: 10 }}>
                    End-to-End Governed Data Workflow
                  </div>
                  <div className="suite-hierarchy-chain">
                    {da.workflowSteps.map((step, idx) => (
                      <React.Fragment key={step}>
                        <span className="arch-node">{step}</span>
                        {idx < da.workflowSteps.length - 1 && (
                          <span style={{ color: '#60a5fa', fontWeight: 700 }} aria-hidden="true">→</span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </div>

              {/* 6 Strategic Pillars */}
              <div className="grid-3" style={{ marginBottom: 26 }}>
                {da.strategicPillars.map((pillar, idx) => (
                  <article key={pillar.title} className="card">
                    <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                      0{idx + 1} · Strategic Pillar
                    </span>
                    <h3>{pillar.title}</h3>
                    <p className="body-sm">{pillar.detail}</p>
                  </article>
                ))}
              </div>

              {/* Problem Breakdown & Capabilities Table */}
              <div className="grid-2" style={{ alignItems: 'start' }}>
                <article className="card">
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    Problem Breakdown (6 Enterprise Gaps)
                  </span>
                  <h3>Why Traditional Migrations Fail</h3>
                  <ul className="clean-list">
                    {da.keyProblems.map((p) => (
                      <li key={p.title}>
                        <strong>{p.title}:</strong> {p.detail}
                      </li>
                    ))}
                  </ul>
                  <div className="suite-quote" style={{ marginTop: 10 }}>
                    <strong>Product Opportunity:</strong> {da.productOpportunity}
                  </div>

                  <div style={{ marginTop: 14, paddingTop: 14, borderTop: '1px solid var(--slate-200)' }}>
                    <div className="mono-label" style={{ color: 'var(--slate-500)', marginBottom: 10 }}>
                      6 Core Modules
                    </div>
                    <div className="chip-row">
                      {da.coreModules.map((mod) => (
                        <span key={mod} className="tech-chip">{mod}</span>
                      ))}
                    </div>
                  </div>
                </article>

                <article className="card">
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    11 Product Capabilities
                  </span>
                  <h3>Capabilities &amp; Features</h3>
                  <div className="suite-table-wrap">
                    <table className="suite-table">
                      <thead>
                        <tr>
                          <th>Capability</th>
                          <th>Key Features</th>
                        </tr>
                      </thead>
                      <tbody>
                        {da.capabilitiesTable.map((row) => (
                          <tr key={row.capability}>
                            <td><strong>{row.capability}</strong></td>
                            <td>{row.features}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </article>
              </div>
            </div>
          </section>

          {/* 7-Layer Architecture Details & Roadmap Scope */}
          <section className="section section--subtle">
            <div className="container">
              <div className="section-head">
                <div className="section-head-copy">
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    Solution Architecture · 7 Layered Components
                  </span>
                  <h2>Platform Architecture Breakdown</h2>
                  <p className="lead">{da.architecturePrinciple}</p>
                </div>
              </div>

              <div className="grid-3">
                {da.architectureDetails.map((layer) => (
                  <article key={layer.num} className="card">
                    <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                      Layer {layer.num}
                    </span>
                    <h3>{layer.name}</h3>
                    <ul className="clean-list">
                      {layer.points.map((pt, i) => (
                        <li key={i}>{pt}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>

              {/* Roadmap & Scope Stats */}
              <div className="card" style={{ marginTop: 28 }}>
                <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                  Product Roadmap &amp; Scope · MoSCoW Prioritization
                </span>
                <h3>11 Epics &amp; 77 Prioritized Features</h3>
                <p className="body-sm">{da.roadmapNote}</p>
                <div className="suite-stats" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', marginTop: 6 }}>
                  {da.roadmapStats.map((st) => (
                    <div key={st.label} className="suite-stat-card">
                      <div className="suite-stat-value">{st.value}</div>
                      <div className="mono-label" style={{ color: 'var(--slate-600)', fontSize: '0.7rem' }}>
                        {st.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Business Value, Demonstrated Outcomes & Product Manager Contribution */}
          <section className="section">
            <div className="container">
              <div className="section-head">
                <div className="section-head-copy">
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    Evidence &amp; Impact
                  </span>
                  <h2>Business Value &amp; Demonstrated Outcomes</h2>
                </div>
              </div>

              <div className="grid-3" style={{ alignItems: 'start' }}>
                <article className="card">
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    Verified Proof Points
                  </span>
                  <h3>Demonstrated Product Outcomes</h3>
                  <ul className="clean-list">
                    {da.demonstratedOutcomes.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </article>

                <article className="card">
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    Target Efficiency Benchmarks
                  </span>
                  <h3>Claimed Business Benefits</h3>
                  <ul className="clean-list">
                    {da.claimedBenefits.map((item, idx) => (
                      <li key={idx}><strong>{item}</strong></li>
                    ))}
                  </ul>
                  <div className="placeholder-inline" style={{ marginTop: 8, fontSize: '0.82rem' }}>
                    {da.claimedBenefitsNote}
                  </div>
                </article>

                <article className="card">
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    Enterprise Value
                  </span>
                  <h3>Business Impact</h3>
                  <ul className="clean-list">
                    {da.businessImpacts.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </article>
              </div>
            </div>
          </section>

          {/* Product Manager Contribution (A–F), Impact Table & Success Metrics */}
          <section className="section section--subtle">
            <div className="container">
              <div className="section-head">
                <div className="section-head-copy">
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    Product Manager Contribution · {da.pmRoleHeadline}
                  </span>
                  <h2>My Leadership &amp; Product Management Contribution</h2>
                  <p className="lead">{da.pmRoleIntro}</p>
                </div>
                <RoleBadge role={product.ownershipRole} />
              </div>

              <div className="grid-3">
                {da.pmContributions.map((c) => (
                  <article key={c.code} className="card">
                    <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                      {c.code} · Ownership Pillar
                    </span>
                    <h3>{c.title}</h3>
                    <ul className="clean-list">
                      {c.points.map((pt, i) => (
                        <li key={i}>{pt}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>

              <div className="grid-2" style={{ marginTop: 26, alignItems: 'start' }}>
                <article className="card">
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    PM Impact Matrix (8 Areas)
                  </span>
                  <h3>Product Management Impact</h3>
                  <div className="suite-table-wrap">
                    <table className="suite-table">
                      <thead>
                        <tr>
                          <th>Area</th>
                          <th>Contribution / Impact</th>
                        </tr>
                      </thead>
                      <tbody>
                        {da.pmImpactTable.map((row) => (
                          <tr key={row.area}>
                            <td><strong>{row.area}</strong></td>
                            <td>{row.impact}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </article>

                <article className="card">
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    Measurement Framework (6 Pillars)
                  </span>
                  <h3>Product Success Metrics</h3>
                  <ul className="clean-list">
                    {da.successMetrics.map((m) => (
                      <li key={m.category}>
                        <strong>{m.category}:</strong> {m.detail}
                      </li>
                    ))}
                  </ul>
                </article>
              </div>

              <div className="suite-positioning dark-surface" style={{ marginTop: 28 }}>
                <span className="mono-label" style={{ color: '#93c5fd' }}>
                  Overall Product Management Contribution
                </span>
                <h2 style={{ color: '#fff', marginTop: 8 }}>{da.overallSummaryHeadline}</h2>
                <p className="lead lead--dark" style={{ marginTop: 10 }}>
                  {da.overallSummaryBody}
                </p>
              </div>
            </div>
          </section>
        </>
      )}

      {/* Rich Code Renew Product Overview, Architecture & Competitive Positioning */}
      {cr && (
        <>
          {/* Positioning, Stats, Problem Breakdown & Target Audience */}
          <section className="section">
            <div className="container">
              <div className="suite-positioning dark-surface" style={{ marginBottom: 26 }}>
                <span className="mono-label" style={{ color: '#93c5fd' }}>
                  Product Positioning
                </span>
                <h2 style={{ color: '#fff', marginTop: 8 }}>{cr.positioning}</h2>
                <p className="lead lead--dark" style={{ marginTop: 10 }}>
                  {cr.oneLiner}
                </p>
              </div>

              <div className="suite-stats" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', marginBottom: 26 }}>
                {cr.stats.map((st) => (
                  <div key={st.label} className="suite-stat-card">
                    <div className="suite-stat-value">{st.value}</div>
                    <div className="mono-label" style={{ color: 'var(--slate-600)', fontSize: '0.7rem' }}>
                      {st.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid-2" style={{ alignItems: 'start' }}>
                <article className="card">
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    Problem Breakdown (9 Modernization Gaps)
                  </span>
                  <h3>Why Legacy Modernization Breaks Down</h3>
                  <ul className="clean-list">
                    {cr.problems.map((p) => (
                      <li key={p.title}>
                        <strong>{p.title}:</strong> {p.detail}
                      </li>
                    ))}
                  </ul>
                </article>

                <article className="card">
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    Target Customers &amp; Users
                  </span>
                  <h3>Customer Segments &amp; Personas</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {cr.customerSegments.map((seg) => (
                      <div key={seg.segment} className="case-block" style={{ padding: '12px 15px' }}>
                        <h4>{seg.segment}</h4>
                        <p className="body-sm">{seg.detail}</p>
                      </div>
                    ))}
                  </div>
                  <div style={{ marginTop: 12, paddingTop: 14, borderTop: '1px solid var(--slate-200)' }}>
                    <div className="mono-label" style={{ color: 'var(--slate-500)', marginBottom: 10 }}>
                      Key Users (10 Roles)
                    </div>
                    <div className="chip-row">
                      {cr.keyUsers.map((u) => (
                        <span key={u} className="tech-chip">{u}</span>
                      ))}
                    </div>
                  </div>
                </article>
              </div>
            </div>
          </section>

          {/* Value Proposition, Solution Overview & 5-Layer Architecture */}
          <section className="section section--subtle">
            <div className="container">
              <div className="grid-2" style={{ alignItems: 'start' }}>
                <article className="card">
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    Stakeholder Value (8 Groups)
                  </span>
                  <h3>Value Proposition</h3>
                  <div className="suite-table-wrap">
                    <table className="suite-table">
                      <thead>
                        <tr>
                          <th>Stakeholder</th>
                          <th>Value</th>
                        </tr>
                      </thead>
                      <tbody>
                        {cr.valuePropositionTable.map((row) => (
                          <tr key={row.stakeholder}>
                            <td><strong>{row.stakeholder}</strong></td>
                            <td>{row.value}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </article>

                <article className="card">
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    Solution Overview (10 Capabilities)
                  </span>
                  <h3>Platform Capabilities</h3>
                  <div className="suite-table-wrap">
                    <table className="suite-table">
                      <thead>
                        <tr>
                          <th>Capability</th>
                          <th>Key Functionality</th>
                        </tr>
                      </thead>
                      <tbody>
                        {cr.solutionCapabilities.map((row) => (
                          <tr key={row.capability}>
                            <td><strong>{row.capability}</strong></td>
                            <td>{row.functionality}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </article>
              </div>

              <div className="card" style={{ marginTop: 26 }}>
                <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                  Product Architecture · 5 Layers · 13 Epics
                </span>
                <h3>Layered Architecture &amp; Epic Map</h3>
                <div className="suite-table-wrap">
                  <table className="suite-table">
                    <thead>
                      <tr>
                        <th>Layer</th>
                        <th>Epics</th>
                        <th>Purpose</th>
                      </tr>
                    </thead>
                    <tbody>
                      {cr.architectureTable.map((row) => (
                        <tr key={row.layer}>
                          <td><strong>{row.layer}</strong></td>
                          <td className="mono-cell" style={{ whiteSpace: 'normal' }}>{row.epics}</td>
                          <td>{row.purpose}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </section>

          {/* Differentiators & Competitive Landscape */}
          <section className="section">
            <div className="container">
              <div className="grid-2" style={{ alignItems: 'start' }}>
                <article className="card">
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    Competitive Edge (7 Pillars)
                  </span>
                  <h3>Key Differentiators</h3>
                  <ul className="clean-list">
                    {cr.differentiators.map((d) => (
                      <li key={d.title}>
                        <strong>{d.title}:</strong> {d.detail}
                      </li>
                    ))}
                  </ul>
                </article>

                <article className="card">
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    Market Context
                  </span>
                  <h3>Competitive Landscape</h3>
                  <div className="suite-table-wrap">
                    <table className="suite-table">
                      <thead>
                        <tr>
                          <th>Competitor</th>
                          <th>Key Capabilities</th>
                        </tr>
                      </thead>
                      <tbody>
                        {cr.competitors.map((row) => (
                          <tr key={row.competitor}>
                            <td><strong>{row.competitor}</strong></td>
                            <td>{row.capabilities}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </article>
              </div>

              <div className="suite-positioning dark-surface" style={{ marginTop: 28 }}>
                <span className="mono-label" style={{ color: '#93c5fd' }}>
                  Strategic Positioning
                </span>
                <h2 style={{ color: '#fff', marginTop: 8 }}>{cr.strategicPositioning}</h2>
              </div>
            </div>
          </section>

          {/* My Contributions & Business Impact */}
          <section className="section section--subtle">
            <div className="container">
              <div className="section-head">
                <div className="section-head-copy">
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    08 · Ownership &amp; Leadership
                  </span>
                  <h2>My Contributions</h2>
                  <p className="lead">
                    End-to-end product leadership spanning evidence-first positioning, 5-layer / 13-epic architecture, AI governance, competitive strategy, and roadmap prioritization.
                  </p>
                </div>
                <RoleBadge role={product.ownershipRole} />
              </div>

              <div className="grid-3">
                {cr.myContributions.map((item, idx) => (
                  <article key={item.title} className="card">
                    <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                      0{idx + 1}
                    </span>
                    <h3>{item.title}</h3>
                    <p className="body-sm">{item.detail}</p>
                  </article>
                ))}
              </div>

              <div className="grid-2" style={{ marginTop: 28, alignItems: 'start' }}>
                <article className="card">
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    09 · Strategic &amp; Expected Business Impact
                  </span>
                  <h3>Business Impact Matrix</h3>
                  <div className="suite-table-wrap">
                    <table className="suite-table">
                      <thead>
                        <tr>
                          <th>Business Dimension</th>
                          <th>Expected Impact</th>
                        </tr>
                      </thead>
                      <tbody>
                        {cr.strategicBusinessImpact.map((row) => (
                          <tr key={row.dimension}>
                            <td><strong>{row.dimension}</strong></td>
                            <td>{row.impact}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </article>

                <article className="card">
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    Impact Measurement (7 KPIs)
                  </span>
                  <h3>Business Impact Measurement Framework</h3>
                  <ul className="clean-list">
                    {cr.measurementFramework.map((metric, idx) => (
                      <li key={idx}>{metric}</li>
                    ))}
                  </ul>
                </article>
              </div>
            </div>
          </section>
        </>
      )}

      {/* Rich MachineOps Product Brief, Architecture, PM Contributions & Metrics */}
      {mo && (
        <>
          {/* Core Promise, Vision/Mission/Positioning & Stats */}
          <section className="section">
            <div className="container">
              <div className="suite-positioning dark-surface" style={{ marginBottom: 26 }}>
                <span className="mono-label" style={{ color: '#93c5fd' }}>
                  Core Promise · {mo.architectureModel}
                </span>
                <h2 style={{ color: '#fff', marginTop: 8 }}>{mo.corePromise}</h2>
                <div className="grid-3" style={{ marginTop: 22 }}>
                  <div className="kpi-card">
                    <div className="mono-label" style={{ color: '#93c5fd', fontSize: '0.7rem' }}>Vision</div>
                    <p style={{ fontSize: '0.88rem', color: '#cbd5e1', marginTop: 6, lineHeight: 1.55 }}>{mo.vision}</p>
                  </div>
                  <div className="kpi-card">
                    <div className="mono-label" style={{ color: '#93c5fd', fontSize: '0.7rem' }}>Mission</div>
                    <p style={{ fontSize: '0.88rem', color: '#cbd5e1', marginTop: 6, lineHeight: 1.55 }}>{mo.mission}</p>
                  </div>
                  <div className="kpi-card">
                    <div className="mono-label" style={{ color: '#93c5fd', fontSize: '0.7rem' }}>Positioning</div>
                    <p style={{ fontSize: '0.88rem', color: '#cbd5e1', marginTop: 6, lineHeight: 1.55 }}>{mo.positioning}</p>
                  </div>
                </div>
              </div>

              <div className="suite-stats" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', marginBottom: 26 }}>
                {mo.stats.map((st) => (
                  <div key={st.label} className="suite-stat-card">
                    <div className="suite-stat-value">{st.value}</div>
                    <div className="mono-label" style={{ color: 'var(--slate-600)', fontSize: '0.7rem' }}>
                      {st.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid-2" style={{ alignItems: 'start' }}>
                <article className="card">
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    Problem Breakdown (6 Enterprise Gaps)
                  </span>
                  <h3>Enterprise MLOps Challenges</h3>
                  <ul className="clean-list">
                    {mo.problems.map((p) => (
                      <li key={p.title}>
                        <strong>{p.title}:</strong> {p.detail}
                      </li>
                    ))}
                  </ul>
                  <div className="suite-quote" style={{ marginTop: 10 }}>
                    <strong>Target Customers:</strong> {mo.targetCustomers}
                  </div>
                </article>

                <article className="card">
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    Target Personas (7 Roles)
                  </span>
                  <h3>Enterprise ML Stakeholders</h3>
                  <div className="suite-table-wrap">
                    <table className="suite-table">
                      <thead>
                        <tr>
                          <th>Persona</th>
                          <th>Primary Need</th>
                        </tr>
                      </thead>
                      <tbody>
                        {mo.personas.map((row) => (
                          <tr key={row.persona}>
                            <td><strong>{row.persona}</strong></td>
                            <td>{row.need}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </article>
              </div>
            </div>
          </section>

          {/* Capabilities, Differentiators & 7-Step User Journey */}
          <section className="section section--subtle">
            <div className="container">
              <div className="grid-2" style={{ alignItems: 'start' }}>
                <article className="card">
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    Platform Scope (10 Capabilities)
                  </span>
                  <h3>Core Product Capabilities</h3>
                  <div className="suite-table-wrap">
                    <table className="suite-table">
                      <thead>
                        <tr>
                          <th>Capability</th>
                          <th>Key Functionality</th>
                        </tr>
                      </thead>
                      <tbody>
                        {mo.capabilities.map((row) => (
                          <tr key={row.capability}>
                            <td><strong>{row.capability}</strong></td>
                            <td>{row.functionality}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </article>

                <article className="card">
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    Value Proposition &amp; Differentiators
                  </span>
                  <h3>6 Core Differentiators</h3>
                  <ul className="clean-list">
                    {mo.differentiators.map((d) => (
                      <li key={d.title}>
                        <strong>{d.title}:</strong> {d.detail}
                      </li>
                    ))}
                  </ul>
                  <div className="placeholder-inline" style={{ marginTop: 8, fontSize: '0.82rem' }}>
                    {mo.differentiatorNote}
                  </div>
                </article>
              </div>

              {/* 7-Step End-to-End User Journey */}
              <div className="card" style={{ marginTop: 26 }}>
                <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                  End-to-End User Journey (7 Stages)
                </span>
                <h3>From Onboarding to Governed Production &amp; FinOps</h3>
                <div className="grid-3" style={{ marginTop: 8 }}>
                  {mo.userJourney.map((step) => (
                    <div key={step.step} className="case-block" style={{ padding: 15 }}>
                      <h4>{step.step} · {step.title}</h4>
                      <p className="body-sm">{step.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Technical Architecture, Deployment & Competitive Landscape */}
          <section className="section">
            <div className="container">
              <div className="grid-2" style={{ alignItems: 'start' }}>
                <article className="card">
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    Technical Architecture &amp; Deployment
                  </span>
                  <h3>{mo.architectureModel}</h3>
                  <ul className="clean-list">
                    {mo.architectureDetailLayers.map((l) => (
                      <li key={l.layer}>
                        <strong>{l.layer}:</strong> {l.detail}
                      </li>
                    ))}
                  </ul>
                  <div className="suite-quote" style={{ marginTop: 10 }}>
                    <strong>Deployment Model:</strong> {mo.deploymentNote}
                  </div>
                </article>

                <article className="card">
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    Market Context (5 Categories)
                  </span>
                  <h3>Competitive Landscape</h3>
                  <div className="suite-table-wrap">
                    <table className="suite-table">
                      <thead>
                        <tr>
                          <th>Category</th>
                          <th>Competitors</th>
                        </tr>
                      </thead>
                      <tbody>
                        {mo.competitors.map((row) => (
                          <tr key={row.category}>
                            <td><strong>{row.category}</strong></td>
                            <td>{row.competitors}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="suite-quote" style={{ marginTop: 10 }}>
                    <strong>Competitive Positioning:</strong> {mo.competitivePositioning}
                  </div>
                </article>
              </div>
            </div>
          </section>

          {/* Product Management Contribution, Business Impact & Proposed Success Metrics */}
          <section className="section section--subtle">
            <div className="container">
              <div className="section-head">
                <div className="section-head-copy">
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    10 · Product Management Contribution
                  </span>
                  <h2>My Product Leadership Contribution</h2>
                  <p className="lead">
                    End-to-end ownership spanning strategy, discovery, 15-epic / 125-item P0–P3 roadmap prioritisation, requirements engineering, governance, and GTM enablement.
                  </p>
                </div>
                <RoleBadge role={product.ownershipRole} />
              </div>

              <div className="grid-3">
                {mo.pmContributions.map((item, idx) => (
                  <article key={item.title} className="card">
                    <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                      0{idx + 1}
                    </span>
                    <h3>{item.title}</h3>
                    <p className="body-sm">{item.detail}</p>
                  </article>
                ))}
              </div>

              <div className="grid-2" style={{ marginTop: 28, alignItems: 'start' }}>
                <article className="card">
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    11 · Expected Business Outcomes
                  </span>
                  <h3>Business Impact</h3>
                  <ul className="clean-list">
                    {mo.expectedOutcomes.map((o) => (
                      <li key={o.title}>
                        <strong>{o.title}:</strong> {o.detail}
                      </li>
                    ))}
                  </ul>
                </article>

                <article className="card">
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    12 · Proposed Success Metrics (9 KPIs)
                  </span>
                  <h3>Success Metrics &amp; Targets</h3>
                  <div className="suite-table-wrap">
                    <table className="suite-table">
                      <thead>
                        <tr>
                          <th>Metric</th>
                          <th>Proposed Target</th>
                        </tr>
                      </thead>
                      <tbody>
                        {mo.successMetrics.map((row) => (
                          <tr key={row.metric}>
                            <td><strong>{row.metric}</strong></td>
                            <td className="mono-cell">{row.target}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="placeholder-inline" style={{ marginTop: 10, fontSize: '0.82rem' }}>
                    {mo.metricsNote}
                  </div>
                </article>
              </div>
            </div>
          </section>
        </>
      )}

      {/* Rich OrchestrationAI Product Brief, 12-Layer Architecture, AU Bank Impact & Governance */}
      {orch && (
        <>
          {/* Core Architecture Chain, Scale Stats & Customer Success Spotlight */}
          <section className="section">
            <div className="container">
              <div className="suite-positioning dark-surface" style={{ marginBottom: 26 }}>
                <div className="card-top-row">
                  <span className="mono-label" style={{ color: '#93c5fd' }}>
                    Proven Customer Success · {orch.customerSuccess.client}
                  </span>
                  <span className="status-pill status-pill--dark">
                    {orch.customerSuccess.useCase}
                  </span>
                </div>
                <h2 style={{ color: '#fff', marginTop: 10 }}>
                  {orch.customerSuccess.outcome}
                </h2>
                <div className="grid-3" style={{ marginTop: 20 }}>
                  {orch.customerSuccess.metrics.map((m) => (
                    <div key={m.label} className="kpi-card">
                      <div style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 800, color: '#fff', lineHeight: 1.1 }}>
                        {m.value}
                      </div>
                      <div className="mono-label" style={{ color: '#93c5fd', fontSize: '0.72rem', marginTop: 6 }}>
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>
                <div style={{ marginTop: 18 }}>
                  <div className="mono-label" style={{ color: '#94a3b8', fontSize: '0.7rem', marginBottom: 8 }}>
                    Regulated BFSI Integrations
                  </div>
                  <div className="arch-nodes">
                    {orch.customerSuccess.integrations.map((intg) => (
                      <span key={intg} className="arch-node">{intg}</span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Platform Scale & Core Hierarchy */}
              <div className="suite-stats" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', marginBottom: 22 }}>
                {orch.stats.map((st) => (
                  <div key={st.label} className="suite-stat-card">
                    <div className="suite-stat-value">{st.value}</div>
                    <div className="mono-label" style={{ color: 'var(--slate-600)', fontSize: '0.7rem' }}>
                      {st.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="card" style={{ marginBottom: 26 }}>
                <div className="card-top-row">
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    Core Architecture &amp; Vision Pillars
                  </span>
                  <span className="placeholder-tag">{orch.owner}</span>
                </div>
                <div className="suite-hierarchy-chain">
                  {orch.coreArchChain.map((node, idx) => (
                    <React.Fragment key={node}>
                      <span className="suite-chain-node">{node}</span>
                      {idx < orch.coreArchChain.length - 1 && (
                        <span className="suite-chain-arrow" aria-hidden="true">→</span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
                <div className="grid-2" style={{ marginTop: 10 }}>
                  {orch.visionPillars.map((vp, idx) => (
                    <div key={vp.title} className="case-block" style={{ padding: 14 }}>
                      <h4>0{idx + 1} · {vp.title}</h4>
                      <p className="body-sm">{vp.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Problem Statement & Target Customers */}
              <div className="grid-2" style={{ alignItems: 'start' }}>
                <article className="card">
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    Problem Statement (6 Enterprise Gaps)
                  </span>
                  <h3>Challenges in Regulated AI Automation</h3>
                  <ul className="clean-list">
                    {orch.problems.map((p) => (
                      <li key={p.title}>
                        <strong>{p.title}:</strong> {p.detail}
                      </li>
                    ))}
                  </ul>
                  <div style={{ marginTop: 12, paddingTop: 14, borderTop: '1px solid var(--slate-200)' }}>
                    <div className="mono-label" style={{ color: 'var(--slate-500)', marginBottom: 10 }}>
                      Priority Use Cases
                    </div>
                    <div className="chip-row">
                      {orch.priorityUseCases.map((uc) => (
                        <span key={uc} className="tech-chip">{uc}</span>
                      ))}
                    </div>
                  </div>
                </article>

                <article className="card">
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    Target Customers &amp; Users (7 Personas)
                  </span>
                  <h3>Enterprise Stakeholders</h3>
                  <div className="suite-table-wrap">
                    <table className="suite-table">
                      <thead>
                        <tr>
                          <th>Customer / User</th>
                          <th>Requirement</th>
                        </tr>
                      </thead>
                      <tbody>
                        {orch.targetUsers.map((row) => (
                          <tr key={row.user}>
                            <td><strong>{row.user}</strong></td>
                            <td>{row.requirement}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </article>
              </div>
            </div>
          </section>

          {/* Core Platform Epics & How It Works */}
          <section className="section section--subtle">
            <div className="container">
              <div className="grid-2" style={{ alignItems: 'start' }}>
                <article className="card">
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    05 · Core Platform Epics (6 Epics · 18 Features · 63 Components)
                  </span>
                  <h3>Platform Epics &amp; Capabilities</h3>
                  <div className="suite-table-wrap">
                    <table className="suite-table">
                      <thead>
                        <tr>
                          <th>Epic</th>
                          <th>Key Capabilities</th>
                        </tr>
                      </thead>
                      <tbody>
                        {orch.coreEpics.map((row) => (
                          <tr key={row.epic}>
                            <td><strong>{row.epic}</strong></td>
                            <td>{row.capabilities}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </article>

                <article className="card">
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    06 · Runtime Execution Flow
                  </span>
                  <h3>How OrchestrationAI Works</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {orch.howItWorks.map((item) => (
                      <div key={item.step} className="case-block" style={{ padding: '12px 15px' }}>
                        <h4>{item.step} · {item.actor}</h4>
                        <p className="body-sm">{item.detail}</p>
                      </div>
                    ))}
                  </div>
                  <div className="suite-quote" style={{ marginTop: 8 }}>
                    <strong>{orch.howItWorksFooter}</strong>
                  </div>
                </article>
              </div>
            </div>
          </section>

          {/* 12-Layer Platform Architecture, Governance & Deployment */}
          <section className="section">
            <div className="container">
              <div className="grid-2" style={{ alignItems: 'start' }}>
                <article className="card">
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    07 · 12-Layer Platform Architecture
                  </span>
                  <h3>Complete Enterprise Stack</h3>
                  <div className="suite-table-wrap">
                    <table className="suite-table">
                      <thead>
                        <tr>
                          <th>Layer</th>
                          <th>Core Capabilities</th>
                        </tr>
                      </thead>
                      <tbody>
                        {orch.platformArchitecture.map((row) => (
                          <tr key={row.layer}>
                            <td><strong>{row.layer}</strong></td>
                            <td>{row.capabilities}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </article>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                  <article className="card">
                    <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                      08 · Governance, Security &amp; Compliance
                    </span>
                    <h3>Enterprise Trust &amp; Regulatory Controls</h3>
                    <ul className="clean-list">
                      {orch.governanceControls.map((g) => (
                        <li key={g.area}>
                          <strong>{g.area}:</strong> {g.detail}
                        </li>
                      ))}
                    </ul>
                    <div style={{ marginTop: 12, paddingTop: 14, borderTop: '1px solid var(--slate-200)' }}>
                      <div className="mono-label" style={{ color: 'var(--slate-500)', marginBottom: 10 }}>
                        Nine Governance Pillars
                      </div>
                      <div className="chip-row">
                        {orch.nineGovernancePillars.map((p) => (
                          <span key={p} className="tech-chip">{p}</span>
                        ))}
                      </div>
                    </div>
                  </article>

                  <article className="card">
                    <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                      09 · Deployment Options
                    </span>
                    <h3>Cloud- &amp; Model-Agnostic Infrastructure</h3>
                    <div className="suite-table-wrap">
                      <table className="suite-table">
                        <thead>
                          <tr>
                            <th>Infrastructure</th>
                            <th>Supported Platforms</th>
                          </tr>
                        </thead>
                        <tbody>
                          {orch.deploymentOptions.map((row) => (
                            <tr key={row.infra}>
                              <td><strong>{row.infra}</strong></td>
                              <td>{row.platforms}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </article>
                </div>
              </div>
            </div>
          </section>

          {/* Differentiators, Business Value, Success Metrics, Risks & Roadmap */}
          <section className="section section--subtle">
            <div className="container">
              <div className="grid-2" style={{ alignItems: 'start' }}>
                <article className="card">
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    10 · Competitive Differentiators (7 Pillars)
                  </span>
                  <h3>Why OrchestrationAI Wins</h3>
                  <ul className="clean-list">
                    {orch.differentiators.map((d) => (
                      <li key={d.title}>
                        <strong>{d.title}:</strong> {d.detail}
                      </li>
                    ))}
                  </ul>
                </article>

                <article className="card">
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    12 · Business Value (8 Drivers)
                  </span>
                  <h3>Enterprise Value Drivers</h3>
                  <div className="suite-table-wrap">
                    <table className="suite-table">
                      <thead>
                        <tr>
                          <th>Value Driver</th>
                          <th>Business Impact</th>
                        </tr>
                      </thead>
                      <tbody>
                        {orch.businessValue.map((row) => (
                          <tr key={row.driver}>
                            <td><strong>{row.driver}</strong></td>
                            <td>{row.impact}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </article>
              </div>

              <div className="grid-2" style={{ marginTop: 24, alignItems: 'start' }}>
                <article className="card">
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    13 · Success Metrics (9 KPIs)
                  </span>
                  <h3>KPIs &amp; Policy Targets</h3>
                  <div className="suite-table-wrap">
                    <table className="suite-table">
                      <thead>
                        <tr>
                          <th>KPI</th>
                          <th>Target / Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {orch.successMetrics.map((row) => (
                          <tr key={row.kpi}>
                            <td><strong>{row.kpi}</strong></td>
                            <td className="mono-cell">{row.status}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </article>

                <article className="card">
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    14 · Key Risks &amp; Mitigation
                  </span>
                  <h3>AI &amp; Compliance Risk Controls</h3>
                  <div className="suite-table-wrap">
                    <table className="suite-table">
                      <thead>
                        <tr>
                          <th>Risk</th>
                          <th>Mitigation</th>
                        </tr>
                      </thead>
                      <tbody>
                        {orch.risksAndMitigation.map((row) => (
                          <tr key={row.risk}>
                            <td><strong>{row.risk}</strong></td>
                            <td>{row.mitigation}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </article>
              </div>

              {/* Known Gaps & Roadmap */}
              <div className="grid-2" style={{ marginTop: 24, alignItems: 'start' }}>
                <article className="card">
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    15 · Known Gaps (Honest Assessment)
                  </span>
                  <h3>Current Platform Gaps</h3>
                  <ul className="clean-list">
                    {orch.knownGaps.map((g, idx) => (
                      <li key={idx}>{g}</li>
                    ))}
                  </ul>
                </article>

                <article className="card">
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    15 · Product Evolution
                  </span>
                  <h3>Roadmap Opportunities</h3>
                  <ul className="clean-list">
                    {orch.roadmapOpportunities.map((r, idx) => (
                      <li key={idx}>{r}</li>
                    ))}
                  </ul>
                </article>
              </div>

              {/* Product Summary Banner */}
              <div className="suite-positioning dark-surface" style={{ marginTop: 28 }}>
                <span className="mono-label" style={{ color: '#93c5fd' }}>
                  16 · Product Summary
                </span>
                <h2 style={{ color: '#fff', marginTop: 8 }}>OrchestrationAI at a Glance</h2>
                <div className="grid-3" style={{ marginTop: 20 }}>
                  {orch.productSummary.map((item) => (
                    <div key={item.label} className="kpi-card">
                      <div className="mono-label" style={{ color: '#93c5fd', fontSize: '0.7rem' }}>
                        {item.label}
                      </div>
                      <p style={{ fontSize: '0.88rem', color: '#cbd5e1', marginTop: 6, lineHeight: 1.55 }}>
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </>
      )}

      {/* Rich VisionInc Product Brief, Pricing, Workflow, PM Contribution & Pre-Release Priorities */}
      {vi && (
        <>
          {/* Product Metadata, Promise, Definition & Business Challenges */}
          <section className="section">
            <div className="container">
              <div className="suite-positioning dark-surface" style={{ marginBottom: 26 }}>
                <span className="mono-label" style={{ color: '#93c5fd' }}>
                  Product Promise · VisionInc | CoreOps.AI
                </span>
                <h2 style={{ color: '#fff', marginTop: 8 }}>{vi.promise}</h2>
                <p style={{ fontSize: '0.82rem', color: '#94a3b8', marginTop: 12, fontStyle: 'italic' }}>
                  {vi.evidenceNote}
                </p>
              </div>

              <div className="card" style={{ marginBottom: 24 }}>
                <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                  Product Snapshot
                </span>
                <div className="project-kv-grid">
                  {vi.attributes.map((attr) => (
                    <div key={attr.label} className="project-kv-item">
                      <div className="mono-label" style={{ color: 'var(--slate-500)', fontSize: '0.7rem' }}>
                        {attr.label}
                      </div>
                      <div style={{ fontWeight: 600, color: 'var(--slate-900)', marginTop: 4, fontSize: '0.92rem' }}>
                        {attr.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid-2" style={{ alignItems: 'start' }}>
                <article className="card">
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    02 · Business Challenges
                  </span>
                  <h3>{vi.coreProblemQuote}</h3>
                  <ul className="clean-list">
                    {vi.challenges.map((c) => (
                      <li key={c.title}>
                        <strong>{c.title}:</strong> {c.detail}
                      </li>
                    ))}
                  </ul>
                  <div className="suite-quote" style={{ marginTop: 10 }}>
                    <strong>Business Consequence:</strong> {vi.businessConsequence}
                  </div>
                </article>

                <article className="card">
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    01 · Product Boundaries &amp; Core Platform Features
                  </span>
                  <h3>What VisionInc Is Not</h3>
                  <ul className="clean-list">
                    {vi.notList.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                  <div style={{ marginTop: 14, paddingTop: 14, borderTop: '1px solid var(--slate-200)' }}>
                    <div className="mono-label" style={{ color: 'var(--slate-500)', marginBottom: 10 }}>
                      8 Core Platform Features
                    </div>
                    <ul className="clean-list">
                      {vi.corePlatformFeatures.map((f) => (
                        <li key={f.title}>
                          <strong>{f.title}:</strong> {f.detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </div>
            </div>
          </section>

          {/* 5 Detection Categories, 5-Step Workflow & Manufacturing Safety Example */}
          <section className="section section--subtle">
            <div className="container">
              <div className="card" style={{ marginBottom: 24 }}>
                <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                  03 · AI Detection Categories (5 Domains)
                </span>
                <h3>Product Capabilities Matrix</h3>
                <div className="suite-table-wrap">
                  <table className="suite-table">
                    <thead>
                      <tr>
                        <th>Category</th>
                        <th>Key Capabilities</th>
                        <th>Business Application</th>
                      </tr>
                    </thead>
                    <tbody>
                      {vi.detectionCategories.map((row) => (
                        <tr key={row.category}>
                          <td><strong>{row.category}</strong></td>
                          <td>{row.capabilities}</td>
                          <td>{row.application}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p style={{ fontSize: '0.8rem', color: 'var(--slate-500)', fontStyle: 'italic', marginTop: 8 }}>
                  {vi.detectionNote}
                </p>
              </div>

              <div className="grid-2" style={{ alignItems: 'start' }}>
                <article className="card">
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    04 · How It Works (5-Step Workflow)
                  </span>
                  <h3>From Camera Feed to Proactive Action</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {vi.workflowSteps.map((s) => (
                      <div key={s.step} className="case-block" style={{ padding: '12px 15px' }}>
                        <h4>{s.step} · {s.title}</h4>
                        <p className="body-sm">{s.detail}</p>
                      </div>
                    ))}
                  </div>
                </article>

                <article className="card">
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    Applied Scenario
                  </span>
                  <h3>{vi.practicalExample.title}</h3>
                  <p className="body-sm"><strong>{vi.practicalExample.scenario}</strong></p>
                  <ul className="clean-list">
                    {vi.practicalExample.steps.map((st, idx) => (
                      <li key={idx}>{st}</li>
                    ))}
                  </ul>
                  <div className="suite-quote" style={{ marginTop: 12 }}>
                    {vi.practicalExample.techNote}
                  </div>
                </article>
              </div>
            </div>
          </section>

          {/* Business Value, Before/After, Differentiators & Competitive Landscape */}
          <section className="section">
            <div className="container">
              <div className="grid-2" style={{ alignItems: 'start' }}>
                <article className="card">
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    05 · Business Value Proposition
                  </span>
                  <h3>6 Core Value Drivers</h3>
                  <div className="suite-table-wrap">
                    <table className="suite-table">
                      <thead>
                        <tr>
                          <th>Value Driver</th>
                          <th>Business Value</th>
                        </tr>
                      </thead>
                      <tbody>
                        {vi.valueDrivers.map((row) => (
                          <tr key={row.driver}>
                            <td><strong>{row.driver}</strong></td>
                            <td>{row.value}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </article>

                <article className="card">
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    Expected Business Outcomes
                  </span>
                  <h3>Current State vs With VisionInc</h3>
                  <div className="suite-table-wrap">
                    <table className="suite-table">
                      <thead>
                        <tr>
                          <th>Current State</th>
                          <th>With VisionInc</th>
                        </tr>
                      </thead>
                      <tbody>
                        {vi.beforeAfter.map((row) => (
                          <tr key={row.current}>
                            <td>{row.current}</td>
                            <td><strong>{row.withVisionInc}</strong></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </article>
              </div>

              <div className="grid-2" style={{ marginTop: 24, alignItems: 'start' }}>
                <article className="card">
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    06 · Key Differentiators (9 Advantages)
                  </span>
                  <h3>Customer Advantages</h3>
                  <div className="suite-table-wrap">
                    <table className="suite-table">
                      <thead>
                        <tr>
                          <th>Differentiator</th>
                          <th>Customer Advantage</th>
                        </tr>
                      </thead>
                      <tbody>
                        {vi.differentiators.map((row) => (
                          <tr key={row.differentiator}>
                            <td><strong>{row.differentiator}</strong></td>
                            <td>{row.advantage}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </article>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                  <article className="card">
                    <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                      ROI &amp; Pilot Validation
                    </span>
                    <h3>Recommended Pilot KPIs</h3>
                    <ul className="clean-list">
                      {vi.pilotKpis.map((kpi, idx) => (
                        <li key={idx}>{kpi}</li>
                      ))}
                    </ul>
                    <div className="placeholder-inline" style={{ marginTop: 8, fontSize: '0.82rem' }}>
                      {vi.pilotApproach}
                    </div>
                  </article>

                  <article className="card">
                    <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                      Competitive Landscape
                    </span>
                    <h3>Market Participants</h3>
                    <ul className="clean-list">
                      {vi.competitors.map((c) => (
                        <li key={c.group}>
                          <strong>{c.group}:</strong> {c.names}
                        </li>
                      ))}
                    </ul>
                    <div className="placeholder-inline" style={{ marginTop: 8, fontSize: '0.82rem' }}>
                      {vi.intendedDifferentiation}
                    </div>
                  </article>
                </div>
              </div>
            </div>
          </section>

          {/* Target Market, Commercial Model (INR Pricing), Strategy & Roadmap */}
          <section className="section section--subtle">
            <div className="container">
              <div className="card" style={{ marginBottom: 24 }}>
                <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                  07 · Commercial Model &amp; Packaging
                </span>
                <h3>Subscription + Per-Camera Pricing</h3>
                <div className="suite-quote" style={{ marginBottom: 12 }}>
                  <strong>{vi.pricingFormula}</strong>
                </div>
                <div className="suite-table-wrap">
                  <table className="suite-table">
                    <thead>
                      <tr>
                        <th>Parameter</th>
                        <th>Starter</th>
                        <th>Mid-Market</th>
                        <th>Enterprise</th>
                      </tr>
                    </thead>
                    <tbody>
                      {vi.pricingRows.map((row) => (
                        <tr key={row.param}>
                          <td><strong>{row.param}</strong></td>
                          <td className="mono-cell">{row.starter}</td>
                          <td className="mono-cell">{row.midMarket}</td>
                          <td className="mono-cell">{row.enterprise}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p style={{ fontSize: '0.8rem', color: 'var(--slate-500)', fontStyle: 'italic', marginTop: 10 }}>
                  {vi.pricingNote}
                </p>

                <div className="grid-3" style={{ marginTop: 16 }}>
                  {vi.commercialStrategy.map((cs, idx) => (
                    <div key={cs.phase} className="case-block" style={{ padding: 14 }}>
                      <h4>0{idx + 1} · {cs.phase}</h4>
                      <p className="body-sm">{cs.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid-2" style={{ alignItems: 'start' }}>
                <article className="card">
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    Target Industries (8 Verticals)
                  </span>
                  <h3>Market Applications</h3>
                  <div className="suite-table-wrap">
                    <table className="suite-table">
                      <thead>
                        <tr>
                          <th>Industry</th>
                          <th>Potential Applications</th>
                        </tr>
                      </thead>
                      <tbody>
                        {vi.targetIndustries.map((row) => (
                          <tr key={row.industry}>
                            <td><strong>{row.industry}</strong></td>
                            <td>{row.applications}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="suite-quote" style={{ marginTop: 10 }}>
                    <strong>Primary Focus:</strong> {vi.primaryMarketFocus}
                  </div>
                </article>

                <article className="card">
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    08 · Product Roadmap &amp; Future Direction
                  </span>
                  <h3>Current Foundation vs Future Opportunities</h3>
                  <div className="case-block">
                    <h4>Current Foundation</h4>
                    <ul className="clean-list" style={{ marginTop: 6 }}>
                      {vi.currentFoundation.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="case-block" style={{ marginTop: 10 }}>
                    <h4>Future Opportunities</h4>
                    <ul className="clean-list" style={{ marginTop: 6 }}>
                      {vi.futureOpportunities.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <p style={{ fontSize: '0.8rem', color: 'var(--slate-500)', fontStyle: 'italic', marginTop: 8 }}>
                    {vi.roadmapNote}
                  </p>
                </article>
              </div>
            </div>
          </section>

          {/* My Contribution, Business Impact, Pre-Release Priorities & Executive Summary */}
          <section className="section">
            <div className="container">
              <div className="section-head">
                <div className="section-head-copy">
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    09 · My Contribution · {vi.pmRoleHeadline}
                  </span>
                  <h2>My Product Leadership Contribution</h2>
                  <p className="lead">{vi.pmRoleIntro}</p>
                </div>
                <RoleBadge role={product.ownershipRole} />
              </div>

              <div className="grid-3">
                {vi.pmContributions.map((c, idx) => (
                  <article key={c.title} className="card">
                    <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                      0{idx + 1}
                    </span>
                    <h3>{c.title}</h3>
                    <ul className="clean-list">
                      {c.points.map((pt, i) => (
                        <li key={i}>{pt}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>

              <div className="grid-2" style={{ marginTop: 26, alignItems: 'start' }}>
                <article className="card">
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    Contribution → Intended Business Impact
                  </span>
                  <h3>Business Impact Matrix</h3>
                  <div className="suite-table-wrap">
                    <table className="suite-table">
                      <thead>
                        <tr>
                          <th>Dimension</th>
                          <th>Contribution</th>
                          <th>Intended Business Impact</th>
                        </tr>
                      </thead>
                      <tbody>
                        {vi.businessImpactMatrix.map((row) => (
                          <tr key={row.dimension}>
                            <td><strong>{row.dimension}</strong></td>
                            <td>{row.contribution}</td>
                            <td>{row.impact}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="placeholder-inline" style={{ marginTop: 10, fontSize: '0.82rem' }}>
                    {vi.impactNote}
                  </div>
                </article>

                <article className="card">
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    10 · Commercial Release Readiness (7 Priorities)
                  </span>
                  <h3>Key Priorities Before Wider Release</h3>
                  <div className="suite-table-wrap">
                    <table className="suite-table">
                      <thead>
                        <tr>
                          <th>Area</th>
                          <th>Priority</th>
                        </tr>
                      </thead>
                      <tbody>
                        {vi.preReleasePriorities.map((row) => (
                          <tr key={row.area}>
                            <td><strong>{row.area}</strong></td>
                            <td>{row.priority}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </article>
              </div>

              {/* Executive Summary Banner */}
              <div className="suite-positioning dark-surface" style={{ marginTop: 28 }}>
                <span className="mono-label" style={{ color: '#93c5fd' }}>
                  11 · Executive Summary &amp; Strategic Vision
                </span>
                <h2 style={{ color: '#fff', marginTop: 8 }}>{vi.strategicVisionHeadline}</h2>
                <p className="lead lead--dark" style={{ marginTop: 6, fontWeight: 600, color: '#93c5fd' }}>
                  {vi.strategicVisionSubline}
                </p>
                <div className="grid-3" style={{ marginTop: 22 }}>
                  {vi.executivePrinciples.map((p, idx) => (
                    <div key={p.title} className="kpi-card">
                      <div className="mono-label" style={{ color: '#93c5fd', fontSize: '0.7rem' }}>
                        0{idx + 1} · {p.title}
                      </div>
                      <p style={{ fontSize: '0.88rem', color: '#cbd5e1', marginTop: 6, lineHeight: 1.55 }}>
                        {p.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </>
      )}

      {/* My Contributions & Business Impact (Editable, Zero Fabrication) */}
      <section className={`section${suite || vi ? ' section--subtle' : ''}`}>
        <div className="container">
          {!brief && !da && !cr && !mo && !orch && !vi && (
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
          )}

          {/* Product Switcher */}
          <div
            style={{
              marginTop: brief || da || cr || mo || orch || vi ? 0 : 42,
              paddingTop: brief || da || cr || mo || orch || vi ? 0 : 24,
              borderTop: brief || da || cr || mo || orch || vi ? 'none' : '1px solid var(--slate-200)',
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
