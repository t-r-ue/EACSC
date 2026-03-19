import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Globe, Target, Zap, Activity, Cpu } from 'lucide-react';

const CapabilityCard = ({ title, desc, index }) => (
    <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.1, duration: 0.5 }}
        className="group relative bg-white p-10 border border-slate-100 hover:border-slate-900 transition-all duration-500 hover:shadow-2xl"
    >
        <div className="absolute top-0 right-0 w-2 h-0 bg-slate-900 group-hover:h-full transition-all duration-500" />
        <div className="mb-8">
            <div className="w-12 h-12 bg-slate-50 flex items-center justify-center rounded-lg group-hover:bg-slate-900 transition-colors duration-500">
                <Activity className="text-slate-400 group-hover:text-white transition-colors" size={24} />
            </div>
        </div>
        <h3 className="text-xl font-black text-slate-950 mb-4 tracking-tight">{title}</h3>
        <p className="text-slate-500 font-medium leading-relaxed text-sm">
            {desc}
        </p>
    </motion.div>
);

const Capabilities = ({ content }) => {
    const capabilitiesData = content || {
        title: "Enforcing Regional Digital Sovereignty.",
        items: [
            { title: "Forensic Analysis", desc: "Advanced technical investigation and incident reconstruction across regional infrastructure." },
            { title: "Diplomatic Protocol", desc: "Unified policy frameworks for cross-border cyber intelligence sharing." },
            { title: "Defensive Matrix", desc: "Real-time threat detection and mitigation for critical regional network nodes." },
            { title: "Resource Hub", desc: "Centralized archive of technical standards and operational best practices." }
        ]
    };

    return (
        <section className="py-24 bg-white border-y border-slate-50 overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="max-w-xl"
                    >
                        <div className="flex items-center gap-3 mb-6">
                            <span className="h-px w-8 bg-slate-900" />
                            <span className="text-slate-950 text-[10px] font-black tracking-[0.3em] uppercase">Core Pillars</span>
                        </div>
                        <h2 className="text-5xl md:text-6xl font-black text-slate-950 tracking-tighter leading-none">
                            Strategic <span className="text-red-600 font-light italic">Capabilities.</span>
                        </h2>
                    </motion.div>

                    <motion.p
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="text-slate-500 font-medium max-w-sm border-l border-slate-200 pl-8"
                    >
                        Deploying advanced technical and diplomatic frameworks to ensure the integrity of the East African digital landscape.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-slate-100 border border-slate-100 overflow-hidden rounded-xl">
                    {capabilitiesData.items.map((cap, i) => (
                        <CapabilityCard key={i} index={i} title={cap.title} desc={cap.desc} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Capabilities;
