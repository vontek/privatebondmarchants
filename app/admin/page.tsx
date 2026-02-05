"use client";

import { DashboardHeader } from "@/components/DashboardHeader";
import { motion } from "framer-motion";
import {
    Activity,
    Users,
    ShieldAlert,
    Server,
    Zap,
    CheckCircle2,
    Clock,
    Search,
    ChevronRight
} from "lucide-react";

const metrics = [
    { label: "Total Asset Velocity", value: "$1.28B", change: "+14% MoM", status: "optimal" },
    { label: "Pending KYC Queue", value: "42", change: "12 High Priority", status: "warning" },
    { label: "System Latency (FedLine)", value: "14ms", change: "99.99% Uptime", status: "optimal" },
    { label: "Daily Settlement Vol", value: "$142.8M", change: "Active Wires: 8", status: "optimal" },
];

const pendingApplications = [
    { id: "app_1", business: "NEURAL_SYSTEMS_LLC", type: "C-Corp", date: "12m ago", risk: "Low" },
    { id: "app_2", business: "GREEN_ENERGY_SA", type: "Foreign LLC", date: "45m ago", risk: "Medium" },
    { id: "app_3", business: "CYBER_SECURITY_INC", type: "C-Corp", date: "2h ago", risk: "Low" },
];

export default function AdminOverviewPage() {
    return (
        <div className="flex-1 overflow-y-auto custom-scrollbar">
            <DashboardHeader title="Ops Center" breadcrumbs={["Admin", "Operations"]} />

            <main className="p-8 max-w-7xl mx-auto space-y-8">
                {/* System Health Section */}
                <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {metrics.map((metric, i) => (
                        <motion.div
                            key={metric.label}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: i * 0.1 }}
                            className="p-6 rounded-2xl bg-zinc-950 border border-zinc-900 group relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 blur-3xl -z-10" />
                            <div className="flex justify-between items-start mb-4">
                                <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">{metric.label}</p>
                                <div className={`w-2 h-2 rounded-full ${metric.status === 'optimal' ? 'bg-emerald-500 shadow-[0_0_8px_#10b981]' : 'bg-orange-500 shadow-[0_0_8px_#f97316]'}`} />
                            </div>
                            <h3 className="text-2xl font-bold tracking-tight mb-1">{metric.value}</h3>
                            <p className="text-[10px] font-medium text-zinc-400">{metric.change}</p>
                        </motion.div>
                    ))}
                </section>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Active Onboarding Queue */}
                    <section className="lg:col-span-2 space-y-6">
                        <div className="flex items-center justify-between">
                            <h3 className="text-lg font-bold flex items-center gap-2">
                                <Users size={18} className="text-blue-500" />
                                Institutional Onboarding Queue
                            </h3>
                            <div className="flex gap-2">
                                <div className="flex items-center bg-zinc-900 px-3 py-1.5 rounded-lg border border-zinc-800 text-[10px] font-bold text-zinc-400 gap-2">
                                    <Search size={12} />
                                    FILTER_APPLICATIONS
                                </div>
                            </div>
                        </div>

                        <div className="space-y-4">
                            {pendingApplications.map((app) => (
                                <div key={app.id} className="p-6 rounded-2xl bg-zinc-950 border border-zinc-900 hover:border-zinc-700 transition-all flex flex-col md:flex-row justify-between items-center gap-6 group">
                                    <div className="flex items-center gap-4 w-full md:w-auto">
                                        <div className="w-12 h-12 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-500 group-hover:text-blue-500 transition-colors">
                                            <Clock size={24} />
                                        </div>
                                        <div>
                                            <h4 className="font-bold tracking-tight">{app.business}</h4>
                                            <p className="text-xs text-zinc-500 uppercase tracking-widest font-medium">{app.type} • {app.date}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-8 w-full md:w-auto justify-between md:justify-end">
                                        <div className="text-right">
                                            <span className={`text-[10px] font-bold px-3 py-1 rounded-full border ${app.risk === 'Low' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' : 'bg-orange-500/10 text-orange-500 border-orange-500/20'}`}>
                                                RISK_PROFILE: {app.risk}
                                            </span>
                                        </div>
                                        <div className="flex gap-2">
                                            <button className="bg-white/5 text-white p-2 rounded-lg border border-white/10 hover:bg-white/10 transition-all">
                                                <ChevronRight size={18} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <button className="w-full py-4 rounded-2xl border border-dashed border-zinc-800 text-[10px] font-bold text-zinc-500 uppercase tracking-widest hover:bg-zinc-900/50 transition-all">
                            View Extended Queue (12+)
                        </button>
                    </section>

                    {/* Infrastructure Status */}
                    <section className="space-y-6">
                        <h3 className="text-lg font-bold flex items-center gap-2">
                            <Server size={18} className="text-zinc-400" />
                            Node Infrastructure
                        </h3>

                        <div className="p-6 rounded-3xl bg-zinc-950 border border-zinc-900 space-y-6">
                            {[
                                { name: "FED_WIRE_BRIDGE", status: "Connected", ping: "2ms", icon: <Zap size={16} /> },
                                { name: "RECONCILIATION_ENGINE", status: "Active", ping: "14ms", icon: <CheckCircle2 size={16} /> },
                                { name: "AES_VAULT_CLUSTER", status: "Locked", ping: "0ms", icon: <ShieldAlert size={16} /> }
                            ].map(node => (
                                <div key={node.name} className="flex justify-between items-center group">
                                    <div className="flex items-center gap-3">
                                        <div className="text-zinc-500 group-hover:text-blue-500 transition-colors">
                                            {node.icon}
                                        </div>
                                        <div>
                                            <div className="text-[10px] font-bold text-white tracking-widest">{node.name}</div>
                                            <div className="text-[8px] text-zinc-500 font-medium uppercase">{node.status}</div>
                                        </div>
                                    </div>
                                    <div className="text-[10px] font-mono text-zinc-600">{node.ping}</div>
                                </div>
                            ))}

                            <div className="pt-6 border-t border-zinc-900">
                                <div className="h-2 w-full bg-zinc-900 rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: "84%" }}
                                        className="h-full bg-blue-500 shadow-[0_0_10px_#3b82f6]"
                                    />
                                </div>
                                <div className="flex justify-between mt-3">
                                    <span className="text-[8px] font-bold text-zinc-500 uppercase tracking-widest">Global Capacity</span>
                                    <span className="text-[10px] font-mono text-blue-500">84.2%</span>
                                </div>
                            </div>
                        </div>

                        <div className="p-6 rounded-3xl bg-blue-500 transition-all hover:bg-blue-400 cursor-pointer group shadow-[0_10px_30px_rgba(59,130,246,0.3)]">
                            <h4 className="text-black font-bold mb-1 tracking-tight">Generate Audit Report</h4>
                            <p className="text-blue-900 text-xs font-medium">SOC2 Type II Annual Recertification</p>
                            <div className="mt-4 flex justify-end">
                                <div className="w-8 h-8 rounded-full bg-black/10 flex items-center justify-center group-hover:translate-x-1 transition-transform">
                                    <ChevronRight size={18} className="text-black" />
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </main>
        </div>
    );
}
