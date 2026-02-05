"use client";

import { DashboardHeader } from "@/components/DashboardHeader";
import { motion } from "framer-motion";
import {
    TrendingUp,
    ArrowUpRight,
    ArrowDownLeft,
    Zap,
    History,
    ExternalLink,
    ShieldCheck,
    Landmark
} from "lucide-react";

const stats = [
    { label: "Total Liquidity", value: "$4,291,040.42", change: "+12.4%", trend: "up" },
    { label: "Treasury Yield (APY)", value: "5.42%", change: "Direct T-Bill", trend: "up" },
    { label: "Pending Wires", value: "3", change: "2 Incoming", trend: "neutral" },
    { label: "Monthly Volume", value: "$12.8M", change: "+42%", trend: "up" },
];

const transactions = [
    { id: "tx_1", type: "FedWire Out", party: "VENDOR_SETTLEMENT_LLC", amount: "-$150,000.00", status: "completed", date: "2 mins ago" },
    { id: "tx_2", type: "ACH In", party: "STRIPE_REVENUE", amount: "+$42,109.22", status: "processing", date: "45 mins ago" },
    { id: "tx_3", type: "Internal Sweep", party: "TREASURY_RESERVE", amount: "-$1,000,000.00", status: "completed", date: "2 hours ago" },
    { id: "tx_4", type: "FedWire In", party: "VENTURE_PARTNERS_III", amount: "+$2,500,000.00", status: "completed", date: "5 hours ago" },
];

