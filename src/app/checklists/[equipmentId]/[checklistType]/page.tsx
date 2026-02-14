"use client";

import React, { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import { Check, AlertCircle, Calendar, User, Info } from "lucide-react";

// Mock Checklist Items
const checklistItems = [
    { id: 1, label: "Engine Oil Level", category: "Engine" },
    { id: 2, label: "Coolant Level", category: "Engine" },
    { id: 3, label: "Hydraulic Fluid Level", category: "Hydraulics" },
    { id: 4, label: "Hoses & Pipes Condition", category: "Hydraulics" },
    { id: 5, label: "Brake Performance", category: "Safety" },
    { id: 6, label: "Lights & Indicators", category: "Electrical" },
    { id: 7, label: "Tire Pressure / Track Tension", category: "Undercarriage" },
];

export default function ChecklistFormPage() {
    const params = useParams();
    const router = useRouter();
    const equipmentId = params.equipmentId as string;
    const checklistType = params.checklistType as string;

    const [loading, setLoading] = useState(false);

    // Form State
    const [formData, setFormData] = useState({
        operator: "Ajay Kumar", // Mock logged-in user
        date: new Date().toISOString().split("T")[0],
    });

    // Helper to format title
    const formatTitle = (slug: string) =>
        slug.split("-").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        // Simulate API call
        setTimeout(() => {
            setLoading(false);
            // alert("Checklist submitted successfully!");
            router.push("/checklists");
        }, 1500);
    };

    return (
        <div className="bg-gray-50 min-h-screen pb-10">
            <PageHeader
                title={formatTitle(checklistType)}
                subtitle={formatTitle(equipmentId)}
                backHref={`/checklists/${equipmentId}`}
            />

            <div className="px-5 -mt-6 relative z-10">
                <form onSubmit={handleSubmit} className="space-y-4">

                    {/* Metadata Card */}
                    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                        <h3 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
                            <Info size={16} className="text-purple-600" />
                            Basic Info
                        </h3>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1.5">
                                <label className="text-[11px] font-semibold text-gray-400 block uppercase tracking-wider">
                                    Date
                                </label>
                                <div className="flex items-center gap-2 text-sm font-medium text-gray-700 bg-gray-50 p-2.5 rounded-xl border border-gray-100">
                                    <Calendar size={16} className="text-gray-400" />
                                    {formData.date}
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-[11px] font-semibold text-gray-400 block uppercase tracking-wider">
                                    Operator
                                </label>
                                <div className="flex items-center gap-2 text-sm font-medium text-gray-700 bg-gray-50 p-2.5 rounded-xl border border-gray-100">
                                    <User size={16} className="text-gray-400" />
                                    {formData.operator}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Checklist Items */}
                    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                        <h3 className="text-sm font-bold text-gray-900 mb-4 flex items-center gap-2">
                            <Check size={16} className="text-green-600" />
                            Inspection Items
                        </h3>

                        <div className="space-y-4">
                            {checklistItems.map((item) => (
                                <div key={item.id} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                                    <div className="flex-1">
                                        <p className="text-sm font-medium text-gray-800">{item.label}</p>
                                        <span className="text-[10px] text-gray-400">{item.category}</span>
                                    </div>

                                    <div className="flex gap-2">
                                        <label className="cursor-pointer">
                                            <input type="radio" name={`item-${item.id}`} className="peer sr-only" defaultChecked />
                                            <div className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-gray-50 text-gray-400 peer-checked:bg-green-100 peer-checked:text-green-700 transition-all border border-transparent peer-checked:border-green-200">
                                                OK
                                            </div>
                                        </label>
                                        <label className="cursor-pointer">
                                            <input type="radio" name={`item-${item.id}`} className="peer sr-only" />
                                            <div className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-gray-50 text-gray-400 peer-checked:bg-red-100 peer-checked:text-red-700 transition-all border border-transparent peer-checked:border-red-200">
                                                Issue
                                            </div>
                                        </label>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Comments */}
                    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                        <h3 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
                            <AlertCircle size={16} className="text-orange-500" />
                            Comments / Notes
                        </h3>
                        <textarea
                            className="w-full h-24 p-3 rounded-xl bg-gray-50 border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all resize-none"
                            placeholder="Describe any issues found..."
                        ></textarea>
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-4 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold shadow-lg shadow-purple-500/30 active:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                        {loading ? (
                            <>Processing...</>
                        ) : (
                            <>
                                <Check size={20} />
                                Submit Checklist
                            </>
                        )}
                    </button>
                </form>
            </div>
        </div>
    );
}
