import React, { useMemo, useState } from 'react';
import { PRODUCTS, PROJECTS, CASE_STUDIES, SKILLS } from '../data/portfolioData';

export default function SearchModal({ open, onClose, navigate }) {
  const [query, setQuery] = useState('');

  const items = useMemo(() => {
    const all = [
      ...PRODUCTS.map((p) => {
        const suiteText = p.suiteDetails
          ? [
              ...p.suiteDetails.coreProducts.map((sp) => `${sp.name} ${sp.focus}`),
              ...p.suiteDetails.extensionProducts.map((sp) => `${sp.name} ${sp.focus}`),
              p.suiteDetails.sharedFoundation.name,
              p.suiteDetails.sharedFoundation.focus,
            ].join(' ')
          : '';
        return {
          type: 'Product',
          title: `${p.name} — ${p.tagline}`,
          sub: `${p.category} · Role: ${p.ownershipRole}`,
          text: `${p.name} ${p.tagline} ${p.category} ${p.shortSummary} ${p.techStack.join(' ')} ${suiteText}`,
          action: () => navigate('product-detail', p.slug),
        };
      }),
      ...PROJECTS.map((pr) => ({
        type: 'Project',
        title: pr.title,
        sub: `${pr.domain}${pr.statusBadge ? ` · ${pr.statusBadge}` : ''} · Role: ${pr.ownershipRole}`,
        text: `${pr.title} ${pr.domain} ${pr.clientContext || ''} ${pr.summary} ${pr.technologies.join(' ')}`,
        action: () => navigate('project-detail', pr.slug),
      })),
      ...CASE_STUDIES.map((cs) => ({
        type: 'Case Study',
        title: cs.title,
        sub: cs.tag,
        text: `${cs.title} ${cs.tag} ${cs.problem} ${cs.strategy}`,
        action: () => navigate('case-studies', cs.slug),
      })),
      ...SKILLS.map((sk) => ({
        type: 'Skills',
        title: sk.category,
        sub: sk.items.slice(0, 3).join(' · '),
        text: `${sk.category} ${sk.items.join(' ')}`,
        action: () => navigate('skills'),
      })),
    ];

    const q = query.trim().toLowerCase();
    if (!q) return all.slice(0, 10);
    return all.filter((i) => i.text.toLowerCase().includes(q));
  }, [query, navigate]);

  if (!open) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Global portfolio search"
      onClick={onClose}
    >
      <div className="search-modal" onClick={(e) => e.stopPropagation()}>
        <div className="search-modal-head">
          <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
            Search
          </span>
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search SAPSUITE, AgentHub, Full-Insights, Code Renew, MachineOPs, DataAlign..."
          />
          <button type="button" className="btn btn--outline btn--sm" onClick={onClose}>
            Esc
          </button>
        </div>
        <div className="search-results">
          {items.length === 0 ? (
            <div className="body-sm" style={{ padding: 18, textAlign: 'center' }}>
              No matches found for "{query}".
            </div>
          ) : (
            items.map((item, idx) => (
              <button
                key={idx}
                type="button"
                className="search-item"
                onClick={() => {
                  item.action();
                  setQuery('');
                  onClose();
                }}
              >
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.92rem', color: 'var(--slate-900)' }}>
                    {item.title}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--slate-500)' }}>{item.sub}</div>
                </div>
                <span className="tech-chip">{item.type}</span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
