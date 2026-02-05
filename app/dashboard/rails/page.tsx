"use client";

import { DashboardHeader } from "@/components/DashboardHeader";
import {
    Zap,
    ArrowUpRight,
    ArrowDownLeft,
    Clock,
    CheckCircle2,
    AlertCircle,
    Search,
    Filter,
    Plus
} from "lucide-react";

const rails_history = [
    { id: "W_9281", type: "Wire Out", party: "AWS_CLOUD_SERVICES", amount: "-$42,109.00", date: "Today, 2:42 PM", status: "completed", reference: "IMAD: 202602058Q2B1C000421" },
    { id: "A_4271", type: "ACH Out", party: "PAYROLL_REACH", amount: "-$128,402.12", date: "Today, 9:21 AM", status: "processing", reference: "Trace: 021000021928471" },
    { id: "W_9280", type: "Wire In", party: "STRIPE_POUT_42", amount: "+$250,000.00", date: "Yesterday, 4:15 PM", status: "completed", reference: "IMAD: 202602049A1B2C000921" },
    { id: "W_9279", type: "Wire Out", party: "NYC_REAL_ESTATE_CORP", amount: "-$1,200,000.00", date: "Oct 12, 11:32 AM", status: "completed", reference: "IMAD: 202610127X9Y8Z000102" },
];

export default function RailsModulePage() {
    return (
        <div className="flex-1 overflow-y-auto custom-scrollbar">
            <DashboardHeader title="Payment Rails" breadcrumbs={["Client", "Rails"]} />

            <main className="p-8 max-w-7xl mx-auto space-y-8">
                {/* Rail Operations Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                    <div>
                        <h2 className="text-2xl font-bold tracking-tight mb-1">Payment Operations</h2>
                        <p className="text-xs text-zinc-500 uppercase tracking-widest font-bold">Network Status: <span className="text-emerald-500">FEDWIRE_OPERATIONAL</span></p>
                    </div>
                    <div className="flex gap-4 w-full md:w-auto">
                        <button className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-white text-black px-6 py-3 rounded-xl font-bold text-xs hover:bg-zinc-200 transition-all shadow-xl">
                            <Plus size={14} /> New Payment
                        </button>
                        <button className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-zinc-900 text-white px-6 py-3 rounded-xl border border-zinc-800 font-bold text-xs hover:bg-zinc-800 transition-all">
                            Batch Upload
                        </button>
                    </div>
                </div>

                {/* Search & Filter */}
                <section className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1 flex items-center bg-zinc-950 border border-zinc-900 rounded-xl px-4 py-3 gap-3 focus-within:border-zinc-700 transition-all">
                        <Search size={16} className="text-zinc-500" />
                        <input
                            type="text"
                            placeholder="Filter by recipient, amount, or Reference ID..."
                            className="bg-transparent border-none outline-none text-sm text-zinc-300 w-full"
                        />
                    </div>
                    <button className="flex items-center justify-center gap-2 bg-zinc-950 text-zinc-400 px-6 py-3 rounded-xl border border-zinc-900 font-bold text-xs hover:text-white transition-all">
                        <Filter size={14} /> Advanced Filters
                    </button>
                </section>

                {/* Rails Activity Table */}
                <section className="bg-zinc-950 border border-zinc-900 rounded-3xl overflow-hidden">
                    <div className="grid grid-cols-1 divide-y divide-zinc-900">
                        {rails_history.map((tx) => (
                            <div key={tx.id} className="p-6 md:px-8 hover:bg-zinc-900/30 transition-colors flex flex-col md:flex-row justify-between items-center gap-6 group">
                                <div className="flex items-center gap-6 w-full md:w-auto">
                                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border transition-all ${tx.amount.startsWith('+')
                                        ? 'bg-emerald-500/5 border-emerald-500/20 text-emerald-500'
                                        : 'bg-zinc-900 border-zinc-800 text-zinc-400'
                                        }`}>
                                        {tx.type.includes('Wire') ? <Zap size={20} /> : <Clock size={20} />}
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-2 mb-1">
                                            <span className="text-[9px] font-bold text-zinc-600 bg-zinc-900 border border-zinc-800 px-2 py-0.5 rounded uppercase tracking-tighter">
                                                {tx.id}
                                            </span>
                                            <h4 className="font-bold tracking-tight text-sm group-hover:text-blue-500 transition-colors">{tx.party}</h4>
                                        </div>
                                        <p className="text-[10px] text-zinc-500 font-medium uppercase tracking-widest mb-1">{tx.type} • {tx.date}</p>
                                        <p className="text-[9px] font-mono text-zinc-400 opacity-60 uppercase">{tx.reference}</p>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between md:justify-end gap-12 w-full md:w-auto">
                                    <div className="text-right">
                                        <p className={`text-lg font-mono font-bold ${tx.amount.startsWith('+') ? 'text-emerald-500' : 'text-white'}`}>
                                            {tx.amount}
                                        </p>
                                        <div className="flex items-center justify-end gap-1.5 mt-1">
                                            {tx.status === 'completed' ? (
                                                <CheckCircle2 size={12} className="text-emerald-500" />
                                            ) : (
                                                <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                                            )}
                                            <span className={`text-[10px] font-bold uppercase tracking-widest ${tx.status === 'completed' ? 'text-emerald-500/70' : 'text-blue-500'
                                                }`}>
                                                {tx.status === 'completed' ? 'Settled' : 'In Flight'}
                                            </span>
                                        </div>
                                    </div>

                                    <button className="hidden md:flex text-zinc-600 hover:text-white transition-colors">
                                        <ArrowUpRight size={18} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="p-6 bg-zinc-900/30 border-t border-zinc-900 flex justify-between items-center">
                        <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Showing last 4 transactions</p>
                        <div className="flex gap-2">
                            <button className="px-4 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-[10px] font-bold text-zinc-400 opacity-50 cursor-not-allowed">Previous</button>
                            <button className="px-4 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-[10px] font-bold text-white hover:border-zinc-700 transition-all">Next</button>
                        </div>
                    </div>
                </section>

                {/* Rail Limits Card */}
                <section className="p-8 rounded-3xl bg-zinc-950 border border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-8 border-l-4 border-l-blue-500">
                    <div className="flex items-center gap-6 max-w-xl">
                        <div className="w-16 h-16 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500 flex-shrink-0">
                            <AlertCircle size={32} />
                        </div>
                        <div>
                            <h4 className="font-bold text-lg mb-1 tracking-tight">Institutional Volume Limits</h4>
                            <p className="text-xs text-zinc-500 leading-relaxed">Your account currently has a daily FedWire limit of <strong>$5,000,000.00</strong>. High-limit increases require additional underwriting of the legal entity operations.</p>
                        </div>
                    </div>
                    <button className="whitespace-nowrap bg-zinc-900 text-white px-8 py-3 rounded-xl border border-zinc-800 font-bold text-xs hover:bg-zinc-800 transition-all">
                        Request Limit Increase
                    </button>
                </section>
            </main>
        </div>
    );
}
