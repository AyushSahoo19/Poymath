"use client";

import PageHeader from "@/components/PageHeader";
import { MapPin, Calendar, Users, TrendingUp } from "lucide-react";

const projects = [
  {
    name: "Kalinganagar Plant Expansion",
    location: "Odisha",
    status: "In Progress",
    statusColor: "#ff6f00",
    progress: 72,
    manager: "Rajesh Kumar",
    startDate: "Jan 2024",
    endDate: "Dec 2026",
    team: 45,
    budget: "₹2,500 Cr",
  },
  {
    name: "Jamshedpur Steel Complex",
    location: "Jharkhand",
    status: "Active",
    statusColor: "#2e7d32",
    progress: 88,
    manager: "Priya Sharma",
    startDate: "Mar 2023",
    endDate: "Jun 2026",
    team: 62,
    budget: "₹1,800 Cr",
  },
  {
    name: "Angul Greenfield Project",
    location: "Odisha",
    status: "Planning",
    statusColor: "#1565c0",
    progress: 15,
    manager: "Vikram Singh",
    startDate: "Apr 2026",
    endDate: "Mar 2029",
    team: 12,
    budget: "₹4,200 Cr",
  },
  {
    name: "Meramandali BF Reline",
    location: "Odisha",
    status: "On Hold",
    statusColor: "#c62828",
    progress: 40,
    manager: "Amit Patel",
    startDate: "Jul 2025",
    endDate: "Feb 2027",
    team: 28,
    budget: "₹850 Cr",
  },
];

export default function ProjectDetailsPage() {
  return (
    <div className="page-enter">
      <PageHeader title="Project Details" subtitle="Active and upcoming projects" />

      <div className="px-5 mt-5 space-y-4 pb-4">
        {projects.map((project, i) => (
          <div
            key={i}
            className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <h3 className="text-sm font-bold text-gray-900">{project.name}</h3>
                <div className="flex items-center gap-1 mt-1">
                  <MapPin size={12} className="text-gray-400" />
                  <span className="text-xs text-gray-500">{project.location}</span>
                </div>
              </div>
              <span
                className="text-[10px] font-semibold px-2.5 py-1 rounded-full"
                style={{
                  color: project.statusColor,
                  backgroundColor: project.statusColor + "15",
                }}
              >
                {project.status}
              </span>
            </div>

            {/* Progress Bar */}
            <div className="mb-3">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-gray-500">Progress</span>
                <span className="text-xs font-bold text-[#1a237e]">{project.progress}%</span>
              </div>
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${project.progress}%`,
                    background: `linear-gradient(90deg, #1a237e, #3f51b5)`,
                  }}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-3 border-t border-gray-100">
              <div className="flex items-center gap-2">
                <Users size={14} className="text-gray-400" />
                <div>
                  <p className="text-[10px] text-gray-400">Team</p>
                  <p className="text-xs font-semibold">{project.team} members</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Calendar size={14} className="text-gray-400" />
                <div>
                  <p className="text-[10px] text-gray-400">Timeline</p>
                  <p className="text-xs font-semibold">{project.startDate} - {project.endDate}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <TrendingUp size={14} className="text-gray-400" />
                <div>
                  <p className="text-[10px] text-gray-400">Budget</p>
                  <p className="text-xs font-semibold">{project.budget}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3.5 h-3.5 rounded-full bg-[#e8eaf6] flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#1a237e]" />
                </div>
                <div>
                  <p className="text-[10px] text-gray-400">Manager</p>
                  <p className="text-xs font-semibold">{project.manager}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
