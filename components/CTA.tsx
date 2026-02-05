"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export function CTA() {
    return (
        <section className="py-32">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="relative overflow-hidden rounded-3xl border border-zinc-900 bg-zinc-950 px-6 md:px-16 py-16 md:py-20 text-center"
                >
                    <div className="absolute inset-0 bg-gradient-to-t from-blue-500/5 to-transparent" />
                    <h2 className="relative text-2xl sm:text-3xl md:text-5xl font-bold tracking-tight leading-tight">
                        Ready to upgrade your US Treasury? <br />
                        <span className="text-zinc-500">Join 10,000+ businesses moving capital faster.</span>
                    </h2>
                    <div className="relative mt-8 md:mt-12 flex flex-col items-center gap-4">
                        <Link
                            href="/apply"
                            className="w-full sm:w-auto bg-white text-black hover:bg-zinc-200 rounded-md px-10 py-4 text-lg font-bold transition-all shadow-[0_0_30px_rgba(255,255,255,0.05)] text-center"
                        >
                            Start Application
                        </Link>
                        <p className="text-sm text-zinc-500">
                            No credit check required to apply.
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
