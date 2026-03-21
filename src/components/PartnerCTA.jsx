import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const PartnerCTA = () => {
    return (
        <section style={{
            padding: '8rem 4rem',
            backgroundColor: '#111827',
            color: '#fff',
            textAlign: 'center'
        }}>
            <div style={{ maxWidth: '700px', margin: '0 auto' }}>
                <span style={{
                    fontSize: '0.7rem',
                    fontWeight: 900,
                    textTransform: 'uppercase',
                    letterSpacing: '0.3em',
                    color: '#EF4444',
                    display: 'block',
                    marginBottom: '2rem'
                }}>
                    Regional Collaboration
                </span>

                <h2 style={{
                    fontSize: 'clamp(2.5rem, 4vw, 3.5rem)',
                    fontWeight: 900,
                    lineHeight: 1.1,
                    marginBottom: '1.5rem'
                }}>
                    Ready to <span style={{ fontStyle: 'italic', fontWeight: 400, color: '#EF4444' }}>Partner Up?</span>
                </h2>

                <p style={{
                    fontSize: '1.05rem',
                    color: '#9CA3AF',
                    lineHeight: 1.7,
                    marginBottom: '3rem',
                    fontWeight: 500
                }}>
                    Join the East Africa Cyber Security Consortium and be part of the growing regional cybersecurity community. Reach out to explore strategic collaboration opportunities.
                </p>

                <Link
                    to="/contact"
                    style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.75rem',
                        background: '#fff',
                        color: '#111827',
                        padding: '1rem 2.5rem',
                        fontWeight: 900,
                        fontSize: '0.85rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.1em',
                        textDecoration: 'none',
                        borderRadius: '2px',
                        transition: 'all 0.3s'
                    }}
                >
                    Get In Touch <ArrowRight size={18} />
                </Link>
            </div>
        </section>
    );
};

export default PartnerCTA;
