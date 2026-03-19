import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Clock, Globe } from 'lucide-react';

const Footer = ({ content }) => {
    if (!content) return null;
    const { contact, links } = content;

    return (
        <footer style={{
            backgroundColor: '#f9fafb',
            borderTop: '1px solid #111',
            padding: '5rem 4rem 3rem 4rem',
            color: '#111827'
        }}>
            <div style={{
                maxWidth: '1200px',
                margin: '0 auto',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                gap: '4rem'
            }}>
                <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                        <img src="/logo.png" alt="logo" style={{ height: '32px', mixBlendMode: 'multiply' }} />
                        <span style={{ fontWeight: 900, fontSize: '1.4rem', letterSpacing: '-0.02em' }}>EACSC</span>
                    </div>
                    <p style={{ fontSize: '0.85rem', color: '#6B7280', lineHeight: 1.6, maxWidth: '280px', fontWeight: 500 }}>
                        The East Africa Cyber Security Consortium is a multilateral regional body dedicated to collective defense and forensic standards.
                    </p>
                </div>

                <div>
                    <h4 style={{ fontSize: '0.7rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: '1.5rem', color: '#9CA3AF' }}>Navigation</h4>
                    <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                        <li><Link to="/" style={{ fontSize: '0.9rem', color: '#111827', textDecoration: 'none', fontWeight: 700 }}>Home</Link></li>
                        <li><Link to="/updates" style={{ fontSize: '0.9rem', color: '#111827', textDecoration: 'none', fontWeight: 700 }}>Updates</Link></li>
                        <li><Link to="/contact" style={{ fontSize: '0.9rem', color: '#111827', textDecoration: 'none', fontWeight: 700 }}>Contact</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 style={{ fontSize: '0.7rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: '1.5rem', color: '#9CA3AF' }}>Regional Network</h4>
                    <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                        <li><a href={links.kcsfa} target="_blank" rel="noopener noreferrer" style={{ fontSize: '0.9rem', color: '#111827', textDecoration: 'none', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>KCSFA Official <Globe size={14} /></a></li>
                    </ul>
                </div>

                <div>
                    <h4 style={{ fontSize: '0.7rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: '1.5rem', color: '#9CA3AF' }}>Operational Hub</h4>
                    <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                        <li style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                            <Mail size={18} color="#EF4444" />
                            <div>
                                <div style={{ fontSize: '0.85rem', fontWeight: 800 }}>{contact.email}</div>
                                <div style={{ fontSize: '0.75rem', color: '#6B7280' }}>Registry & Inquiries</div>
                            </div>
                        </li>
                        <li style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                            <Clock size={18} color="#EF4444" />
                            <div>
                                <div style={{ fontSize: '0.85rem', fontWeight: 800 }}>{contact.hours}</div>
                                <div style={{ fontSize: '0.75rem', color: '#6B7280' }}>Operating Hours</div>
                            </div>
                        </li>
                    </ul>
                </div>
            </div>

            <div style={{
                maxWidth: '1200px',
                margin: '3rem auto 0 auto',
                paddingTop: '2rem',
                borderTop: '1px solid #e5e7eb',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
            }}>
                <div style={{ fontSize: '0.75rem', color: '#9CA3AF', fontWeight: 600 }}>
                    © 2026 {contact.domain} | Regional Unified Protocol
                </div>
                <div style={{ display: 'flex', gap: '2rem', fontSize: '0.75rem', fontWeight: 800 }}>
                    <span style={{ color: '#6B7280' }}>Digital Diplomacy Protocol</span>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
