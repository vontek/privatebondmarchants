"use client";

export function TrustSection() {
    const partners = [
        { name: "JPM", label: "JPM" },
        { name: "GS", label: "GS" },
        { name: "WF", label: "WF" }
    ];

    return (
        <section className="border-y border-zinc-900 bg-zinc-950/30 py-12">
            <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="flex items-center gap-4">
                    <div className="flex -space-x-2">
                        {partners.map((p, i) => (
                            <div key={i} className="w-10 h-10 rounded-full border-2 border-black bg-zinc-800 flex items-center justify-center text-[8px] font-bold">
                                {p.label}
                            </div>
                        ))}
                    </div>
                    <p className="text-xs text-zinc-500 font-medium uppercase tracking-widest">
                        Integrated with US Tier-1 Rails
                    </p>
                </div>
                <div className="flex items-center gap-6 text-xs font-mono text-zinc-500">
                    <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]" />
                        SYSTEMS_OPERATIONAL
                    </div>
                    <div className="hidden sm:block">AVG_WIRE_SPEED: 42s</div>
                </div>
            </div>
        </section>
    );
}
