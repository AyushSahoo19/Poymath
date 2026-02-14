"use client";

import PageHeader from "@/components/PageHeader";
import { TrendingUp, BarChart3, PieChart, Activity } from "lucide-react";

const stats = [
  { label: "Production Output", value: "2.4M Tons", change: "+8.2%", up: true },
  { label: "Quality Index", value: "98.5%", change: "+1.2%", up: true },
  { label: "Safety Score", value: "99.1%", change: "+0.3%", up: true },
  { label: "Efficiency Rate", value: "94.7%", change: "-0.5%", up: false },
];

const monthlyData = [
  { month: "Sep", value: 72 },
  { month: "Oct", value: 68 },
  { month: "Nov", value: 80 },
  { month: "Dec", value: 74 },
  { month: "Jan", value: 88 },
  { month: "Feb", value: 82 },
];

export default function AnalyticsPage() {
  const maxVal = Math.max(...monthlyData.map((d) => d.value));

  return (
    <div className="page-enter">
      <PageHeader title="Analytics" subtitle="Performance insights & trends" />

      <div className="px-5 mt-5 space-y-4 pb-4">
        {/* KPI Cards */}
        <div className="grid grid-cols-2 gap-3">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-white rounded-2xl p-3.5 shadow-sm border border-gray-100"
            >
              <p className="text-[10px] text-gray-500 mb-1">{stat.label}</p>
              <p className="text-lg font-bold text-gray-900">{stat.value}</p>
              <div className="flex items-center gap-1 mt-1">
                <TrendingUp
                  size={12}
                  className={stat.up ? "text-green-500" : "text-red-500 rotate-180"}
                />
                <span
                  className={`text-xs font-medium ${stat.up ? "text-green-600" : "text-red-600"}`}
                >
                  {stat.change}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Bar Chart */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-gray-900">Production Trend</h3>
            <BarChart3 size={16} className="text-gray-400" />
          </div>
          <div className="flex items-end justify-between gap-2 h-32">
            {monthlyData.map((d) => (
              <div key={d.month} className="flex-1 flex flex-col items-center gap-1">
                <span className="text-[9px] font-medium text-gray-500">{d.value}%</span>
                <div
                  className="w-full rounded-t-lg transition-all"
                  style={{
                    height: `${(d.value / maxVal) * 100}%`,
                    background:
                      d.value === maxVal
                        ? "linear-gradient(180deg, #1a237e, #3f51b5)"
                        : "#e8eaf6",
                  }}
                />
                <span className="text-[10px] text-gray-500">{d.month}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Department Performance */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-gray-900">Department Performance</h3>
            <Activity size={16} className="text-gray-400" />
          </div>
          {[
            { dept: "Production", score: 94, color: "#1a237e" },
            { dept: "Quality Control", score: 98, color: "#2e7d32" },
            { dept: "Safety & HSE", score: 99, color: "#ff6f00" },
            { dept: "Maintenance", score: 87, color: "#7b1fa2" },
            { dept: "Logistics", score: 91, color: "#00838f" },
          ].map((d) => (
            <div key={d.dept} className="mb-3 last:mb-0">
              <div className="flex justify-between mb-1">
                <span className="text-xs text-gray-700">{d.dept}</span>
                <span className="text-xs font-bold" style={{ color: d.color }}>
                  {d.score}%
                </span>
              </div>
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all"
                  style={{ width: `${d.score}%`, backgroundColor: d.color }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
