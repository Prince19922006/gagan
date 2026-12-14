import React, { useState } from 'react';
import { PROFILE } from '../data/portfolioData';
import { downloadResume } from '../utils/resumeDownload';

const LINKS = [
  { key: 'home', label: 'Home' },
  { key: 'about', label: 'About' },
  { key: 'products', label: 'Products' },
  { key: 'projects', label: 'Projects' },
  { key: 'skills', label: 'Skills' },
  { key: 'case-studies', label: 'Case Studies' },
  { key: 'contact', label: 'Contact' },
];

export default function Navbar({ route, navigate, onOpenSearch }) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const go = (target) => {
    setDrawerOpen(false);
    navigate(target);
  };

  return (
    <>
      <header className="site-header" role="banner">
        <div className="container header-inner">
          <div
            className="brand-mark"
            role="button"
            tabIndex={0}
            onClick={() => go('home')}
            onKeyDown={(e) => e.key === 'Enter' && go('home')}
          >
            <div className="brand-monogram">{PROFILE.monogram}</div>
            <div>
              <div className="brand-title">{PROFILE.name}</div>
              <div className="brand-sub">AI Product Leader</div>
            </div>
          </div>

          <nav aria-label="Primary navigation">
            <ul className="nav-list">
              {LINKS.map((item) => {
                const isActive =
                  route.page === item.key ||
                  (item.key === 'products' && route.page === 'product-detail') ||
                  (item.key === 'projects' && route.page === 'project-detail');
                return (
                  <li key={item.key}>
                    <button
                      type="button"
                      className={`nav-btn${isActive ? ' active' : ''}`}
                      onClick={() => go(item.key)}
                    >
                      {item.label}
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="search-trigger"
              onClick={onOpenSearch}
              aria-label="Search portfolio"
            >
              <span>Search</span>
              <span className="kbd">⌘K</span>
            </button>
            <button
              type="button"
              className="btn btn--primary btn--sm desktop-only"
              onClick={downloadResume}
            >
              Resume ↓
            </button>
            <button
              type="button"
              className="mobile-toggle"
              aria-label="Toggle navigation menu"
              onClick={() => setDrawerOpen((o) => !o)}
            >
              {drawerOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>
      </header>

      {drawerOpen && (
        <div className="mobile-drawer" role="navigation" aria-label="Mobile menu">
          {LINKS.map((item) => (
            <button
              key={item.key}
              type="button"
              className={`nav-btn${route.page === item.key ? ' active' : ''}`}
              onClick={() => go(item.key)}
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            className="btn btn--primary btn--sm"
            style={{ marginTop: 8 }}
            onClick={() => {
              setDrawerOpen(false);
              downloadResume();
            }}
          >
            Download Resume ↓
          </button>
        </div>
      )}
    </>
  );
}
