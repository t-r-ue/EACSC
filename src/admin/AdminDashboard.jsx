import React, { useState } from 'react';
import { Save, RefreshCw, Layout, FileText, Settings, Image as ImageIcon, Contact, Plus, Trash2, Edit2, Check, Video, Info, Upload, Link as LinkIcon, ShieldAlert } from 'lucide-react';
import { Link } from 'react-router-dom';

const AdminDashboard = ({ content, onUpdate }) => {
    const [localContent, setLocalContent] = useState(content);
    const [activeTab, setActiveTab] = useState('hero');
    const [editingId, setEditingId] = useState(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [password, setPassword] = useState('');

    const handleLogin = (e) => {
        e.preventDefault();
        // A simple temporary barrier - in production, this would be server-side
        if (password === 'eacsc2026') {
            setIsAuthenticated(true);
        } else {
            alert('Access Denied');
        }
    };

    if (!isAuthenticated) {
        return (
            <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f9fafb' }}>
                <form onSubmit={handleLogin} style={{ padding: '3rem', backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px', width: '100%', maxWidth: '400px', textAlign: 'center' }}>
                    <ShieldAlert size={48} color="#EF4444" style={{ marginBottom: '2rem' }} />
                    <h2 style={{ fontWeight: 900, marginBottom: '1.5rem' }}>ADMIN LOGIN</h2>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Password"
                        style={{ width: '100%', padding: '1rem', border: '1px solid #111', marginBottom: '1.5rem', textAlign: 'center', fontWeight: 700 }}
                    />
                    <button type="submit" style={{ width: '100%', padding: '1rem', backgroundColor: '#111', color: '#fff', fontWeight: 900, border: 'none', cursor: 'pointer' }}>
                        VERIFY
                    </button>
                    <Link to="/" style={{ display: 'block', marginTop: '1.5rem', color: '#6B7280', fontSize: '0.8rem', fontWeight: 700, textDecoration: 'none' }}>Return Home</Link>
                </form>
            </div>
        );
    }

    const handleInputChange = (section, field, value) => {
        setLocalContent(prev => ({
            ...prev, [section]: { ...prev[section], [field]: value }
        }));
    };

    const handleNestedInputChange = (section, subSection, index, field, value) => {
        const updatedSection = { ...localContent[section] };
        const items = [...updatedSection[subSection]];
        items[index] = { ...items[index], [field]: value };
        updatedSection[subSection] = items;
        setLocalContent(prev => ({ ...prev, [section]: updatedSection }));
    };

    const handleFileUpload = (section, id, field, file) => {
        if (!file) return;
        const reader = new FileReader();
        reader.onloadend = () => {
            const base64String = reader.result;
            if (section === 'news') {
                handleUpdateNestedMedia(section, id, field, base64String);
            } else {
                handleUpdateItem(section, id, field, base64String);
            }
        };
        reader.readAsDataURL(file);
    };

    const handleAddItem = (section) => {
        const newItem = section === 'news'
            ? {
                id: Date.now(),
                token: `v4-${Math.random().toString(36).substring(2, 7)}-${Math.random().toString(36).substring(2, 7)}-coord`,
                date: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }),
                title: "New Brief Title",
                desc: "Brief summary description...",
                type: "General",
                fullStory: "Enter details here...",
                media: { type: 'image', url: '/logo.png' }
            }
            : {
                id: Date.now(),
                title: "New Asset",
                img: "/logo.png",
                type: 'image',
                videoUrl: ''
            };

        setLocalContent(prev => ({ ...prev, [section]: [newItem, ...(prev[section] || [])] }));
        setEditingId(newItem.id);
    };

    const handleUpdateItem = (section, id, field, value) => {
        setLocalContent(prev => ({
            ...prev, [section]: prev[section].map(item => item.id === id ? { ...item, [field]: value } : item)
        }));
    };

    const handleUpdateNestedMedia = (section, id, field, value) => {
        setLocalContent(prev => ({
            ...prev,
            [section]: prev[section].map(item => {
                if (item.id === id) {
                    return { ...item, media: { ...item.media, [field]: value } }
                }
                return item;
            })
        }));
    };

    const handleDeleteItem = (section, id) => {
        if (window.confirm('Delete this item?')) {
            setLocalContent(prev => ({ ...prev, [section]: prev[section].filter(item => item.id !== id) }));
        }
    };

    const handleSave = () => { onUpdate(localContent); alert('Changes saved locally.'); };
    const handleReset = () => { if (confirm('Reset to defaults?')) { localStorage.removeItem('eacsc_content'); window.location.reload(); } };

    const handleExport = () => {
        const dataStr = "export const siteContent = " + JSON.stringify(localContent, null, 4) + ";";
        const blob = new Blob([dataStr], { type: 'text/javascript' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'siteContent.js';
        link.click();
        alert('Config exported. Replace src/data/siteContent.js with this file to apply changes globally.');
    };

    const TabButton = ({ id, label, icon: Icon }) => (
        <button onClick={() => { setActiveTab(id); setEditingId(null); }} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.9rem 1.5rem', width: '100%', backgroundColor: activeTab === id ? '#f3f4f6' : 'transparent', border: 'none', borderLeft: activeTab === id ? '4px solid #EF4444' : '4px solid transparent', color: activeTab === id ? '#111827' : '#6B7280', fontWeight: activeTab === id ? 800 : 500, cursor: 'pointer', textAlign: 'left', fontSize: '0.9rem' }}>
            <Icon size={18} /> {label}
        </button>
    );

    const InputLabel = ({ children }) => (
        <label style={{ fontSize: '0.65rem', fontWeight: 900, textTransform: 'uppercase', color: '#9CA3AF', letterSpacing: '0.1em', marginBottom: '0.4rem', display: 'block' }}>{children}</label>
    );

    const SectionTitle = ({ title, subtitle }) => (
        <div style={{ marginBottom: '3rem' }}>
            <h2 style={{ fontSize: '1.8rem', fontWeight: 900, color: '#111827', marginBottom: '0.5rem' }}>{title}</h2>
            <p style={{ color: '#6B7280', fontSize: '0.9rem', fontWeight: 500 }}>{subtitle}</p>
        </div>
    );

    return (
        <div style={{ display: 'flex', minHeight: 'calc(100vh - 80px)', backgroundColor: '#fff' }}>
            <aside style={{ width: '260px', borderRight: '1px solid #e5e7eb', padding: '2rem 0' }}>
                <div style={{ padding: '0 1.5rem 2rem 1.5rem', borderBottom: '1px solid #f3f4f6', marginBottom: '1rem' }}>
                    <h2 style={{ fontSize: '1.1rem', fontWeight: 900, color: '#111827' }}>Consortium Hub</h2>
                    <span style={{ fontSize: '0.65rem', fontWeight: 800, color: '#EF4444' }}>Admin Panel</span>
                </div>
                <nav>
                    <TabButton id="hero" label="Hero & Landing" icon={Layout} />
                    <TabButton id="news" label="Newsroom" icon={FileText} />
                    <TabButton id="gallery" label="Media Gallery" icon={ImageIcon} />
                    <TabButton id="capabilities" label="Capabilities" icon={Settings} />
                    <TabButton id="contact" label="Contact Details" icon={Contact} />
                </nav>
            </aside>

            <main style={{ flex: 1, padding: '4rem', overflowY: 'auto' }}>
                <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4rem' }}>
                    <div><h1 style={{ fontSize: '2rem', fontWeight: 900, letterSpacing: '-0.02em' }}>Management <span style={{ fontWeight: 400, fontStyle: 'italic', color: '#EF4444' }}>Portal</span></h1></div>
                    <div style={{ display: 'flex', gap: '0.75rem' }}>
                        <button onClick={handleExport} style={{ padding: '0.6rem 1.2rem', backgroundColor: '#EF4444', color: '#fff', fontWeight: 800, fontSize: '0.8rem', cursor: 'pointer', borderRadius: '4px', border: 'none' }}>EXPORT CONFIG</button>
                        <button onClick={handleReset} style={{ padding: '0.6rem 1.2rem', border: '1px solid #e5e7eb', fontWeight: 800, fontSize: '0.8rem', cursor: 'pointer', borderRadius: '4px' }}>RESET</button>
                        <button onClick={handleSave} style={{ padding: '0.6rem 1.5rem', backgroundColor: '#111', color: '#fff', fontWeight: 800, fontSize: '0.8rem', cursor: 'pointer', borderRadius: '4px', border: 'none' }}>SAVE LOCALLY</button>
                    </div>
                </header>

                <div style={{ maxWidth: '800px' }}>
                    {activeTab === 'hero' && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
                            <SectionTitle title="Hero Configuration" subtitle="Manage primary messaging on the portal landing page." />
                            <div style={{ borderLeft: '2px solid #EF4444', paddingLeft: '1.8rem' }}>
                                <InputLabel>Primary Heading Highlight</InputLabel>
                                <input
                                    value={localContent.hero?.titlePrimary || ''}
                                    onChange={(e) => handleInputChange('hero', 'titlePrimary', e.target.value)}
                                    style={{ width: '100%', padding: '0.9rem', border: '1px solid #e5e7eb', fontWeight: 800, fontSize: '1rem', borderRadius: '4px' }}
                                />
                            </div>
                            <div style={{ borderLeft: '2px solid #111', paddingLeft: '1.8rem' }}>
                                <InputLabel>Secondary Heading</InputLabel>
                                <input
                                    value={localContent.hero?.titleSecondary || ''}
                                    onChange={(e) => handleInputChange('hero', 'titleSecondary', e.target.value)}
                                    style={{ width: '100%', padding: '0.9rem', border: '1px solid #e5e7eb', fontWeight: 800, fontSize: '1rem', borderRadius: '4px' }}
                                />
                            </div>
                            <div style={{ borderLeft: '2px solid #111', paddingLeft: '1.8rem' }}>
                                <InputLabel>Mission Description</InputLabel>
                                <textarea
                                    value={localContent.hero?.description || ''}
                                    onChange={(e) => handleInputChange('hero', 'description', e.target.value)}
                                    rows={4}
                                    style={{ width: '100%', padding: '0.9rem', border: '1px solid #e5e7eb', fontWeight: 500, fontSize: '0.9rem', lineHeight: 1.5, borderRadius: '4px' }}
                                />
                            </div>
                        </div>
                    )}

                    {activeTab === 'news' && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                            <SectionTitle title="Newsroom Management" subtitle="Create and edit regional briefs and full event summaries." />
                            <button onClick={() => handleAddItem('news')} style={{ padding: '1.5rem', border: '1px dashed #d1d5db', backgroundColor: '#f9fafb', fontWeight: 900, cursor: 'pointer', borderRadius: '4px', color: '#4B5563', fontSize: '0.85rem' }}>+ NEW BRIEF</button>
                            {(localContent.news || []).map((item) => (
                                <div key={item.id} style={{ border: '1px solid #e5e7eb', padding: '1.8rem', borderRadius: '4px', backgroundColor: '#fff' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                                        <span style={{ fontWeight: 900, color: '#EF4444', fontSize: '0.7rem' }}>ID: {item.id}</span>
                                        <div style={{ display: 'flex', gap: '1rem' }}>
                                            <button onClick={() => setEditingId(editingId === item.id ? null : item.id)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>{editingId === item.id ? <Check color="#10B981" size={18} /> : <Edit2 size={16} color="#6B7280" />}</button>
                                            <button onClick={() => handleDeleteItem('news', item.id)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}><Trash2 size={16} color="#EF4444" /></button>
                                        </div>
                                    </div>
                                    {editingId === item.id ? (
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                                <div><InputLabel>Date</InputLabel><input value={item.date} onChange={(e) => handleUpdateItem('news', item.id, 'date', e.target.value)} style={{ width: '100%', padding: '0.7rem', border: '1px solid #e5e7eb' }} /></div>
                                                <div><InputLabel>Type</InputLabel><input value={item.type} onChange={(e) => handleUpdateItem('news', item.id, 'type', e.target.value)} style={{ width: '100%', padding: '0.7rem', border: '1px solid #e5e7eb' }} /></div>
                                            </div>
                                            <input value={item.title} onChange={(e) => handleUpdateItem('news', item.id, 'title', e.target.value)} placeholder="Title" style={{ fontWeight: 800, padding: '0.8rem', border: '1px solid #e5e7eb' }} />
                                            <textarea value={item.desc} onChange={(e) => handleUpdateItem('news', item.id, 'desc', e.target.value)} placeholder="Short summary" rows={2} style={{ padding: '0.8rem', border: '1px solid #e5e7eb' }} />
                                            <div style={{ border: '1px solid #f3f4f6', padding: '1.2rem', borderRadius: '4px' }}>
                                                <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
                                                    <button onClick={() => handleUpdateNestedMedia('news', item.id, 'type', 'image')} style={{ background: item.media?.type === 'image' ? '#111' : '#fff', color: item.media?.type === 'image' ? '#fff' : '#111', padding: '0.4rem 0.8rem', fontSize: '0.65rem', fontWeight: 800, border: '1px solid #111' }}>IMAGE</button>
                                                    <button onClick={() => handleUpdateNestedMedia('news', item.id, 'type', 'video')} style={{ background: item.media?.type === 'video' ? '#111' : '#fff', color: item.media?.type === 'video' ? '#fff' : '#111', padding: '0.4rem 0.8rem', fontSize: '0.65rem', fontWeight: 800, border: '1px solid #111' }}>VIDEO</button>
                                                </div>
                                                <div style={{ display: 'flex', gap: '1rem' }}>
                                                    <input value={item.media?.url || ''} onChange={(e) => handleUpdateNestedMedia('news', item.id, 'url', e.target.value)} placeholder="URL..." style={{ flex: 1, padding: '0.6rem', border: '1px solid #e5e7eb' }} />
                                                    <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.6rem 1rem', border: '1px solid #111', cursor: 'pointer', fontSize: '0.7rem', fontWeight: 800, borderRadius: '4px' }}>
                                                        <Upload size={14} /> BROWSE
                                                        <input type="file" onChange={(e) => handleFileUpload('news', item.id, 'url', e.target.files[0])} style={{ display: 'none' }} />
                                                    </label>
                                                </div>
                                            </div>
                                            <textarea value={item.fullStory} onChange={(e) => handleUpdateItem('news', item.id, 'fullStory', e.target.value)} placeholder="Narrative text..." rows={6} style={{ padding: '0.8rem', border: '1px solid #e5e7eb', lineHeight: 1.6 }} />
                                        </div>
                                    ) : <div><h3 style={{ fontWeight: 900, marginBottom: '0.4rem' }}>{item.title}</h3><p style={{ fontSize: '0.85rem', color: '#6B7280' }}>{item.desc}</p></div>}
                                </div>
                            ))}
                        </div>
                    )}

                    {activeTab === 'gallery' && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                            <SectionTitle title="Media Assets" subtitle="Organize regional event imagery and video documentation." />
                            <button onClick={() => handleAddItem('gallery')} style={{ padding: '1.5rem', border: '1px dashed #d1d5db', backgroundColor: '#f9fafb', fontWeight: 900, cursor: 'pointer', borderRadius: '4px' }}>+ ADD MEDIA</button>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                                {(localContent.gallery || []).map((item) => (
                                    <div key={item.id} style={{ border: '1px solid #e5e7eb', padding: '1.2rem', borderRadius: '4px' }}>
                                        <div style={{ background: '#f8f9fa', aspectRatio: '1', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem', borderRadius: '4px', overflow: 'hidden' }}>
                                            {item.img.startsWith('data:') ? <img src={item.img} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : (item.type === 'video' ? <Video color="#EF4444" size={32} /> : <ImageIcon color="#d1d5db" size={32} />)}
                                        </div>
                                        <InputLabel>Label</InputLabel>
                                        <input value={item.title} onChange={(e) => handleUpdateItem('gallery', item.id, 'title', e.target.value)} style={{ width: '100%', padding: '0.6rem', marginBottom: '1rem', fontWeight: 800, border: '1px solid #e5e7eb', borderRadius: '4px' }} />
                                        <div style={{ border: '1px solid #f3f4f6', padding: '1rem', borderRadius: '4px' }}>
                                            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
                                                <button onClick={() => handleUpdateItem('gallery', item.id, 'type', 'image')} style={{ background: item.type === 'image' ? '#111' : '#fff', color: item.type === 'image' ? '#fff' : '#111', padding: '0.3rem 0.6rem', fontSize: '0.6rem', fontWeight: 800, border: '1px solid #111' }}>IMG</button>
                                                <button onClick={() => handleUpdateItem('gallery', item.id, 'type', 'video')} style={{ background: item.type === 'video' ? '#111' : '#fff', color: item.type === 'video' ? '#fff' : '#111', padding: '0.3rem 0.6rem', fontSize: '0.6rem', fontWeight: 800, border: '1px solid #111' }}>VIDEO</button>
                                            </div>
                                            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem', border: '1px solid #111', cursor: 'pointer', fontSize: '0.7rem', fontWeight: 800, marginBottom: '0.5rem', borderRadius: '4px', justifyContent: 'center' }}>
                                                <Upload size={14} /> UPLOAD
                                                <input type="file" onChange={(e) => handleFileUpload('gallery', item.id, 'img', e.target.files[0])} style={{ display: 'none' }} />
                                            </label>
                                            {item.type === 'video' && <input value={item.videoUrl} onChange={(e) => handleUpdateItem('gallery', item.id, 'videoUrl', e.target.value)} placeholder="Video Link..." style={{ width: '100%', padding: '0.5rem', fontSize: '0.8rem', border: '1px solid #e5e7eb' }} />}
                                        </div>
                                        <button onClick={() => handleDeleteItem('gallery', item.id)} style={{ marginTop: '1rem', width: '100%', color: '#EF4444', fontWeight: 800, fontSize: '0.7rem', background: 'none', border: 'none', cursor: 'pointer' }}>REMOVE</button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {activeTab === 'capabilities' && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
                            <SectionTitle title="Operational Capabilities" subtitle="Define the core strategic pillars of the EACSC mission." />
                            <div style={{ borderLeft: '2px solid #EF4444', paddingLeft: '1.8rem' }}>
                                <InputLabel>Section Title</InputLabel>
                                <textarea
                                    value={localContent.capabilities?.title || ''}
                                    onChange={(e) => handleInputChange('capabilities', 'title', e.target.value)}
                                    rows={2}
                                    style={{ width: '100%', padding: '0.9rem', border: '1px solid #e5e7eb', fontWeight: 900, fontSize: '1.1rem', borderRadius: '4px' }}
                                />
                            </div>
                            {(localContent.capabilities?.items || []).map((item, idx) => (
                                <div key={idx} style={{ padding: '1.8rem', border: '1px solid #f3f4f6', borderRadius: '4px', backgroundColor: '#fafafa' }}>
                                    <InputLabel>Capability #{idx + 1} Name</InputLabel>
                                    <input
                                        value={item.title}
                                        onChange={(e) => handleNestedInputChange('capabilities', 'items', idx, 'title', e.target.value)}
                                        style={{ width: '100%', padding: '0.8rem', border: '1px solid #e5e7eb', fontWeight: 900, marginBottom: '1rem', borderRadius: '4px' }}
                                    />
                                    <InputLabel>Description Brief</InputLabel>
                                    <input
                                        value={item.desc}
                                        onChange={(e) => handleNestedInputChange('capabilities', 'items', idx, 'desc', e.target.value)}
                                        style={{ width: '100%', padding: '0.8rem', border: '1px solid #e5e7eb', fontWeight: 500, borderRadius: '4px' }}
                                    />
                                </div>
                            ))}
                        </div>
                    )}

                    {activeTab === 'contact' && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
                            <SectionTitle title="Hub Contact Info" subtitle="Official contact points for regional coordination." />
                            <div style={{ borderLeft: '2px solid #111', paddingLeft: '1.8rem' }}>
                                <InputLabel>Official Email</InputLabel>
                                <input
                                    value={localContent.contact?.email || ''}
                                    onChange={(e) => handleInputChange('contact', 'email', e.target.value)}
                                    style={{ width: '100%', padding: '0.9rem', border: '1px solid #e5e7eb', fontWeight: 800, borderRadius: '4px' }}
                                />
                            </div>
                            <div style={{ borderLeft: '2px solid #111', paddingLeft: '1.8rem' }}>
                                <InputLabel>Working Hours</InputLabel>
                                <input
                                    value={localContent.contact?.hours || ''}
                                    onChange={(e) => handleInputChange('contact', 'hours', e.target.value)}
                                    style={{ width: '100%', padding: '0.9rem', border: '1px solid #e5e7eb', fontWeight: 800, borderRadius: '4px' }}
                                />
                            </div>
                            <div style={{ borderLeft: '2px solid #111', paddingLeft: '1.8rem' }}>
                                <InputLabel>Primary Hub Location</InputLabel>
                                <input
                                    value={localContent.contact?.location || ''}
                                    onChange={(e) => handleInputChange('contact', 'location', e.target.value)}
                                    style={{ width: '100%', padding: '0.9rem', border: '1px solid #e5e7eb', fontWeight: 800, borderRadius: '4px' }}
                                />
                            </div>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
};

export default AdminDashboard;
