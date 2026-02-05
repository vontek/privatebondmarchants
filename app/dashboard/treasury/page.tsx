"use client";

import { DashboardHeader } from "@/components/DashboardHeader";
import { motion } from "framer-motion";
import {
    Landmark,
    TrendingUp,
    ArrowRight,
    PieChart,
    ShieldCheck,
    RefreshCcw,
    ExternalLink
} from "lucide-react";

const assets = [
    { name: "US Treasury Bills (4-Week)", maturity: "Oct 24, 2026", yield: "5.42%", value: "$2,400,000.00", allocation: "56%", identifier: "CUSIP: 912796ZV6" },
    { name: "USD High-Yield Sweep", maturity: "Daily", yield: "5.10%", value: "$1,891,040.42", allocation: "44%", identifier: "FDIC_CERT: 3511" },
];

export default function TreasuryModulePage() {
    return (
        <div className="flex-1 overflow-y-auto custom-scrollbar">
            <DashboardHeader title="Treasury Management" breadcrumbs={["Client", "Treasury"]} />

            <main className="p-8 max-w-7xl mx-auto space-y-8">
                {/* Treasury Stats */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <section className="lg:col-span-2 p-8 rounded-3xl bg-zinc-950 border border-zinc-900 flex flex-col justify-between group">
                        <div className="flex justify-between items-start mb-8">
                            <div>
                                <h3 className="text-xl font-bold tracking-tight mb-1">Portfolio Allocation</h3>
                                <p className="text-xs text-zinc-500 uppercase tracking-widest font-bold">Total Principal: $4,291,040.42</p>
                            </div>
                            <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center border border-blue-500/20 text-blue-500">
                                <PieChart size={24} />
                            </div>
                        </div>

                        <div className="flex gap-2 h-4 w-full bg-zinc-900 rounded-full overflow-hidden mb-8">
                            <div className="h-full bg-blue-500 shadow-[0_0_15px_#3b82f6]" style={{ width: "56%" }} />
                            <div className="h-full bg-emerald-500 shadow-[0_0_15px_#10b981]" style={{ width: "44%" }} />
                        </div>

                        <div className="grid grid-cols-2 gap-8">
                            <div>
                                <div className="flex items-center gap-2 mb-2">
                                    <div className="w-2 h-2 rounded-full bg-blue-500" />
                                    <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Fixed Yield T-Bills</span>
                                </div>
                                <p className="text-2xl font-bold">$2,400,000.00</p>
                            </div>
                            <div>
                                <div className="flex items-center gap-2 mb-2">
                                    <div className="w-2 h-2 rounded-full bg-emerald-500" />
                                    <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Liquid Sweep</span>
                                </div>
                                <p className="text-2xl font-bold">$1,891,040.42</p>
                            </div>
                        </div>
                    </section>

                    <section className="p-8 rounded-3xl bg-blue-600 shadow-[0_20px_50px_rgba(37,99,235,0.3)] flex flex-col justify-between text-white relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 blur-3xl -z-10" />
                        <div className="flex justify-between items-start">
                            <div>
                                <div className="flex items-center gap-2 mb-1">
                                    <TrendingUp size={16} className="text-blue-100" />
                                    <span className="text-[10px] font-bold uppercase tracking-widest text-blue-100">Projected Yield</span>
                                </div>
                                <h3 className="text-4xl font-bold">$22,401.12</h3>
                                <p className="text-[10px] font-bold text-blue-200 mt-1 uppercase tracking-widest">Next 30 Days (Est.)</p>
                            </div>
                        </div>

                        <button className="w-full bg-white text-blue-600 py-3 rounded-xl font-bold text-xs hover:bg-zinc-100 transition-all flex items-center justify-center gap-2">
                            Optimize Allocation <RefreshCcw size={14} />
                        </button>
                    </section>
                </div>

                {/* Assets Listing */}
                <section className="space-y-6">
                    <h3 className="text-lg font-bold flex items-center gap-2">
                        <Landmark size={18} className="text-zinc-400" />
                        Custodied Assets
                    </h3>

                    <div className="bg-zinc-950 border border-zinc-900 rounded-3xl overflow-hidden shadow-2xl">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="border-b border-zinc-900 bg-zinc-900/30">
                                    <th className="px-8 py-5 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Asset Name</th>
                                    <th className="px-8 py-5 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Maturity</th>
                                    <th className="px-8 py-5 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">APY</th>
                                    <th className="px-8 py-5 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Market Value</th>
                                    <th className="px-8 py-5 text-[10px] font-bold text-zinc-500 uppercase tracking-widest text-right">Allocation</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-zinc-900/50">
                                {assets.map((asset) => (
                                    <tr key={asset.name} className="group hover:bg-zinc-900/30 transition-colors">
                                        <td className="px-8 py-6">
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-500 group-hover:text-blue-500 transition-colors">
                                                    <ShieldCheck size={16} />
                                                </div>
                                                <div>
                                                    <div className="text-sm font-bold block">{asset.name}</div>
                                                    <div className="text-[9px] font-mono text-zinc-500 group-hover:text-zinc-400 transition-colors">{asset.identifier}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6 text-sm text-zinc-400 font-medium">{asset.maturity}</td>
                                        <td className="px-8 py-6 text-sm text-emerald-500 font-bold">{asset.yield}</td>
                                        <td className="px-8 py-6 text-sm font-mono font-bold">{asset.value}</td>
                                        <td className="px-8 py-6 text-right">
                                            <span className="text-[10px] font-bold text-zinc-500 bg-zinc-900 px-3 py-1 rounded-full border border-zinc-800 uppercase tracking-widest inline-flex items-center gap-2">
                                                {asset.allocation}
                                                <ArrowRight size={10} className="text-zinc-700" />
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* Disclaimer Card */}
                <div className="p-6 rounded-2xl bg-zinc-900/30 border border-zinc-800 flex items-center justify-between text-zinc-500">
                    <div className="flex items-center gap-4">
                        <Landmark size={20} className="text-zinc-700" />
                        <p className="text-xs italic leading-relaxed max-w-2xl">Assets are held in bankruptcy-remote accounts with Tier-1 US Custodians. T-Bills are strictly held in the legal name of the business entity.</p>
                    </div>
                    <button className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest hover:text-white transition-colors">
                        Custodian Report <ExternalLink size={12} />
                    </button>
                </div>
            </main>
        </div>
    );
}
