import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = ({ content }) => {
    const heroContent = content || {
        badge: "Consortium",
        titlePrimary: "Regional Cybersecurity",
        titleSecondary: "Made, Surgically Precise",
        description: "The East Africa Cyber Security Consortium (EACSC) bridges regional gaps through cybersecurity collaboration, threat information sharing, and innovation across East Africa.",
        ctaPrimary: { text: "Learn More", link: "#roadmap" },
        ctaSecondary: { text: "How it Works?", link: "#partners" }
    };

    return (
        <section style={{
            height: 'calc(100vh - 80px)',
            display: 'flex',
            flexDirection: 'column',
            position: 'relative',
            overflow: 'hidden',
            backgroundColor: '#fff'
        }}>
            <style>{`
                .hero-right { display: flex; }
                .hero-bottom-secondary { display: flex; }
                @media (max-width: 768px) {
                    .hero-right { display: none !important; }
                    .hero-bottom-secondary { display: none !important; }
                    .hero-container { padding-left: 1.5rem !important; padding-right: 1.5rem !important; }
                    .hero-bottom { padding: 0.75rem 1.5rem !important; }
                    .hero-bottom-left { gap: 1rem !important; }
                }
            `}</style>
            <div className="container hero-container" style={{
                display: 'flex',
                flex: 1,
                paddingLeft: '4rem',
                paddingRight: '0',
                minHeight: 0,
                position: 'relative'
            }}>
                {/* Left Side: Content */}
                <div style={{
                    flex: '1.2',
                    padding: '1rem 1rem 0 0',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    position: 'relative',
                    zIndex: 10
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                        <div style={{ width: '30px', height: '1px', background: '#111827' }}></div>
                        <span style={{ fontSize: '0.6rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.15em', color: '#111827' }}>
                            {heroContent.badge}
                        </span>
                    </div>

                    <h1 style={{
                        fontSize: 'clamp(2.5rem, 4.2vw, 3.8rem)',
                        lineHeight: 0.95,
                        marginBottom: '1rem',
                        maxWidth: '100%',
                        fontWeight: 900,
                        color: '#111827'
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.2rem' }}>
                            <div style={{ background: '#000', color: '#fff', padding: '0.3rem', display: 'flex' }}>
                                <Plus size={24} strokeWidth={4} />
                            </div>
                            <span style={{ color: '#EF4444' }}>{heroContent.titlePrimary}</span>
                        </div>
                        {heroContent.titleSecondary.split(',')[0]}, <span className="partial-underline" style={{ fontStyle: 'italic', fontWeight: 400 }}>{heroContent.titleSecondary.split(',')[1]}</span>
                    </h1>

                    <p style={{
                        fontSize: '0.95rem',
                        maxWidth: '440px',
                        color: '#4B5563',
                        marginBottom: '2rem',
                        lineHeight: 1.4,
                        fontWeight: 500
                    }}>
                        {heroContent.description}
                    </p>

                    <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                        <a
                            href="#roadmap"
                            onClick={(e) => { e.preventDefault(); document.getElementById('roadmap')?.scrollIntoView({ behavior: 'smooth' }); }}
                            style={{ background: '#000', color: '#fff', padding: '0.75rem 1.8rem', fontSize: '0.9rem', borderRadius: '2px', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 800 }}
                        >
                            View Roadmap <ArrowRight size={18} />
                        </a>
                        <a
                            href="#roadmap"
                            onClick={(e) => { e.preventDefault(); document.getElementById('roadmap')?.scrollIntoView({ behavior: 'smooth' }); }}
                            style={{
                                color: '#111827',
                                fontWeight: 800,
                                fontSize: '0.9rem',
                                position: 'relative',
                                textDecoration: 'none'
                            }}
                            className="partial-underline"
                        >
                            How it Works?
                        </a>
                    </div>
                </div>

                {/* Right Side: Backdrops */}
                <div className="hero-right" style={{
                    flex: '1',
                    position: 'relative',
                    justifyContent: 'center',
                    alignItems: 'center'
                }}>
                    <motion.div
                        initial={{ opacity: 0, scale: 1.1 }}
                        animate={{ opacity: 0.05, scale: 1.35 }}
                        transition={{ duration: 2, ease: "easeOut" }}
                        style={{
                            position: 'absolute',
                            width: '130%',
                            height: '130%',
                            right: '-15%',
                            top: '0%',
                            pointerEvents: 'none'
                        }}
                    >
                        <img
                            src="/logo.png"
                            alt="Logo Backdrop"
                            style={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'contain',
                                filter: 'grayscale(100%)',
                                mixBlendMode: 'multiply'
                            }}
                        />
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 1 }}
                        style={{
                            width: '65%',
                            height: '65%',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'center',
                            alignItems: 'center',
                            zIndex: 5
                        }}
                    >
                        <img
                            src="/logo.png"
                            alt="EACSC Brand"
                            style={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'contain',
                                mixBlendMode: 'multiply'
                            }}
                        />
                        <div style={{ 
                            marginTop: '2rem', 
                            fontSize: '0.6rem', 
                            fontWeight: 900, 
                            textTransform: 'uppercase', 
                            letterSpacing: '0.5em', 
                            color: '#111827',
                            opacity: 0.3,
                            width: '100%',
                            textAlign: 'center'
                        }}>
                            East Africa Cyber Security Consortium
                        </div>
                    </motion.div>
                </div>
            </div>

            <div className="hero-bottom" style={{
                borderTop: '1px solid #111',
                padding: '1rem 4rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                background: '#fff',
                zIndex: 50,
                position: 'relative'
            }}>
                <div className="hero-bottom-left" style={{ display: 'flex', alignItems: 'center', gap: '3rem' }}>
                    <div style={{ padding: '0.4rem 0.8rem', background: '#000', color: '#fff', fontWeight: 900, borderRadius: '2px', fontSize: '1rem' }}>2026+</div>
                    <div style={{ fontWeight: 800, color: '#111827', textTransform: 'uppercase', letterSpacing: '0.05em', fontSize: '0.75rem' }}>Regional Cybersecurity Hub</div>
                </div>

                <div className="hero-bottom-secondary" style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                    <span style={{ fontWeight: 700, fontSize: '0.7rem', color: '#6B7280', maxWidth: '350px', textAlign: 'right', display: 'block' }}>
                        Bridging Cybersecurity & Innovation across Ethiopia, Somalia, and the EAC.
                    </span>
                    <img src="/logo.png" alt="logo" style={{ height: '32px', mixBlendMode: 'multiply' }} />
                </div>
            </div>
        </section>
    );
};

export default Hero;
