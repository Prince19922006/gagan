import React, { useMemo, useState } from 'react';
import { PRODUCTS } from '../data/portfolioData';
import RoleBadge from '../components/RoleBadge';

const ROLES = ['All', 'Led', 'Managed', 'Contributed'];

export default function ProductsPage({ navigate }) {
  const [roleFilter, setRoleFilter] = useState('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const roleMatch = roleFilter === 'All' || p.ownershipRole === roleFilter;
      const suiteText = p.suiteDetails
        ? [
            ...p.suiteDetails.coreProducts.map((sp) => `${sp.name} ${sp.focus}`),
            ...p.suiteDetails.extensionProducts.map((sp) => `${sp.name} ${sp.focus}`),
            p.suiteDetails.sharedFoundation.name,
            p.suiteDetails.sharedFoundation.focus,
          ].join(' ')
        : '';
      const textMatch =
        !q ||
        `${p.name} ${p.tagline} ${p.category} ${p.shortSummary} ${p.techStack.join(' ')} ${suiteText}`
          .toLowerCase()
          .includes(q);
      return roleMatch && textMatch;
    });
  }, [roleFilter, query]);

  return (
    <>
      <section className="page-band dark-surface">
        <div className="container" style={{ maxWidth: 860 }}>
          <span className="mono-label" style={{ color: '#93c5fd' }}>
            Product Portfolio
          </span>
          <h1 style={{ marginTop: 10 }}>Enterprise AI &amp; Transformation Products</h1>
          <p className="lead lead--dark" style={{ marginTop: 14 }}>
            Eight flagship products spanning Agentic AI, Enterprise Intelligence, Data Harmonization, Video AI, BFSI Automation, Code Modernization, MLOps, and AI-Native SAP S/4HANA Transformation—with clear distinction between products Led, Managed, or Contributed to.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="toolbar">
            <div className="filter-pills" role="group" aria-label="Filter products by role">
              {ROLES.map((r) => (
                <button
                  key={r}
                  type="button"
                  className={`filter-pill${roleFilter === r ? ' active' : ''}`}
                  onClick={() => setRoleFilter(r)}
                >
                  {r === 'All' ? `All Products (${PRODUCTS.length})` : `Role: ${r}`}
                </button>
              ))}
            </div>
            <input
              type="search"
              className="search-input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products or tech stack..."
              aria-label="Search products"
            />
          </div>

          {filtered.length === 0 ? (
            <div className="card" style={{ textAlign: 'center', padding: 36 }}>
              <h3>No matching products</h3>
              <p className="body-sm">Try resetting your search or role filter.</p>
            </div>
          ) : (
            <div className="grid-2">
              {filtered.map((p) => (
                <article
                  key={p.slug}
                  className="card card--interactive"
                  onClick={() => navigate('product-detail', p.slug)}
                >
                  <div className="card-top-row">
                    <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                      {p.category}
                    </span>
                    <RoleBadge role={p.ownershipRole} />
                  </div>
                  <div>
                    <h2 style={{ fontSize: '1.45rem' }}>{p.name}</h2>
                    <div style={{ fontWeight: 600, color: 'var(--slate-700)', marginTop: 2 }}>
                      {p.tagline}
                    </div>
                  </div>
                  <p className="body-sm">{p.shortSummary}</p>
                  <div className="chip-row" style={{ marginTop: 4 }}>
                    {p.techStack.slice(0, 4).map((t) => (
                      <span key={t} className="tech-chip">{t}</span>
                    ))}
                  </div>
                  <div
                    style={{
                      marginTop: 'auto',
                      paddingTop: 12,
                      borderTop: '1px solid var(--slate-100)',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                    }}
                  >
                    <span className="placeholder-tag">{p.roleEditableHint}</span>
                    <span style={{ fontWeight: 600, fontSize: '0.88rem', color: 'var(--blue-600)' }}>
                      View Dedicated Page →
                    </span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
