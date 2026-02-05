import { DashboardSidebar } from "@/components/DashboardSidebar";

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex h-screen bg-[#040405] text-zinc-100 overflow-hidden">
            <DashboardSidebar isAdmin />
            <div className="flex-1 flex flex-col overflow-hidden">
                {children}
            </div>
        </div>
    );
}
