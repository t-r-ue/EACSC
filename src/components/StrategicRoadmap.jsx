import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const defaultPhases = [
    {
        phase: 'Phase 01',
        title: 'Foundation & Partnerships',
        desc: 'Establishing regional collaboration structures and strategic agreements across East African member states.',
        img: '/roadmap/phase1.png'
    },
    {
        phase: 'Phase 02',
        title: 'Infrastructure Deployment',
        desc: 'Deploying secure communication channels and regional coordination hubs for real-time cyber threat information sharing.',
        img: '/roadmap/phase2.png'
    },
    {
        phase: 'Phase 03',
        title: 'Regional Integration',
        desc: 'Onboarding member states into cybersecurity capacity building programs and incident response coordination.',
        img: '/roadmap/phase3.png'
    },
    {
        phase: 'Phase 04',
        title: 'Sustainable Operations',
        desc: 'Achieving long-term operational maturity through research partnerships, continuous improvement, and standardized best practices.',
        img: '/roadmap/phase4.png'
    }
];

/* Individual phase that uses scroll position to create a "scroll reveal" effect */
const ScrollPhase = ({ item, index }) => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ['start end', 'end start']
    });

    /* Illustration rolls in from right, text slides up from behind a "scroll" */
    const imgX = useTransform(scrollYProgress, [0, 0.3, 0.5], [120, 30, 0]);
    const imgOpacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);
    const textY = useTransform(scrollYProgress, [0, 0.3], [60, 0]);
    const textOpacity = useTransform(scrollYProgress, [0, 0.25], [0, 1]);

    /* "Unroll" effect - a clip path that expands as you scroll */
    const clipTop = useTransform(scrollYProgress, [0, 0.3], [40, 0]);

    return (
        <div
            ref={ref}
            style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '6rem 4rem',
                borderBottom: '1px solid #E5E7EB',
                gap: '4rem',
                minHeight: '450px',
                overflow: 'hidden',
                position: 'relative'
            }}
        >
            {/* Left: Text Content with scroll-up reveal */}
            <motion.div
                style={{
                    flex: 1,
                    maxWidth: '500px',
                    y: textY,
                    opacity: textOpacity
                }}
            >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
                    <div style={{ width: '30px', height: '2px', background: '#EF4444' }}></div>
                    <span style={{
                        fontSize: '0.75rem',
                        fontWeight: 900,
                        textTransform: 'uppercase',
                        letterSpacing: '0.2em',
                        color: '#EF4444'
                    }}>
                        {item.phase}
                    </span>
                </div>

                <h2 style={{
                    fontSize: 'clamp(2.2rem, 3.5vw, 3.2rem)',
                    fontWeight: 900,
                    lineHeight: 1,
                    color: '#111827',
                    marginBottom: '1.5rem',
                    textTransform: 'uppercase'
                }}>
                    {item.title}
                </h2>

                <p style={{
                    fontSize: '1.05rem',
                    color: '#6B7280',
                    lineHeight: 1.7,
                    maxWidth: '420px',
                    fontWeight: 500
                }}>
                    {item.desc}
                </p>
            </motion.div>

            {/* Right: Illustration with "roll in" from the right */}
            <motion.div
                style={{
                    flex: 1,
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    x: imgX,
                    opacity: imgOpacity,
                    clipPath: `inset(0% 0% 0% 0%)`
                }}
            >
                <motion.div
                    style={{
                        clipPath: useTransform(clipTop, v => `inset(${v}% 0% 0% 0%)`),
                        width: '100%',
                        display: 'flex',
                        justifyContent: 'center'
                    }}
                >
                    <img
                        src={item.img}
                        alt={item.title}
                        onError={(e) => { e.target.style.display = 'none'; }}
                        style={{
                            maxWidth: '380px',
                            width: '100%',
                            height: 'auto',
                            objectFit: 'contain',
                            borderRadius: '4px'
                        }}
                    />
                </motion.div>
            </motion.div>
        </div>
    );
};

const StrategicRoadmap = ({ content }) => {
    const data = content?.phases
        ? content.phases.map((p, i) => ({
            phase: `Phase 0${i + 1}`,
            title: p.title,
            desc: p.desc || p.description || defaultPhases[i]?.desc || '',
            img: p.img || `/roadmap/phase${i + 1}.png`
        }))
        : defaultPhases;

    return (
        <section id="roadmap" style={{ backgroundColor: '#fff' }}>
            {data.map((item, i) => (
                <ScrollPhase key={i} item={item} index={i} />
            ))}
        </section>
    );
};

export default StrategicRoadmap;
