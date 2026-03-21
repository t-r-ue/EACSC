import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer style={{
            backgroundColor: '#fff',
            borderTop: '1px solid #E5E7EB',
            padding: '5rem 4rem 3rem 4rem',
            color: '#111827'
        }}>
            <style>{`
                .footer-grid {
                    max-width: 1200px;
                    margin: 0 auto;
                    display: grid;
                    grid-template-columns: 1.5fr 1fr 1fr;
                    gap: 4rem;
                }
                @media (max-width: 768px) {
                    .footer-grid {
                        grid-template-columns: 1fr;
                        gap: 2.5rem;
                    }
                    footer {
                        padding: 3rem 1.5rem 2rem 1.5rem !important;
                    }
                    .footer-email {
                        word-break: break-all;
                    }
                }
            `}</style>

            <div className="footer-grid">
                {/* Column 1: Logo + Description */}
                <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                        <img src="/logo.png" alt="EACSC" style={{ height: '40px', mixBlendMode: 'multiply' }} />
                        <span style={{ fontWeight: 900, fontSize: '1.4rem', letterSpacing: '-0.02em', color: '#111827' }}>EACSC</span>
                    </div>
                    <p style={{
                        fontSize: '0.9rem',
                        color: '#6B7280',
                        lineHeight: 1.7,
                        maxWidth: '380px',
                        fontWeight: 500
                    }}>
                        The East Africa Cyber Security Consortium (EACSC) is a regional body dedicated to cybersecurity collaboration, threat information sharing, and innovation across the East African region.
                    </p>
                </div>

                {/* Column 2: Quick Links */}
                <div>
                    <h4 style={{
                        fontSize: '0.75rem',
                        fontWeight: 900,
                        textTransform: 'uppercase',
                        letterSpacing: '0.15em',
                        marginBottom: '1.5rem',
                        color: '#111827'
                    }}>Quick Links</h4>
                    <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <li><Link to="/" style={{ fontSize: '0.95rem', color: '#6B7280', textDecoration: 'none', fontWeight: 500 }}>Home</Link></li>
                        <li><Link to="/about" style={{ fontSize: '0.95rem', color: '#6B7280', textDecoration: 'none', fontWeight: 500 }}>About</Link></li>
                        <li><Link to="/updates" style={{ fontSize: '0.95rem', color: '#6B7280', textDecoration: 'none', fontWeight: 500 }}>Updates</Link></li>
                        <li><Link to="/contact" style={{ fontSize: '0.95rem', color: '#6B7280', textDecoration: 'none', fontWeight: 500 }}>Contact</Link></li>
                    </ul>
                </div>

                {/* Column 3: Contact */}
                <div>
                    <h4 style={{
                        fontSize: '0.75rem',
                        fontWeight: 900,
                        textTransform: 'uppercase',
                        letterSpacing: '0.15em',
                        marginBottom: '1.5rem',
                        color: '#111827'
                    }}>Contact</h4>
                    <a className="footer-email" href="mailto:support@eastafricacybersecurity.org" style={{
                        fontSize: '0.95rem',
                        color: '#6B7280',
                        textDecoration: 'none',
                        fontWeight: 500
                    }}>
                        support@eastafricacybersecurity.org
                    </a>
                </div>
            </div>

            {/* Bottom: Follow Us + Social Icons */}
            <div style={{
                maxWidth: '1200px',
                margin: '4rem auto 0 auto',
                paddingTop: '2rem'
            }}>
                <h4 style={{
                    fontSize: '0.75rem',
                    fontWeight: 900,
                    textTransform: 'uppercase',
                    letterSpacing: '0.15em',
                    marginBottom: '1.2rem',
                    color: '#111827'
                }}>Follow Us</h4>
                <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                    {/* LinkedIn */}
                    <a href="https://www.linkedin.com/company/east-africa-cybersecurity-consortium" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" style={{ color: '#6B7280', textDecoration: 'none' }}>
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                            <rect x="2" y="9" width="4" height="12"/>
                            <circle cx="4" cy="4" r="2"/>
                        </svg>
                    </a>
                    {/* X (formerly Twitter) */}
                    <a href="https://x.com/eastafricacyber" target="_blank" rel="noopener noreferrer" aria-label="X" style={{ color: '#6B7280', textDecoration: 'none' }}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                        </svg>
                    </a>
                    {/* Facebook */}
                    <a href="https://www.facebook.com/eastafricacybersecurity/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" style={{ color: '#6B7280', textDecoration: 'none' }}>
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                        </svg>
                    </a>
                </div>
            </div>

            {/* Bottom Border Line */}
            <div style={{
                maxWidth: '1200px',
                margin: '3rem auto 0 auto',
                borderTop: '1px solid #E5E7EB'
            }} />
        </footer>
    );
};

export default Footer;
