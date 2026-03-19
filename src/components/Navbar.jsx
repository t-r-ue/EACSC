import React, { useState } from 'react';
import { Menu, X, Globe } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Capabilities', path: '/#capabilities' },
    { name: 'Updates', path: '/updates' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav style={{
      height: '80px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 4rem',
      backgroundColor: '#fff',
      borderBottom: '1px solid #111',
      position: 'sticky',
      top: 0,
      zIndex: 1000
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '3rem' }}>
        <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <img src="/logo.png" alt="logo" style={{ height: '36px', mixBlendMode: 'multiply' }} />
          <span style={{ fontWeight: 900, fontSize: '1.5rem', color: '#111827', letterSpacing: '-0.03em' }}>EACSC</span>
        </Link>

        <div style={{ display: 'flex', gap: '2rem' }} className="nav-desktop">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              style={{
                fontSize: '0.85rem',
                fontWeight: 800,
                color: location.pathname === link.path ? '#EF4444' : '#4B5563',
                textDecoration: 'none',
                textTransform: 'uppercase',
                letterSpacing: '0.1em'
              }}
            >
              {link.name}
            </Link>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
        <a href="https://www.kcsfa.co.ke" target="_blank" rel="noopener noreferrer" style={{
          textDecoration: 'none',
          color: '#111827',
          fontSize: '0.75rem',
          fontWeight: 800,
          display: 'flex',
          alignItems: 'center',
          gap: '0.4rem',
          textTransform: 'uppercase',
          letterSpacing: '0.05em'
        }}>
          KCSFA <Globe size={14} />
        </a>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="nav-mobile-toggle"
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: '5px',
            display: 'none'
          }}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isOpen && (
        <div style={{
          position: 'absolute',
          top: '80px',
          left: 0,
          width: '100%',
          backgroundColor: '#fff',
          borderBottom: '1px solid #111',
          padding: '2rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.5rem',
          zIndex: 999
        }}>
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              style={{
                fontSize: '1.2rem',
                fontWeight: 900,
                color: '#111827',
                textDecoration: 'none'
              }}
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 900px) {
          .nav-desktop { display: none !important; }
          .nav-mobile-toggle { display: block !important; }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
