import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Camera, Play, ChevronLeft, ChevronRight, X, Maximize2, ShieldAlert } from 'lucide-react';
import { Link } from 'react-router-dom';

const GALLERY_PER_PAGE = 6;
const NEWS_PER_PAGE = 4;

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

const UpdatesPage = ({ content }) => {
    if (!content) return null;
    const { news, gallery } = content;

    const [newsPage, setNewsPage] = useState(1);
    const totalNewsPages = Math.ceil((news?.length || 0) / NEWS_PER_PAGE);
    const visibleNews = (news || []).slice((newsPage - 1) * NEWS_PER_PAGE, newsPage * NEWS_PER_PAGE);

    const [galleryPage, setGalleryPage] = useState(1);
    const totalGalleryPages = Math.ceil((gallery?.length || 0) / GALLERY_PER_PAGE);
    const visibleGallery = (gallery || []).slice((galleryPage - 1) * GALLERY_PER_PAGE, galleryPage * GALLERY_PER_PAGE);

    const [selectedMedia, setSelectedMedia] = useState(null);

    return (
        <div style={{ backgroundColor: '#fff', minHeight: 'calc(100vh - 80px)' }}>
            <motion.section
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: 'easeOut' }}
                style={{
                padding: '8rem 4rem 6rem 4rem',
                backgroundColor: '#111827',
                color: '#fff',
                position: 'relative',
                overflow: 'hidden'
            }}>
                <div style={{ position: 'relative', zIndex: 10 }}>
                    <span style={{ color: '#EF4444', fontWeight: 900, textTransform: 'uppercase', fontSize: '0.75rem', letterSpacing: '0.2em' }}>Consortium Newsroom</span>
                    <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', fontWeight: 900, marginTop: '1.5rem', lineHeight: 0.9, marginBottom: '2rem' }}>
                        Portfolio & <br />
                        <span style={{ fontWeight: 400, fontStyle: 'italic', color: '#EF4444' }}>Intelligence.</span>
                    </h1>
                    <p style={{ fontSize: '1.1rem', color: '#9CA3AF', maxWidth: '600px', lineHeight: 1.6, fontWeight: 500 }}>
                        Official archival resource for regional summits and infrastructure coordination efforts within the EACSC.
                    </p>
                </div>
            </motion.section>

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3, ease: 'easeOut' }}
                style={{ display: 'flex', flexDirection: 'row', flexWrap: 'wrap' }}>
                <div style={{ flex: '1.5', minWidth: '400px', padding: '4rem', borderRight: '1px solid #f3f4f6' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3.5rem' }}>
                        <h2 style={{ fontSize: '1.4rem', fontWeight: 900, borderBottom: '2px solid #EF4444', display: 'inline-block', letterSpacing: '-0.02em', margin: 0 }}>Intelligence Feed</h2>
                        {totalNewsPages > 1 && (
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                <button onClick={() => setNewsPage(p => Math.max(1, p - 1))} disabled={newsPage === 1} style={{ background: '#fff', border: '1px solid #111', padding: '0.3rem', cursor: newsPage === 1 ? 'not-allowed' : 'pointer', opacity: newsPage === 1 ? 0.3 : 1 }}><ChevronLeft size={16} /></button>
                                <div style={{ fontSize: '0.75rem', fontWeight: 900, display: 'flex', alignItems: 'center' }}>{newsPage} / {totalNewsPages}</div>
                                <button onClick={() => setNewsPage(p => Math.min(totalNewsPages, p + 1))} disabled={newsPage === totalNewsPages} style={{ background: '#fff', border: '1px solid #111', padding: '0.3rem', cursor: newsPage === totalNewsPages ? 'not-allowed' : 'pointer', opacity: newsPage === totalNewsPages ? 0.3 : 1 }}><ChevronRight size={16} /></button>
                            </div>
                        )}
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '5rem' }}>
                        <AnimatePresence mode="wait">
                            {visibleNews.length > 0 ? visibleNews.map((item, i) => (
                                <motion.div
                                    key={item.token}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 10 }}
                                    transition={{ duration: 0.2 }}
                                >
                                    <div style={{ fontSize: '0.7rem', fontWeight: 900, color: '#9CA3AF', display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1rem' }}>
                                        <span>{item.date}</span>
                                        <span style={{ backgroundColor: '#111827', color: '#fff', padding: '0.2rem 0.6rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{item.type}</span>
                                    </div>
                                    <h3 style={{ fontSize: '1.8rem', fontWeight: 900, marginBottom: '1rem', color: '#111827', lineHeight: 1.1 }}>{item.title}</h3>
                                    <p style={{ color: '#4B5563', lineHeight: 1.6, maxWidth: '650px', fontSize: '1.05rem', fontWeight: 500 }}>{item.desc}</p>
                                    <Link to={`/updates/${item.token}`} style={{ marginTop: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.6rem', color: '#EF4444', fontWeight: 800, fontSize: '0.85rem', textDecoration: 'none' }}>
                                        Access Detail Brief <ExternalLink size={16} />
                                    </Link>
                                </motion.div>
                            )) : <p>No items found.</p>}
                        </AnimatePresence>
                    </div>
                </div>

                <div style={{ flex: '1', minWidth: '350px', padding: '4rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3.5rem' }}>
                        <h2 style={{ fontSize: '1.4rem', fontWeight: 900, borderBottom: '2px solid #000', display: 'inline-block', letterSpacing: '-0.02em', margin: 0 }}>Visual Records</h2>
                        {totalGalleryPages > 1 && (
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                <button onClick={() => setGalleryPage(p => Math.max(1, p - 1))} disabled={galleryPage === 1} style={{ background: '#fff', border: '1px solid #111', padding: '0.3rem', cursor: galleryPage === 1 ? 'not-allowed' : 'pointer', opacity: galleryPage === 1 ? 0.3 : 1 }}><ChevronLeft size={16} /></button>
                                <div style={{ fontSize: '0.75rem', fontWeight: 900, display: 'flex', alignItems: 'center' }}>{galleryPage} / {totalGalleryPages}</div>
                                <button onClick={() => setGalleryPage(p => Math.min(totalGalleryPages, p + 1))} disabled={galleryPage === totalGalleryPages} style={{ background: '#fff', border: '1px solid #111', padding: '0.3rem', cursor: galleryPage === totalGalleryPages ? 'not-allowed' : 'pointer', opacity: galleryPage === totalGalleryPages ? 0.3 : 1 }}><ChevronRight size={16} /></button>
                            </div>
                        )}
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '1rem' }}>
                        <AnimatePresence mode="wait">
                            {visibleGallery.map((item, i) => (
                                <motion.div
                                    key={item.id}
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    transition={{ duration: 0.2 }}
                                    whileHover={{ y: -5 }}
                                    onClick={() => setSelectedMedia(item)}
                                    style={{ aspectRatio: '1', backgroundColor: '#f9fafb', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid #e5e7eb', position: 'relative', overflow: 'hidden', cursor: 'pointer', borderRadius: '4px' }}
                                >
                                    <ProtectedMedia>
                                        <img src={item.img} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'contain', opacity: item.img.startsWith('data:') ? 1 : 0.05 }} />
                                    </ProtectedMedia>
                                    {item.type === 'video' && <div style={{ position: 'absolute', color: '#EF4444', zIndex: 11 }}><Play size={24} fill="#EF4444" /></div>}
                                    <div style={{ position: 'absolute', bottom: '0', left: '0', width: '100%', padding: '0.5rem', background: '#fff', borderTop: '1px solid #e5e7eb', fontSize: '0.55rem', fontWeight: 900, textTransform: 'uppercase', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', zIndex: 11 }}>{item.title}</div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                </div>
            </motion.div>

            <AnimatePresence>
                {selectedMedia && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.95)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '4rem' }}
                    >
                        <button onClick={() => setSelectedMedia(null)} style={{ position: 'absolute', top: '2rem', right: '2rem', background: 'none', border: 'none', color: '#fff', cursor: 'pointer' }}><X size={32} /></button>
                        <div style={{ width: '100%', maxWidth: '1000px', textAlign: 'center' }}>
                            <div style={{ border: '1px solid #333', backgroundColor: '#000', aspectRatio: '16/9', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '2rem', position: 'relative' }}>
                                <ProtectedMedia>
                                    {selectedMedia.type === 'video' ? (
                                        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                                            <Play size={64} fill="#EF4444" color="#EF4444" style={{ marginBottom: '1rem' }} />
                                            <span style={{ color: '#fff', fontWeight: 800, fontSize: '0.8rem' }}>ENCRYPTED VIDEO RESOURCE</span>
                                        </div>
                                    ) : (
                                        <img src={selectedMedia.img} alt={selectedMedia.title} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
                                    )}
                                </ProtectedMedia>
                            </div>
                            <div style={{ borderLeft: '4px solid #EF4444', paddingLeft: '1.5rem', textAlign: 'left' }}>
                                <h2 style={{ color: '#fff', fontSize: '1.8rem', fontWeight: 900, marginBottom: '0.5rem' }}>{selectedMedia.title}</h2>
                                <p style={{ color: '#9CA3AF', fontSize: '0.9rem', fontWeight: 600 }}>REGISTRY TOKEN: {selectedMedia.id}</p>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default UpdatesPage;
