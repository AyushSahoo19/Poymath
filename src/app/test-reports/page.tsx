"use client";

import PageHeader from "@/components/PageHeader";
import Link from "next/link";
import {
  FileText,
  Download,
  Eye,
  CheckCircle,
  AlertTriangle,
  Clock,
  ChevronRight,
} from "lucide-react";
import { useState } from "react";
import ReportFilter from "@/components/ReportFilter";

const testReports = [
  {
    id: "NV-2026-001",
    title: "Nitrogen Vessel Test Report",
    href: "/test-reports/nitrogen-vessel",
    lastTestDate: "2025-11-15",
    dueDate: "2026-05-15",
    status: "done",
    category: "Pressure Vessel",
    location: "Khondbond Iron Mine",
    year: "2026",
    month: "February",
    description: "Periodic hydraulic pressure test and safety valve inspection",
  },
  {
    id: "GC-2026-001",
    title: "Gantry Crane Test Report",
    href: "/test-reports/gantry-crane",
    lastTestDate: "2025-08-20",
    dueDate: "2026-02-20",
    status: "due",
    category: "Lifting Equipment",
    location: "Khondbond Iron Mine",
    year: "2026",
    month: "February",
    description: "Annual load test and structural integrity inspection",
  },
  {
    id: "TR-2026-003",
    title: "Concrete Compressive Strength",
    href: "",
    lastTestDate: "2026-02-10",
    dueDate: "2026-08-10",
    status: "done",
    category: "Material Testing",
    location: "Kalinganagar Plant",
    year: "2026",
    month: "February",
    description: "Concrete cube test - Batch #452",
  },
  {
    id: "TR-2026-004",
    title: "Steel Tensile Strength Test",
    href: "",
    lastTestDate: "2026-02-08",
    dueDate: "2026-08-08",
    status: "done",
    category: "Material Testing",
    location: "Jamshedpur Works",
    year: "2026",
    month: "February",
    description: "TMT bar tensile test - Batch #118",
  },
  {
    id: "TR-2026-005",
    title: "Weld Quality Inspection",
    href: "",
    lastTestDate: "2025-12-15",
    dueDate: "2026-03-15",
    status: "due",
    category: "NDT Testing",
    location: "Kalinganagar Plant",
    year: "2025",
    month: "December",
    description: "Ultrasonic weld inspection - Section D-4",
  },
  {
    id: "TR-2025-006",
    title: "Water Quality Analysis",
    href: "",
    lastTestDate: "2025-11-22",
    dueDate: "2026-05-22",
    status: "done",
    category: "Environmental",
    location: "Angul Division",
    year: "2025",
    month: "November",
    description: "Effluent water testing - Tank #7",
  },
];

function StatusTag({ status }: { status: string }) {
  if (status === "done") {
    return (
      <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full tag-done">
        <CheckCircle size={10} />
        Done
      </span>
    );
  }
  if (status === "due") {
    return (
      <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full tag-due">
        <Clock size={10} />
        Due
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full tag-overdue">
      <AlertTriangle size={10} />
      Overdue
    </span>
  );
}

export default function TestReportsPage() {
  const [year, setYear] = useState("2026");
  const [month, setMonth] = useState("All");

  const filtered = testReports.filter((r) => {
    if (r.year !== year) return false;
    if (month !== "All" && r.month !== month) return false;
    return true;
  });

  const doneCount = testReports.filter((r) => r.status === "done").length;
  const dueCount = testReports.filter((r) => r.status === "due" || r.status === "overdue").length;

  return (
    <div className="page-enter">
      <PageHeader title="Test Reports" subtitle="Quality control & compliance" />

      {/* Summary strip */}
      <div className="px-5 mt-4 flex gap-3">
        <div className="flex-1 bg-white rounded-2xl p-3 border border-gray-100 shadow-sm flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-green-50 flex items-center justify-center">
            <CheckCircle size={18} className="text-green-600" />
          </div>
          <div>
            <p className="text-lg font-bold text-green-600">{doneCount}</p>
            <p className="text-[10px] text-gray-500">Completed</p>
          </div>
        </div>
        <div className="flex-1 bg-white rounded-2xl p-3 border border-gray-100 shadow-sm flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-amber-50 flex items-center justify-center">
            <Clock size={18} className="text-amber-600" />
          </div>
          <div>
            <p className="text-lg font-bold text-amber-600">{dueCount}</p>
            <p className="text-[10px] text-gray-500">Due / Pending</p>
          </div>
        </div>
      </div>

      <ReportFilter onFilter={(y, m) => { setYear(y); setMonth(m); }} />

      <div className="px-5 mt-4 space-y-3 pb-4">
        {filtered.length === 0 && (
          <div className="text-center py-12">
            <FileText size={40} className="text-gray-300 mx-auto mb-3" />
            <p className="text-gray-400 text-sm">No reports found for this period</p>
          </div>
        )}

        {filtered.map((report) => {
          const CardContent = (
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[10px] font-mono text-gray-400">{report.id}</span>
                    <StatusTag status={report.status} />
                    <span className="text-[10px] text-purple-600 bg-purple-50 px-1.5 py-0.5 rounded-full font-medium">
                      {report.category}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-gray-900 mt-1.5">{report.title}</h3>
                  <p className="text-xs text-gray-500 mt-0.5">{report.description}</p>
                  <p className="text-[10px] text-gray-400 mt-1">{report.location}</p>
                </div>
                {report.href && (
                  <ChevronRight size={18} className="text-gray-300 mt-1 flex-shrink-0" />
                )}
              </div>
              <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
                <div className="flex gap-4">
                  <div>
                    <span className="text-[10px] text-gray-400">Last Test</span>
                    <p className="text-xs font-semibold text-gray-700">{report.lastTestDate}</p>
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-400">Due Date</span>
                    <p className="text-xs font-semibold text-gray-700">{report.dueDate}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="p-2 rounded-xl bg-purple-50 hover:bg-purple-100 transition-colors">
                    <Eye size={15} className="text-[#7c3aed]" />
                  </button>
                  <button className="p-2 rounded-xl bg-purple-50 hover:bg-purple-100 transition-colors">
                    <Download size={15} className="text-[#7c3aed]" />
                  </button>
                </div>
              </div>
            </div>
          );

          if (report.href) {
            return (
              <Link key={report.id} href={report.href} className="block card-hover">
                {CardContent}
              </Link>
            );
          }
          return <div key={report.id}>{CardContent}</div>;
        })}
      </div>
    </div>
  );
}
