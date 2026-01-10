import Link from "next/link";
import { Box, Map as MapIcon, Truck, BarChart3, LogOut, Search, Bell } from "lucide-react";

export default function OpsLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex h-screen bg-neutral-950 text-white overflow-hidden">
            {/* Sidebar */}
            <aside className="w-20 md:w-64 border-r border-white/5 bg-black flex flex-col transition-all">
                <div className="p-6 flex items-center gap-3">
                    <div className="w-8 h-8 bg-orange-600 rounded-lg flex items-center justify-center">
                        <Box size={18} className="text-white" />
                    </div>
                    <span className="text-lg font-bold tracking-tight hidden md:block">OpsCenter</span>
                </div>

                <div className="px-3 md:px-4 py-2">
                    <div className="relative mb-6 hidden md:block">
                        <Search className="absolute left-3 top-2.5 text-neutral-500" size={16} />
                        <input className="w-full bg-neutral-900 rounded-lg py-2 pl-10 pr-4 text-sm outline-none border border-transparent focus:border-orange-500/50 transition-colors" placeholder="Track shipment..." />
                    </div>

                    <nav className="space-y-1">
                        {[
                            { name: "Dashboard", icon: <BarChart3 size={20} />, href: "/demos/ops", active: true },
                            { name: "Live Map", icon: <MapIcon size={20} />, href: "#" },
                            { name: "Fleet", icon: <Truck size={20} />, href: "#" },
                            { name: "Inventory", icon: <Box size={20} />, href: "#" },
                        ].map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={`flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium transition-colors ${item.active
                                    ? "bg-orange-500/10 text-orange-400 border border-orange-500/20"
                                    : "text-neutral-400 hover:bg-neutral-900 hover:text-white"
                                    }`}
                            >
                                {item.icon}
                                <span className="hidden md:block">{item.name}</span>
                            </Link>
                        ))}
                    </nav>
                </div>

                <div className="mt-auto p-4 border-t border-white/5">
                    <Link href="/" className="flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium text-neutral-500 hover:text-white transition-colors">
                        <LogOut size={20} />
                        <span className="hidden md:block">Exit</span>
                    </Link>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col overflow-hidden bg-neutral-950">
                <header className="h-16 border-b border-white/5 flex items-center justify-between px-6 bg-black/50 backdrop-blur-sm">
                    <h2 className="text-sm font-medium text-neutral-400">Logistics Command &gt; Overview</h2>

                    <div className="flex items-center gap-4">
                        <button className="relative text-neutral-400 hover:text-white">
                            <Bell size={20} />
                            <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
                        </button>
                        <div className="w-8 h-8 rounded-full bg-neutral-800 border border-white/10" />
                    </div>
                </header>
                <div className="flex-1 overflow-y-auto p-6 md:p-8">
                    {children}
                </div>
            </main>
        </div>
    );
}
