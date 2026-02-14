"use client";

import PageHeader from "@/components/PageHeader";
import {
  Download,
  CheckCircle,
  Calendar,
  MapPin,
  FileText,
  Shield,
  Gauge,
  ThermometerSun,
  User,
  Building,
  Clock,
} from "lucide-react";

const reportDetails = {
  id: "NV-2026-001",
  title: "Nitrogen Vessel Test Report",
  status: "done",
  category: "Pressure Vessel",
  location: "Khondbond Iron Mine",
  lastTestDate: "15 November 2025",
  dueDate: "15 May 2026",
  nextTestDate: "15 May 2026",
  certNumber: "CERT/PV/2025/KIM-0472",
  inspector: "Mr. Rajesh Kumar Patel",
  inspectorDesignation: "Chief Inspector - Pressure Vessels",
  inspectionAuthority: "Directorate of Steam Boilers, Odisha",
  vesselId: "NV-KIM-003",
  vesselMake: "Linde Engineering India Pvt Ltd",
  vesselCapacity: "5000 Litres",
  workingPressure: "16 bar",
  testPressure: "24 bar (1.5x Working Pressure)",
  temperature: "Operating: -196°C to +50°C",
  material: "SA-240 Grade 304 Stainless Steel",
  yearOfManufacture: "2018",
  serialNumber: "LINDE-NV-2018-03472",
};

const testHistory = [
  { date: "15 Nov 2025", result: "Passed", inspector: "R.K. Patel", type: "Hydraulic Test" },
  { date: "12 May 2025", result: "Passed", inspector: "R.K. Patel", type: "Safety Valve Test" },
  { date: "18 Nov 2024", result: "Passed", inspector: "S. Mohanty", type: "Hydraulic Test" },
  { date: "20 May 2024", result: "Passed", inspector: "S. Mohanty", type: "Safety Valve Test" },
  { date: "15 Nov 2023", result: "Passed", inspector: "R.K. Patel", type: "Full Inspection" },
];

const pdfDocuments = [
  { name: "Test Certificate - Nov 2025", size: "2.4 MB", date: "15 Nov 2025" },
  { name: "Inspection Report - Nov 2025", size: "1.8 MB", date: "15 Nov 2025" },
  { name: "Safety Valve Calibration", size: "890 KB", date: "12 May 2025" },
  { name: "Vessel Registration Certificate", size: "1.2 MB", date: "10 Jan 2018" },
];

