import { Metadata } from "next";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { Navbar } from "@/components/Navbar";
import { SubpageHero } from "@/components/SubpageHero";
import { Footer } from "@/components/Footer";
import { Landmark, TrendingUp, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
    title: "Treasury Management",
    description: "Direct access to US Treasury Bills and high-yield sweep accounts for institutional capital.",
};

export default function TreasuryPage() {
    const sections = [
        {
            icon: <Landmark className="text-blue-500" />,
            title: "US Treasury Access",
            desc: "Direct access to US Treasury Bills with institutional yields. Move stagnant capital into high-quality, liquid assets."
        },
        {
            icon: <TrendingUp className="text-blue-500" />,
            title: "Real-time Yield",
            desc: "Automated sweep accounts that move funds to high-yield accounts daily. Maximize your interest without manual intervention."
        },
        {
            icon: <ShieldCheck className="text-blue-500" />,
            title: "Risk Management",
            desc: "Advanced ledger systems with 24/7 monitoring. Your assets are protected by multiple layers of institutional governance."
        }
    ];

    return (
        <div className="min-h-screen bg-[#040405] text-[#f4f4f5] font-sans">
            <AnnouncementBar />
            <Navbar />
            <main>
                <SubpageHero
                    title="Institutional Treasury Management"
                    subtitle="Engineered for high-growth companies to manage capital with the precision of a top-tier financial institution."
                    badge="Treasury Solutions"
                />

                <section className="max-w-7xl mx-auto px-6 py-24">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        {sections.map((sec, i) => (
                            <div key={i} className="space-y-4">
                                <div className="w-12 h-12 bg-zinc-900 rounded-xl flex items-center justify-center border border-zinc-800">
                                    {sec.icon}
                                </div>
                                <h3 className="text-xl font-bold tracking-tight">{sec.title}</h3>
                                <p className="text-zinc-500 text-sm leading-relaxed">{sec.desc}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="bg-zinc-950 border-y border-zinc-900 py-32 text-center">
                    <div className="max-w-3xl mx-auto px-6">
                        <h2 className="text-3xl font-bold tracking-tighter mb-6 underline decoration-blue-500/50 decoration-4 underline-offset-8">
                            Maximize your operating capital.
                        </h2>
                        <p className="text-zinc-400 mb-10">
                            Federal Core providing the rails, you provide the vision. Access same-day liquidity for all your treasury holdings.
                        </p>
                        <button className="bg-white text-black px-8 py-3 rounded-md font-bold text-sm hover:bg-zinc-200 transition-all">
                            Consult with Treasury Team
                        </button>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}
