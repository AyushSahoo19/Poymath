"use client";

import PageHeader from "@/components/PageHeader";
import ReportFilter from "@/components/ReportFilter";
import { BarChart3, TrendingUp, TrendingDown, Download, Eye } from "lucide-react";
import { useState } from "react";

const monthlyReports = [
  {
    month: "February",
    year: "2026",
    production: "2.4M",
    target: "2.5M",
    achievement: 96,
    safety: "Zero incidents",
    revenue: "₹4,200 Cr",
    trend: "up",
  },
  {
    month: "January",
    year: "2026",
    production: "2.6M",
    target: "2.5M",
    achievement: 104,
    safety: "1 minor incident",
    revenue: "₹4,500 Cr",
    trend: "up",
  },
  {
    month: "December",
    year: "2025",
    production: "2.3M",
    target: "2.5M",
    achievement: 92,
    safety: "Zero incidents",
    revenue: "₹3,900 Cr",
    trend: "down",
  },
  {
    month: "November",
    year: "2025",
    production: "2.5M",
    target: "2.5M",
    achievement: 100,
    safety: "Zero incidents",
    revenue: "₹4,100 Cr",
    trend: "up",
  },
  {
    month: "October",
    year: "2025",
    production: "2.2M",
    target: "2.4M",
    achievement: 92,
    safety: "2 minor incidents",
    revenue: "₹3,700 Cr",
    trend: "down",
  },
];

export default function MonthlyReportsPage() {
  const [year, setYear] = useState("2026");
  const [month, setMonth] = useState("All");

  const filtered = monthlyReports.filter((r) => {
    if (r.year !== year) return false;
    if (month !== "All" && r.month !== month) return false;
    return true;
  });

  return (
    <div className="page-enter">
      <PageHeader title="Monthly Reports" subtitle="Production & performance metrics" />
      <ReportFilter onFilter={(y, m) => { setYear(y); setMonth(m); }} />

      <div className="px-5 mt-4 space-y-3 pb-4">
        {filtered.length === 0 && (
          <div className="text-center py-12">
            <BarChart3 size={40} className="text-gray-300 mx-auto mb-3" />
            <p className="text-gray-400 text-sm">No reports found for this period</p>
          </div>
        )}

        {filtered.map((report, i) => (
          <div
            key={i}
            className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100"
          >
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="text-sm font-bold text-gray-900">{report.month} {report.year}</h3>
                <p className="text-xs text-gray-500">Monthly Production Report</p>
              </div>
              <div className="flex items-center gap-1">
                {report.trend === "up" ? (
                  <TrendingUp size={16} className="text-green-500" />
                ) : (
                  <TrendingDown size={16} className="text-red-500" />
                )}
              </div>
            </div>

            {/* Achievement bar */}
            <div className="mb-3">
              <div className="flex justify-between mb-1">
                <span className="text-xs text-gray-500">Achievement</span>
                <span className={`text-xs font-bold ${report.achievement >= 100 ? "text-green-600" : "text-[#1a237e]"}`}>
                  {report.achievement}%
                </span>
              </div>
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${Math.min(report.achievement, 100)}%`,
                    background: report.achievement >= 100
                      ? "linear-gradient(90deg, #2e7d32, #4caf50)"
                      : "linear-gradient(90deg, #1a237e, #3f51b5)",
                  }}
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 py-3 border-t border-gray-100">
              <div>
                <p className="text-[10px] text-gray-400">Production</p>
                <p className="text-sm font-bold text-gray-900">{report.production} T</p>
              </div>
              <div>
                <p className="text-[10px] text-gray-400">Revenue</p>
                <p className="text-sm font-bold text-gray-900">{report.revenue}</p>
              </div>
              <div>
                <p className="text-[10px] text-gray-400">Safety</p>
                <p className="text-[11px] font-semibold text-gray-900">{report.safety}</p>
              </div>
            </div>

            <div className="flex gap-2 mt-3">
              <button className="flex-1 flex items-center justify-center gap-1.5 py-2 bg-[#e8eaf6] rounded-xl text-xs font-medium text-[#1a237e] hover:bg-[#c5cae9] transition-colors">
                <Eye size={14} /> View
              </button>
              <button className="flex-1 flex items-center justify-center gap-1.5 py-2 bg-[#e8eaf6] rounded-xl text-xs font-medium text-[#1a237e] hover:bg-[#c5cae9] transition-colors">
                <Download size={14} /> Export
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
