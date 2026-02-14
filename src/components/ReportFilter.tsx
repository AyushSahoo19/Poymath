"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const YEARS = ["2026", "2025", "2024", "2023"];
const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

interface ReportFilterProps {
  onFilter?: (year: string, month: string) => void;
}

export default function ReportFilter({ onFilter }: ReportFilterProps) {
  const [year, setYear] = useState("2026");
  const [month, setMonth] = useState("All");
  const [showYears, setShowYears] = useState(false);
  const [showMonths, setShowMonths] = useState(false);

  const handleYearSelect = (y: string) => {
    setYear(y);
    setShowYears(false);
    onFilter?.(y, month);
  };

  const handleMonthSelect = (m: string) => {
    setMonth(m);
    setShowMonths(false);
    onFilter?.(year, m);
  };

  return (
    <div className="flex gap-3 px-5 mt-4">
      {/* Year Picker */}
      <div className="relative flex-1">
        <button
          onClick={() => { setShowYears(!showYears); setShowMonths(false); }}
          className="w-full flex items-center justify-between px-4 py-3 bg-white rounded-xl border border-gray-200 shadow-sm text-sm font-medium"
        >
          <span className="text-gray-500 text-xs">Year</span>
          <span className="text-[#1a237e] font-semibold">{year}</span>
          <ChevronDown size={16} className="text-gray-400" />
        </button>
        {showYears && (
          <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-xl border border-gray-200 shadow-lg z-20 overflow-hidden">
            {YEARS.map((y) => (
              <button
                key={y}
                onClick={() => handleYearSelect(y)}
                className={`w-full px-4 py-2.5 text-sm text-left hover:bg-[#e8eaf6] transition-colors ${
                  y === year ? "bg-[#e8eaf6] text-[#1a237e] font-semibold" : "text-gray-700"
                }`}
              >
                {y}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Month Picker */}
      <div className="relative flex-1">
        <button
          onClick={() => { setShowMonths(!showMonths); setShowYears(false); }}
          className="w-full flex items-center justify-between px-4 py-3 bg-white rounded-xl border border-gray-200 shadow-sm text-sm font-medium"
        >
          <span className="text-gray-500 text-xs">Month</span>
          <span className="text-[#1a237e] font-semibold">{month === "All" ? "All" : month.slice(0, 3)}</span>
          <ChevronDown size={16} className="text-gray-400" />
        </button>
        {showMonths && (
          <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-xl border border-gray-200 shadow-lg z-20 overflow-hidden max-h-[250px] overflow-y-auto">
            <button
              onClick={() => handleMonthSelect("All")}
              className={`w-full px-4 py-2.5 text-sm text-left hover:bg-[#e8eaf6] transition-colors ${
                month === "All" ? "bg-[#e8eaf6] text-[#1a237e] font-semibold" : "text-gray-700"
              }`}
            >
              All Months
            </button>
            {MONTHS.map((m) => (
              <button
                key={m}
                onClick={() => handleMonthSelect(m)}
                className={`w-full px-4 py-2.5 text-sm text-left hover:bg-[#e8eaf6] transition-colors ${
                  m === month ? "bg-[#e8eaf6] text-[#1a237e] font-semibold" : "text-gray-700"
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
