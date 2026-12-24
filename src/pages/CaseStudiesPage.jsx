import React, { useEffect, useState } from 'react';
import { CASE_STUDIES, PRODUCTS } from '../data/portfolioData';
import RoleBadge from '../components/RoleBadge';

export default function CaseStudiesPage({ initialSlug, navigate }) {
  const [selectedSlug, setSelectedSlug] = useState(
    initialSlug || CASE_STUDIES[0].slug
  );

  useEffect(() => {
    if (initialSlug) {
      setSelectedSlug(initialSlug);
    }
  }, [initialSlug]);

  const activeStudy =
    CASE_STUDIES.find((c) => c.slug === selectedSlug) || CASE_STUDIES[0];

  const linkedProduct = PRODUCTS.find(
    (p) => p.name.toLowerCase() === activeStudy.relatedProduct.toLowerCase()
  );

  return (
    <>
      <section className="page-band dark-surface">
        <div className="container" style={{ maxWidth: 860 }}>
          <span className="mono-label" style={{ color: '#93c5fd' }}>
            Executive Case Studies
          </span>
          <h1 style={{ marginTop: 10 }}>
            Product Strategy, Trade-Offs &amp; Enterprise Execution
          </h1>
          <p className="lead lead--dark" style={{ marginTop: 14 }}>
            Structured decision narratives covering Problem, Strategy, Solution, Trade-Offs, Execution, and verified Outcomes.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {/* Case Study Selector Pills */}
          <div className="filter-pills" style={{ marginBottom: 26 }}>
            {CASE_STUDIES.map((cs, idx) => (
              <button
                key={cs.slug}
                type="button"
                className={`filter-pill${activeStudy.slug === cs.slug ? ' active' : ''}`}
                onClick={() => setSelectedSlug(cs.slug)}
              >
                0{idx + 1}. {cs.pillLabel || `${cs.relatedProduct} — ${cs.tag.split('·')[0].trim()}`}
              </button>
            ))}
          </div>

          {/* Active Case Study Deep-Dive */}
          <article className="card" style={{ padding: 32 }}>
            <div className="card-top-row">
              <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                {activeStudy.tag} · {activeStudy.readingTime}
              </span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                {activeStudy.statusBadge && <span className="status-pill">{activeStudy.statusBadge}</span>}
                <RoleBadge role={activeStudy.ownershipRole} />
              </div>
            </div>

            <h2 style={{ marginTop: 4 }}>{activeStudy.title}</h2>

            {(linkedProduct || activeStudy.linkedProjectSlug) && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                {activeStudy.linkedProjectSlug && (
                  <button
                    type="button"
                    className="btn btn--navy btn--sm"
                    onClick={() => navigate('project-detail', activeStudy.linkedProjectSlug)}
                  >
                    Open Full Project Blueprint →
                  </button>
                )}
                {linkedProduct && (
                  <button
                    type="button"
                    className="btn btn--outline btn--sm"
                    onClick={() => navigate('product-detail', linkedProduct.slug)}
                  >
                    Inspect Related Product: {linkedProduct.name} →
                  </button>
                )}
              </div>
            )}

            <div className="case-grid">
              <div className="case-block">
                <h4>01 · Problem</h4>
                <p className="body-sm">{activeStudy.problem}</p>
              </div>

              <div className="case-block">
                <h4>02 · Strategy</h4>
                <p className="body-sm">{activeStudy.strategy}</p>
              </div>

              <div className="case-block">
                <h4>03 · Solution</h4>
                <p className="body-sm">{activeStudy.solution}</p>
              </div>

              <div className="case-block">
                <h4>04 · Strategic Trade-Offs</h4>
                <ul className="clean-list">
                  {activeStudy.tradeoffs.map((t, i) => (
                    <li key={i}>{t}</li>
                  ))}
                </ul>
              </div>

              <div className="case-block">
                <h4>05 · Execution</h4>
                <p className="body-sm">{activeStudy.execution}</p>
              </div>

              <div className="case-block">
                <h4>
                  {activeStudy.outcomes.some((o) => o.startsWith('[Editable'))
                    ? '06 · Outcomes (Editable)'
                    : '06 · Deployment Outcomes & Measures'}
                </h4>
                {activeStudy.outcomes.some((o) => o.startsWith('[Editable')) ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {activeStudy.outcomes.map((o, i) => (
                      <div key={i} className="placeholder-inline" style={{ padding: '8px 10px' }}>
                        {o}
                      </div>
                    ))}
                  </div>
                ) : (
                  <ul className="clean-list">
                    {activeStudy.outcomes.map((o, i) => (
                      <li key={i}>{o}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            {activeStudy.metricsTable && (
              <div style={{ marginTop: 22, paddingTop: 18, borderTop: '1px solid var(--slate-200)' }}>
                <div className="mono-label" style={{ color: 'var(--blue-600)', marginBottom: 10 }}>
                  {activeStudy.metricsTable.title}
                </div>
                <div className="suite-table-wrap">
                  <table className="suite-table">
                    <thead>
                      <tr>
                        {activeStudy.metricsTable.columns.map((col) => (
                          <th key={col}>{col}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {activeStudy.metricsTable.rows.map((row, idx) => (
                        <tr key={idx}>
                          <td><strong>{row[0]}</strong></td>
                          <td className="mono-cell" style={{ whiteSpace: 'normal' }}>{row[1]}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </article>
        </div>
      </section>
    </>
  );
}
