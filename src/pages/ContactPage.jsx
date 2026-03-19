import React from 'react';
import { motion } from 'framer-motion';
import { AtSign, CalendarClock, Building2, Send, Globe } from 'lucide-react';

const ContactPage = ({ content }) => {
    if (!content) return null;
    const { contact } = content;

    return (
        <div style={{ backgroundColor: '#fff', minHeight: 'calc(100vh - 80px)' }}>
            <style>{`
                @media (max-width: 768px) {
                    .contact-hero { padding: 6rem 1.5rem 4rem 1.5rem !important; }
                    .contact-grid { grid-template-columns: 1fr !important; }
                    .contact-col { padding: 3rem 1.5rem !important; border-right: none !important; border-bottom: 1px solid #111; }
                    .contact-form-col { padding: 3rem 1.5rem !important; }
                    .contact-form-row { grid-template-columns: 1fr !important; }
                }
            `}</style>
            <motion.section
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: 'easeOut' }}
                className="contact-hero"
                style={{
                padding: '8rem 4rem 6rem 4rem',
                backgroundColor: '#111827',
                color: '#fff',
                position: 'relative',
                overflow: 'hidden'
            }}>
                <div style={{ position: 'relative', zIndex: 10 }}>
                    <span style={{ color: '#EF4444', fontWeight: 900, textTransform: 'uppercase', fontSize: '0.75rem', letterSpacing: '0.2em' }}>Regional Communications Hub</span>
                    <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', fontWeight: 900, marginTop: '1.5rem', lineHeight: 0.9, marginBottom: '2rem' }}>
                        We'd love to <br />
                        <span style={{ fontWeight: 400, fontStyle: 'italic', color: '#EF4444' }}>hear from you.</span>
                    </h1>
                    <p style={{ fontSize: '1.2rem', color: '#9CA3AF', maxWidth: '600px', lineHeight: 1.6, fontWeight: 500 }}>
                        For multi-state collaboration, technical inquiry, or regional standard alignment, our coordination team is available to support.
                    </p>
                </div>
            </motion.section>

            <motion.section
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3, ease: 'easeOut' }}
                style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
                borderBottom: '1px solid #111'
            }}>
                <div className="contact-col" style={{ padding: '6rem 4rem', borderRight: '1px solid #111' }}>
                    <h2 style={{ fontSize: '1.8rem', fontWeight: 900, marginBottom: '4rem', letterSpacing: '-0.02em' }}>Inquiry Details</h2>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4rem' }}>
                        <div style={{ display: 'flex', gap: '2rem' }}>
                            <div style={{ background: '#f3f4f6', padding: '1rem', borderRadius: '4px' }}>
                                <AtSign size={24} color="#EF4444" />
                            </div>
                            <div>
                                <h3 style={{ fontSize: '0.7rem', fontWeight: 900, textTransform: 'uppercase', color: '#9CA3AF', marginBottom: '0.5rem' }}>Electronic Mail</h3>
                                <div style={{ fontSize: '1.3rem', fontWeight: 800 }}>{contact.email}</div>
                                <div style={{ fontSize: '0.85rem', color: '#6B7280', marginTop: '0.2rem', fontWeight: 600 }}>Registry & Support</div>
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '2rem' }}>
                            <div style={{ background: '#f3f4f6', padding: '1rem', borderRadius: '4px' }}>
                                <CalendarClock size={24} color="#EF4444" />
                            </div>
                            <div>
                                <h3 style={{ fontSize: '0.7rem', fontWeight: 900, textTransform: 'uppercase', color: '#9CA3AF', marginBottom: '0.5rem' }}>Operating Hours</h3>
                                <div style={{ fontSize: '1.3rem', fontWeight: 800 }}>{contact.hours}</div>
                                <div style={{ fontSize: '0.85rem', color: '#6B7280', marginTop: '0.2rem', fontWeight: 600 }}>East African Time (EAT)</div>
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '2rem' }}>
                            <div style={{ background: '#f3f4f6', padding: '1rem', borderRadius: '4px' }}>
                                <Building2 size={24} color="#EF4444" />
                            </div>
                            <div>
                                <h3 style={{ fontSize: '0.7rem', fontWeight: 900, textTransform: 'uppercase', color: '#9CA3AF', marginBottom: '0.5rem' }}>Consortium Location</h3>
                                <div style={{ fontSize: '1.3rem', fontWeight: 800 }}>{contact.location}</div>
                                <div style={{ fontSize: '0.85rem', color: '#6B7280', marginTop: '0.2rem', fontWeight: 600 }}>Regional Coordination Point</div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="contact-form-col" style={{ padding: '6rem 4rem' }}>
                    <h2 style={{ fontSize: '1.8rem', fontWeight: 900, marginBottom: '3rem', letterSpacing: '-0.02em' }}>Send Transmission</h2>
                    <form style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                        <div className="contact-form-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                <label style={{ fontSize: '0.7rem', fontWeight: 900, textTransform: 'uppercase', color: '#111827' }}>Full Name</label>
                                <input type="text" style={{ padding: '1rem', border: '1px solid #111', fontWeight: 600 }} />
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                <label style={{ fontSize: '0.7rem', fontWeight: 900, textTransform: 'uppercase', color: '#111827' }}>Official Phone</label>
                                <input type="text" style={{ padding: '1rem', border: '1px solid #111', fontWeight: 600 }} />
                            </div>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <label style={{ fontSize: '0.7rem', fontWeight: 900, textTransform: 'uppercase', color: '#111827' }}>Subject / Affiliation</label>
                            <input type="text" placeholder="ex: Regional Integration Query" style={{ padding: '1rem', border: '1px solid #111', fontWeight: 600 }} />
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <label style={{ fontSize: '0.7rem', fontWeight: 900, textTransform: 'uppercase', color: '#111827' }}>Brief Details</label>
                            <textarea rows={5} placeholder="Describe your inquiry..." style={{ padding: '1rem', border: '1px solid #111', fontWeight: 600, resize: 'vertical' }} />
                        </div>

                        <button style={{
                            padding: '1.2rem',
                            background: '#000',
                            color: '#fff',
                            border: 'none',
                            fontWeight: 900,
                            textTransform: 'uppercase',
                            letterSpacing: '0.15em',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '1rem',
                            cursor: 'pointer'
                        }}>
                            Send
                        </button>
                    </form>
                </div>
            </motion.section>
        </div>
    );
};

export default ContactPage;