export default function NitrogenVesselPage() {
  const handleDownload = (docName: string) => {
    const blob = new Blob(
      [`Tata Steel - Khondbond Iron Mine\n\n${reportDetails.title}\nDocument: ${docName}\n\nReport ID: ${reportDetails.id}\nCertificate: ${reportDetails.certNumber}\nVessel: ${reportDetails.vesselId}\nLocation: ${reportDetails.location}\n\nLast Test: ${reportDetails.lastTestDate}\nNext Due: ${reportDetails.dueDate}\nStatus: ${reportDetails.status.toUpperCase()}\n\nInspector: ${reportDetails.inspector}\nAuthority: ${reportDetails.inspectionAuthority}\n\nVessel Specifications:\n- Make: ${reportDetails.vesselMake}\n- Capacity: ${reportDetails.vesselCapacity}\n- Working Pressure: ${reportDetails.workingPressure}\n- Test Pressure: ${reportDetails.testPressure}\n- Material: ${reportDetails.material}\n\nThis is a generated document for demonstration purposes.`],
      { type: "application/pdf" }
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${docName.replace(/\s+/g, "_")}.pdf`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="page-enter">
      <PageHeader
        title="Nitrogen Vessel"
        subtitle="Test Report & Compliance"
        backHref="/test-reports"
      />

      {/* Status Card */}
      <div className="px-5 mt-5">
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono text-gray-400">{reportDetails.id}</span>
              <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full tag-done">
                <CheckCircle size={10} />
                Done
              </span>
            </div>
            <span className="text-[10px] text-purple-600 bg-purple-50 px-2 py-0.5 rounded-full font-medium">
              {reportDetails.category}
            </span>
          </div>
          <h2 className="text-base font-bold text-gray-900">{reportDetails.title}</h2>
          <div className="flex items-center gap-1 mt-1">
            <MapPin size={12} className="text-gray-400" />
            <p className="text-xs text-gray-500">{reportDetails.location}</p>
          </div>

          <div className="grid grid-cols-2 gap-3 mt-4 pt-3 border-t border-gray-100">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center">
                <Calendar size={14} className="text-green-600" />
              </div>
              <div>
                <p className="text-[10px] text-gray-400">Last Test Date</p>
                <p className="text-xs font-bold text-gray-900">{reportDetails.lastTestDate}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-amber-50 flex items-center justify-center">
                <Clock size={14} className="text-amber-600" />
              </div>
              <div>
                <p className="text-[10px] text-gray-400">Due Date</p>
                <p className="text-xs font-bold text-gray-900">{reportDetails.dueDate}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Certificate Info */}
      <div className="px-5 mt-4">
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <h3 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
            <Shield size={16} className="text-[#7c3aed]" />
            Certificate Details
          </h3>
          <div className="space-y-2.5">
            <div className="flex justify-between">
              <span className="text-xs text-gray-500">Certificate No.</span>
              <span className="text-xs font-semibold text-gray-900">{reportDetails.certNumber}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-xs text-gray-500">Inspector</span>
              <span className="text-xs font-semibold text-gray-900">{reportDetails.inspector}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-xs text-gray-500">Authority</span>
              <span className="text-xs font-semibold text-gray-900 text-right max-w-[55%]">{reportDetails.inspectionAuthority}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Vessel Specifications */}
      <div className="px-5 mt-4">
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <h3 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
            <Gauge size={16} className="text-[#7c3aed]" />
            Vessel Specifications
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: "Vessel ID", value: reportDetails.vesselId, icon: Building },
              { label: "Manufacturer", value: reportDetails.vesselMake, icon: Building },
              { label: "Capacity", value: reportDetails.vesselCapacity, icon: Gauge },
              { label: "Working Pressure", value: reportDetails.workingPressure, icon: Gauge },
              { label: "Test Pressure", value: reportDetails.testPressure, icon: Gauge },
              { label: "Temperature", value: reportDetails.temperature, icon: ThermometerSun },
              { label: "Material", value: reportDetails.material, icon: Shield },
              { label: "Year of Mfg.", value: reportDetails.yearOfManufacture, icon: Calendar },
            ].map((spec) => (
              <div key={spec.label} className="bg-gray-50 rounded-xl p-2.5">
                <div className="flex items-center gap-1 mb-1">
                  <spec.icon size={10} className="text-gray-400" />
                  <p className="text-[10px] text-gray-400">{spec.label}</p>
                </div>
                <p className="text-[11px] font-semibold text-gray-800 leading-tight">{spec.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Test History */}
      <div className="px-5 mt-4">
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <h3 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
            <FileText size={16} className="text-[#7c3aed]" />
            Test History
          </h3>
          <div className="space-y-2">
            {testHistory.map((test, i) => (
              <div key={i} className="flex items-center gap-3 py-2 border-b border-gray-50 last:border-0">
                <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center flex-shrink-0">
                  <CheckCircle size={14} className="text-green-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-gray-900">{test.type}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-[10px] text-gray-400">{test.date}</span>
                    <span className="text-[10px] text-gray-400">•</span>
                    <span className="text-[10px] text-gray-400 flex items-center gap-0.5">
                      <User size={8} /> {test.inspector}
                    </span>
                  </div>
                </div>
                <span className="text-[10px] font-semibold text-green-600 bg-green-50 px-2 py-0.5 rounded-full">
                  {test.result}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Downloadable PDFs */}
      <div className="px-5 mt-4 pb-4">
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <h3 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
            <Download size={16} className="text-[#7c3aed]" />
            Documents & Downloads
          </h3>
          <div className="space-y-2">
            {pdfDocuments.map((doc, i) => (
              <div
                key={i}
                className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl"
              >
                <div className="w-9 h-9 rounded-lg bg-red-50 flex items-center justify-center flex-shrink-0">
                  <FileText size={16} className="text-red-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-gray-900 truncate">{doc.name}</p>
                  <p className="text-[10px] text-gray-400">{doc.size} • {doc.date}</p>
                </div>
                <button
                  onClick={() => handleDownload(doc.name)}
                  className="p-2 rounded-xl bg-[#7c3aed] hover:bg-[#6d28d9] transition-colors shadow-sm shadow-purple-500/20"
                >
                  <Download size={14} className="text-white" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
