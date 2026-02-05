"use client";

import { DashboardHeader } from "@/components/DashboardHeader";
import {
    Terminal,
    Key,
    Copy,
    RefreshCcw,
    Globe,
    Zap,
    CheckCircle2,
    ExternalLink
} from "lucide-react";

export default function APIManagementPage() {
    return (
        <div className="flex-1 overflow-y-auto custom-scrollbar">
            <DashboardHeader title="Developer Settings" breadcrumbs={["Client", "API"]} />

            <main className="p-8 max-w-7xl mx-auto space-y-8">
                <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-8">
                        {/* API Keys */}
                        <div className="p-8 rounded-3xl bg-zinc-950 border border-zinc-900 space-y-8">
                            <div className="flex justify-between items-start">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-500">
                                        <Key size={20} />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold tracking-tight">API Infrastructure</h3>
                                        <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Environment: pb_live_mode</p>
                                    </div>
                                </div>
                                <button className="text-xs font-bold text-blue-500 hover:text-blue-400 transition-colors flex items-center gap-2">
                                    <RefreshCcw size={14} /> Rotate Keys
                                </button>
                            </div>

                            <div className="space-y-6">
                                <div>
                                    <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-2 block">Publishable Key</label>
                                    <div className="flex bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 items-center justify-between group">
                                        <code className="text-xs font-mono text-zinc-300">pb_pk_live_49182x7291a02b1c0z</code>
                                        <button className="text-zinc-500 hover:text-white transition-colors">
                                            <Copy size={14} />
                                        </button>
                                    </div>
                                </div>
                                <div>
                                    <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-2 block">Secret Key</label>
                                    <div className="flex bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 items-center justify-between group relative overflow-hidden">
                                        <div className="absolute inset-0 bg-zinc-900/90 backdrop-blur-sm flex items-center justify-center opacity-100 group-hover:opacity-0 transition-opacity cursor-pointer">
                                            <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Hover to reveal institutional secret</span>
                                        </div>
                                        <code className="text-xs font-mono text-zinc-300">pb_sk_live_v98a2z1b0c7v3x9q2p1m0o9n2b7v1</code>
                                        <button className="text-zinc-500 hover:text-white transition-colors">
                                            <Copy size={14} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Webhooks */}
                        <div className="p-8 rounded-3xl bg-zinc-950 border border-zinc-900 space-y-6">
                            <div className="flex justify-between items-center">
                                <h3 className="text-lg font-bold flex items-center gap-2">
                                    <Globe size={18} className="text-zinc-400" />
                                    Settlement Webhooks
                                </h3>
                                <button className="bg-white text-black px-4 py-2 rounded-lg font-bold text-[10px] hover:bg-zinc-200 transition-all">Add Endpoint</button>
                            </div>

                            <div className="space-y-4">
                                <div className="p-4 bg-zinc-900/30 rounded-2xl border border-zinc-800 flex justify-between items-center group">
                                    <div className="flex items-center gap-4">
                                        <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-emerald-500">
                                            <CheckCircle2 size={16} />
                                        </div>
                                        <div>
                                            <div className="text-sm font-bold truncate max-w-[200px] md:max-w-sm">https://api.yourcompany.com/v1/callbacks/settlement</div>
                                            <div className="text-[10px] text-zinc-500 uppercase tracking-widest">Active • 99.9% Delivery</div>
                                        </div>
                                    </div>
                                    <button className="text-zinc-600 hover:text-white">
                                        <Terminal size={16} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-8">
                        {/* API Status */}
                        <div className="p-8 rounded-3xl bg-zinc-950 border border-zinc-900 space-y-6">
                            <h4 className="text-sm font-bold flex items-center gap-2 uppercase tracking-widest text-zinc-400">
                                <Zap size={16} className="text-blue-500" />
                                Service Health
                            </h4>
                            <div className="space-y-4 text-xs">
                                {[
                                    { name: "Live API Shell", value: "Operational" },
                                    { name: "Sandbox Rails", value: "Operational" },
                                    { name: "Documentation", value: "Up to date" }
                                ].map(s => (
                                    <div key={s.name} className="flex justify-between items-center">
                                        <span className="text-zinc-500 font-medium">{s.name}</span>
                                        <span className="text-emerald-500 font-bold uppercase tracking-tighter text-[10px]">{s.value}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* SDK Links */}
                        <div className="p-8 rounded-3xl bg-blue-600 text-white space-y-4 shadow-[0_20px_50px_rgba(37,99,235,0.3)] group cursor-pointer">
                            <h4 className="font-bold text-lg tracking-tight">Technical Rails</h4>
                            <p className="text-xs text-blue-100 leading-relaxed font-medium">Download our SDKs or view the full REST specification to automate your institutional treasury.</p>
                            <div className="pt-4 flex justify-between items-center">
                                <div className="flex gap-2">
                                    <div className="w-8 h-8 rounded bg-white/10 flex items-center justify-center border border-white/20">TS</div>
                                    <div className="w-8 h-8 rounded bg-white/10 flex items-center justify-center border border-white/20">Go</div>
                                </div>
                                <ExternalLink size={18} className="group-hover:translate-x-1 transition-transform" />
                            </div>
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
}
