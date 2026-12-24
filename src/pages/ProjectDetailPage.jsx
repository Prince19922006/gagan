import React from 'react';
import { PROJECTS } from '../data/portfolioData';
import RoleBadge from '../components/RoleBadge';

export default function ProjectDetailPage({ slug, navigate }) {
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  const project = index >= 0 ? PROJECTS[index] : PROJECTS[0];
  const prevProject = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(index + 1) % PROJECTS.length];
  const bp = project.detailedBlueprint;

  return (
    <>
      <section className="page-band dark-surface">
        <div className="container" style={{ maxWidth: 960 }}>
          <button
            type="button"
            className="btn btn--ghost-dark btn--sm"
            style={{ marginBottom: 18 }}
            onClick={() => navigate('projects')}
          >
            ← Back to Enterprise Projects
          </button>
          <div className="card-top-row" style={{ marginBottom: 12 }}>
            <span className="mono-label" style={{ color: '#93c5fd' }}>
              {project.domain}
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              {project.statusBadge && <span className="status-pill status-pill--dark">{project.statusBadge}</span>}
              <RoleBadge role={project.ownershipRole} />
            </div>
          </div>
          <h1>{project.title}</h1>
          <p className="lead lead--dark" style={{ marginTop: 12 }}>
            {project.summary}
          </p>
          <p className="mono-label" style={{ color: '#94a3b8', marginTop: 12, fontSize: '0.72rem' }}>
            Context: {project.clientContext}
          </p>
        </div>
      </section>

      {bp ? (
        <>
          {/* Project Overview & Problem / Scope */}
          <section className="section">
            <div className="container">
              <div className="card" style={{ marginBottom: 24 }}>
                <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                  Executive Snapshot
                </span>
                <h2>Project Overview</h2>
                <div className="project-kv-grid">
                  {bp.overview.map((row) => (
                    <div key={row.label} className="project-kv-item">
                      <div className="mono-label" style={{ color: 'var(--slate-500)', fontSize: '0.7rem' }}>
                        {row.label}
                      </div>
                      <div style={{ fontWeight: 600, color: 'var(--slate-900)', marginTop: 4, fontSize: '0.92rem' }}>
                        {row.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {bp.journeyStates && (
                <div className="card" style={{ marginBottom: 24 }}>
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    {bp.journeyLabel || 'Orchestrated Journey State Machine'}
                  </span>
                  <h3>{bp.journeyTitle || 'End-to-End Assisted Origination Flow'}</h3>
                  <div className="suite-hierarchy-chain">
                    {bp.journeyStates.map((state, idx) => (
                      <React.Fragment key={state}>
                        <span className="suite-chain-node">{state}</span>
                        {idx < bp.journeyStates.length - 1 && (
                          <span className="suite-chain-arrow" aria-hidden="true">→</span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              )}

              <div className="grid-2" style={{ alignItems: 'start' }}>
                <article className="card">
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    01 · Problem Statement
                  </span>
                  <h2>Enterprise Challenge</h2>
                  <ul className="clean-list">
                    {bp.problemStatement.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </article>

                <article className="card">
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    02 · Project Scope
                  </span>
                  <h2>Scope, Integrations &amp; Boundaries</h2>
                  <ul className="clean-list">
                    {bp.projectScope.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </article>
              </div>
            </div>
          </section>

          {/* Solution Approach & Business Value */}
          <section className="section section--subtle">
            <div className="container">
              <div className="grid-2" style={{ alignItems: 'start' }}>
                <article className="card">
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    03 · Solution Approach
                  </span>
                  <h2>Architecture, Execution &amp; Delivery Model</h2>
                  <ul className="clean-list">
                    {bp.solutionApproach.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                  <div style={{ marginTop: 12, paddingTop: 14, borderTop: '1px solid var(--slate-200)' }}>
                    <div className="mono-label" style={{ color: 'var(--slate-500)', marginBottom: 10 }}>
                      Platforms &amp; Technologies
                    </div>
                    <div className="chip-row">
                      {project.technologies.map((t) => (
                        <span key={t} className="tech-chip">{t}</span>
                      ))}
                    </div>
                  </div>
                </article>

                <article className="card">
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    04 · Business Value
                  </span>
                  <h2>Outcomes &amp; Value Realization</h2>
                  <div className="placeholder-inline" style={{ fontSize: '0.84rem' }}>
                    {bp.businessValueStatus}
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 4 }}>
                    {bp.businessValueHighlights.map((kpi) => (
                      <div key={kpi.label} className="case-block" style={{ padding: '12px 15px' }}>
                        <div className="mono-label" style={{ color: 'var(--blue-600)', fontSize: '0.7rem' }}>
                          {kpi.label}
                        </div>
                        <div style={{ fontWeight: 700, fontSize: '1.05rem', color: 'var(--slate-900)', marginTop: 2 }}>
                          {kpi.value}
                        </div>
                      </div>
                    ))}
                  </div>
                  {bp.businessValueTables &&
                    bp.businessValueTables.map((tbl) => (
                      <div key={tbl.title} style={{ marginTop: 12 }}>
                        <div className="mono-label" style={{ color: 'var(--slate-500)', marginBottom: 8 }}>
                          {tbl.title}
                        </div>
                        <div className="suite-table-wrap">
                          <table className="suite-table">
                            <thead>
                              <tr>
                                {tbl.columns.map((col) => (
                                  <th key={col}>{col}</th>
                                ))}
                              </tr>
                            </thead>
                            <tbody>
                              {tbl.rows.map((row, rIdx) => (
                                <tr key={rIdx}>
                                  <td><strong>{row[0]}</strong></td>
                                  <td className="mono-cell">{row[1]}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    ))}
                  {bp.businessValueDetails && bp.businessValueDetails.length > 0 && (
                    <ul className="clean-list" style={{ marginTop: 8 }}>
                      {bp.businessValueDetails.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  )}
                </article>
              </div>
            </div>
          </section>

          {/* Risks & Mitigation + Lessons Learned + Navigation */}
          <section className="section">
            <div className="container">
              <div className={bp.lessonsLearned ? 'grid-2' : ''} style={{ alignItems: 'start' }}>
                <article className="card">
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    05 · Risks &amp; Mitigation
                  </span>
                  <h2>Risk Governance &amp; Controls</h2>
                  {bp.risksTable && bp.risksTable.length > 0 ? (
                    <div className="suite-table-wrap">
                      <table className="suite-table">
                        <thead>
                          <tr>
                            <th style={{ width: '38%' }}>Key Risk / Challenge</th>
                            <th>Mitigation</th>
                          </tr>
                        </thead>
                        <tbody>
                          {bp.risksTable.map((row, idx) => (
                            <tr key={idx}>
                              <td><strong>{row.risk}</strong></td>
                              <td>{row.mitigation}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <ul className="clean-list">
                      {bp.risksAndMitigation.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  )}
                  {bp.governanceNote && (
                    <div className="suite-quote" style={{ marginTop: 12 }}>
                      {bp.governanceNote}
                    </div>
                  )}
                </article>

                {bp.lessonsLearned && (
                  <article className="card">
                    <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                      06 · Lessons Learned
                    </span>
                    <h2>Program &amp; Leadership Takeaways</h2>
                    <ul className="clean-list">
                      {bp.lessonsLearned.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </article>
                )}
              </div>

              {bp.objective && (
                <div className="suite-positioning dark-surface" style={{ marginTop: 28 }}>
                  <span className="mono-label" style={{ color: '#93c5fd' }}>
                    Overall Project Objective
                  </span>
                  <h2 style={{ color: '#fff', marginTop: 8, fontSize: 'clamp(1.25rem, 2.2vw, 1.65rem)', lineHeight: 1.35 }}>
                    {bp.objective.headline}
                  </h2>
                  {bp.objective.strategicGoal && (
                    <p className="lead lead--dark" style={{ marginTop: 10, color: '#93c5fd', fontWeight: 600 }}>
                      Strategic Business Goal: {bp.objective.strategicGoal}
                    </p>
                  )}
                </div>
              )}

              <div
                style={{
                  marginTop: 40,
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
                  onClick={() => navigate('project-detail', prevProject.slug)}
                >
                  ← Previous Project
                </button>
                <button
                  type="button"
                  className="btn btn--navy"
                  onClick={() => navigate('project-detail', nextProject.slug)}
                >
                  Next: {nextProject.title.split(':')[0]} →
                </button>
              </div>
            </div>
          </section>
        </>
      ) : (
        <section className="section">
          <div className="container">
            <div className="grid-2">
              <article className="card">
                <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                  01 · Business Challenge
                </span>
                <h2>Problem &amp; Enterprise Context</h2>
                <p className="body-sm" style={{ fontSize: '0.96rem' }}>
                  {project.businessChallenge}
                </p>
              </article>

              <article className="card">
                <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                  02 · Solution Delivered
                </span>
                <h2>Target Architecture &amp; Approach</h2>
                <p className="body-sm" style={{ fontSize: '0.96rem' }}>
                  {project.solution}
                </p>
                <div className="chip-row" style={{ marginTop: 8 }}>
                  {project.technologies.map((t) => (
                    <span key={t} className="tech-chip">{t}</span>
                  ))}
                </div>
              </article>
            </div>

            <div className="grid-2" style={{ marginTop: 24 }}>
              <article className="card">
                <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                  03 · Responsibilities ({project.ownershipRole})
                </span>
                <h2>My Role &amp; Execution Ownership</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {project.responsibilities.map((r, i) => (
                    <div key={i} className="placeholder-inline">{r}</div>
                  ))}
                </div>
              </article>

              <article className="card">
                <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                  04 · Measurable Outcomes
                </span>
                <h2>Verified Business Impact</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {project.outcomes.map((o, i) => (
                    <div key={i} className="placeholder-inline">{o}</div>
                  ))}
                </div>
              </article>
            </div>

            <div
              style={{
                marginTop: 40,
                paddingTop: 24,
                borderTop: '1px solid var(--slate-200)',
                display: 'flex',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: 12,
              }}
            >
              <button type="button" className="btn btn--outline" onClick={() => navigate('projects')}>
                All Enterprise Projects
              </button>
              <button
                type="button"
                className="btn btn--navy"
                onClick={() => navigate('project-detail', nextProject.slug)}
              >
                Next: {nextProject.title.split(':')[0]} →
              </button>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