export default function DashboardPage() {
    return (
        <div className="flex-1 overflow-y-auto custom-scrollbar">
            <DashboardHeader title="Overview" breadcrumbs={["Client", "Operations"]} />

            <main className="p-8 max-w-7xl mx-auto space-y-8">
                {/* Welcome Banner */}
                <section className="relative overflow-hidden p-8 rounded-3xl bg-zinc-950 border border-zinc-900 group">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 blur-[100px] -z-10 group-hover:bg-blue-500/15 transition-all" />
                    <div className="flex flex-col md:flex-row justify-between items-end gap-6">
                        <div>
                            <div className="flex items-center gap-2 text-blue-500 mb-2">
                                <ShieldCheck size={16} />
                                <span className="text-[10px] font-bold uppercase tracking-widest">Institutional Vault Active</span>
                            </div>
                            <h2 className="text-3xl font-bold tracking-tight mb-2">Good morning, Corporate Admin.</h2>
                            <p className="text-zinc-500 text-sm max-w-md">Your liquidity is currently being swept into US Treasury Yield accounts. Next FedWire window closes in 42 minutes.</p>
                        </div>
                        <div className="flex gap-4">
                            <button className="bg-white text-black px-6 py-2.5 rounded-lg font-bold text-xs hover:bg-zinc-200 transition-all flex items-center gap-2 shadow-[0_4px_20px_rgba(255,255,255,0.1)]">
                                Initiate FedWire <Zap size={14} />
                            </button>
                            <button className="bg-zinc-900 text-white px-6 py-2.5 rounded-lg border border-zinc-800 font-bold text-xs hover:bg-zinc-800 transition-all">
                                Export Ledger
                            </button>
                        </div>
                    </div>
                </section>

                {/* Stats Grid */}
                <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {stats.map((stat, i) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="p-6 rounded-2xl bg-zinc-950 border border-zinc-900 hover:border-zinc-700 transition-all"
                        >
                            <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-4">{stat.label}</p>
                            <div className="flex items-baseline justify-between">
                                <h3 className="text-2xl font-bold tracking-tight">{stat.value}</h3>
                                <span className={cn(
                                    "text-[10px] font-bold px-2 py-0.5 rounded-full border",
                                    stat.trend === "up"
                                        ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20"
                                        : "bg-zinc-500/10 text-zinc-500 border-zinc-500/20"
                                )}>
                                    {stat.change}
                                </span>
                            </div>
                        </motion.div>
                    ))}
                </section>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Chart Area */}
                    <section className="lg:col-span-2 p-8 rounded-3xl bg-zinc-950 border border-zinc-900 flex flex-col">
                        <div className="flex justify-between items-center mb-10">
                            <div>
                                <h3 className="text-lg font-bold flex items-center gap-2">
                                    <TrendingUp size={18} className="text-blue-500" />
                                    Liquidity Forecast
                                </h3>
                                <p className="text-xs text-zinc-500">Based on pending domestic receivables</p>
                            </div>
                            <div className="flex bg-zinc-900/50 p-1 rounded-lg border border-zinc-800">
                                {['1D', '1W', '1M', '1Y'].map(t => (
                                    <button key={t} className={cn(
                                        "px-3 py-1 text-[10px] font-bold rounded-md transition-all",
                                        t === '1M' ? "bg-zinc-800 text-white shadow-sm" : "text-zinc-500 hover:text-white"
                                    )}>{t}</button>
                                ))}
                            </div>
                        </div>

                        <div className="flex-1 flex items-end gap-1.5 h-[240px]">
                            {[...Array(24)].map((_, i) => (
                                <div
                                    key={i}
                                    className="flex-1 bg-gradient-to-t from-blue-500/20 to-blue-500/40 rounded-t-sm group relative"
                                    style={{ height: `${Math.random() * 60 + 20}%` }}
                                >
                                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 bg-white text-black text-[8px] font-bold rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
                                        $4.2M (2:00 PM)
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="pt-6 mt-6 border-t border-zinc-900 flex justify-between text-[10px] font-mono text-zinc-600">
                            <span>00:00 EST</span>
                            <span>12:00 EST</span>
                            <span>23:59 EST</span>
                        </div>
                    </section>

                    {/* Recent Activity */}
                    <section className="p-8 rounded-3xl bg-zinc-950 border border-zinc-900">
                        <div className="flex justify-between items-center mb-8">
                            <h3 className="text-lg font-bold flex items-center gap-2">
                                <History size={18} className="text-zinc-400" />
                                Ledger
                            </h3>
                            <button className="text-xs text-blue-500 font-bold hover:text-blue-400">View All</button>
                        </div>

                        <div className="space-y-6">
                            {transactions.map((tx) => (
                                <div key={tx.id} className="flex gap-4 items-start group">
                                    <div className={cn(
                                        "w-10 h-10 rounded-full flex items-center justify-center border transition-colors",
                                        tx.amount.startsWith('+')
                                            ? "bg-emerald-500/5 border-emerald-500/20 text-emerald-500 group-hover:bg-emerald-500/10"
                                            : "bg-red-500/5 border-red-500/20 text-red-500 group-hover:bg-red-500/10"
                                    )}>
                                        {tx.amount.startsWith('+') ? <ArrowDownLeft size={18} /> : <ArrowUpRight size={18} />}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex justify-between mb-1">
                                            <p className="text-sm font-bold truncate">{tx.party}</p>
                                            <p className={cn(
                                                "text-sm font-mono font-bold",
                                                tx.amount.startsWith('+') ? "text-emerald-500" : "text-white"
                                            )}>{tx.amount}</p>
                                        </div>
                                        <div className="flex justify-between">
                                            <p className="text-[10px] text-zinc-500 uppercase tracking-widest">{tx.type} • {tx.date}</p>
                                            <div className="flex items-center gap-1">
                                                <span className={cn(
                                                    "w-1 h-1 rounded-full",
                                                    tx.status === 'completed' ? "bg-emerald-500" : "bg-blue-500 animate-pulse"
                                                )} />
                                                <span className="text-[9px] font-bold text-zinc-600 uppercase tracking-tighter">{tx.status}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-10 p-4 bg-zinc-900/30 rounded-xl border border-dashed border-zinc-800 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                                    <ExternalLink size={14} className="text-zinc-500" />
                                </div>
                                <div>
                                    <div className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Connect Account</div>
                                    <div className="text-[8px] text-zinc-600">Plaid / Finicity Secure</div>
                                </div>
                            </div>
                            <button className="text-[10px] font-bold text-blue-500">Add Rail</button>
                        </div>
                    </section>
                </div>
            </main>
        </div>
    );
}

function cn(...inputs: any[]) {
    return inputs.filter(Boolean).join(" ");
}
