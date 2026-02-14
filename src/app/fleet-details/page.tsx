"use client";

import PageHeader from "@/components/PageHeader";
import { Truck, Wrench, CheckCircle, AlertCircle, Clock, Fuel } from "lucide-react";

const fleetCategories = [
  { name: "Cranes", count: 12, active: 10, maintenance: 2, icon: "crane" },
  { name: "Excavators", count: 8, active: 7, maintenance: 1, icon: "excavator" },
  { name: "Dump Trucks", count: 15, active: 13, maintenance: 2, icon: "truck" },
  { name: "Bulldozers", count: 5, active: 5, maintenance: 0, icon: "bulldozer" },
  { name: "Loaders", count: 6, active: 4, maintenance: 2, icon: "loader" },
  { name: "Concrete Mixers", count: 4, active: 4, maintenance: 0, icon: "mixer" },
];

const totalEquipment = fleetCategories.reduce((sum, c) => sum + c.count, 0);
const totalActive = fleetCategories.reduce((sum, c) => sum + c.active, 0);
const totalMaintenance = fleetCategories.reduce((sum, c) => sum + c.maintenance, 0);

const recentFleet = [
  {
    id: "CR-012",
    name: "Tower Crane #12",
    type: "Crane",
    status: "active",
    location: "Kalinganagar - Block C",
    lastService: "2026-01-15",
    nextService: "2026-04-15",
    hours: "2,450 hrs",
    fuel: 78,
  },
  {
    id: "DT-007",
    name: "Dump Truck #7",
    type: "Dump Truck",
    status: "maintenance",
    location: "Workshop",
    lastService: "2026-02-10",
    nextService: "2026-02-14",
    hours: "5,120 hrs",
    fuel: 45,
  },
  {
    id: "EX-003",
    name: "Excavator #3",
    type: "Excavator",
    status: "active",
    location: "Jamshedpur - Site D",
    lastService: "2026-01-28",
    nextService: "2026-04-28",
    hours: "3,800 hrs",
    fuel: 92,
  },
  {
    id: "LD-002",
    name: "Wheel Loader #2",
    type: "Loader",
    status: "idle",
    location: "Angul - Yard",
    lastService: "2025-12-20",
    nextService: "2026-03-20",
    hours: "1,600 hrs",
    fuel: 60,
  },
];

export default function FleetDetailsPage() {
  return (
    <div className="page-enter">
      <PageHeader title="Fleet Details" subtitle="Equipment & vehicle management" />

      {/* Summary Cards */}
      <div className="px-5 mt-5">
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white rounded-2xl p-3 shadow-sm border border-gray-100 text-center">
            <div className="w-10 h-10 mx-auto rounded-xl bg-[#e8eaf6] flex items-center justify-center mb-2">
              <Truck size={20} className="text-[#1a237e]" />
            </div>
            <p className="text-xl font-bold text-[#1a237e]">{totalEquipment}</p>
            <p className="text-[10px] text-gray-500 mt-0.5">Total Fleet</p>
          </div>
          <div className="bg-white rounded-2xl p-3 shadow-sm border border-gray-100 text-center">
            <div className="w-10 h-10 mx-auto rounded-xl bg-green-50 flex items-center justify-center mb-2">
              <CheckCircle size={20} className="text-green-600" />
            </div>
            <p className="text-xl font-bold text-green-600">{totalActive}</p>
            <p className="text-[10px] text-gray-500 mt-0.5">Active</p>
          </div>
          <div className="bg-white rounded-2xl p-3 shadow-sm border border-gray-100 text-center">
            <div className="w-10 h-10 mx-auto rounded-xl bg-amber-50 flex items-center justify-center mb-2">
              <Wrench size={20} className="text-amber-600" />
            </div>
            <p className="text-xl font-bold text-amber-600">{totalMaintenance}</p>
            <p className="text-[10px] text-gray-500 mt-0.5">Maintenance</p>
          </div>
        </div>
      </div>

      {/* Equipment Categories */}
      <div className="px-5 mt-5">
        <h3 className="text-sm font-bold text-gray-900 mb-3">Equipment Categories</h3>
        <div className="grid grid-cols-2 gap-3">
          {fleetCategories.map((cat) => (
            <div
              key={cat.name}
              className="bg-white rounded-2xl p-3 shadow-sm border border-gray-100"
            >
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-xs font-semibold text-gray-900">{cat.name}</h4>
                <span className="text-lg font-bold text-[#1a237e]">{cat.count}</span>
              </div>
              <div className="flex gap-2">
                <span className="text-[10px] text-green-600 bg-green-50 px-1.5 py-0.5 rounded-full font-medium">
                  {cat.active} Active
                </span>
                {cat.maintenance > 0 && (
                  <span className="text-[10px] text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded-full font-medium">
                    {cat.maintenance} Service
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Equipment Details */}
      <div className="px-5 mt-5 pb-4">
        <h3 className="text-sm font-bold text-gray-900 mb-3">Equipment Status</h3>
        <div className="space-y-3">
          {recentFleet.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100"
            >
              <div className="flex items-start justify-between mb-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono text-gray-400">{item.id}</span>
                    {item.status === "active" ? (
                      <span className="flex items-center gap-0.5 text-[10px] text-green-600 bg-green-50 px-1.5 py-0.5 rounded-full font-medium">
                        <CheckCircle size={10} /> Active
                      </span>
                    ) : item.status === "maintenance" ? (
                      <span className="flex items-center gap-0.5 text-[10px] text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded-full font-medium">
                        <Wrench size={10} /> Service
                      </span>
                    ) : (
                      <span className="flex items-center gap-0.5 text-[10px] text-gray-500 bg-gray-100 px-1.5 py-0.5 rounded-full font-medium">
                        <Clock size={10} /> Idle
                      </span>
                    )}
                  </div>
                  <h4 className="text-sm font-semibold text-gray-900 mt-1">{item.name}</h4>
                  <p className="text-xs text-gray-500">{item.location}</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-3 border-t border-gray-100">
                <div>
                  <p className="text-[10px] text-gray-400">Hours</p>
                  <p className="text-xs font-bold text-gray-900">{item.hours}</p>
                </div>
                <div>
                  <p className="text-[10px] text-gray-400">Next Service</p>
                  <p className="text-xs font-bold text-gray-900">{item.nextService}</p>
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    <Fuel size={10} className="text-gray-400" />
                    <p className="text-[10px] text-gray-400">Fuel</p>
                  </div>
                  <div className="flex items-center gap-1 mt-0.5">
                    <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${item.fuel}%`,
                          backgroundColor: item.fuel > 60 ? "#2e7d32" : item.fuel > 30 ? "#ff6f00" : "#c62828",
                        }}
                      />
                    </div>
                    <span className="text-[10px] font-bold text-gray-700">{item.fuel}%</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
