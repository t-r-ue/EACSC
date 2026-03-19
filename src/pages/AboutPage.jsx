import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Handshake, ScanSearch, Network, Radio } from 'lucide-react';

const fadeUp = {
    initial: { opacity: 0, y: 40 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, ease: 'easeOut' }
};

const stagger = (delay) => ({
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease: 'easeOut' }
});

const pillars = [
    {
        icon: Handshake,
        title: 'Cyber Diplomacy',
        desc: 'Bridging the knowledge gap between policy leaders and the evolving threat landscape. Many regional leaders come from a generation unfamiliar with digital warfare, we translate complexity into actionable governance.'
    },
    {
        icon: ScanSearch,
        title: 'Misinformation Defense',
        desc: 'AI-driven disinformation campaigns have disrupted elections and eroded public trust across East Africa. We build detection frameworks and rapid-response protocols to protect democratic processes.'
    },
    {
        icon: Network,
        title: 'Regional Integration',
        desc: 'Siloed national responses leave gaps that threat actors exploit. We architect cross-border intelligence sharing, joint incident response, and harmonized cyber legislation across member states.'
    },
    {
        icon: Radio,
        title: 'Crisis Preparedness',
        desc: 'From internet shutdowns during elections to targeted infrastructure attacks, East Africa faces unique digital threats. We develop coordinated contingency frameworks so no nation stands alone.'
    }
];

const milestones = [
    { date: 'Late 2025', title: 'Initial Consultations', desc: 'Cybersecurity leaders across Kenya, Uganda, Rwanda, and Tanzania begin informal discussions on shared regional vulnerabilities.' },
    { date: 'March 2026', title: 'Founding Call', desc: 'First formal consortium meeting. Leadership structure agreed, domain secured, and the name East Africa Cyber Security Consortium (EACSC) is adopted.' },
    { date: 'May 2026', title: 'Inaugural Summit', desc: 'Official launch event bringing together member states, KCSFA partnership formalized, and the regional MOU signed.' },
    { date: '2026 - Ongoing', title: 'Expansion & Operations', desc: 'Active onboarding of Ethiopia and Somalia, deployment of shared intelligence infrastructure, and first virtual cybersecurity conference.' }
];

const ScrollReveal = ({ children, delay = 0 }) => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
    const opacity = useTransform(scrollYProgress, [0, 0.25], [0, 1]);
    const y = useTransform(scrollYProgress, [0, 0.25], [40, 0]);

    return (
        <motion.div ref={ref} style={{ opacity, y }}>
            {children}
        </motion.div>
    );
};

