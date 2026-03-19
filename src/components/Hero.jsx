import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Target, Globe, Zap, ArrowRight, Activity, Cpu, Lock } from 'lucide-react';

const Hero = ({ content }) => {
    const heroContent = content || {
        titlePrimary: "Securing East Africa's",
        titleSecondary: "Digital Future",
        description: "The East Africa Cyber Security Consortium (EACSC) is a unified regional defense initiative dedicated to protecting critical infrastructure, fostering cyber diplomacy, and building a resilient digital ecosystem across the East African Community."
    };

    return (
        <section className="relative min-h-[90vh] flex items-center pt-24 pb-20 overflow-hidden bg-white">
            <div className="absolute top-0 right-0 w-1/2 h-full bg-slate-50 opacity-50 skew-x-12 translate-x-32" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="max-w-4xl">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <div className="flex items-center gap-3 mb-8">
                            <span className="h-px w-12 bg-red-600" />
                            <span className="text-red-600 text-xs font-black tracking-[0.3em] uppercase">Unified Regional Defense</span>
                        </div>

                        <h1 className="text-7xl md:text-8xl font-black text-slate-950 tracking-tighter leading-[0.85] mb-12">
                            {heroContent.titlePrimary} <br />
                            <span className="text-red-600 font-light italic">{heroContent.titleSecondary}</span>
                        </h1>

                        <p className="text-xl md:text-2xl text-slate-600 font-medium leading-relaxed max-w-2xl mb-12 border-l-4 border-slate-900 pl-8">
                            {heroContent.description}
                        </p>

                        <div className="flex flex-wrap gap-4">
                            <Link
                                to="/contact"
                                className="group flex items-center gap-3 bg-slate-950 text-white px-10 py-5 font-black text-sm uppercase tracking-widest hover:bg-red-600 transition-all duration-500 rounded-sm"
                            >
                                Launch Collaboration
                                <ArrowRight className="group-hover:translate-x-2 transition-transform duration-500" size={18} />
                            </Link>

                            <a
                                href={content?.links?.kcsfa || "https://www.kcsfa.co.ke"}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-3 bg-white border-2 border-slate-950 text-slate-950 px-10 py-5 font-black text-sm uppercase tracking-widest hover:bg-slate-50 transition-all duration-500 rounded-sm"
                            >
                                Learn More
                                <Globe size={18} />
                            </a>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="grid grid-cols-2 md:grid-cols-4 gap-12 mt-24 pt-24 border-t border-slate-100"
                    >
                        {[
                            { icon: Activity, label: "Live Nodes", val: "24/7" },
                            { icon: Target, label: "Efficiency", val: "99.9%" },
                            { icon: Cpu, label: "Protocol", val: "V.04" },
                            { icon: Lock, label: "Security", val: "Elite" }
                        ].map((stat, i) => (
                            <div key={i} className="group cursor-default">
                                <stat.icon className="text-slate-300 group-hover:text-red-600 transition-colors mb-4" size={24} />
                                <div className="text-2xl font-black text-slate-950 mb-1">{stat.val}</div>
                                <div className="text-[10px] uppercase font-black tracking-widest text-slate-400">{stat.label}</div>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>

            <motion.div
                initial={{ opacity: 0, rotate: -45, scale: 0.8 }}
                animate={{ opacity: 0.03, rotate: -45, scale: 1 }}
                transition={{ duration: 1.5 }}
                className="absolute -right-20 top-1/2 -translate-y-1/2 text-[40rem] font-black pointer-events-none italic"
            >
                EACSC
            </motion.div>
        </section>
    );
};

import { Link } from 'react-router-dom';

export default Hero;
