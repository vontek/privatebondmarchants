"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    LayoutDashboard,
    Landmark,
    ArrowLeftRight,
    FileText,
    Settings,
    ShieldCheck,
    Users,
    Activity,
    LogOut,
    Terminal
} from "lucide-react";
import { cn } from "@/lib/utils";

interface SidebarItemProps {
    href: string;
    icon: React.ReactNode;
    label: string;
    active?: boolean;
}

function SidebarItem({ href, icon, label, active }: SidebarItemProps) {
    return (
        <Link
            href={href}
            className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 group",
                active
                    ? "bg-white/5 text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]"
                    : "text-zinc-500 hover:text-white hover:bg-white/[0.02]"
            )}
        >
            <div className={cn(
                "transition-colors duration-200",
                active ? "text-blue-500" : "group-hover:text-zinc-300"
            )}>
                {icon}
            </div>
            {label}
        </Link>
    );
}

export function DashboardSidebar({ isAdmin = false }: { isAdmin?: boolean }) {
    const pathname = usePathname();

    const clientLinks = [
        { href: "/dashboard", icon: <LayoutDashboard size={18} />, label: "Overview" },
        { href: "/dashboard/treasury", icon: <Landmark size={18} />, label: "Treasury" },
        { href: "/dashboard/rails", icon: <ArrowLeftRight size={18} />, label: "Rails" },
        { href: "/dashboard/compliance", icon: <FileText size={18} />, label: "Compliance" },
        { href: "/dashboard/api", icon: <Terminal size={18} />, label: "API & Keys" },
    ];

    const adminLinks = [
        { href: "/admin", icon: <Activity size={18} />, label: "Operations" },
        { href: "/admin/onboarding", icon: <Users size={18} />, label: "Onboarding" },
        { href: "/admin/ledgers", icon: <Database size={18} />, label: "Ledgers" },
        { href: "/admin/settings", icon: <Settings size={18} />, label: "System" },
    ];

    const links = isAdmin ? adminLinks : clientLinks;

    return (
        <aside className="w-64 border-r border-zinc-900 bg-zinc-950 flex flex-col h-screen sticky top-0">
            <div className="p-8">
                <Link href="/" className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
                        <Landmark className="text-black" size={20} />
                    </div>
                    <span className="text-xl font-bold tracking-tighter">PrivateBond</span>
                </Link>
            </div>

            <nav className="flex-1 px-4 space-y-2">
                <div className="text-[10px] uppercase tracking-widest font-bold text-zinc-600 px-4 mb-4">
                    {isAdmin ? "Institutional Admin" : "Treasury Operations"}
                </div>
                {links.map((link) => (
                    <SidebarItem
                        key={link.href}
                        href={link.href}
                        icon={link.icon}
                        label={link.label}
                        active={pathname === link.href}
                    />
                ))}
            </nav>

            <div className="p-4 border-t border-zinc-900">
                <div className="p-4 bg-zinc-900/30 rounded-xl border border-zinc-800 mb-4">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">System Secure</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-white font-medium">
                        <ShieldCheck size={14} className="text-emerald-500" />
                        MFA_ACTIVE
                    </div>
                </div>
                <button className="flex items-center gap-3 px-4 py-3 w-full text-zinc-500 hover:text-red-400 transition-colors text-sm font-medium group">
                    <LogOut size={18} className="group-hover:translate-x-0.5 transition-transform" />
                    Terminate Session
                </button>
            </div>
        </aside>
    );
}

function Database({ size }: { size: number }) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <ellipse cx="12" cy="5" rx="9" ry="3" />
            <path d="M3 5V19A9 3 0 0 0 21 19V5" />
            <path d="M3 12A9 3 0 0 0 21 12" />
        </svg>
    );
}
