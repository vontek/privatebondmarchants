"use client";

import { DashboardHeader } from "@/components/DashboardHeader";
import {
    Users,
    Search,
    Filter,
    ChevronRight,
    FileCheck,
    ShieldAlert,
    Clock,
    Landmark,
    User
} from "lucide-react";

const queue = [
    { id: "APP_9281", business: "NEURAL_SYSTEMS_LLC", jurisdiction: "USA (Delaware)", controller: "Michael Chen", volume: "$5M+", risk: "Low", date: "12m ago", flags: ["OFAC_CLEAR", "PEP_NEGATIVE"] },
    { id: "APP_9280", business: "GREEN_ENERGY_SA", jurisdiction: "Switzerland", controller: "Sarah Müller", volume: "$10M+", risk: "Medium", date: "45m ago", flags: ["ADVERSE_MEDIA_WARN", "PEP_NEGATIVE"] },
    { id: "APP_9279", business: "CYBER_SECURITY_INC", jurisdiction: "USA (Texas)", controller: "John Doe", volume: "$2M+", risk: "Low", date: "2h ago", flags: ["OFAC_CLEAR", "PEP_NEGATIVE"] },
];

export default function OnboardingQueuePage() {
    return (
        <div className="flex-1 overflow-y-auto custom-scrollbar">
            <DashboardHeader title="Onboarding Queue" breadcrumbs={["Admin", "Compliance", "Queue"]} />

            <main className="p-8 max-w-7xl mx-auto space-y-8">
                {/* Queue Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="p-6 rounded-2xl bg-zinc-950 border border-zinc-900">
                        <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-4">Total Pending</p>
                        <div className="flex items-center gap-3">
                            <h3 className="text-3xl font-bold tracking-tight">42</h3>
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-500 border border-blue-500/20">+8 today</span>
                        </div>
                    </div>
                    <div className="p-6 rounded-2xl bg-zinc-950 border border-zinc-900">
                        <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-4">AVG Decision Time</p>
                        <h3 className="text-3xl font-bold tracking-tight">4.2h</h3>
                    </div>
                    <div className="p-6 rounded-2xl bg-zinc-950 border border-zinc-900">
                        <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-4">Risk Escalations</p>
                        <div className="flex items-center gap-3">
                            <h3 className="text-3xl font-bold tracking-tight text-orange-500">3</h3>
                            <ShieldAlert size={20} className="text-orange-500" />
                        </div>
                    </div>
                </div>

                {/* Filters */}
                <section className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1 flex items-center bg-zinc-950 border border-zinc-900 rounded-xl px-4 py-3 gap-3 focus-within:border-zinc-700 transition-all">
                        <Search size={16} className="text-zinc-500" />
                        <input
                            type="text"
                            placeholder="Filter applications by EIN, Business Name, or Controller..."
                            className="bg-transparent border-none outline-none text-sm text-zinc-300 w-full"
                        />
                    </div>
                    <button className="flex items-center justify-center gap-2 bg-zinc-950 text-zinc-400 px-6 py-3 rounded-xl border border-zinc-900 font-bold text-xs hover:text-white transition-all">
                        <Filter size={14} /> FILTER_BY_RISK
                    </button>
                </section>

                {/* Queue List */}
                <section className="space-y-4">
                    {queue.map((app) => (
                        <div key={app.id} className="p-8 rounded-3xl bg-zinc-950 border border-zinc-900 group hover:border-zinc-700 transition-all">
                            <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-5 gap-8 items-center">
                                <div className="lg:col-span-2">
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-500 group-hover:text-blue-500 transition-colors">
                                            <Landmark size={20} />
                                        </div>
                                        <div>
                                            <div className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-0.5">{app.id}</div>
                                            <h4 className="text-lg font-bold tracking-tight">{app.business}</h4>
                                        </div>
                                    </div>
                                    <div className="flex flex-wrap gap-2 text-[10px] font-bold uppercase tracking-tighter">
                                        <span className="bg-zinc-900 px-2 py-0.5 rounded border border-zinc-800 text-zinc-400">{app.jurisdiction}</span>
                                        <span className="bg-zinc-900 px-2 py-0.5 rounded border border-zinc-800 text-zinc-400">{app.volume} TRANSACTIONS</span>
                                    </div>
                                </div>

                                <div className="space-y-1">
                                    <div className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest">Signatory/Controller</div>
                                    <div className="flex items-center gap-2 text-sm font-medium text-white">
                                        <User size={14} className="text-zinc-500" />
                                        {app.controller}
                                    </div>
                                </div>

                                <div className="space-y-1">
                                    <div className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest">Risk Analysis</div>
                                    <div className="flex items-center gap-2">
                                        <div className={`w-2 h-2 rounded-full ${app.risk === 'Low' ? 'bg-emerald-500 shadow-[0_0_8px_#10b981]' : 'bg-orange-500 shadow-[0_0_8px_#f97316]'}`} />
                                        <span className="text-sm font-bold text-zinc-300">{app.risk === 'Low' ? 'PASS_AUTO_KYB' : 'MANUAL_EDD_REQ'}</span>
                                    </div>
                                </div>

                                <div className="flex justify-end lg:col-span-1">
                                    <button className="bg-white text-black px-6 py-2.5 rounded-lg font-bold text-xs hover:bg-zinc-200 transition-all flex items-center gap-2 whitespace-nowrap">
                                        Review KYC <ChevronRight size={14} />
                                    </button>
                                </div>
                            </div>
                            <div className="flex border-t border-zinc-900/50 mt-6 pt-6 gap-3">
                                {app.flags.map(flag => (
                                    <span key={flag} className={`text-[8px] font-bold px-2 py-0.5 rounded border uppercase tracking-widest ${flag.includes("CLEAR") || flag.includes("NEGATIVE")
                                        ? "bg-emerald-500/5 text-emerald-500/70 border-emerald-500/10"
                                        : "bg-orange-500/5 text-orange-500/70 border-orange-500/10"
                                        }`}>
                                        {flag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </section>

                {/* Global Compliance Footer */}
                <div className="p-8 rounded-3xl bg-zinc-950/50 border border-zinc-900 border-l-4 border-l-emerald-500 flex flex-col md:flex-row justify-between items-center gap-8 shadow-inner">
                    <div className="flex items-center gap-6">
                        <div className="w-16 h-16 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-500 flex-shrink-0">
                            <FileCheck size={32} />
                        </div>
                        <div>
                            <h4 className="font-bold text-lg mb-1 tracking-tight">IRS Disclosure Automation</h4>
                            <p className="text-xs text-zinc-500 leading-relaxed max-w-xl">All corporate onboxings are automatically scanned against OFAC, PEP, and global watchlists. Automated 1099-INT generation is enabled for yield-bearing accounts.</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4 text-xs font-mono text-zinc-600">
                        <div className="flex items-center gap-2">
                            <Clock size={14} />
                            UPTIME: 342D
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
