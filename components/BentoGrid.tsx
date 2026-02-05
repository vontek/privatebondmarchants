"use client";

import { motion } from "framer-motion";
import { ShieldCheck, DollarSign, CreditCard } from "lucide-react";

export function BentoGrid() {
    return (
        <section className="max-w-7xl mx-auto px-6 py-32">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">

                {/* Main Large Card */}
                <div className="md:col-span-2 bg-zinc-950 border border-zinc-900 p-6 md:p-8 rounded-2xl hover:border-zinc-700 transition-all group">
                    <div className="w-10 h-10 bg-zinc-900 rounded-lg flex items-center justify-center mb-6 border border-zinc-800 group-hover:bg-zinc-800 transition-all">
                        <DollarSign className="text-blue-500" />
                    </div>
                    <h3 className="text-xl md:text-2xl font-bold mb-3 tracking-tight">Institutional Treasury</h3>
                    <p className="text-zinc-500 text-sm leading-relaxed mb-8 md:mb-12">
                        Move millions with confidence. Our US-native rails support high-limit FedWires
                        and bulk ACH processing for payroll and vendors.
                    </p>
                    <div className="border-t border-zinc-900 pt-6 flex flex-col sm:flex-row justify-between gap-2 text-[10px] font-mono text-zinc-600 uppercase">
                        <span>Same-Day Settlement</span>
                        <span>USD Domestic</span>
                    </div>
                </div>

                {/* Feature Card */}
                <div className="bg-zinc-950 border border-zinc-900 p-6 md:p-8 rounded-2xl flex flex-col justify-between hover:border-zinc-700 transition-all">
                    <ShieldCheck className="text-emerald-500 mb-6" size={32} />
                    <div>
                        <h3 className="text-lg md:text-xl font-bold mb-2 tracking-tight">FDIC Insured</h3>
                        <p className="text-zinc-500 text-sm">Standard coverage up to $250,000 via our partner network.</p>
                    </div>
                </div>

                {/* Feature Card */}
                <div className="bg-zinc-950 border border-zinc-900 p-8 rounded-2xl flex flex-col justify-between hover:border-zinc-700 transition-all">
                    <CreditCard className="text-orange-500 mb-6" size={32} />
                    <div>
                        <h3 className="text-xl font-bold mb-2 tracking-tight">Virtual Issuing</h3>
                        <p className="text-zinc-500 text-sm">Instant USD VISA/Mastercard cards for team spending.</p>
                    </div>
                </div>

            </div>
        </section>
    );
}
