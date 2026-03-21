import React from 'react';

const partnerItems = [
    { id: 'RWA', name: 'Rwanda', flag: 'https://flagcdn.com/w320/rw.png' },
    { id: 'KEN', name: 'Kenya', flag: 'https://flagcdn.com/w320/ke.png' },
    { id: 'UGA', name: 'Uganda', flag: 'https://flagcdn.com/w320/ug.png' },
    { id: 'TZA', name: 'Tanzania', flag: 'https://flagcdn.com/w320/tz.png' },
    { id: 'KCSFA', name: 'KCSFA', flag: 'https://kcsfa.co.ke/wp-content/uploads/2024/05/KCSFA-landscape-navbar_ujejrl.png', isLogo: true }
];

const Partners = ({ content }) => {
    const data = content || {};
    const members = partnerItems;

    /* We duplicate the array 3x to create a seamless infinite marquee loop */
    const marqueeItems = [...members, ...members, ...members];

    return (
        <section style={{
            padding: '6rem 4rem 4rem 4rem',
            backgroundColor: '#fff',
            borderBottom: '1px solid #E5E7EB',
            overflow: 'hidden'
        }}>
            <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                {/* Top: Badge + Title + Description in a split layout */}
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    gap: '4rem',
                    marginBottom: '4rem'
                }}>
                    {/* Left: Badge + Title */}
                    <div style={{ flex: 1 }}>
                        <span style={{
                            fontSize: '0.75rem',
                            fontWeight: 900,
                            textTransform: 'uppercase',
                            letterSpacing: '0.2em',
                            color: '#EF4444',
                            display: 'block',
                            marginBottom: '1rem'
                        }}>
                            Our Partners
                        </span>
                        <h2 style={{
                            fontSize: 'clamp(2.5rem, 4vw, 3.8rem)',
                            fontWeight: 900,
                            lineHeight: 1,
                            color: '#111827'
                        }}>
                            Regional <span style={{ fontStyle: 'italic', fontWeight: 400 }}>Cybersecurity</span>
                            <br />Community
                        </h2>
                    </div>

                    {/* Right: Description */}
                    <div style={{
                        flex: 1,
                        display: 'flex',
                        alignItems: 'center',
                        paddingTop: '2rem'
                    }}>
                        <p style={{
                            fontSize: '1rem',
                            color: '#6B7280',
                            lineHeight: 1.7,
                            maxWidth: '450px',
                            fontWeight: 500
                        }}>
                            {data.description || 'The EACSC is powered by the unified commitment of East African organizations, fostering collaboration and cyber threat information sharing for collective regional resilience.'}
                        </p>
                    </div>
                </div>

                {/* Bottom: Infinite Marquee Flag Row */}
                <div style={{
                    overflow: 'hidden',
                    maskImage: 'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
                    WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)'
                }}>
                    <div
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '2rem',
                            animation: 'marqueeScroll 25s linear infinite',
                            width: 'max-content'
                        }}
                    >
                        {marqueeItems.map((member, i) => (
                            <div
                                key={`${member.id}-${i}`}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '1rem',
                                    padding: '1rem 2rem',
                                    border: '1px solid #E5E7EB',
                                    backgroundColor: '#fff',
                                    minWidth: member.isLogo ? '240px' : '180px',
                                    flexShrink: 0
                                }}
                            >
                                <img
                                    src={member.flag}
                                    alt={member.name}
                                    style={{
                                        width: member.isLogo ? '140px' : '48px',
                                        height: member.isLogo ? 'auto' : '32px',
                                        objectFit: 'contain'
                                    }}
                                />
                                {!member.isLogo && (
                                    <span style={{
                                        fontSize: '0.8rem',
                                        fontWeight: 900,
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.1em',
                                        color: '#111827'
                                    }}>
                                        {member.name}
                                    </span>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <style>{`
                @keyframes marqueeScroll {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(calc(-100% / 3)); }
                }
            `}</style>
        </section>
    );
};

export default Partners;
