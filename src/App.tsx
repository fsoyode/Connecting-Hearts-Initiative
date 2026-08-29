import React, { useState, useEffect } from 'react';
import { PageId } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Toast } from './components/Toast';
import { BackToTop } from './components/BackToTop';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { BloomingDamesPage } from './pages/BloomingDamesPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { ContactPage } from './pages/ContactPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' } | null>(null);

  // Sync state with URL path/hash
  const getPageFromPath = (): PageId => {
    const hash = window.location.hash.replace('#', '').toLowerCase();
    const path = window.location.pathname.toLowerCase();

    if (hash === 'about' || path.includes('about')) return 'about';
    if (hash === 'blooming-dames' || hash === 'donate' || path.includes('blooming-dames')) return 'blooming-dames';
    if (hash === 'projects' || path.includes('projects')) return 'projects';
    if (hash === 'privacy' || path.includes('privacy')) return 'privacy';
    if (hash === 'contact' || path.includes('contact')) return 'contact';
    return 'home';
  };

  useEffect(() => {
    const initialPage = getPageFromPath();
    setCurrentPage(initialPage);

    const handlePopState = () => {
      setCurrentPage(getPageFromPath());
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateTo = (page: PageId) => {
    setCurrentPage(page);
    try {
      const pageFile = page === 'home' ? 'index.html' : `${page}.html`;
      window.history.pushState({ page }, '', `#${page}`);
    } catch {
      // Fallback in sandboxed environments
    }
  };

  const showToast = (message: string, type: 'success' | 'info' = 'success') => {
    setToast({ message, type });
  };

  return (
    <div className="min-h-screen bg-[#fbf9fe] text-slate-800 flex flex-col justify-between selection:bg-purple-600 selection:text-white">
      {/* Sticky Navigation */}
      <Navbar currentPage={currentPage} onNavigate={navigateTo} />

      {/* Main Content View */}
      <main className="flex-1 w-full">
        {currentPage === 'home' && <HomePage onNavigate={navigateTo} showToast={showToast} />}
        {currentPage === 'about' && <AboutPage onNavigate={navigateTo} />}
        {currentPage === 'blooming-dames' && <BloomingDamesPage onNavigate={navigateTo} showToast={showToast} />}
        {currentPage === 'projects' && <ProjectsPage onNavigate={navigateTo} />}
        {currentPage === 'privacy' && <PrivacyPage onNavigate={navigateTo} />}
        {currentPage === 'contact' && <ContactPage onNavigate={navigateTo} showToast={showToast} />}
      </main>

      {/* Global Universal Footer */}
      <Footer onNavigate={navigateTo} />

      {/* Floating Utilities */}
      <BackToTop />
      <Toast
        message={toast?.message || null}
        type={toast?.type}
        onClose={() => setToast(null)}
      />
    </div>
  );
}
