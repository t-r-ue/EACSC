import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Clock, Share2, Play, Shield, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ProtectedMedia = ({ children, overlay = true }) => (
    <div
        style={{ position: 'relative', width: '100%', height: '100%', userSelect: 'none' }}
        onContextMenu={(e) => e.preventDefault()}
        onDragStart={(e) => e.preventDefault()}
    >
        {children}
        {overlay && (
            <div
                style={{
                    position: 'absolute',
                    top: 0, left: 0,
                    width: '100%', height: '100%',
                    backgroundColor: 'transparent',
                    zIndex: 10,
                    cursor: 'default'
                }}
            />
        )}
    </div>
);

const EventDetailPage = ({ content }) => {
    const { token } = useParams();
    const item = content.news.find(n => n.token === token);
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const handleShare = () => {
        navigator.clipboard.writeText(window.location.href);
        setCopied(true);
        setTimeout(() => setCopied(false), 3000);
    };

    if (!item) return (
        <div style={{ padding: '10rem 4rem', textAlign: 'center' }}>
            <h2 style={{ fontWeight: 900 }}>RESOURCE NOT FOUND</h2>
            <Link to="/updates" style={{ color: '#EF4444', fontWeight: 800 }}>View Portfolio</Link>
        </div>
    );

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{ backgroundColor: '#fff', minHeight: '100vh' }}
        >
            <section style={{ padding: '4rem 4rem 2rem 4rem', maxWidth: '1200px', margin: '0 auto' }}>
                <Link to="/updates" style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    textDecoration: 'none',
                    color: '#6B7280',
                    fontWeight: 800,
                    fontSize: '0.75rem',
                    textTransform: 'uppercase',
                    marginBottom: '3rem'
                }}>
                    <ArrowLeft size={16} /> Registry Back
                </Link>

                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1.5rem' }}>
                    <span style={{ backgroundColor: '#111', color: '#fff', padding: '0.3rem 0.8rem', fontWeight: 900, fontSize: '0.65rem', textTransform: 'uppercase' }}>
                        {item.type}
                    </span>
                    <span style={{ color: '#9CA3AF', fontSize: '0.85rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                        <Clock size={14} /> {item.date}
                    </span>
                </div>

                <motion.h1
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.1 }}
                    style={{ fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', fontWeight: 900, color: '#111827', lineHeight: 1.1, marginBottom: '2.5rem', maxWidth: '900px' }}
                >
                    {item.title}
                </motion.h1>

                <p style={{ fontSize: '1.2rem', color: '#4B5563', lineHeight: 1.6, fontWeight: 500, maxWidth: '850px', borderLeft: '4px solid #EF4444', paddingLeft: '2rem', marginBottom: '4rem' }}>
                    {item.desc}
                </p>
            </section>

            <section style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 4rem 8rem 4rem' }}>
                <motion.div
                    initial={{ scale: 0.98, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    style={{
                        width: '100%',
                        backgroundColor: '#f9fafb',
                        aspectRatio: '16/9',
                        marginBottom: '4rem',
                        position: 'relative',
                        overflow: 'hidden',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: '1px solid #e5e7eb',
                        borderRadius: '4px'
                    }}
                >
                    <ProtectedMedia>
                        {item.media?.type === 'video' ? (
                            <div style={{ textAlign: 'center' }}>
                                <div style={{ width: '70px', height: '70px', borderRadius: '50%', backgroundColor: '#EF4444', display: 'flex', alignItems: 'center', justifyCenter: 'center', margin: '0 auto 1.5rem auto', cursor: 'pointer' }}>
                                    <Play fill="#fff" color="#fff" size={28} style={{ marginLeft: '4px' }} />
                                </div>
                                <span style={{ fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', fontSize: '0.7rem', color: '#111' }}>Encrypted Media Transmission</span>
                            </div>
                        ) : (
                            <img src={item.media?.url || '/logo.png'} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                        )}
                    </ProtectedMedia>
                </motion.div>

                <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '6rem' }}>
                    <div style={{ fontSize: '1.1rem', color: '#111827', lineHeight: 1.8, fontWeight: 500 }}>
                        {item.fullStory.split('\n').map((para, i) => (
                            <p key={i} style={{ marginBottom: '2rem' }}>{para}</p>
                        ))}

                        <div style={{ marginTop: '5rem', padding: '2.5rem', border: '1px solid #f3f4f6', backgroundColor: '#fafafa', borderRadius: '8px' }}>
                            <h4 style={{ fontWeight: 900, fontSize: '0.8rem', textTransform: 'uppercase', marginBottom: '1.2rem', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                                <Shield size={16} color="#EF4444" /> Consortium Protocol
                            </h4>
                            <p style={{ fontSize: '0.85rem', color: '#6B7280', lineHeight: 1.6 }}>
                                Documentation is restricted for professional regional coordination. Access to secure data clusters is reserved for verified partner representatives and consortium members.
                            </p>
                        </div>
                    </div>

                    <aside>
                        <div style={{ position: 'sticky', top: '120px' }}>
                            <h3 style={{ fontSize: '0.7rem', fontWeight: 900, textTransform: 'uppercase', color: '#9CA3AF', marginBottom: '1.5rem', letterSpacing: '0.1em' }}>Transmission</h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                <button
                                    onClick={handleShare}
                                    style={{
                                        padding: '0.9rem',
                                        background: copied ? '#10B981' : '#111',
                                        color: '#fff',
                                        border: 'none',
                                        fontWeight: 800,
                                        textTransform: 'uppercase',
                                        cursor: 'pointer',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        gap: '0.6rem',
                                        fontSize: '0.8rem',
                                        borderRadius: '4px',
                                        transition: 'all 0.3s'
                                    }}
                                >
                                    {copied ? <CheckCircle size={16} /> : <Share2 size={16} />}
                                    {copied ? 'Link Copied' : 'Share Brief'}
                                </button>
                            </div>

                            <div style={{ marginTop: '4rem' }}>
                                <h3 style={{ fontSize: '0.7rem', fontWeight: 900, textTransform: 'uppercase', color: '#9CA3AF', marginBottom: '1.5rem', letterSpacing: '0.1em' }}>Registry Node</h3>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                    <img src="/logo.png" alt="EACSC" style={{ height: '32px' }} />
                                    <div style={{ fontWeight: 800, fontSize: '0.9rem' }}>EACSC Hub</div>
                                </div>
                            </div>
                        </div>
                    </aside>
                </div>
            </section>
        </motion.div>
    );
};

export default EventDetailPage;
