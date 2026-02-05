"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export function Hero() {
    return (
        <section className="px-6 pt-24 pb-32 text-center max-w-5xl mx-auto">
            <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-4xl sm:text-6xl md:text-8xl font-bold tracking-tighter mb-8 bg-gradient-to-b from-white to-zinc-500 bg-clip-text text-transparent leading-[1.1]"
            >
                The new standard for <br className="hidden sm:block" /> American Business.
            </motion.h1>
            <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto mb-12 font-light leading-relaxed"
            >
                Access the US financial system from anywhere. Built for scale with <strong>Next-Day ACH</strong>,
                <strong>Domestic FedWire</strong>, and <strong>Automated Tax Withholding</strong>.
            </motion.p>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="flex flex-col sm:flex-row justify-center gap-4"
            >
                <Link
                    href="/apply"
                    className="bg-white text-black px-10 py-4 rounded-md font-bold text-sm shadow-[0_0_30px_rgba(255,255,255,0.1)] hover:bg-zinc-200 transition-all text-center"
                >
                    Apply in 5 Minutes
                </Link>
                <button className="border border-zinc-800 text-zinc-300 px-10 py-4 rounded-md font-bold text-sm hover:bg-zinc-900 transition-all">
                    Contact US Treasury Team
                </button>
            </motion.div>
        </section>
    );
}
