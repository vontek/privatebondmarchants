"use client";

import { useState } from "react";
import Link from "next/link";
import { Landmark, ShieldCheck, ArrowRight, Loader2 } from "lucide-react";
import { motion } from "framer-motion";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState("");

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError("");

        try {
            const response = await fetch('/api/v1/auth', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });

            if (response.ok) {
                const data = await response.json();
                // In a real app, we'd store the token and redirect
                window.location.href = "/dashboard";
            } else {
                setError("Invalid business credentials. Please verify your security key.");
            }
        } catch (err) {
            setError("Authentication service unavailable. Please try again later.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#040405] text-[#f4f4f5] font-sans flex flex-col">
            <header className="px-8 py-10 flex justify-between items-center max-w-7xl mx-auto w-full">
                <Link href="/" className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
                        <Landmark className="text-black" size={20} />
                    </div>
                    <span className="text-xl font-bold tracking-tighter">PrivateBondMarchants</span>
                </Link>
                <Link href="/apply" className="text-xs text-zinc-400 hover:text-white transition-colors">
                    Don&apos;t have an account? <span className="text-white font-bold ml-1">Apply Now</span>
                </Link>
            </header>

            <main className="flex-1 flex items-center justify-center px-6 pb-24">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="w-full max-w-md"
                >
                    <div className="bg-zinc-950 border border-zinc-900 rounded-3xl p-10 shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-emerald-500 opacity-50" />

                        <div className="mb-10">
                            <h1 className="text-3xl font-bold tracking-tighter mb-2">Welcome Back.</h1>
                            <p className="text-zinc-500 text-sm">Access your US Treasury Ledger</p>
                        </div>

                        {error && (
                            <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-xs text-red-500 font-medium">
                                {error}
                            </div>
                        )}

                        <form className="space-y-6" onSubmit={handleLogin}>
                            <div>
                                <label className="block text-[10px] uppercase tracking-widest font-bold text-zinc-500 mb-2">Business Email</label>
                                <input
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-blue-500 transition-colors"
                                    placeholder="name@company.com"
                                />
                            </div>
                            <div>
                                <div className="flex justify-between mb-2">
                                    <label className="block text-[10px] uppercase tracking-widest font-bold text-zinc-500">Security Key</label>
                                    <button type="button" className="text-[10px] uppercase tracking-widest font-bold text-blue-500 hover:text-blue-400 transition-colors">Forgot?</button>
                                </div>
                                <input
                                    type="password"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-blue-500 transition-colors"
                                    placeholder="••••••••"
                                />
                            </div>

                            <div className="flex items-center gap-3 p-4 bg-zinc-900/50 rounded-lg border border-zinc-800">
                                <ShieldCheck size={18} className="text-emerald-500" />
                                <span className="text-[10px] text-zinc-400 font-medium">Biometric MFA Required for Settlement</span>
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full bg-white text-black font-bold py-4 rounded-lg flex items-center justify-center gap-2 hover:bg-zinc-200 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isSubmitting ? <Loader2 size={16} className="animate-spin" /> : "Login to Dashboard"}
                                {!isSubmitting && <ArrowRight size={16} />}
                            </button>
                        </form>
                    </div>

                    <p className="text-center mt-8 text-xs text-zinc-600">
                        Secure login provided by PrivateBondMarchants Auth Services. <br />
                        Protected by hardware-level AES-256 encryption.
                    </p>
                </motion.div>
            </main>
        </div>
    );
}
