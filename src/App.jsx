import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Navbar, Footer } from './components';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import UpdatesPage from './pages/UpdatesPage';
import EventDetailPage from './pages/EventDetailPage';
import ContactPage from './pages/ContactPage';
import AboutPage from './pages/AboutPage';
import AdminDashboard from './admin/AdminDashboard';
import { siteContent as initialContent } from './data/siteContent';

const App = () => {
  const [content, setContent] = useState(() => {
    const saved = localStorage.getItem('eacsc_content');
    if (saved) {
      const parsed = JSON.parse(saved);
      const updatedContent = {
        ...initialContent,
        ...parsed,
        partners: initialContent.partners, // Explicitly force the 4-country list from code
        roadmap: parsed.roadmap || initialContent.roadmap,
        news: parsed.news || initialContent.news,
        gallery: parsed.gallery || initialContent.gallery
      };
      return updatedContent;
    }
    return initialContent;
  });

  useEffect(() => {
    localStorage.setItem('eacsc_content', JSON.stringify(content));
  }, [content]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <ScrollToTop />
      <Navbar />
      <main style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<Home content={content} />} />
          <Route path="/updates" element={<UpdatesPage content={content} />} />
          <Route path="/updates/:token" element={<EventDetailPage content={content} />} />
          <Route path="/contact" element={<ContactPage content={content} />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/admin" element={<AdminDashboard content={content} onUpdate={setContent} />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

export default App;
