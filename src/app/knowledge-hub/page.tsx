"use client";

import PageHeader from "@/components/PageHeader";
import { BookOpen, FileText, Video, Link2, Download, Star } from "lucide-react";
import { useState } from "react";

const categories = ["All", "Documents", "Videos", "Standards", "Manuals"];

const resources = [
  {
    title: "Steel Manufacturing Process Guide",
    category: "Documents",
    type: "PDF",
    size: "12.4 MB",
    date: "Jan 2026",
    starred: true,
    icon: FileText,
    color: "#e53935",
    bg: "#fce4ec",
  },
  {
    title: "Safety Protocols - 2026 Edition",
    category: "Standards",
    type: "PDF",
    size: "8.2 MB",
    date: "Feb 2026",
    starred: true,
    icon: BookOpen,
    color: "#2e7d32",
    bg: "#e8f5e9",
  },
  {
    title: "BF Operations Training",
    category: "Videos",
    type: "Video",
    size: "245 MB",
    date: "Dec 2025",
    starred: false,
    icon: Video,
    color: "#7b1fa2",
    bg: "#f3e5f5",
  },
  {
    title: "IS 2062 Steel Standard",
    category: "Standards",
    type: "PDF",
    size: "4.6 MB",
    date: "Nov 2025",
    starred: false,
    icon: FileText,
    color: "#1565c0",
    bg: "#e3f2fd",
  },
  {
    title: "Equipment Maintenance Manual",
    category: "Manuals",
    type: "PDF",
    size: "22.1 MB",
    date: "Oct 2025",
    starred: false,
    icon: BookOpen,
    color: "#ff6f00",
    bg: "#fff3e0",
  },
  {
    title: "Quality Testing Procedures",
    category: "Documents",
    type: "PDF",
    size: "6.8 MB",
    date: "Sep 2025",
    starred: true,
    icon: FileText,
    color: "#00838f",
    bg: "#e0f7fa",
  },
  {
    title: "HSE Guidelines & Compliance",
    category: "Standards",
    type: "External Link",
    size: "Web",
    date: "Aug 2025",
    starred: false,
    icon: Link2,
    color: "#4e342e",
    bg: "#efebe9",
  },
];

export default function KnowledgeHubPage() {
  const [active, setActive] = useState("All");

  const filtered = active === "All" ? resources : resources.filter((r) => r.category === active);

  return (
    <div className="page-enter">
      <PageHeader title="Knowledge Hub" subtitle="Resources, standards & training" />

      {/* Category Tabs */}
      <div className="px-5 mt-4">
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                active === cat
                  ? "bg-[#1a237e] text-white shadow-md"
                  : "bg-white text-gray-600 border border-gray-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="px-5 mt-4 space-y-3 pb-4">
        {filtered.map((resource, i) => (
          <div
            key={i}
            className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex items-center gap-3"
          >
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ backgroundColor: resource.bg }}
            >
              <resource.icon size={22} style={{ color: resource.color }} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1">
                <h3 className="text-sm font-semibold text-gray-900 truncate">{resource.title}</h3>
                {resource.starred && <Star size={12} className="text-yellow-500 fill-yellow-500 flex-shrink-0" />}
              </div>
              <p className="text-xs text-gray-500 mt-0.5">
                {resource.type} &bull; {resource.size} &bull; {resource.date}
              </p>
            </div>
            <button className="p-2 rounded-xl bg-[#e8eaf6] hover:bg-[#c5cae9] transition-colors flex-shrink-0">
              <Download size={16} className="text-[#1a237e]" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
