import Link from "next/link";
import { LayoutDashboard, PieChart, Wallet, Settings, LogOut } from "lucide-react";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex h-screen bg-black text-white overflow-hidden">
            {/* Sidebar */}
            <aside className="w-64 border-r border-white/5 bg-neutral-950/50 hidden md:flex flex-col">
                <div className="p-6">
                    <Link href="/" className="text-xl font-bold tracking-tighter flex items-center gap-2">
                        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center font-mono text-lg">N</div>
                        NEXARA
                    </Link>
                    <div className="mt-2 text-xs text-neutral-500 font-mono">FINANCE DEMO</div>
                </div>

                <nav className="flex-1 px-4 space-y-2 mt-4">
                    {[
                        { name: "Overview", icon: <LayoutDashboard size={20} />, href: "/demos/finance", active: true },
                        { name: "Analytics", icon: <PieChart size={20} />, href: "#" },
                        { name: "Wallet", icon: <Wallet size={20} />, href: "#" },
                        { name: "Settings", icon: <Settings size={20} />, href: "#" },
                    ].map((item) => (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${item.active
                                    ? "bg-blue-600/10 text-blue-400 border border-blue-600/20"
                                    : "text-neutral-400 hover:bg-white/5 hover:text-white"
                                }`}
                        >
                            {item.icon}
                            {item.name}
                        </Link>
                    ))}
                </nav>

                <div className="p-4 border-t border-white/5">
                    <Link href="/" className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-neutral-400 hover:text-white transition-colors">
                        <LogOut size={20} />
                        Back to Home
                    </Link>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto bg-black">
                {children}
            </main>
        </div>
    );
}
