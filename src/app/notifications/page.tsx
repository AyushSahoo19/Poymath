"use client";

import PageHeader from "@/components/PageHeader";
import { Bell, AlertTriangle, CheckCircle, Info, Clock } from "lucide-react";

const notifications = [
  {
    title: "Daily Report Submitted",
    desc: "Kalinganagar - Day shift report by Rajesh K.",
    time: "10 min ago",
    type: "success",
    read: false,
  },
  {
    title: "Equipment Alert",
    desc: "Dump Truck #7 scheduled for maintenance today",
    time: "1 hour ago",
    type: "warning",
    read: false,
  },
  {
    title: "Test Report Available",
    desc: "Concrete strength test results for Batch #452",
    time: "3 hours ago",
    type: "info",
    read: false,
  },
  {
    title: "Monthly Report Ready",
    desc: "January 2026 production report is ready for review",
    time: "Yesterday",
    type: "info",
    read: true,
  },
  {
    title: "Safety Incident",
    desc: "Minor incident reported at Jamshedpur - Section B",
    time: "2 days ago",
    type: "alert",
    read: true,
  },
  {
    title: "Project Milestone",
    desc: "Kalinganagar expansion reached 72% completion",
    time: "3 days ago",
    type: "success",
    read: true,
  },
];

function getIcon(type: string) {
  switch (type) {
    case "success": return <CheckCircle size={18} className="text-green-500" />;
    case "warning": return <Clock size={18} className="text-amber-500" />;
    case "alert": return <AlertTriangle size={18} className="text-red-500" />;
    default: return <Info size={18} className="text-blue-500" />;
  }
}

function getBg(type: string) {
  switch (type) {
    case "success": return "bg-green-50";
    case "warning": return "bg-amber-50";
    case "alert": return "bg-red-50";
    default: return "bg-blue-50";
  }
}

export default function NotificationsPage() {
  return (
    <div className="page-enter">
      <PageHeader title="Notifications" subtitle="Alerts & updates" />

      <div className="px-5 mt-5 space-y-2 pb-4">
        {notifications.map((n, i) => (
          <div
            key={i}
            className={`flex items-start gap-3 p-3.5 rounded-2xl border transition-all ${
              n.read
                ? "bg-white border-gray-100"
                : "bg-white border-[#c5cae9] shadow-sm"
            }`}
          >
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${getBg(n.type)}`}>
              {getIcon(n.type)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <h3 className={`text-sm font-semibold truncate ${n.read ? "text-gray-700" : "text-gray-900"}`}>
                  {n.title}
                </h3>
                {!n.read && <div className="w-2 h-2 rounded-full bg-[#1a237e] flex-shrink-0" />}
              </div>
              <p className="text-xs text-gray-500 mt-0.5">{n.desc}</p>
              <p className="text-[10px] text-gray-400 mt-1">{n.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
