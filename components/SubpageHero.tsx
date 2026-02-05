"use client";

import { motion } from "framer-motion";

interface SubpageHeroProps {
    title: string;
    subtitle: string;
    badge: string;
}

export function SubpageHero({ title, subtitle, badge }: SubpageHeroProps) {
    return (
        <section className="px-6 pt-24 md:pt-32 pb-16 md:pb-20 text-center max-w-5xl mx-auto border-b border-zinc-900">
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="mb-8"
            >
                <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-blue-500 bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/20">
                    {badge}
                </span>
            </motion.div>
            <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-3xl sm:text-4xl md:text-6xl font-bold tracking-tighter mb-6 bg-gradient-to-b from-white to-zinc-500 bg-clip-text text-transparent leading-tight"
            >
                {title}
            </motion.h1>
            <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-zinc-500 text-lg md:text-xl max-w-2xl mx-auto font-light leading-relaxed"
            >
                {subtitle}
            </motion.p>
        </section>
    );
}
