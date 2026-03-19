import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Navbar, Footer } from './components';
import Home from './pages/Home';
import UpdatesPage from './pages/UpdatesPage';
import EventDetailPage from './pages/EventDetailPage';
import ContactPage from './pages/ContactPage';
import AdminDashboard from './admin/AdminDashboard';
import { siteContent as initialContent } from './data/siteContent';

const App = () => {
  const [content, setContent] = useState(() => {
    const saved = localStorage.getItem('eacsc_content');
    if (saved) {
      const parsed = JSON.parse(saved);
      return {
        ...initialContent,
        ...parsed,
        news: parsed.news || initialContent.news,
        gallery: parsed.gallery || initialContent.gallery
      };
    }
    return initialContent;
  });

  useEffect(() => {
    localStorage.setItem('eacsc_content', JSON.stringify(content));
  }, [content]);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home content={content} />} />
          <Route path="/updates" element={<UpdatesPage content={content} />} />
          <Route path="/updates/:token" element={<EventDetailPage content={content} />} />
          <Route path="/contact" element={<ContactPage content={content} />} />
          <Route path="/admin" element={<AdminDashboard content={content} onUpdate={setContent} />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

export default App;
