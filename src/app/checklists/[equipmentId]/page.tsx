"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import BottomNav from "@/components/BottomNav";
import {
    CalendarDays,
    CalendarClock,
    CalendarRange,
    ClipboardCheck,
    ChevronRight
} from "lucide-react";

const checklistTypes = [
    {
        id: "daily",
        label: "Daily Checklist",
        desc: "Routine daily inspection",
        icon: CalendarDays,
        color: "#3b82f6",
        bg: "#dbeafe",
    },
    {
        id: "weekly",
        label: "Weekly Checklist",
        desc: "Comprehensive weekly check",
        icon: CalendarRange,
        color: "#8b5cf6",
        bg: "#ede9fe",
    },
    {
        id: "monthly",
        label: "Monthly Checklist",
        desc: "Full system audit",
        icon: CalendarClock,
        color: "#10b981",
        bg: "#d1fae5",
    },
    {
        id: "general",
        label: "General Checklist",
        desc: "Ad-hoc inspection",
        icon: ClipboardCheck,
        color: "#f59e0b",
        bg: "#fef3c7",
    },
];

export default function ChecklistTypesPage() {
    // Using React.use() to unwrap params in Next.js 15+ 
    // actually useParams hook is easier for client components
    const params = useParams();
    const equipmentId = params.equipmentId as string;

    // Convert slug to title case for display
    const equipmentName = equipmentId
        ? equipmentId.split("-").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ")
        : "Equipment";

    return (
        <div className="bg-gray-50 min-h-screen pb-24">
            <PageHeader
                title={equipmentName}
                subtitle="Select Checklist Type"
                backHref="/checklists"
            />

            <div className="px-5 -mt-6 relative z-10">
                <div className="bg-white rounded-[24px] p-1 shadow-sm border border-gray-100 overflow-hidden">
                    <div className="p-4 border-b border-gray-50">
                        <h2 className="text-sm font-bold text-gray-900">Available Checklists</h2>
                    </div>

                    <div className="divide-y divide-gray-50">
                        {checklistTypes.map((type) => (
                            <Link
                                key={type.id}
                                href={`/checklists/${equipmentId}/${type.id}`}
                                className="flex items-center gap-4 p-4 hover:bg-gray-50 transition-colors"
                            >
                                <div
                                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                                    style={{ backgroundColor: type.bg }}
                                >
                                    <type.icon
                                        size={22}
                                        style={{ color: type.color }}
                                        strokeWidth={2}
                                    />
                                </div>

                                <div className="flex-1">
                                    <h3 className="text-sm font-bold text-gray-900 mb-0.5">
                                        {type.label}
                                    </h3>
                                    <p className="text-xs text-gray-500">
                                        {type.desc}
                                    </p>
                                </div>

                                <ChevronRight size={18} className="text-gray-300" />
                            </Link>
                        ))}
                    </div>
                </div>
            </div>

            <BottomNav />
        </div>
    );
}
