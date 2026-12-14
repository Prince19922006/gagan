import React, { useState } from 'react';
import { CERTIFICATIONS, PROFILE } from '../data/portfolioData';
import { downloadResume } from '../utils/resumeDownload';

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    organization: '',
    topic: 'AI Product Leadership Role',
    message: '',
  });
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.includes('@') || !form.message.trim()) {
      setError('Please enter your name, a valid email address, and a brief message.');
      return;
    }
    setError('');
    const record = { ...form, submittedAt: new Date().toLocaleString() };
    try {
      const prev = JSON.parse(localStorage.getItem('portfolio_inquiries_v1') || '[]');
      localStorage.setItem('portfolio_inquiries_v1', JSON.stringify([record, ...prev]));
    } catch {
      // Ignore storage restrictions
    }
    setSubmitted(record);
    setForm({
      name: '',
      email: '',
      organization: '',
      topic: 'AI Product Leadership Role',
      message: '',
    });
  };

  return (
    <>
      <section className="page-band dark-surface">
        <div className="container" style={{ maxWidth: 860 }}>
          <span className="mono-label" style={{ color: '#93c5fd' }}>
            Certifications &amp; Contact
          </span>
          <h1 style={{ marginTop: 10 }}>Let’s Build Intelligent Products Together</h1>
          <p className="lead lead--dark" style={{ marginTop: 14 }}>
            {PROFILE.availability}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container grid-2" style={{ alignItems: 'start' }}>
          {/* Direct Links & Certifications */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div className="card">
              <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                Direct Channels
              </span>
              <h2>Connect Directly</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div className="placeholder-inline">
                  <strong>Email:</strong>{' '}
                  <a href={`mailto:${PROFILE.email}`} style={{ color: 'var(--blue-600)', fontWeight: 600 }}>
                    {PROFILE.email}
                  </a>
                </div>
                <div className="placeholder-inline">
                  <strong>LinkedIn:</strong>{' '}
                  <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" style={{ color: 'var(--blue-600)', fontWeight: 600 }}>
                    {PROFILE.linkedin} ↗
                  </a>
                </div>
                <div className="placeholder-inline">
                  <strong>Location:</strong> {PROFILE.location}
                </div>
              </div>
              <div className="cta-row" style={{ marginTop: 8 }}>
                <button type="button" className="btn btn--primary" onClick={downloadResume}>
                  Download Resume ↓
                </button>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn--outline"
                >
                  GitHub ↗
                </a>
              </div>
            </div>

            <div className="card">
              <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
                Certifications
              </span>
              <h3>Credentials &amp; Continuous Learning</h3>
              {CERTIFICATIONS.map((c, idx) => (
                <div key={idx} className="placeholder-inline">
                  <div style={{ fontWeight: 600, color: 'var(--slate-900)' }}>{c.title}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--slate-600)', marginTop: 2 }}>
                    {c.issuer} · {c.year} · {c.credentialId}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Working Contact Form */}
          <div className="card">
            <span className="mono-label" style={{ color: 'var(--blue-600)' }}>
              Send a Message
            </span>
            <h2>Executive Inquiry Form</h2>
            <p className="body-sm">
              Share context around your leadership role, enterprise AI initiative, or advisory opportunity.
            </p>

            {submitted && (
              <div
                style={{
                  background: '#ecfdf5',
                  border: '1px solid #6ee7b7',
                  color: '#065f46',
                  borderRadius: 10,
                  padding: 14,
                  fontSize: '0.9rem',
                }}
              >
                <strong>Thank you, {submitted.name}!</strong> Your inquiry regarding{' '}
                <em>{submitted.topic}</em> has been recorded locally ({submitted.submittedAt}). You can also email directly via{' '}
                <a
                  href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(submitted.topic)}&body=${encodeURIComponent(submitted.message)}`}
                  style={{ textDecoration: 'underline', fontWeight: 600 }}
                >
                  your mail client ↗
                </a>
                .
              </div>
            )}

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div className="form-grid">
                <div className="field">
                  <label htmlFor="c-name">Full Name *</label>
                  <input
                    id="c-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Alex Morgan"
                    required
                  />
                </div>
                <div className="field">
                  <label htmlFor="c-email">Work Email *</label>
                  <input
                    id="c-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="alex@enterprise.com"
                    required
                  />
                </div>
              </div>

              <div className="form-grid">
                <div className="field">
                  <label htmlFor="c-org">Organization</label>
                  <input
                    id="c-org"
                    type="text"
                    value={form.organization}
                    onChange={(e) => setForm({ ...form, organization: e.target.value })}
                    placeholder="Company / Enterprise"
                  />
                </div>
                <div className="field">
                  <label htmlFor="c-topic">Inquiry Type</label>
                  <select
                    id="c-topic"
                    value={form.topic}
                    onChange={(e) => setForm({ ...form, topic: e.target.value })}
                  >
                    <option>AI Product Leadership Role</option>
                    <option>Enterprise AI Advisory</option>
                    <option>Product / Platform Collaboration</option>
                    <option>Speaking / Executive Panel</option>
                  </select>
                </div>
              </div>

              <div className="field">
                <label htmlFor="c-msg">Message *</label>
                <textarea
                  id="c-msg"
                  rows="5"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Share a brief overview of your goals, product scope, or timeline..."
                  required
                />
              </div>

              {error && (
                <div style={{ color: '#dc2626', fontSize: '0.88rem', fontWeight: 600 }}>
                  {error}
                </div>
              )}

              <button type="submit" className="btn btn--primary" style={{ width: 'fit-content' }}>
                Send Executive Inquiry →
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
