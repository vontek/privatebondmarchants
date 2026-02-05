"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export function InteractivePreview() {
    const activities = [
        { label: "Stripe Payout", type: "ACH Deposit", amount: "+$12,400.00", color: "text-emerald-500" },
        { label: "Google Cloud", type: "Domestic Wire", amount: "-$1,042.10", color: "text-white" },
        { label: "Payroll - US East", type: "Bulk ACH", amount: "-$42,000.00", color: "text-white" }
    ];

    return (
        <section className="max-w-7xl mx-auto px-6 py-32">
            <div className="text-center mb-16">
                <h2 className="text-3xl font-bold tracking-tighter mb-4">Total Control over US Capital</h2>
                <p className="text-zinc-500">A unified interface for domestic and international treasury.</p>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="bg-[#09090b] border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl"
            >
                {/* Mock Header */}
                <div className="border-b border-zinc-800 p-4 bg-zinc-900/50 flex justify-between items-center">
                    <div className="flex gap-2">
                        <div className="w-3 h-3 rounded-full bg-zinc-800" />
                        <div className="w-3 h-3 rounded-full bg-zinc-800" />
                    </div>
                    <div className="text-[10px] text-zinc-500 font-mono italic">APP.PRIVATEBONDMARCHANTS.COM/TREASURY</div>
                    <div className="w-8" />
                </div>

                {/* Mock Content */}
                <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="md:col-span-2">
                        <h4 className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-4">Recent Activity</h4>
                        <div className="space-y-3 md:space-y-4">
                            {activities.map((tx, i) => (
                                <div key={i} className="flex justify-between items-center p-3 md:p-4 rounded-lg bg-zinc-900/30 border border-zinc-800/50 hover:bg-zinc-900/50 transition-colors">
                                    <div className="min-w-0 flex-1 mr-4">
                                        <div className="text-sm font-bold truncate">{tx.label}</div>
                                        <div className="text-[10px] text-zinc-500">{tx.type}</div>
                                    </div>
                                    <div className={`text-xs md:text-sm font-mono whitespace-nowrap ${tx.color}`}>{tx.amount}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="bg-zinc-900/50 p-6 rounded-xl border border-zinc-800">
                        <h4 className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-6">Quick Actions</h4>
                        <div className="space-y-3">
                            <Link href="/apply" className="block text-center w-full bg-white text-black text-xs font-bold py-3 rounded hover:bg-zinc-200 transition-all">Send FedWire</Link>
                            <Link href="/apply" className="block text-center w-full bg-zinc-800 text-white text-xs font-bold py-3 rounded hover:bg-zinc-700 transition-all">Request ACH</Link>
                            <button className="w-full border border-zinc-800 text-zinc-500 text-xs font-bold py-3 rounded hover:border-zinc-600 transition-all">Download Tax Forms (W-9)</button>
                        </div>
                    </div>
                </div>
            </motion.div>
        </section>
    );
}
