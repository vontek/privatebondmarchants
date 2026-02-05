"use client";

import { AnnouncementBar } from "@/components/AnnouncementBar";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";
import { Terminal, Code2, Cpu, Globe, Zap, Database } from "lucide-react";

const codeExamples = [
    {
        title: "Initiate FedWire",
        lang: "typescript",
        code: `const response = await fetch('https://api.privatebond.com/v1/wires', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer pb_live_...',
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    amount: 150000.00,
    currency: 'USD',
    receiver: {
      routing: '021000021',
      account: '74829104',
      name: 'VENDOR_SETTLEMENT_LLC'
    },
    idempotency_key: 'wire_92kLp28'
  })
});`
    },
    {
        title: "Listen for Payouts",
        lang: "javascript",
        code: `// Webhook Handler (Hono/Express)
app.post('/webhooks/pb', async (c) => {
  const signature = c.req.header('X-PB-Signature');
  const payload = await c.req.json();

  if (!verifySignature(payload, signature)) {
    return c.text('Unauthorized', 401);
  }

  if (payload.type === 'payout.succeeded') {
    await updateLedger(payload.data.tx_id);
  }

  return c.text('OK');
});`
    }
];

export default function DevelopersPage() {
    return (
        <div className="min-h-screen bg-[#040405] text-[#f4f4f5] font-sans selection:bg-zinc-800">
            <AnnouncementBar />
            <Navbar />

            <main>
                {/* Technical Hero */}
                <section className="px-6 pt-24 pb-32 max-w-7xl mx-auto border-b border-zinc-900">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <div className="flex items-center gap-3 mb-6">
                                <span className="bg-emerald-500/10 text-emerald-500 text-[10px] font-bold px-3 py-1 rounded-full border border-emerald-500/20 uppercase tracking-widest">
                                    API_VERSION_v4.2_STABLE
                                </span>
                            </div>
                            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8 leading-[1.05]">
                                The API for <br />
                                <span className="text-zinc-500 italic">Institutional Move.</span>
                            </h1>
                            <p className="text-zinc-400 text-lg md:text-xl max-w-xl mb-12 font-light leading-relaxed">
                                Programmatic access to the US Federal Reserve rails. Initiate Wires, sweep Treasury, and manage ACH flows with 99.999% uptime.
                            </p>
                            <div className="flex flex-wrap gap-4">
                                <button className="bg-white text-black px-8 py-3 rounded-md font-bold text-sm hover:bg-zinc-200 transition-all flex items-center gap-2">
                                    Read Documentation <Terminal size={14} />
                                </button>
                                <button className="border border-zinc-800 text-zinc-300 px-8 py-3 rounded-md font-bold text-sm hover:bg-zinc-900 transition-all">
                                    Get Sandbox Keys
                                </button>
                            </div>
                        </div>

                        {/* Visual IDE Mockup */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8 }}
                            className="relative group"
                        >
                            <div className="absolute inset-0 bg-blue-500/10 blur-[100px] group-hover:bg-blue-500/15 transition-all" />
                            <div className="relative bg-zinc-950 border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl">
                                <div className="bg-zinc-900/50 px-4 py-3 border-b border-zinc-800 flex items-center justify-between">
                                    <div className="flex gap-1.5">
                                        <div className="w-2.5 h-2.5 rounded-full bg-zinc-800" />
                                        <div className="w-2.5 h-2.5 rounded-full bg-zinc-800" />
                                        <div className="w-2.5 h-2.5 rounded-full bg-zinc-800" />
                                    </div>
                                    <div className="text-[10px] font-mono text-zinc-500 tracking-widest">TRANSFER_WIRE.TS</div>
                                    <div className="w-10" />
                                </div>
                                <div className="p-6 md:p-8 font-mono text-xs md:text-sm leading-relaxed overflow-x-auto text-zinc-400 custom-scrollbar">
                                    <pre className="whitespace-pre">
                                        <code>{codeExamples[0].code}</code>
                                    </pre>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* Technical Rails Grid */}
                <section className="max-w-7xl mx-auto px-6 py-32">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="p-8 border border-zinc-900 rounded-2xl bg-zinc-950/50 hover:border-zinc-700 transition-all">
                            <Zap className="text-blue-500 mb-6" size={24} />
                            <h3 className="text-lg font-bold mb-3 tracking-tight">Real-time Settlement</h3>
                            <p className="text-zinc-500 text-sm leading-relaxed">
                                Directly integrated with FedLine Advantage for instant payment notification and domestic wire clearing.
                            </p>
                        </div>
                        <div className="p-8 border border-zinc-900 rounded-2xl bg-zinc-950/50 hover:border-zinc-700 transition-all">
                            <Globe className="text-emerald-500 mb-6" size={24} />
                            <h3 className="text-lg font-bold mb-3 tracking-tight">Global Webhooks</h3>
                            <p className="text-zinc-500 text-sm leading-relaxed">
                                Signature-verified events for every state change. Zero-latency triggers for your reconciliation servers.
                            </p>
                        </div>
                        <div className="p-8 border border-zinc-900 rounded-2xl bg-zinc-950/50 hover:border-zinc-700 transition-all">
                            <Database className="text-orange-500 mb-6" size={24} />
                            <h3 className="text-lg font-bold mb-3 tracking-tight">Ledger Isolation</h3>
                            <p className="text-zinc-500 text-sm leading-relaxed">
                                Virtual account architecture allows you to create millions of isolated ledgers for your end-users.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Sub-Technical Section */}
                <section className="bg-zinc-950 border-y border-zinc-900 py-32">
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="flex flex-col md:flex-row gap-16 items-center">
                            <div className="flex-1">
                                <div className="flex gap-4 mb-8">
                                    <div className="w-12 h-12 bg-zinc-900 rounded-xl flex items-center justify-center border border-zinc-800">
                                        <Code2 size={24} className="text-blue-400" />
                                    </div>
                                    <div className="w-12 h-12 bg-zinc-900 rounded-xl flex items-center justify-center border border-zinc-800">
                                        <Cpu size={24} className="text-emerald-400" />
                                    </div>
                                </div>
                                <h2 className="text-3xl md:text-5xl font-bold tracking-tighter mb-6">Built for Reliability.</h2>
                                <p className="text-zinc-500 text-lg leading-relaxed mb-8">
                                    Our architecture is strictly typed and built to handle sudden bursts of 100k+ TPS. Whether it&apos;s bulk payroll or venture capital movements, we ensure atomic consistency.
                                </p>
                                <ul className="space-y-4 text-sm font-medium">
                                    <li className="flex items-center gap-3 text-zinc-300">
                                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                                        99.9% Successful Request rate
                                    </li>
                                    <li className="flex items-center gap-3 text-zinc-300">
                                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                                        Atomic DB Transactions across Rails
                                    </li>
                                    <li className="flex items-center gap-3 text-zinc-300">
                                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                                        FIPS 140-2 Level 3 HSM support
                                    </li>
                                </ul>
                            </div>
                            <div className="flex-1 w-full bg-[#040405] border border-zinc-800 rounded-2xl p-8 shadow-inner overflow-hidden">
                                <h4 className="text-[10px] font-bold uppercase tracking-widest text-zinc-600 mb-6">INTEGRATION_STEPS</h4>
                                <div className="space-y-6">
                                    {[1, 2, 3].map((s) => (
                                        <div key={s} className="flex gap-6 items-start">
                                            <span className="text-2xl font-bold text-zinc-800 italic">{s}</span>
                                            <div>
                                                <div className="h-2 w-32 bg-zinc-800 rounded mb-2" />
                                                <div className="h-2 w-full bg-zinc-900 rounded" />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}
