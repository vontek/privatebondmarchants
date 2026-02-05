import { Metadata } from "next";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { Navbar } from "@/components/Navbar";
import { SubpageHero } from "@/components/SubpageHero";
import { Footer } from "@/components/Footer";
import { Zap, Globe2, ShieldAlert } from "lucide-react";

export const metadata: Metadata = {
    title: "ACH & Wire Rails",
    description: "High-limit domestic FedWire and same-day ACH rails built for enterprise settlement.",
};

export default function ACHWirePage() {
    const rails = [
        {
            title: "Domestic FedWire",
            desc: "Instant settlement across the US Federal Reserve system. Ideal for high-value transactions and immediate liquidation.",
            specs: ["Avg. Speed: < 2 mins", "Limits: Up to $25M daily"]
        },
        {
            title: "Same-Day ACH",
            desc: "Standardized US clearing house transfers for payroll, vendors, and regular payouts. Automated and reliable.",
            specs: ["Settlement: T+0 or T+1", "Limits: Standard business"]
        },
        {
            title: "Global Rails",
            desc: "Extend your reach with SWIFT and international clearing. Move money globally while maintaining US compliance.",
            specs: ["Currencies: 40+", "Coverage: 180 countries"]
        }
    ];

    return (
        <div className="min-h-screen bg-[#040405] text-[#f4f4f5] font-sans">
            <AnnouncementBar />
            <Navbar />
            <main>
                <SubpageHero
                    title="Institutional Payment Rails"
                    subtitle="Move money with confidence. Access domestic FedWire and ACH systems through a single, unified API and dashboard."
                    badge="ACH & WIRE"
                />

                <section className="max-w-7xl mx-auto px-6 py-24">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {rails.map((rail, i) => (
                            <div key={i} className="bg-zinc-950 border border-zinc-900 p-8 rounded-2xl hover:border-zinc-700 transition-all">
                                <h3 className="text-xl font-bold mb-4">{rail.title}</h3>
                                <p className="text-zinc-500 text-sm mb-8 leading-relaxed">{rail.desc}</p>
                                <div className="space-y-2">
                                    {rail.specs.map((spec, j) => (
                                        <div key={j} className="flex gap-2 items-center text-[10px] font-mono text-zinc-400">
                                            <Zap size={10} className="text-blue-500" />
                                            {spec}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="max-w-5xl mx-auto px-6 py-24 border-t border-zinc-900">
                    <div className="flex flex-col md:flex-row items-center gap-16">
                        <div className="flex-1">
                            <h2 className="text-3xl font-bold tracking-tighter mb-6">Designed for high-limit operations.</h2>
                            <p className="text-zinc-500 mb-6">
                                Most platforms limit your growth. FEDERAL_CORE is built for companies that routinely move seven figures.
                                Our partnership network ensures your wires aren&apos;t flagged or delayed by legacy retail banking protocols.
                            </p>
                            <div className="flex gap-4 items-center p-4 bg-zinc-900/50 rounded-lg border border-zinc-800">
                                <ShieldAlert className="text-emerald-500" />
                                <span className="text-xs font-medium text-emerald-500/80 uppercase tracking-widest">Enterprise settlement enabled</span>
                            </div>
                        </div>
                        <div className="w-full md:w-80 h-64 bg-zinc-900/30 rounded-2xl border border-zinc-800 flex items-center justify-center italic text-zinc-600">
                            [Rail Animation Placeholder]
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}
