"use client";

import Link from "next/link";
import {
  FlaskConical,
  FolderKanban,
  Users,
  BookOpen,
  BarChart3,
  ClipboardList,
  Truck,
  Bell,
  TrendingUp,
  ArrowUpRight,
} from "lucide-react";

const menuItems = [
  {
    icon: FlaskConical,
    label: "Test Reports",
    href: "/test-reports",
    color: "#7c3aed",
    bg: "#ede9fe",
  },
  {
    icon: FolderKanban,
    label: "Projects",
    href: "/project-details",
    color: "#3b82f6",
    bg: "#dbeafe",
  },
  {
    icon: Users,
    label: "Hierarchy",
    href: "/hierarchy",
    color: "#10b981",
    bg: "#d1fae5",
  },
  {
    icon: BookOpen,
    label: "Knowledge Hub",
    href: "/knowledge-hub",
    color: "#f59e0b",
    bg: "#fef3c7",
  },
  {
    icon: BarChart3,
    label: "Monthly Reports",
    href: "/monthly-reports",
    color: "#6366f1",
    bg: "#e0e7ff",
  },
  {
    icon: ClipboardList,
    label: "Daily Reports",
    href: "/daily-reports",
    color: "#ef4444",
    bg: "#fee2e2",
  },
  {
    icon: Truck,
    label: "Fleet Details",
    href: "/fleet-details",
    color: "#0ea5e9",
    bg: "#e0f2fe",
  },
  {
    icon: ClipboardList,
    label: "Checklists",
    href: "/checklists",
    color: "#db2777",
    bg: "#fce7f3",
  },
];

const quickStats = [
  { label: "Active Projects", value: "12", trend: "+2", icon: TrendingUp },
  { label: "Reports This Month", value: "48", trend: "+8", icon: ArrowUpRight },
  { label: "Equipment Units", value: "156", trend: "+5", icon: Truck },
];

const recentActivity = [
  {
    title: "Nitrogen Vessel Test Report",
    desc: "Test completed - Certificate uploaded",
    time: "2 hours ago",
    color: "#10b981",
    bg: "#d1fae5",
  },
  {
    title: "Gantry Crane Inspection",
    desc: "Annual inspection due in 15 days",
    time: "5 hours ago",
    color: "#f59e0b",
    bg: "#fef3c7",
  },
  {
    title: "Fleet Maintenance Update",
    desc: "Excavator #3 servicing completed",
    time: "Yesterday",
    color: "#7c3aed",
    bg: "#ede9fe",
  },
];

export default function Home() {
  return (
    <div className="page-enter">
      {/* Header - Purple gradient area */}
      <div className="tata-gradient px-5 pt-10 pb-28 relative overflow-hidden">
        {/* Decorative circles */}
        <div className="absolute -top-16 -right-16 w-48 h-48 bg-white/[0.06] rounded-full" />
        <div className="absolute top-20 -right-8 w-32 h-32 bg-white/[0.04] rounded-full" />
        <div className="absolute -bottom-20 -left-16 w-52 h-52 bg-white/[0.04] rounded-full" />

        <div className="relative z-10">
          {/* Top bar */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-white/20 flex items-center justify-center border border-white/20">
                <span className="text-white font-bold text-sm">TS</span>
              </div>
              <div>
                <p className="text-white/60 text-xs">Welcome back</p>
                <p className="text-white font-semibold text-sm">Tata Steel Portal</p>
              </div>
            </div>
            <Link
              href="/notifications"
              className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center relative"
            >
              <Bell size={18} className="text-white" />
              <div className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 bg-red-500 rounded-full border-2 border-purple-600 flex items-center justify-center">
                <span className="text-[7px] text-white font-bold">3</span>
              </div>
            </Link>
          </div>

          {/* Tata Steel Title */}
          <div className="text-center mb-6">
            <h1 className="text-white text-2xl font-extrabold tracking-wide">TATA STEEL</h1>
            <p className="text-white/50 text-xs tracking-[0.2em] mt-1 uppercase">Project Management Portal</p>
          </div>

          {/* Stats Cards Row */}
          <div className="flex gap-3">
            {quickStats.map((stat) => (
              <div
                key={stat.label}
                className="flex-1 glass rounded-2xl p-3 border border-white/10"
              >
                <div className="flex items-center justify-between mb-1.5">
                  <stat.icon size={16} className="text-white/50" />
                  <span className="text-[10px] text-green-300 font-bold">{stat.trend}</span>
                </div>
                <p className="text-white font-extrabold text-xl leading-tight">{stat.value}</p>
                <p className="text-white/50 text-[10px] mt-0.5 leading-tight">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Access Module Grid - overlapping the gradient */}
      <div className="px-5 -mt-14 relative z-20">
        <div className="bg-white rounded-3xl shadow-lg shadow-purple-500/[0.06] p-5 border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold text-gray-900">Quick Access</h2>
            <span className="text-[11px] text-[#7c3aed] font-semibold bg-purple-50 px-2.5 py-1 rounded-full">
              {menuItems.length} modules
            </span>
          </div>

          <div className="grid grid-cols-4 gap-y-5 gap-x-2">
            {menuItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="card-hover flex flex-col items-center gap-2"
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center"
                  style={{ backgroundColor: item.bg }}
                >
                  <item.icon size={24} style={{ color: item.color }} strokeWidth={1.8} />
                </div>
                <span className="text-[11px] font-medium text-gray-600 text-center leading-tight">
                  {item.label}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="px-5 mt-6 mb-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base font-bold text-gray-900">Recent Activity</h2>
          <span className="text-xs text-[#7c3aed] font-semibold">See all &rsaquo;</span>
        </div>

        <div className="space-y-3">
          {recentActivity.map((activity, i) => (
            <div
              key={i}
              className="flex items-center gap-3 p-3.5 bg-white rounded-2xl shadow-sm border border-gray-100"
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: activity.bg }}
              >
                <div
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: activity.color }}
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-gray-900 truncate">
                  {activity.title}
                </p>
                <p className="text-xs text-gray-500 truncate">{activity.desc}</p>
              </div>
              <span className="text-[10px] text-gray-400 flex-shrink-0">{activity.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
