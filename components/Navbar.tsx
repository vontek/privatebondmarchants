"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Landmark, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    // Close menu on resize if screen becomes large
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 768) setIsOpen(false);
        };
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const navLinks = [
        { href: "/treasury", label: "Treasury" },
        { href: "/ach-wire", label: "ACH/Wire" },
        { href: "/tax-compliance", label: "Tax Compliance" },
        { href: "/developers", label: "Developers" }
    ];

    return (
        <nav className="relative z-50">
            <div className="flex justify-between items-center px-8 py-6 max-w-7xl mx-auto">
                <Link href="/" className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
                        <Landmark className="text-black" size={20} />
                    </div>
                    <span className="text-lg font-bold tracking-tighter">PrivateBondMarchants</span>
                </Link>

                {/* Desktop Links */}
                <div className="hidden md:flex gap-10 text-xs font-medium text-zinc-400">
                    {navLinks.map((link) => (
                        <Link key={link.href} href={link.href} className="hover:text-white transition-colors">
                            {link.label}
                        </Link>
                    ))}
                </div>

                {/* Desktop Actions */}
                <div className="hidden md:flex items-center gap-6">
                    <Link href="/login" className="text-xs font-medium text-zinc-400 hover:text-white transition-colors">
                        Log In
                    </Link>
                    <Link href="/apply" className="text-xs bg-zinc-100 text-black px-6 py-2.5 rounded-md font-bold hover:bg-white transition-all">
                        Open US Account
                    </Link>
                </div>

                {/* Mobile Toggle */}
                <button
                    className="md:hidden text-zinc-400 hover:text-white transition-colors"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="md:hidden border-b border-zinc-900 bg-[#040405] overflow-hidden"
                    >
                        <div className="px-8 pt-4 pb-10 space-y-6 flex flex-col">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    className="text-lg font-bold tracking-tight text-zinc-400 hover:text-white transition-colors"
                                >
                                    {link.label}
                                </Link>
                            ))}
                            <div className="pt-6 border-t border-zinc-900 flex flex-col gap-4">
                                <Link
                                    href="/login"
                                    className="text-center text-sm font-bold text-zinc-400 hover:text-white py-3 border border-zinc-800 rounded-md transition-colors"
                                >
                                    Log In
                                </Link>
                                <Link
                                    href="/apply"
                                    className="text-center text-sm bg-white text-black py-4 rounded-md font-bold hover:bg-zinc-200 transition-all"
                                >
                                    Open US Account
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
