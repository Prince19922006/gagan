import React, { useCallback, useEffect, useState } from 'react';
import { PROFILE, PRODUCTS, PROJECTS } from './data/portfolioData';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import SearchModal from './components/SearchModal';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ProductsPage from './pages/ProductsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import ProjectsPage from './pages/ProjectsPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import SkillsPage from './pages/SkillsPage';
import CaseStudiesPage from './pages/CaseStudiesPage';
import ContactPage from './pages/ContactPage';

function parseHashRoute() {
  const raw = (window.location.hash || '').replace(/^#\/?/, '');
  if (!raw) return { page: 'home', slug: null };
  const [segment, slug] = raw.split('/');
  if (segment === 'products' && slug) return { page: 'product-detail', slug };
  if (segment === 'projects' && slug) return { page: 'project-detail', slug };
  if (['home', 'about', 'products', 'projects', 'skills', 'case-studies', 'contact'].includes(segment)) {
    return { page: segment, slug: slug || null };
  }
  return { page: 'home', slug: null };
}

export default function App() {
  const [route, setRoute] = useState(parseHashRoute);
  const [searchOpen, setSearchOpen] = useState(false);

  const navigate = useCallback((page, slug = null) => {
    let nextHash = `#/${page}`;
    if (page === 'home') nextHash = '#/';
    else if (page === 'product-detail' && slug) nextHash = `#/products/${slug}`;
    else if (page === 'project-detail' && slug) nextHash = `#/projects/${slug}`;
    else if (slug) nextHash = `#/${page}/${slug}`;

    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    setRoute({ page, slug });
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, []);

  useEffect(() => {
    const onHash = () => {
      setRoute(parseHashRoute());
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  // Keyboard shortcut Ctrl+K / Cmd+K for Global Search
  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Update SEO document title per view
  useEffect(() => {
    let pageTitle = `${PROFILE.name} — AI Product Leader`;
    if (route.page === 'about') pageTitle = `About | ${PROFILE.name}`;
    else if (route.page === 'products') pageTitle = `Product Portfolio | ${PROFILE.name}`;
    else if (route.page === 'product-detail') {
      const p = PRODUCTS.find((x) => x.slug === route.slug);
      pageTitle = p ? `${p.name} — ${p.tagline} | ${PROFILE.name}` : pageTitle;
    } else if (route.page === 'projects') pageTitle = `Enterprise Projects | ${PROFILE.name}`;
    else if (route.page === 'project-detail') {
      const pr = PROJECTS.find((x) => x.slug === route.slug);
      pageTitle = pr ? `${pr.title} | ${PROFILE.name}` : pageTitle;
    } else if (route.page === 'skills') pageTitle = `Skills & Expertise | ${PROFILE.name}`;
    else if (route.page === 'case-studies') pageTitle = `Case Studies | ${PROFILE.name}`;
    else if (route.page === 'contact') pageTitle = `Certifications & Contact | ${PROFILE.name}`;
    document.title = pageTitle;
  }, [route]);

  return (
    <>
      <Navbar
        route={route}
        navigate={navigate}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <main>
        {route.page === 'home' && <HomePage navigate={navigate} />}
        {route.page === 'about' && <AboutPage navigate={navigate} />}
        {route.page === 'products' && <ProductsPage navigate={navigate} />}
        {route.page === 'product-detail' && (
          <ProductDetailPage slug={route.slug} navigate={navigate} />
        )}
        {route.page === 'projects' && <ProjectsPage navigate={navigate} />}
        {route.page === 'project-detail' && (
          <ProjectDetailPage slug={route.slug} navigate={navigate} />
        )}
        {route.page === 'skills' && <SkillsPage navigate={navigate} />}
        {route.page === 'case-studies' && (
          <CaseStudiesPage initialSlug={route.slug} navigate={navigate} />
        )}
        {route.page === 'contact' && <ContactPage />}
      </main>

      <Footer navigate={navigate} />

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        navigate={navigate}
      />
    </>
  );
}