const AboutPage = () => {
    return (
        <div style={{ backgroundColor: '#fff' }}>
            <style>{`
                @media (max-width: 768px) {
                    .about-section { padding-left: 1.5rem !important; padding-right: 1.5rem !important; }
                    .about-hero { padding: 7rem 1.5rem 4rem 1.5rem !important; }
                    .about-origin-col { min-width: 280px !important; }
                    .about-origin-gap { gap: 2rem !important; }
                    .about-states-grid { grid-template-columns: repeat(2, 1fr) !important; }
                    .about-cta { padding: 5rem 1.5rem !important; }
                }
            `}</style>
            {/* ── Hero ── */}
            <motion.section
                {...fadeUp}
                className="about-hero"
                style={{
                    padding: '10rem 4rem 6rem 4rem',
                    backgroundColor: '#111827',
                    color: '#fff',
                    position: 'relative',
                    overflow: 'hidden'
                }}
            >
                <div style={{
                    position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
                    backgroundImage: 'url(/about-hero.png)',
                    backgroundSize: 'cover', backgroundPosition: 'center',
                    opacity: 0.08
                }} />
                <div style={{ position: 'relative', zIndex: 10, maxWidth: '800px' }}>
                    <span style={{ color: '#EF4444', fontWeight: 900, textTransform: 'uppercase', fontSize: '0.7rem', letterSpacing: '0.3em', display: 'block', marginBottom: '2rem' }}>
                        About the Consortium
                    </span>
                    <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', fontWeight: 900, lineHeight: 0.95, marginBottom: '2rem' }}>
                        The region's leaders are <br />
                        <span style={{ fontStyle: 'italic', fontWeight: 400, color: '#EF4444' }}>not from this generation.</span>
                    </h1>
                    <p style={{ fontSize: '1.15rem', color: '#9CA3AF', lineHeight: 1.7, maxWidth: '600px', fontWeight: 500 }}>
                        Cyber threats don't respect borders. But across East Africa, the people making decisions about digital security often lack the technical understanding to act decisively. That's the gap we exist to close.
                    </p>
                </div>
            </motion.section>

            {/* ── Origin Story ── */}
            <section className="about-section" style={{ padding: '6rem 4rem', borderBottom: '1px solid #E5E7EB' }}>
                <div className="about-origin-gap" style={{ maxWidth: '1100px', margin: '0 auto', display: 'flex', gap: '6rem', alignItems: 'flex-start', flexWrap: 'wrap' }}>
                    <ScrollReveal>
                        <div className="about-origin-col" style={{ flex: 1, minWidth: '320px' }}>
                            <span style={{ fontSize: '0.7rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.2em', color: '#EF4444', display: 'block', marginBottom: '1.5rem' }}>
                                How it started
                            </span>
                            <h2 style={{ fontSize: 'clamp(2rem, 3vw, 2.8rem)', fontWeight: 900, lineHeight: 1.05, color: '#111827', marginBottom: '2rem' }}>
                                Born from a <span style={{ fontStyle: 'italic', fontWeight: 400 }}>conversation</span>, <br />built for a <span style={{ fontStyle: 'italic', fontWeight: 400 }}>continent.</span>
                            </h2>
                        </div>
                    </ScrollReveal>
                    <ScrollReveal delay={0.15}>
                        <div className="about-origin-col" style={{ flex: 1, minWidth: '320px', paddingTop: '1rem' }}>
                            <p style={{ fontSize: '1.05rem', color: '#4B5563', lineHeight: 1.8, fontWeight: 500, marginBottom: '1.5rem' }}>
                                It started with a simple observation: an ambassador from an East African nation, struggling to understand what "cyber diplomacy" even meant for their country. Meanwhile, AI-generated misinformation was disrupting elections. Tanzania suffered the most. Uganda's response was to burn the whole book, shutting off the internet entirely.
                            </p>
                            <p style={{ fontSize: '1.05rem', color: '#4B5563', lineHeight: 1.8, fontWeight: 500, marginBottom: '1.5rem' }}>
                                Cybersecurity leaders from Kenya, Uganda, Rwanda, and Tanzania recognized that no single nation could solve this alone. The threats were regional. The response had to be too.
                            </p>
                            <p style={{ fontSize: '1.05rem', color: '#6B7280', lineHeight: 1.8, fontWeight: 500 }}>
                                In March 2026, the East Africa Cyber Security Consortium was formalized, not as another bureaucratic body, but as a rapid-response coalition. Practitioners and strategists who speak the language of both policy and packets.
                            </p>
                        </div>
                    </ScrollReveal>
                </div>
            </section>

            {/* ── Core Pillars ── */}
            <section className="about-section" style={{ padding: '6rem 4rem', backgroundColor: '#F9FAFB', borderBottom: '1px solid #E5E7EB' }}>
                <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
                    <ScrollReveal>
                        <span style={{ fontSize: '0.7rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.2em', color: '#EF4444', display: 'block', marginBottom: '1rem' }}>
                            What we do
                        </span>
                        <h2 style={{ fontSize: 'clamp(2rem, 3vw, 2.5rem)', fontWeight: 900, lineHeight: 1.1, color: '#111827', marginBottom: '4rem', maxWidth: '500px' }}>
                            Four pillars of <span style={{ fontStyle: 'italic', fontWeight: 400 }}>regional defense.</span>
                        </h2>
                    </ScrollReveal>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
                        {pillars.map((pillar, i) => (
                            <ScrollReveal key={i} delay={i * 0.1}>
                                <div style={{
                                    padding: '2.5rem 2rem',
                                    backgroundColor: '#fff',
                                    border: '1px solid #E5E7EB',
                                    height: '100%'
                                }}>
                                    <pillar.icon size={28} color="#EF4444" style={{ marginBottom: '1.5rem' }} />
                                    <h3 style={{ fontSize: '1.1rem', fontWeight: 900, color: '#111827', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.02em' }}>
                                        {pillar.title}
                                    </h3>
                                    <p style={{ fontSize: '0.95rem', color: '#6B7280', lineHeight: 1.7, fontWeight: 500 }}>
                                        {pillar.desc}
                                    </p>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Timeline ── */}
            <section className="about-section" style={{ padding: '6rem 4rem', borderBottom: '1px solid #E5E7EB' }}>
                <div style={{ maxWidth: '900px', margin: '0 auto' }}>
                    <ScrollReveal>
                        <span style={{ fontSize: '0.7rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.2em', color: '#EF4444', display: 'block', marginBottom: '1rem' }}>
                            Our Journey
                        </span>
                        <h2 style={{ fontSize: 'clamp(2rem, 3vw, 2.5rem)', fontWeight: 900, lineHeight: 1.1, color: '#111827', marginBottom: '4rem' }}>
                            From informal calls to <span style={{ fontStyle: 'italic', fontWeight: 400 }}>regional infrastructure.</span>
                        </h2>
                    </ScrollReveal>

                    <div style={{ position: 'relative', paddingLeft: '3rem' }}>
                        {/* Vertical line */}
                        <div style={{
                            position: 'absolute', left: '0.6rem', top: '0.5rem',
                            width: '2px', height: 'calc(100% - 1rem)',
                            background: 'linear-gradient(to bottom, #EF4444, #E5E7EB)'
                        }} />

                        {milestones.map((ms, i) => (
                            <ScrollReveal key={i} delay={i * 0.1}>
                                <div style={{ marginBottom: '3.5rem', position: 'relative' }}>
                                    {/* Dot */}
                                    <div style={{
                                        position: 'absolute', left: '-2.65rem', top: '0.35rem',
                                        width: '12px', height: '12px', borderRadius: '50%',
                                        backgroundColor: i === 0 ? '#EF4444' : '#D1D5DB',
                                        border: '2px solid #fff', boxShadow: '0 0 0 2px #E5E7EB'
                                    }} />
                                    <span style={{
                                        fontSize: '0.7rem', fontWeight: 900, textTransform: 'uppercase',
                                        letterSpacing: '0.15em', color: '#9CA3AF', display: 'block',
                                        marginBottom: '0.5rem'
                                    }}>
                                        {ms.date}
                                    </span>
                                    <h3 style={{ fontSize: '1.3rem', fontWeight: 900, color: '#111827', marginBottom: '0.75rem' }}>
                                        {ms.title}
                                    </h3>
                                    <p style={{ fontSize: '1rem', color: '#6B7280', lineHeight: 1.7, fontWeight: 500, maxWidth: '550px' }}>
                                        {ms.desc}
                                    </p>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Member States ── */}
            <section className="about-section" style={{ padding: '6rem 4rem', backgroundColor: '#F9FAFB', borderBottom: '1px solid #E5E7EB' }}>
                <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
                    <ScrollReveal>
                        <span style={{ fontSize: '0.7rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.2em', color: '#EF4444', display: 'block', marginBottom: '1rem' }}>
                            Member States
                        </span>
                        <h2 style={{ fontSize: 'clamp(2rem, 3vw, 2.5rem)', fontWeight: 900, lineHeight: 1.1, color: '#111827', marginBottom: '1.5rem' }}>
                            Four nations. <span style={{ fontStyle: 'italic', fontWeight: 400 }}>One defense perimeter.</span>
                        </h2>
                        <p style={{ fontSize: '1.05rem', color: '#6B7280', lineHeight: 1.7, maxWidth: '600px', fontWeight: 500, marginBottom: '3rem' }}>
                            With active plans to onboard Ethiopia and Somalia, the consortium is building toward full East African coverage.
                        </p>
                    </ScrollReveal>

                    <div className="about-states-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem' }}>
                        {[
                            { name: 'Kenya', flag: 'https://flagcdn.com/w320/ke.png', role: 'Founding member · Hosting secretariat' },
                            { name: 'Uganda', flag: 'https://flagcdn.com/w320/ug.png', role: 'Founding member · Intelligence coordination' },
                            { name: 'Rwanda', flag: 'https://flagcdn.com/w320/rw.png', role: 'Founding member · Digital governance' },
                            { name: 'Tanzania', flag: 'https://flagcdn.com/w320/tz.png', role: 'Founding member · Regional liaison' }
                        ].map((country, i) => (
                            <ScrollReveal key={i} delay={i * 0.1}>
                                <div style={{
                                    padding: '2rem',
                                    backgroundColor: '#fff',
                                    border: '1px solid #E5E7EB',
                                    textAlign: 'center'
                                }}>
                                    <img
                                        src={country.flag}
                                        alt={country.name}
                                        style={{ width: '80px', height: '50px', objectFit: 'contain', marginBottom: '1.5rem' }}
                                    />
                                    <h3 style={{ fontSize: '1rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#111827', marginBottom: '0.5rem' }}>
                                        {country.name}
                                    </h3>
                                    <p style={{ fontSize: '0.8rem', color: '#9CA3AF', fontWeight: 600 }}>
                                        {country.role}
                                    </p>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── CTA ── */}
            <section className="about-cta" style={{
                padding: '8rem 4rem',
                backgroundColor: '#111827',
                color: '#fff',
                textAlign: 'center'
            }}>
                <div style={{ maxWidth: '650px', margin: '0 auto' }}>
                    <span style={{ fontSize: '0.7rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.3em', color: '#EF4444', display: 'block', marginBottom: '2rem' }}>
                        Join the Coalition
                    </span>
                    <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 900, lineHeight: 1.1, marginBottom: '1.5rem' }}>
                        The next threat <span style={{ fontStyle: 'italic', fontWeight: 400, color: '#EF4444' }}>won't wait.</span>
                    </h2>
                    <p style={{ fontSize: '1.05rem', color: '#9CA3AF', lineHeight: 1.7, marginBottom: '3rem', fontWeight: 500 }}>
                        Whether you're a government body, a cybersecurity organization, or an individual practitioner, there's a role for you in securing East Africa's digital future.
                    </p>
                    <Link
                        to="/contact"
                        style={{
                            display: 'inline-flex', alignItems: 'center', gap: '0.75rem',
                            background: '#fff', color: '#111827', padding: '1rem 2.5rem',
                            fontWeight: 900, fontSize: '0.85rem', textTransform: 'uppercase',
                            letterSpacing: '0.1em', textDecoration: 'none', borderRadius: '2px'
                        }}
                    >
                        Get In Touch <ArrowRight size={18} />
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default AboutPage;
