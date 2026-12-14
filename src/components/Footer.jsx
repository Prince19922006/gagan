import React from 'react';
import { PROFILE, PRODUCTS } from '../data/portfolioData';
import { downloadResume } from '../utils/resumeDownload';

export default function Footer({ navigate }) {
  return (
    <footer className="site-footer" role="contentinfo">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="brand-mark" onClick={() => navigate('home')}>
              <div className="brand-monogram">{PROFILE.monogram}</div>
              <div>
                <div className="brand-title">{PROFILE.name}</div>
                <div className="brand-sub">{PROFILE.corePositioning}</div>
              </div>
            </div>
            <p className="body-sm" style={{ color: '#94a3b8', marginTop: 14, maxWidth: 340 }}>
              Executive AI Product Management, Agentic AI Platforms, Enterprise Transformation, and Agile Delivery Leadership.
            </p>
          </div>

          <div>
            <div className="footer-col-title">Navigation</div>
            <ul className="footer-links">
              <li><button type="button" onClick={() => navigate('home')}>Home</button></li>
              <li><button type="button" onClick={() => navigate('about')}>About Me</button></li>
              <li><button type="button" onClick={() => navigate('projects')}>Enterprise Projects</button></li>
              <li><button type="button" onClick={() => navigate('skills')}>Skills &amp; Expertise</button></li>
              <li><button type="button" onClick={() => navigate('case-studies')}>Case Studies</button></li>
            </ul>
          </div>

          <div>
            <div className="footer-col-title">Flagship Products</div>
            <ul className="footer-links">
              {PRODUCTS.map((p) => (
                <li key={p.slug}>
                  <button type="button" onClick={() => navigate('product-detail', p.slug)}>
                    {p.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="footer-col-title">Connect</div>
            <ul className="footer-links">
              <li><button type="button" onClick={() => navigate('contact')}>Contact &amp; Inquiries</button></li>
              <li><button type="button" onClick={downloadResume}>Download Resume</button></li>
              <li><a href={PROFILE.linkedin} target="_blank" rel="noreferrer">LinkedIn Profile ↗</a></li>
              <li><a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 {PROFILE.name}. All content centrally managed in src/data/portfolioData.js.</span>
          <span>Building Intelligent Products. Delivering Business Impact.</span>
        </div>
      </div>
    </footer>
  );
}
