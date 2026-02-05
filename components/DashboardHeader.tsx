"use client";

import { Bell, Search, User, ChevronRight } from "lucide-react";

export function DashboardHeader({ title, breadcrumbs = [] }: { title: string, breadcrumbs?: string[] }) {
    return (
        <header className="h-20 border-b border-zinc-900 bg-[#040405]/50 backdrop-blur-xl sticky top-0 z-40 flex items-center justify-between px-8">
            <div className="flex items-center gap-4">
                <div className="flex items-center text-xs font-medium text-zinc-500">
                    Dashboard
                    {breadcrumbs.map((crumb, i) => (
                        <div key={i} className="flex items-center">
                            <ChevronRight size={14} className="mx-2 text-zinc-700" />
                            <span className={i === breadcrumbs.length - 1 ? "text-zinc-300" : ""}>{crumb}</span>
                        </div>
                    ))}
                </div>
                <h1 className="text-xl font-bold tracking-tight sr-only">{title}</h1>
            </div>

            <div className="flex items-center gap-6">
                <div className="hidden md:flex items-center bg-zinc-900/50 border border-zinc-800 rounded-full px-4 py-2 gap-3 focus-within:border-zinc-600 transition-all w-64">
                    <Search size={14} className="text-zinc-500" />
                    <input
                        type="text"
                        placeholder="Search Treasury..."
                        className="bg-transparent border-none outline-none text-xs text-zinc-300 w-full"
                    />
                </div>

                <button className="relative p-2 text-zinc-400 hover:text-white transition-colors">
                    <Bell size={18} />
                    <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-blue-500 rounded-full border-2 border-[#040405]" />
                </button>

                <div className="h-8 w-px bg-zinc-900" />

                <div className="flex items-center gap-3">
                    <div className="text-right hidden sm:block">
                        <div className="text-xs font-bold text-white tracking-tight">Institutional Admin</div>
                        <div className="text-[10px] text-zinc-500 font-medium uppercase tracking-widest">Tier 3 Access</div>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center overflow-hidden hover:border-zinc-600 transition-all cursor-pointer">
                        <User size={20} className="text-zinc-400" />
                    </div>
                </div>
            </div>
        </header>
    );
}
