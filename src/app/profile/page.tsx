"use client";

import PageHeader from "@/components/PageHeader";
import { User, Mail, Phone, MapPin, Building2, Shield, Settings, LogOut, ChevronRight } from "lucide-react";

export default function ProfilePage() {
  return (
    <div className="page-enter">
      <PageHeader title="Profile" subtitle="Account settings" />

      <div className="px-5 mt-5 pb-4">
        {/* Profile Card */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 text-center mb-4">
          <div className="w-20 h-20 mx-auto rounded-full bg-[#1a237e] flex items-center justify-center mb-3">
            <span className="text-white text-2xl font-bold">TS</span>
          </div>
          <h2 className="text-lg font-bold text-gray-900">Tata Steel Admin</h2>
          <p className="text-sm text-gray-500">Project Manager</p>
          <div className="flex items-center justify-center gap-1 mt-1">
            <Shield size={12} className="text-[#1a237e]" />
            <span className="text-xs text-[#1a237e] font-medium">Admin Access</span>
          </div>
        </div>

        {/* Info */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 space-y-3 mb-4">
          {[
            { icon: Mail, label: "Email", value: "admin@tatasteel.com" },
            { icon: Phone, label: "Phone", value: "+91 98765 43210" },
            { icon: MapPin, label: "Location", value: "Jamshedpur, Jharkhand" },
            { icon: Building2, label: "Department", value: "Steel Division - Projects" },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#e8eaf6] flex items-center justify-center flex-shrink-0">
                <item.icon size={16} className="text-[#1a237e]" />
              </div>
              <div className="flex-1">
                <p className="text-[10px] text-gray-400">{item.label}</p>
                <p className="text-sm font-medium text-gray-900">{item.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Menu */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          {[
            { icon: Settings, label: "Settings", color: "#1a237e" },
            { icon: Shield, label: "Privacy & Security", color: "#2e7d32" },
            { icon: LogOut, label: "Logout", color: "#c62828" },
          ].map((item, i) => (
            <button
              key={i}
              className="w-full flex items-center gap-3 p-4 hover:bg-gray-50 transition-colors border-b border-gray-50 last:border-0"
            >
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: item.color + "15" }}
              >
                <item.icon size={16} style={{ color: item.color }} />
              </div>
              <span className="flex-1 text-left text-sm font-medium text-gray-900">{item.label}</span>
              <ChevronRight size={16} className="text-gray-400" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
