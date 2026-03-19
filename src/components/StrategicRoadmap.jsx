import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, ArrowUpRight, Shield, Target, Zap } from 'lucide-react';

const StrategicRoadmap = ({ content }) => {
    const [activeTab, setActiveTab] = useState(0);

    const roadmapData = content?.phases || content || [
        {
            phase: "Phase 01",
            title: "Consortium Foundation",
            year: "2024-2025",
            items: ["MOU Ratification", "Operational Node Setup", "Communication Protocols"]
        },
        {
            phase: "Phase 02",
            title: "Regional Integration",
            year: "2025-2026",
            items: ["Cross-Border Drills", "Forensic Lab Linkage", "Standardized Response"]
        },
        {
            phase: "Phase 03",
            title: "Global Alignment",
            year: "2026+",
            items: ["International Partnerships", "Advanced AI Defense", "Policy Sovereignty"]
        }
    ];

    return (
        <section className="py-32 bg-slate-950 text-white overflow-hidden">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-24"
                >
                    <div className="inline-flex items-center gap-3 mb-6">
                        <span className="h-px w-8 bg-red-600" />
                        <span className="text-red-600 text-[10px] font-black tracking-[0.4em] uppercase">Strategic Trajectory</span>
                        <span className="h-px w-8 bg-red-600" />
                    </div>
                    <h2 className="text-6xl md:text-7xl font-black tracking-tighter leading-none mb-8">
                        Mission <span className="font-light italic text-slate-400">Roadmap.</span>
                    </h2>
                </motion.div>

                <div className="max-w-5xl mx-auto">
                    <div className="flex flex-col md:flex-row gap-8 mb-16">
                        {roadmapData.map((item, i) => (
                            <button
                                key={i}
                                onClick={() => setActiveTab(i)}
                                className={`flex-1 text-left group transition-all duration-500 ${activeTab === i ? 'opacity-100' : 'opacity-40 hover:opacity-100'}`}
                            >
                                <div className={`h-1 w-full mb-6 transition-all duration-500 ${activeTab === i ? 'bg-red-600' : 'bg-slate-800'}`} />
                                <div className="text-[10px] font-black tracking-widest uppercase text-slate-500 mb-2">{item.phase}</div>
                                <div className="text-lg font-black tracking-tight">{item.year}</div>
                            </button>
                        ))}
                    </div>

                    <motion.div
                        key={activeTab}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="grid md:grid-cols-2 gap-16 items-start"
                    >
                        <div>
                            <h3 className="text-4xl font-black mb-8 leading-tight">{roadmapData[activeTab].title}</h3>
                            <p className="text-slate-400 font-medium leading-relaxed mb-10 italic border-l-2 border-red-600 pl-6">
                                Executing unified coordination protocols to ensure regional digital integrity.
                            </p>
                        </div>

                        <div className="grid gap-4">
                            {roadmapData[activeTab].items.map((item, idx) => (
                                <motion.div
                                    initial={{ opacity: 0, x: 10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: idx * 0.1 }}
                                    key={idx}
                                    className="flex items-center justify-between p-6 bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all group"
                                >
                                    <span className="font-bold text-slate-300 group-hover:text-white transition-colors">{item}</span>
                                    <div className="w-8 h-8 rounded-full border border-slate-800 flex items-center justify-center group-hover:border-red-600 transition-all">
                                        <ArrowUpRight className="text-slate-600 group-hover:text-red-600" size={14} />
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default StrategicRoadmap;
