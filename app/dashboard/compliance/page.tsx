"use client";

import { DashboardHeader } from "@/components/DashboardHeader";
import {
    FileText,
    Download,
    ShieldCheck,
    ExternalLink,
    History,
    AlertCircle
} from "lucide-react";

const documents = [
    { id: "DOC_4821", name: "Form 1099-INT (Estimated)", year: "2024", status: "available" },
    { id: "DOC_4820", name: "Certificate of Account Status", year: "2024", status: "verified" },
    { id: "DOC_4819", name: "Institutional Privacy Policy", year: "2024", status: "acknowledged" },
    { id: "DOC_4818", name: "Form W-9 (Business Entity)", year: "2023", status: "verified" },
];

export default function ComplianceModulePage() {
    return (
        <div className="flex-1 overflow-y-auto custom-scrollbar">
            <DashboardHeader title="Compliance & Tax" breadcrumbs={["Client", "Compliance"]} />

            <main className="p-8 max-w-7xl mx-auto space-y-8">
                {/* Compliance Status Card */}
                <section className="p-8 rounded-3xl bg-zinc-950 border border-zinc-900 border-l-4 border-l-emerald-500 flex flex-col md:flex-row justify-between items-center gap-8 shadow-2xl">
                    <div className="flex items-center gap-6">
                        <div className="w-16 h-16 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-500">
                            <ShieldCheck size={32} />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold tracking-tight mb-1">Entity Fully Verified</h3>
                            <p className="text-xs text-zinc-500 leading-relaxed max-w-xl">Your business documentation is current and compliant with US Federal Reserve and NACHA regulations. Automated tax reporting is active for all yield-bearing accounts.</p>
                        </div>
                    </div>
                    <div className="flex bg-zinc-900 p-4 rounded-2xl border border-zinc-800 gap-6">
                        <div className="text-center">
                            <div className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-1">Next Filing</div>
                            <div className="text-sm font-bold text-white">Jan 31, 2025</div>
                        </div>
                        <div className="w-px h-8 bg-zinc-800" />
                        <div className="text-center">
                            <div className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-1">Status</div>
                            <div className="text-sm font-bold text-emerald-500">GOOD_STANDING</div>
                        </div>
                    </div>
                </section>

                {/* Tax Documents Table */}
                <section className="space-y-6">
                    <div className="flex justify-between items-center">
                        <h3 className="text-lg font-bold flex items-center gap-2">
                            <FileText size={18} className="text-zinc-400" />
                            Tax & Regulatory Documents
                        </h3>
                        <button className="text-xs text-blue-500 font-bold hover:text-blue-400">Request Custom Report</button>
                    </div>

                    <div className="bg-zinc-950 border border-zinc-900 rounded-3xl overflow-hidden">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="border-b border-zinc-900 bg-zinc-900/30">
                                    <th className="px-8 py-5 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Document Name</th>
                                    <th className="px-8 py-5 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Year</th>
                                    <th className="px-8 py-5 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Status</th>
                                    <th className="px-8 py-5 text-[10px] font-bold text-zinc-500 uppercase tracking-widest text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-zinc-900/50">
                                {documents.map((doc) => (
                                    <tr key={doc.id} className="group hover:bg-zinc-900/30 transition-colors">
                                        <td className="px-8 py-6">
                                            <div className="flex items-center gap-3">
                                                <FileText size={16} className="text-zinc-500 group-hover:text-blue-500 transition-colors" />
                                                <span className="text-sm font-bold">{doc.name}</span>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6 text-sm text-zinc-400 font-medium">{doc.year}</td>
                                        <td className="px-8 py-6">
                                            <span className="text-[9px] font-bold text-emerald-500 bg-emerald-500/5 border border-emerald-500/20 px-3 py-1 rounded-full uppercase tracking-widest flex items-center gap-2 w-fit">
                                                <ShieldCheck size={10} /> {doc.status}
                                            </span>
                                        </td>
                                        <td className="px-8 py-6 text-right">
                                            <button className="text-zinc-500 hover:text-white transition-colors">
                                                <Download size={18} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* Regulatory Disclosures */}
                <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="p-8 rounded-3xl bg-zinc-950 border border-zinc-900 space-y-4">
                        <h4 className="font-bold flex items-center gap-2">
                            <History size={16} className="text-blue-500" />
                            Compliance History
                        </h4>
                        <div className="space-y-4">
                            {[
                                { date: "Oct 24", text: "Annual Entity Re-verification Successful" },
                                { date: "Sep 12", text: "Updated Signatory Authority: Michael Chen" },
                                { date: "Aug 02", text: "New Operating Agreement Uploaded" }
                            ].map(item => (
                                <div key={item.date} className="flex gap-4 items-start">
                                    <span className="text-[10px] font-mono text-zinc-600 pt-0.5">{item.date}</span>
                                    <p className="text-xs text-zinc-400 leading-relaxed">{item.text}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="p-8 rounded-3xl bg-zinc-900/30 border border-dashed border-zinc-800 flex flex-col justify-between">
                        <div>
                            <div className="flex items-center gap-2 text-zinc-500 mb-2">
                                <AlertCircle size={16} />
                                <span className="text-[10px] font-bold uppercase tracking-widest">Required Action</span>
                            </div>
                            <h4 className="font-bold mb-2">Recertification Required by Dec 31</h4>
                            <p className="text-xs text-zinc-500 leading-relaxed">To maintain uninterrupted access to US High-Limit Rails, please provide an updated Certificate of Good Standing for your primary operating entity.</p>
                        </div>
                        <button className="mt-8 text-xs text-blue-500 font-bold flex items-center gap-2 hover:text-blue-400">
                            Upload Documentation <ExternalLink size={14} />
                        </button>
                    </div>
                </section>
            </main>
        </div>
    );
}
