import { Metadata } from "next";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { Navbar } from "@/components/Navbar";
import { SubpageHero } from "@/components/SubpageHero";
import { Footer } from "@/components/Footer";
import { FileText, Calculator, Landmark } from "lucide-react";

export const metadata: Metadata = {
    title: "Tax Compliance",
    description: "Automated 1099 reporting, IRS direct filing, and W-9 management built into your US ledger.",
};

export default function TaxCompliancePage() {
    const features = [
        {
            icon: <FileText className="text-blue-500" />,
            title: "1099 Automation",
            desc: "Automatically track payments to vendors and generate 1099-NEC/MISC forms at year-end. No more spreadsheet manual entry."
        },
        {
            icon: <Calculator className="text-blue-500" />,
            title: "Tax Withholding",
            desc: "Automated tax withholding for employee and contractor payments. Stay compliant with federal and state regulations."
        },
        {
            icon: <Landmark className="text-blue-500" />,
            title: "Direct IRS Filing",
            desc: "Integrated e-filing directly to the IRS and state taxing authorities. Receive instant confirmation and ledger updates."
        }
    ];

    return (
        <div className="min-h-screen bg-[#040405] text-[#f4f4f5] font-sans">
            <AnnouncementBar />
            <Navbar />
            <main>
                <SubpageHero
                    title="Automated Tax Compliance"
                    subtitle="Simplify your entity reporting. Federal Core automates the heavy lifting of US tax documentation and filing."
                    badge="Compliance & Tax"
                />

                <section className="max-w-7xl mx-auto px-6 py-24">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        {features.map((feature, i) => (
                            <div key={i} className="group p-8 bg-zinc-950 border border-zinc-900 rounded-2xl hover:bg-zinc-900/40 transition-all">
                                <div className="mb-6">{feature.icon}</div>
                                <h3 className="text-xl font-bold mb-4 tracking-tight">{feature.title}</h3>
                                <p className="text-zinc-500 text-sm leading-relaxed">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="max-w-5xl mx-auto px-6 py-24 border-t border-zinc-900">
                    <div className="bg-zinc-950 rounded-3xl border border-zinc-800 p-12 relative overflow-hidden text-center">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 blur-[100px]" />
                        <h2 className="text-3xl font-bold tracking-tighter mb-6">W-9 Management built-in.</h2>
                        <p className="text-zinc-500 max-w-2xl mx-auto mb-10 leading-relaxed">
                            Collecting W-9s shouldn&apos;t be a bottleneck. Request and store vendor tax information
                            directly within the FEDERAL_CORE dashboard. Automated validation against IRS databases included.
                        </p>
                        <div className="flex justify-center">
                            <div className="flex -space-x-4">
                                {[1, 2, 3, 4].map(i => (
                                    <div key={i} className="w-12 h-16 bg-zinc-900 border border-zinc-800 rounded-md flex items-center justify-center text-[10px] text-zinc-600 font-mono rotate-[-5deg] transform transition-transform group-hover:rotate-0">
                                        W-9
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}
