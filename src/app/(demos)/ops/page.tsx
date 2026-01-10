"use client";

import { motion } from "framer-motion";
import { Truck, Package, AlertCircle, CheckCircle2, MoreHorizontal } from "lucide-react";

const shipments = [
    { id: "#TRK-2491", dest: "Austin, TX", status: "In Transit", eta: "2h 15m", value: "$12,400" },
    { id: "#TRK-9921", dest: "Seattle, WA", status: "Delayed", eta: "+4h", value: "$8,250" },
    { id: "#TRK-1102", dest: "Miami, FL", status: "Delivered", eta: "Just now", value: "$4,100" },
    { id: "#TRK-5822", dest: "New York, NY", status: "In Transit", eta: "1d 4h", value: "$22,100" },
];

export default function OpsDashboard() {
    return (
        <div className="space-y-6">
            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {[
                    { label: "Active Fleet", val: "128", status: "All Systems Normal", color: "text-green-400" },
                    { label: "Pending Orders", val: "1,240", status: "+5% from yesterday", color: "text-white" },
                    { label: "Issues", val: "3", status: "Requires Attention", color: "text-red-400" },
                    { label: "Efficiency", val: "98.2%", status: "Top 1% of industry", color: "text-orange-400" },
                ].map((card, i) => (
                    <div key={i} className="p-6 rounded-xl bg-neutral-900 border border-white/5">
                        <div className="text-4xl font-bold mb-2">{card.val}</div>
                        <div className="text-sm font-medium text-neutral-400 mb-1">{card.label}</div>
                        <div className={`text-xs ${card.color}`}>{card.status}</div>
                    </div>
                ))}
            </div>

            <div className="grid md:grid-cols-3 gap-6">
                {/* Main Table */}
                <div className="md:col-span-2 rounded-xl bg-neutral-900 border border-white/5 overflow-hidden">
                    <div className="p-6 border-b border-white/5 flex justify-between items-center">
                        <h3 className="font-semibold">Recent Shipments</h3>
                        <button className="text-xs text-orange-400 hover:text-orange-300">View All</button>
                    </div>
                    <table className="w-full text-sm text-left">
                        <thead className="bg-white/5 text-neutral-400">
                            <tr>
                                <th className="px-6 py-3 font-medium">Tracking ID</th>
                                <th className="px-6 py-3 font-medium">Destination</th>
                                <th className="px-6 py-3 font-medium">Status</th>
                                <th className="px-6 py-3 font-medium text-right">Value</th>
                                <th className="px-6 py-3"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {shipments.map((s, i) => (
                                <tr key={i} className="hover:bg-white/5 transition-colors">
                                    <td className="px-6 py-4 font-mono text-neutral-300">{s.id}</td>
                                    <td className="px-6 py-4">{s.dest}</td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-full text-xs font-medium border ${s.status === "Delivered" ? "bg-green-500/10 text-green-400 border-green-500/20" :
                                                s.status === "Delayed" ? "bg-red-500/10 text-red-400 border-red-500/20" :
                                                    "bg-blue-500/10 text-blue-400 border-blue-500/20"
                                            }`}>
                                            {s.status === "Delivered" ? <CheckCircle2 size={10} /> : s.status === "Delayed" ? <AlertCircle size={10} /> : <Truck size={10} />}
                                            {s.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right font-mono">{s.value}</td>
                                    <td className="px-6 py-4 text-right text-neutral-500"><MoreHorizontal size={16} /></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Map / Mini Visual */}
                <div className="rounded-xl bg-neutral-900 border border-white/5 p-6 flex flex-col">
                    <h3 className="font-semibold mb-4">Live Route Map</h3>
                    <div className="flex-1 rounded-lg bg-neutral-800 relative overflow-hidden flex items-center justify-center border border-white/5 group">
                        {/* Abstract Map UI */}
                        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"></div>
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                            className="w-32 h-32 border-2 border-orange-500/30 rounded-full absolute border-dashed"
                        />
                        <motion.div
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 2, repeat: Infinity }}
                            className="w-4 h-4 bg-orange-500 rounded-full shadow-[0_0_20px_rgba(249,115,22,0.5)]"
                        />
                        <div className="absolute bottom-4 left-4 right-4 bg-black/80 backdrop-blur p-3 rounded-lg border border-white/10">
                            <div className="flex justify-between items-center text-xs">
                                <span className="text-neutral-400">Route #882</span>
                                <span className="text-green-400">On Time</span>
                            </div>
                            <div className="w-full bg-neutral-800 h-1 mt-2 rounded-full overflow-hidden">
                                <div className="w-2/3 h-full bg-orange-500"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
