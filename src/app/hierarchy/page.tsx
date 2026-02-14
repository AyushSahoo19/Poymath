"use client";

import PageHeader from "@/components/PageHeader";
import { ChevronRight, User, Users, Building2 } from "lucide-react";
import { useState } from "react";

interface OrgNode {
  name: string;
  role: string;
  department?: string;
  icon: "user" | "users" | "building";
  children?: OrgNode[];
}

const orgData: OrgNode = {
  name: "T.V. Narendran",
  role: "CEO & Managing Director",
  icon: "building",
  children: [
    {
      name: "Koushik Chatterjee",
      role: "Executive Director & CFO",
      icon: "users",
      children: [
        { name: "Finance Team", role: "Financial Operations", icon: "users" },
        { name: "Audit Division", role: "Internal Audit", icon: "users" },
      ],
    },
    {
      name: "Rajiv Kumar",
      role: "VP - Projects",
      icon: "users",
      children: [
        {
          name: "Amit Patel",
          role: "GM - Kalinganagar",
          icon: "user",
          children: [
            { name: "Site Engineers (15)", role: "Civil & Structural", icon: "users" },
            { name: "QA Team (8)", role: "Quality Assurance", icon: "users" },
          ],
        },
        {
          name: "Priya Sharma",
          role: "GM - Jamshedpur",
          icon: "user",
          children: [
            { name: "Site Engineers (22)", role: "Mechanical & Electrical", icon: "users" },
            { name: "Safety Team (10)", role: "HSE Department", icon: "users" },
          ],
        },
      ],
    },
    {
      name: "Suresh Dutt Tripathi",
      role: "VP - Human Resources",
      icon: "users",
      children: [
        { name: "Recruitment", role: "Talent Acquisition", icon: "users" },
        { name: "Training & Development", role: "L&D Team", icon: "users" },
      ],
    },
    {
      name: "Debashish Bhattacharjee",
      role: "VP - Technology & New Materials",
      icon: "users",
      children: [
        { name: "R&D Lab", role: "Research Division", icon: "users" },
        { name: "Innovation Cell", role: "New Products", icon: "users" },
      ],
    },
  ],
};

function IconComp({ type }: { type: "user" | "users" | "building" }) {
  if (type === "building") return <Building2 size={16} />;
  if (type === "users") return <Users size={16} />;
  return <User size={16} />;
}

function OrgNodeItem({ node, level = 0 }: { node: OrgNode; level?: number }) {
  const [expanded, setExpanded] = useState(level < 1);
  const hasChildren = node.children && node.children.length > 0;

  return (
    <div style={{ marginLeft: level > 0 ? 16 : 0 }}>
      <button
        onClick={() => hasChildren && setExpanded(!expanded)}
        className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all mb-1.5 ${
          level === 0
            ? "bg-[#1a237e] text-white shadow-md"
            : "bg-white border border-gray-100 shadow-sm hover:shadow-md"
        }`}
      >
        <div
          className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${
            level === 0 ? "bg-white/20" : "bg-[#e8eaf6]"
          }`}
        >
          <IconComp type={node.icon} />
        </div>
        <div className="flex-1 text-left min-w-0">
          <p className={`text-sm font-semibold truncate ${level === 0 ? "text-white" : "text-gray-900"}`}>
            {node.name}
          </p>
          <p className={`text-xs truncate ${level === 0 ? "text-white/70" : "text-gray-500"}`}>
            {node.role}
          </p>
        </div>
        {hasChildren && (
          <ChevronRight
            size={16}
            className={`flex-shrink-0 transition-transform ${expanded ? "rotate-90" : ""} ${
              level === 0 ? "text-white/70" : "text-gray-400"
            }`}
          />
        )}
      </button>

      {expanded && hasChildren && (
        <div className="relative">
          <div
            className="absolute left-[18px] top-0 bottom-0 w-[2px] bg-[#e8eaf6]"
            style={{ marginLeft: level > 0 ? 0 : 0 }}
          />
          {node.children!.map((child, i) => (
            <OrgNodeItem key={i} node={child} level={level + 1} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function HierarchyPage() {
  return (
    <div className="page-enter">
      <PageHeader title="Hierarchy System" subtitle="Organization structure" />

      <div className="px-5 mt-5 pb-4">
        <div className="mb-4 p-3 bg-[#e8eaf6] rounded-xl">
          <p className="text-xs text-[#1a237e] font-medium">
            Tap on any node to expand/collapse the team structure
          </p>
        </div>
        <OrgNodeItem node={orgData} />
      </div>
    </div>
  );
}
