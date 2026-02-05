export function Footer() {
    return (
        <footer className="border-t border-zinc-900 pt-20 pb-10 px-6 max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-start gap-12">
                <div>
                    <div className="text-xl font-bold tracking-tighter mb-4 italic">PrivateBondMarchants</div>
                    <p className="text-zinc-500 text-xs max-w-[240px] leading-relaxed">
                        PrivateBondMarchants is a financial technology company, not a bank. Banking services provided by our US partner banks, Members FDIC.
                    </p>
                </div>
                <div className="grid grid-cols-2 gap-20">
                    <div className="space-y-4">
                        <h5 className="text-[10px] font-bold uppercase tracking-widest text-zinc-300">Compliance</h5>
                        <ul className="text-xs text-zinc-500 space-y-2">
                            <li><a href="#" className="hover:text-white transition-colors">BSA/AML</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">KYC Policy</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
                        </ul>
                    </div>
                    <div className="space-y-4">
                        <h5 className="text-[10px] font-bold uppercase tracking-widest text-zinc-300">Contact</h5>
                        <p className="text-xs text-zinc-500">1210 Broadway, New York, NY</p>
                        <p className="text-xs text-zinc-500 underline underline-offset-4 decoration-zinc-800">support@privatebondmarchants.com</p>
                    </div>
                </div>
            </div>
            <div className="mt-20 pt-8 border-t border-zinc-900 text-[10px] text-zinc-600 flex justify-between items-center">
                <span>© 2026 PRIVATEBOND MARCHANTS INC.</span>
                <div className="flex gap-6">
                    <span>MADE IN USA</span>
                    <span>SOC2 TYPE II CERTIFIED</span>
                </div>
            </div>
        </footer>
    );
}
