import React, { useMemo, useState } from 'react';
import { PROJECTS } from '../data/portfolioData';
import RoleBadge from '../components/RoleBadge';

const DOMAINS = ['All', 'SAP Transformation', 'Retail & Consumer', 'Enterprise AI', 'BFSI', 'Healthcare', 'Automation'];

export default function ProjectsPage({ navigate }) {
  const [domain, setDomain] = useState('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS.filter((pr) => {
      const domMatch = domain === 'All' || pr.domain === domain;
      const textMatch =
        !q ||
        `${pr.title} ${pr.domain} ${pr.clientContext || ''} ${pr.summary} ${pr.technologies.join(' ')}`
          .toLowerCase()
          .includes(q);
      return domMatch && textMatch;
    });
  }, [domain, query]);

  return (
    <>
      <section className="page-band dark-surface">
        <div className="container" style={{ maxWidth: 860 }}>
          <span className="mono-label" style={{ color: '#93c5fd' }}>
            Project Portfolio
          </span>
          <h1 style={{ marginTop: 10 }}>Enterprise Transformation &amp; AI Delivery Programs</h1>
          <p className="lead lead--dark" style={{ marginTop: 14 }}>
            Cross-industry initiatives spanning SAP Transformation, Retail &amp; Consumer, Enterprise AI, BFSI, Healthcare, and Intelligent Automation—structured around problem statements, scope, solution architecture, measurable business value, and risk governance.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="toolbar">
            <div className="filter-pills" role="group" aria-label="Filter projects by industry">
              {DOMAINS.map((d) => (
                <button
                  key={d}
                  type="button"
                  className={`filter-pill${domain === d ? ' active' : ''}`}
                  onClick={() => setDomain(d)}
                >
                  {d === 'All' ? `All (${PROJECTS.length})` : d}
                </button>
              ))}
            </div>
            <input
              type="search"
              className="search-input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects or technologies..."
              aria-label="Search projects"
            />
          </div>

          <div className="grid-2">
            {filtered.map((pr) => (
              <article
                key={pr.slug}
                className="card card--interactive"
                onClick={() => navigate('project-detail', pr.slug)}
              >
                <div className="card-top-row">
                  <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                    {pr.domain}
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                    {pr.statusBadge && <span className="status-pill">{pr.statusBadge}</span>}
                    <RoleBadge role={pr.ownershipRole} />
                  </div>
                </div>
                <h2 style={{ fontSize: '1.3rem' }}>{pr.title}</h2>
                <p className="body-sm">{pr.summary}</p>
                <div className="chip-row">
                  {pr.technologies.slice(0, 4).map((t) => (
                    <span key={t} className="tech-chip">{t}</span>
                  ))}
                </div>
                <div style={{ marginTop: 'auto', paddingTop: 10, fontWeight: 600, fontSize: '0.88rem', color: 'var(--blue-600)' }}>
                  Open Project Blueprint →
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
