import { PROFILE, PRODUCTS, PROJECTS, SKILLS, CERTIFICATIONS } from '../data/portfolioData';

export function downloadResume() {
  if (PROFILE.resumePdfUrl) {
    const link = document.createElement('a');
    link.href = PROFILE.resumePdfUrl;
    link.download = 'Gagandeep_Singh_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    link.remove();
    return;
  }

  // Honest structured resume summary template until the user drops in public/resume.pdf
  const lines = [
    `${PROFILE.name.toUpperCase()}`,
    `${PROFILE.roleTitle}`,
    `${PROFILE.corePositioning}`,
    `Email: ${PROFILE.email} | LinkedIn: ${PROFILE.linkedin} | Location: ${PROFILE.location}`,
    '',
    'EXECUTIVE POSITIONING',
    PROFILE.introStatement,
    '',
    'PRODUCT PORTFOLIO',
    ...PRODUCTS.map((p) => `- ${p.name} (${p.tagline}) [${p.ownershipRole}]: ${p.shortSummary}`),
    '',
    'ENTERPRISE PROJECTS',
    ...PROJECTS.map((pr) => `- ${pr.title} (${pr.domain}) [${pr.ownershipRole}]: ${pr.summary}`),
    '',
    'CORE SKILLS & EXPERTISE',
    ...SKILLS.map((s) => `- ${s.category}: ${s.items.join(', ')}`),
    '',
    'CERTIFICATIONS (EDITABLE)',
    ...CERTIFICATIONS.map((c) => `- ${c.title} | ${c.issuer} (${c.year})`),
    '',
    'NOTE: Replace this template by placing your resume PDF at public/resume.pdf and setting PROFILE.resumePdfUrl = "/resume.pdf" in src/data/portfolioData.js.',
  ];

  const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'Gagandeep_Singh_AI_Product_Leader_Resume.txt';
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
