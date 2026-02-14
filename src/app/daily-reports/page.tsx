"use client";

import PageHeader from "@/components/PageHeader";
import ReportFilter from "@/components/ReportFilter";
import { ClipboardList, Clock, CheckCircle2, AlertTriangle, Download } from "lucide-react";
import { useState } from "react";

const dailyReports = [
  {
    date: "2026-02-14",
    month: "February",
    year: "2026",
    shift: "Day Shift",
    site: "Kalinganagar",
    supervisor: "Rajesh K.",
    status: "completed",
    activities: [
      "Foundation excavation - Block C completed",
      "Steel reinforcement installed - Column 14-18",
      "Concrete pouring - Slab Level 2",
    ],
    manpower: 120,
    weather: "Clear",
    issues: "None",
  },
  {
    date: "2026-02-13",
    month: "February",
    year: "2026",
    shift: "Night Shift",
    site: "Jamshedpur",
    supervisor: "Priya S.",
    status: "completed",
    activities: [
      "BF relining work - Section 4",
      "Coke oven maintenance",
      "Electrical wiring - Substation B",
    ],
    manpower: 85,
    weather: "Cloudy",
    issues: "Minor delay due to material delivery",
  },
  {
    date: "2026-02-12",
    month: "February",
    year: "2026",
    shift: "Day Shift",
    site: "Kalinganagar",
    supervisor: "Amit P.",
    status: "pending",
    activities: [
      "Structural steel erection - Bay 7",
      "Welding inspection completed",
      "Safety audit conducted",
    ],
    manpower: 95,
    weather: "Rain",
    issues: "Work halted for 2 hours due to rain",
  },
  {
    date: "2026-01-30",
    month: "January",
    year: "2026",
    shift: "Day Shift",
    site: "Angul",
    supervisor: "Vikram S.",
    status: "completed",
    activities: [
      "Site survey completed",
      "Soil testing samples collected",
      "Temporary fencing installed",
    ],
    manpower: 40,
    weather: "Clear",
    issues: "None",
  },
];

export default function DailyReportsPage() {
  const [year, setYear] = useState("2026");
  const [month, setMonth] = useState("All");

  const filtered = dailyReports.filter((r) => {
    if (r.year !== year) return false;
    if (month !== "All" && r.month !== month) return false;
    return true;
  });

  return (
    <div className="page-enter">
      <PageHeader title="Daily Reports" subtitle="Day-to-day site progress" />
      <ReportFilter onFilter={(y, m) => { setYear(y); setMonth(m); }} />

      <div className="px-5 mt-4 space-y-3 pb-4">
        {filtered.length === 0 && (
          <div className="text-center py-12">
            <ClipboardList size={40} className="text-gray-300 mx-auto mb-3" />
            <p className="text-gray-400 text-sm">No reports found for this period</p>
          </div>
        )}

        {filtered.map((report, i) => (
          <div
            key={i}
            className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100"
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-bold text-gray-900">{report.date}</h3>
                  {report.status === "completed" ? (
                    <span className="flex items-center gap-0.5 text-[10px] text-green-600 bg-green-50 px-1.5 py-0.5 rounded-full font-medium">
                      <CheckCircle2 size={10} /> Done
                    </span>
                  ) : (
                    <span className="flex items-center gap-0.5 text-[10px] text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded-full font-medium">
                      <Clock size={10} /> Pending
                    </span>
                  )}
                </div>
                <p className="text-xs text-gray-500 mt-0.5">
                  {report.site} &bull; {report.shift} &bull; {report.supervisor}
                </p>
              </div>
            </div>

            {/* Activities */}
            <div className="space-y-1.5 mb-3">
              {report.activities.map((activity, j) => (
                <div key={j} className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#1a237e] mt-1.5 flex-shrink-0" />
                  <p className="text-xs text-gray-700">{activity}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-2 pt-3 border-t border-gray-100">
              <div className="bg-[#e8eaf6] rounded-lg p-2 text-center">
                <p className="text-[10px] text-gray-500">Manpower</p>
                <p className="text-sm font-bold text-[#1a237e]">{report.manpower}</p>
              </div>
              <div className="bg-[#e8eaf6] rounded-lg p-2 text-center">
                <p className="text-[10px] text-gray-500">Weather</p>
                <p className="text-sm font-bold text-[#1a237e]">{report.weather}</p>
              </div>
              <div className="bg-[#e8eaf6] rounded-lg p-2 text-center">
                <p className="text-[10px] text-gray-500">Issues</p>
                <p className="text-[10px] font-semibold text-[#1a237e] leading-tight">{report.issues === "None" ? "None" : "Yes"}</p>
              </div>
            </div>

            {report.issues !== "None" && (
              <div className="mt-2 p-2 bg-amber-50 rounded-lg flex items-start gap-2">
                <AlertTriangle size={14} className="text-amber-500 flex-shrink-0 mt-0.5" />
                <p className="text-xs text-amber-700">{report.issues}</p>
              </div>
            )}

            <button className="w-full flex items-center justify-center gap-1.5 py-2.5 mt-3 bg-[#e8eaf6] rounded-xl text-xs font-medium text-[#1a237e] hover:bg-[#c5cae9] transition-colors">
              <Download size={14} /> Download Report
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
