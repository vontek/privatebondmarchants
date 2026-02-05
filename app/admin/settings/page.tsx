"use client";

import { DashboardHeader } from "@/components/DashboardHeader";
import {
    Settings,
    ShieldAlert,
    Zap,
    Database,
    Users,
    Activity,
    Lock,
    Globe,
    Bell
} from "lucide-react";

export default function AdminSettingsPage() {
    return (
        <div className="flex-1 overflow-y-auto custom-scrollbar">
            <DashboardHeader title="System Governance" breadcrumbs={["Admin", "Settings"]} />

            <main className="p-8 max-w-7xl mx-auto space-y-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Settings Category */}
                    <section className="lg:col-span-2 space-y-8">
                        <div className="p-8 rounded-3xl bg-zinc-950 border border-zinc-900 space-y-8">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-500">
                                    <ShieldAlert size={20} />
                                </div>
                                <h3 className="text-xl font-bold tracking-tight">Institutional Controls</h3>
                            </div>

                            <div className="space-y-6">
                                {[
                                    { label: "Global Maintenance Mode", desc: "Suspend all outgoing FedWire/ACH traffic instantly.", icon: <Activity size={18} />, action: "ENABLED" },
                                    { label: "Underwriting Limits", desc: "Default daily volume triggers for automatic risk escalation.", icon: <Settings size={18} />, action: "CONFIGURE" },
                                    { label: "Encryption Rotation", desc: "Primary AES cluster key lifecycle management.", icon: <Lock size={18} />, action: "MONTHLY" },
                                ].map((item) => (
                                    <div key={item.label} className="flex justify-between items-center group">
                                        <div className="flex gap-4">
                                            <div className="text-zinc-600 group-hover:text-white transition-colors pt-1">
                                                {item.icon}
                                            </div>
                                            <div>
                                                <div className="text-sm font-bold text-white mb-0.5">{item.label}</div>
                                                <p className="text-xs text-zinc-500 leading-relaxed max-w-sm">{item.desc}</p>
                                            </div>
                                        </div>
                                        <button className="text-[10px] font-bold text-blue-500 border border-blue-500/20 px-3 py-1.5 rounded-lg hover:bg-blue-500 hover:text-white transition-all">
                                            {item.action}
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="p-8 rounded-3xl bg-zinc-950 border border-zinc-900 space-y-6">
                            <h3 className="text-lg font-bold flex items-center gap-2">
                                <Database size={18} className="text-zinc-400" />
                                Data & Retention
                            </h3>
                            <div className="grid grid-cols-2 gap-6">
                                <div className="p-4 bg-zinc-900/30 rounded-2xl border border-zinc-800">
                                    <div className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-2">Audit Logs</div>
                                    <div className="text-sm font-bold">10-Year Rolling Archive</div>
                                </div>
                                <div className="p-4 bg-zinc-900/30 rounded-2xl border border-zinc-800">
                                    <div className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-2">PII Compliance</div>
                                    <div className="text-sm font-bold">Encrypted Separation</div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Infrastructure Health */}
                    <section className="space-y-8">
                        <div className="p-8 rounded-3xl bg-zinc-900/50 border border-zinc-800 space-y-6">
                            <h4 className="font-bold flex items-center gap-2 text-sm text-zinc-300">
                                <Globe size={16} />
                                Network Connectivity
                            </h4>
                            <div className="space-y-4">
                                {[
                                    { name: "FedLine Advantage", status: "Operational", color: "bg-emerald-500" },
                                    { name: "NACHA Bridge", status: "Operational", color: "bg-emerald-500" },
                                    { name: "SECURE_VAULT_IA", status: "Syncing", color: "bg-blue-500" },
                                ].map(gw => (
                                    <div key={gw.name} className="flex justify-between items-center">
                                        <span className="text-xs font-medium text-zinc-400">{gw.name}</span>
                                        <div className="flex items-center gap-2">
                                            <span className="text-[9px] font-bold text-zinc-500 uppercase">{gw.status}</span>
                                            <div className={`w-1.5 h-1.5 rounded-full ${gw.color}`} />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="p-8 rounded-3xl bg-zinc-950 border border-zinc-900 space-y-6">
                            <div className="flex justify-between items-center">
                                <h4 className="font-bold text-sm text-zinc-300">Admin Personnel</h4>
                                <Users size={16} className="text-zinc-600" />
                            </div>
                            <div className="space-y-4">
                                {["super_admin_01", "ops_lead_ny", "compliance_global"].map(user => (
                                    <div key={user} className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-600">
                                            <Lock size={14} />
                                        </div>
                                        <span className="text-xs font-mono text-zinc-400">{user}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="p-8 rounded-3xl bg-zinc-900/30 border border-dashed border-zinc-800 flex items-center justify-between group cursor-pointer hover:border-blue-500 transition-colors">
                            <div className="flex gap-3 items-center">
                                <Bell size={18} className="text-zinc-600" />
                                <span className="text-xs font-bold text-zinc-400">System Notifications</span>
                            </div>
                            <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-400 group-hover:bg-blue-500 group-hover:text-white transition-all">
                                <Settings size={14} />
                            </div>
                        </div>
                    </section>
                </div>
            </main>
        </div>
    );
}
