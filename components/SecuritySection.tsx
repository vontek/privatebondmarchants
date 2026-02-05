"use client";

import { motion } from "framer-motion";
import { ShieldAlert, Fingerprint, Lock, EyeOff } from "lucide-react";

export function SecuritySection() {
    const securityFeatures = [
        { icon: <Fingerprint className="text-blue-500" />, title: "Biometric MFA", desc: "Require hardware-level authentication for all outgoing FedWires." },
        { icon: <Lock className="text-blue-500" />, title: "AES-256 Encryption", desc: "Bank-level encryption for all sensitive data at rest and in transit." },
        { icon: <EyeOff className="text-blue-500" />, title: "Privacy Controls", desc: "Generate single-use virtual cards to keep your primary account hidden." }
    ];

    return (
        <section className="max-w-7xl mx-auto px-6 py-24 border-t border-zinc-900">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
                <div>
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tighter mb-6">Security that exceeds <br className="hidden sm:block" />Federal standards.</h2>
                    <div className="space-y-6">
                        {securityFeatures.map((item, i) => (
                            <div key={i} className="flex gap-4">
                                <div className="mt-1">{item.icon}</div>
                                <div>
                                    <h4 className="font-bold text-sm">{item.title}</h4>
                                    <p className="text-zinc-500 text-sm leading-relaxed">{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="relative">
                    <div className="absolute inset-0 bg-blue-500/10 blur-[120px] rounded-full" />
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="relative bg-zinc-950 border border-zinc-800 p-8 rounded-2xl"
                    >
                        <div className="flex items-center justify-between mb-8">
                            <span className="text-[10px] font-mono text-zinc-500">ENCRYPTION_LAYER_v4.0</span>
                            <ShieldAlert size={16} className="text-zinc-600" />
                        </div>
                        <div className="space-y-4">
                            <div className="h-2 w-full bg-zinc-900 rounded-full overflow-hidden">
                                <motion.div
                                    initial={{ width: "0%" }}
                                    whileInView={{ width: "75%" }}
                                    transition={{ duration: 1.2, delay: 0.2 }}
                                    className="h-full bg-blue-500"
                                />
                            </div>
                            <div className="h-2 w-[80%] bg-zinc-900 rounded-full overflow-hidden">
                                <motion.div
                                    initial={{ width: "0%" }}
                                    whileInView={{ width: "40%" }}
                                    transition={{ duration: 1.2, delay: 0.4 }}
                                    className="h-full bg-blue-500"
                                />
                            </div>
                            <div className="h-2 w-[90%] bg-zinc-900 rounded-full overflow-hidden">
                                <motion.div
                                    initial={{ width: "0%" }}
                                    whileInView={{ width: "60%" }}
                                    transition={{ duration: 1.2, delay: 0.6 }}
                                    className="h-full bg-blue-500"
                                />
                            </div>
                        </div>
                        <p className="mt-8 text-[10px] font-mono text-zinc-600 leading-tight">
                            HASH_ID: 8x82...f92 <br />
                            STATUS: PROTECTED_BY_PRIVATEBONDMARCHANTS
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
