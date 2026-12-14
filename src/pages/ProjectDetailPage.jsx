import React from 'react';
import { PROJECTS } from '../data/portfolioData';
import RoleBadge from '../components/RoleBadge';

export default function ProjectDetailPage({ slug, navigate }) {
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  const project = index >= 0 ? PROJECTS[index] : PROJECTS[0];
  const nextProject = PROJECTS[(index + 1) % PROJECTS.length];

  return (
    <>
      <section className="page-band dark-surface">
        <div className="container" style={{ maxWidth: 920 }}>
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
            <RoleBadge role={project.ownershipRole} />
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
              Next Project: {nextProject.domain} →
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
