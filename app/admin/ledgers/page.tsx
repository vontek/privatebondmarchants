"use client";

import { DashboardHeader } from "@/components/DashboardHeader";
import {
    Database,
    Search,
    Filter,
    ArrowUpRight,
    ArrowDownLeft,
    ShieldCheck,
    FileSearch,
    Download,
    Terminal
} from "lucide-react";

const ledger_entries = [
    { id: "L_9281", business: "NEURAL_SYSTEMS_LLC", type: "Wire Out", amount: "-$42,109.00", date: "Just Now", node: "NYC_CENTRAL_01" },
    { id: "L_9280", business: "STRIPE_SETTLEMENT", type: "ACH In", amount: "+$1,208,442.21", date: "12m ago", node: "SF_NODE_04" },
    { id: "L_9279", business: "TREASURY_RESERVE", type: "Sweep", amount: "-$500,000.00", date: "42m ago", node: "VAULT_MASTER" },
    { id: "L_9278", business: "PRIVATE_EQUITY_CORP", type: "Wire In", amount: "+$12,000,000.00", date: "1h ago", node: "NYC_CENTRAL_01" },
];

export default function LedgerManagementPage() {
    return (
        <div className="flex-1 overflow-y-auto custom-scrollbar">
            <DashboardHeader title="Global Ledger" breadcrumbs={["Admin", "Ops", "Ledgers"]} />

            <main className="p-8 max-w-7xl mx-auto space-y-8">
                {/* Ledger Control Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                    <div>
                        <h2 className="text-2xl font-bold tracking-tight mb-1 flex items-center gap-3">
                            <Terminal size={24} className="text-blue-500" />
                            Institutional Audit Logs
                        </h2>
                        <p className="text-xs text-zinc-500 uppercase tracking-widest font-bold">Immutability Protocol: <span className="text-blue-500">AES-256-GCM_ACTIVE</span></p>
                    </div>
                    <div className="flex gap-4">
                        <button className="bg-white text-black px-6 py-2.5 rounded-lg font-bold text-xs hover:bg-zinc-200 transition-all flex items-center gap-2">
                            <FileSearch size={14} /> Full Audit Trace
                        </button>
                        <button className="bg-zinc-900 border border-zinc-800 text-white px-6 py-2.5 rounded-lg font-bold text-xs hover:bg-zinc-800 transition-all flex items-center gap-2">
                            <Download size={14} /> Export CSV
                        </button>
                    </div>
                </div>

                {/* Search & Filter */}
                <section className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1 flex items-center bg-zinc-950 border border-zinc-900 rounded-xl px-4 py-3 gap-3 focus-within:border-zinc-700 transition-all">
                        <Search size={16} className="text-zinc-500" />
                        <input
                            type="text"
                            placeholder="Query ledger by Business, Entry ID, or Transaction Hash..."
                            className="bg-transparent border-none outline-none text-sm text-zinc-300 w-full font-mono"
                        />
                    </div>
                    <button className="flex items-center justify-center gap-2 bg-zinc-950 text-zinc-400 px-6 py-3 rounded-xl border border-zinc-900 font-bold text-xs hover:text-white transition-all">
                        <Filter size={14} /> ADVANCED_QUERY
                    </button>
                </section>

                {/* Global Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        { label: "Daily Settled", value: "$4.2B", icon: <ShieldCheck size={16} className="text-emerald-500" /> },
                        { label: "Pending Recon", value: "$124.8M", icon: <Database size={16} className="text-blue-500" /> },
                        { label: "System Nodes", value: "12 Online", icon: <Terminal size={16} className="text-zinc-500" /> },
                    ].map(stat => (
                        <div key={stat.label} className="p-6 rounded-2xl bg-zinc-950 border border-zinc-900 flex justify-between items-center group">
                            <div>
                                <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-1">{stat.label}</p>
                                <div className="text-2xl font-bold tracking-tight">{stat.value}</div>
                            </div>
                            <div className="p-3 bg-zinc-900 rounded-xl border border-zinc-800 group-hover:border-zinc-600 transition-all">
                                {stat.icon}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Recent Ledger Entries */}
                <section className="bg-zinc-950 border border-zinc-900 rounded-3xl overflow-hidden shadow-2xl">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-zinc-900 bg-zinc-900/30">
                                <th className="px-8 py-5 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Client / Origin</th>
                                <th className="px-8 py-5 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Type</th>
                                <th className="px-8 py-5 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Amount</th>
                                <th className="px-8 py-5 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Node</th>
                                <th className="px-8 py-5 text-[10px] font-bold text-zinc-500 uppercase tracking-widest text-right">Timestamp</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-900/50">
                            {ledger_entries.map((entry) => (
                                <tr key={entry.id} className="group hover:bg-zinc-900/40 transition-colors">
                                    <td className="px-8 py-6">
                                        <div className="flex items-center gap-3">
                                            <div className="w-2 h-2 rounded-full bg-blue-500/50" />
                                            <div>
                                                <div className="text-sm font-bold text-white mb-0.5">{entry.business}</div>
                                                <div className="text-[9px] font-mono text-zinc-600">{entry.id}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6">
                                        <div className="flex items-center gap-2">
                                            <div className={entry.amount.startsWith('+') ? 'text-emerald-500' : 'text-zinc-500'}>
                                                {entry.amount.startsWith('+') ? <ArrowDownLeft size={16} /> : <ArrowUpRight size={16} />}
                                            </div>
                                            <span className="text-xs font-bold text-zinc-300">{entry.type}</span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6">
                                        <span className={`text-sm font-mono font-bold ${entry.amount.startsWith('+') ? 'text-emerald-500' : 'text-white'}`}>
                                            {entry.amount}
                                        </span>
                                    </td>
                                    <td className="px-8 py-6 font-mono text-[10px] text-zinc-500 uppercase tracking-tighter">
                                        {entry.node}
                                    </td>
                                    <td className="px-8 py-6 text-right text-xs text-zinc-600 font-medium">
                                        {entry.date}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    <div className="p-6 bg-zinc-900/30 border-t border-zinc-900">
                        <button className="w-full py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-[10px] font-bold text-zinc-500 uppercase tracking-widest hover:text-white transition-all">
                            Load Extended Ledger (Last 10,000 Transactions)
                        </button>
                    </div>
                </section>
            </main>
        </div>
    );
}
