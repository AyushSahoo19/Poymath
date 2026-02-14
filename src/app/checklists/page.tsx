"use client";

import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import BottomNav from "@/components/BottomNav";
import { Truck, Hammer, Construction, Zap, Wrench } from "lucide-react";

// Mock data for equipment types
const equipmentTypes = [
    {
        id: "excavator",
        name: "Excavator",
        icon: Construction, // Using Construction as a proxy for Excavator
        color: "#f59e0b",
        bg: "#fef3c7",
        count: 12,
    },
    {
        id: "dump-truck",
        name: "Dump Truck",
        icon: Truck,
        color: "#ef4444",
        bg: "#fee2e2",
        count: 8,
    },
    {
        id: "loader",
        name: "Loader",
        icon: Hammer, // Using Hammer as a proxy
        color: "#3b82f6",
        bg: "#dbeafe",
        count: 5,
    },
    {
        id: "dozer",
        name: "Dozer",
        icon: Wrench, // Using Wrench as a proxy
        color: "#10b981",
        bg: "#d1fae5",
        count: 4,
    },
    {
        id: "grader",
        name: "Grader",
        icon: Zap, // Using Zap as a proxy
        color: "#8b5cf6",
        bg: "#ede9fe",
        count: 3,
    },
];

export default function ChecklistsPage() {
    return (
        <div className="bg-gray-50 min-h-screen pb-24">
            <PageHeader
                title="Checklists"
                subtitle="Select Equipment to Start"
                backHref="/"
            />

            <div className="px-5 -mt-6 relative z-10">
                <div className="bg-white rounded-[24px] p-5 shadow-sm border border-gray-100">
                    <h2 className="text-sm font-bold text-gray-900 mb-4">
                        Equipment Categories
                    </h2>

                    <div className="grid grid-cols-2 gap-3">
                        {equipmentTypes.map((equip) => (
                            <Link
                                key={equip.id}
                                href={`/checklists/${equip.id}`}
                                className="flex flex-col gap-3 p-4 rounded-2xl border border-gray-100 bg-gray-50 hover:bg-white hover:shadow-md transition-all duration-300"
                            >
                                <div className="flex items-start justify-between">
                                    <div
                                        className="w-10 h-10 rounded-xl flex items-center justify-center"
                                        style={{ backgroundColor: equip.bg }}
                                    >
                                        <equip.icon
                                            size={20}
                                            style={{ color: equip.color }}
                                            strokeWidth={2}
                                        />
                                    </div>
                                    <span className="text-[10px] font-semibold text-gray-500 bg-white px-2 py-0.5 rounded-full border border-gray-100">
                                        {equip.count} Units
                                    </span>
                                </div>

                                <div>
                                    <h3 className="text-sm font-bold text-gray-900 leading-tight">
                                        {equip.name}
                                    </h3>
                                    <p className="text-[10px] text-gray-500 mt-0.5">
                                        Start Inspection
                                    </p>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>

            <BottomNav />
        </div>
    );
}
