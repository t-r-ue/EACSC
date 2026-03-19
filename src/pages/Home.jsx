import React from 'react';
import { Hero, StrategicRoadmap, Capabilities } from '../components';

const Home = ({ content }) => {
    const { defense } = content;

    return (
        <>
            <Hero content={content.hero} />
            <StrategicRoadmap content={content.roadmap} />
            <Capabilities content={content.capabilities} />

            <section id="regional-defense" style={{ padding: '8rem 4rem', borderBottom: '1px solid #000', backgroundColor: '#fff' }}>
                <div style={{ maxWidth: '900px' }}>
                    <span style={{ color: '#EF4444', fontWeight: 900, textTransform: 'uppercase', fontSize: '0.75rem', letterSpacing: '0.2em' }}>{defense.badge}</span>
                    <h2 style={{ fontSize: '3.2rem', marginTop: '1.5rem', marginBottom: '2rem', lineHeight: 1, fontWeight: 900 }}>
                        {defense.title.split(' ').map((word, i) => (
                            i === 1 ? <React.Fragment key={i}><span style={{ fontWeight: 400, fontStyle: 'italic' }}>{word} </span></React.Fragment> : word + ' '
                        ))}
                    </h2>
                    <p style={{ fontSize: '1.15rem', color: '#4B5563', marginBottom: '3rem', lineHeight: 1.6 }}>
                        {defense.description}
                    </p>
                    <div style={{ display: 'flex', gap: '4rem' }}>
                        {defense.stats.map((stat, i) => (
                            <div key={i}>
                                <div style={{ fontSize: '0.7rem', fontWeight: 900, color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.5rem' }}>{stat.label}</div>
                                <div style={{ fontWeight: 800, fontSize: '1.1rem' }}>{stat.value}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
};

export default Home;
