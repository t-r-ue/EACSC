import React from 'react';

const missionItems = [
    { label: "01", title: "Regional Policy", desc: "Aligning cyber laws across borders." },
    { label: "02", title: "Information Integrity", desc: "Detecting AI-driven disinformation." },
    { label: "03", title: "Collaboration Hub", desc: "Closing gaps in regional leadership." },
    { label: "04", title: "Expansion", desc: "Ethiopia and Somalia integration." }
];

const MissionGrid = () => {
    return (
        <section id="mission" style={{ borderBottom: '1px solid #000' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)' }}>
                {missionItems.map((item, i) => (
                    <div key={i} style={{
                        padding: '4rem 3rem',
                        borderRight: i === 3 ? 'none' : '1px solid #000',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '1.5rem'
                    }}>
                        <span style={{ fontSize: '0.875rem', fontWeight: 900, color: '#EF4444' }}>{item.label}</span>
                        <h3 style={{ fontSize: '1.5rem', fontWeight: 800 }}>{item.title}</h3>
                        <p style={{ fontSize: '0.9rem', color: '#4B5563' }}>{item.desc}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

const FooterStats = () => {
    return (
        <section style={{ borderBottom: '1px solid #000', padding: '1.5rem 4rem', display: 'flex', gap: '4rem', alignItems: 'center' }}>
            <div style={{ padding: '0.5rem 1rem', background: '#000', color: '#fff', fontWeight: 900, borderRadius: '4px', fontSize: '1.2rem' }}>2026+</div>
            <div style={{ fontWeight: 800, color: '#111827', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Explore Association Details</div>
            <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '1rem', fontWeight: 700, fontSize: '0.8rem' }}>
                <span>Used by regional leaders to make faster and better decisions.</span>
                <img src="/logo.png" alt="logo" style={{ height: '30px', opacity: 0.8 }} />
            </div>
        </section>
    );
}

export { MissionGrid, FooterStats };
