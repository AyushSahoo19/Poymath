"use client";

import PageHeader from "@/components/PageHeader";
import {
  Download,
  Clock,
  Calendar,
  MapPin,
  FileText,
  Shield,
  Gauge,
  Weight,
  User,
  Building,
  AlertTriangle,
  CheckCircle,
} from "lucide-react";

const reportDetails = {
  id: "GC-2026-001",
  title: "Gantry Crane Test Report",
  status: "due",
  category: "Lifting Equipment",
  location: "Khondbond Iron Mine",
  lastTestDate: "20 August 2025",
  dueDate: "20 February 2026",
  nextTestDate: "20 February 2026",
  certNumber: "CERT/LC/2025/KIM-0891",
  inspector: "Mr. Anil Sharma",
  inspectorDesignation: "Senior Inspector - Lifting Equipment",
  inspectionAuthority: "Directorate of Factories & Boilers, Odisha",
  craneId: "GC-KIM-007",
  craneMake: "Elecon Engineering Co. Ltd",
  craneType: "Double Girder Gantry Crane",
  safeWorkingLoad: "25 Tonnes",
  span: "18 meters",
  liftHeight: "12 meters",
  hoistSpeed: "8 m/min",
  crossTravelSpeed: "20 m/min",
  longTravelSpeed: "30 m/min",
  powerSupply: "415V, 3 Phase, 50 Hz",
  yearOfManufacture: "2019",
  serialNumber: "ELEC-GC-2019-08914",
};

const testHistory = [
  { date: "20 Aug 2025", result: "Passed", inspector: "A. Sharma", type: "Load Test (125%)" },
  { date: "18 Feb 2025", result: "Passed", inspector: "A. Sharma", type: "Annual Inspection" },
  { date: "22 Aug 2024", result: "Passed", inspector: "P. Mishra", type: "Load Test (125%)" },
  { date: "15 Feb 2024", result: "Passed", inspector: "P. Mishra", type: "Wire Rope Inspection" },
  { date: "20 Aug 2023", result: "Passed", inspector: "A. Sharma", type: "Full Inspection" },
];

const pdfDocuments = [
  { name: "Load Test Certificate - Aug 2025", size: "3.1 MB", date: "20 Aug 2025" },
  { name: "Annual Inspection Report - Aug 2025", size: "2.2 MB", date: "20 Aug 2025" },
  { name: "Wire Rope Test Certificate", size: "1.1 MB", date: "18 Feb 2025" },
  { name: "Crane Registration Certificate", size: "980 KB", date: "05 Mar 2019" },
  { name: "Structural Integrity Report", size: "4.5 MB", date: "20 Aug 2025" },
];

export default function GantryCranePage() {
  const handleDownload = (docName: string) => {
    const blob = new Blob(
      [`Tata Steel - Khondbond Iron Mine\n\n${reportDetails.title}\nDocument: ${docName}\n\nReport ID: ${reportDetails.id}\nCertificate: ${reportDetails.certNumber}\nCrane: ${reportDetails.craneId}\nLocation: ${reportDetails.location}\n\nLast Test: ${reportDetails.lastTestDate}\nNext Due: ${reportDetails.dueDate}\nStatus: ${reportDetails.status.toUpperCase()}\n\nInspector: ${reportDetails.inspector}\nAuthority: ${reportDetails.inspectionAuthority}\n\nCrane Specifications:\n- Make: ${reportDetails.craneMake}\n- Type: ${reportDetails.craneType}\n- SWL: ${reportDetails.safeWorkingLoad}\n- Span: ${reportDetails.span}\n- Lift Height: ${reportDetails.liftHeight}\n\nThis is a generated document for demonstration purposes.`],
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
        title="Gantry Crane"
        subtitle="Test Report & Compliance"
        backHref="/test-reports"
      />

      {/* Status Card */}
      <div className="px-5 mt-5">
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono text-gray-400">{reportDetails.id}</span>
              <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full tag-due">
                <Clock size={10} />
                Due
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

          {/* Due warning */}
          <div className="mt-3 p-2.5 bg-amber-50 rounded-xl border border-amber-100 flex items-center gap-2">
            <AlertTriangle size={16} className="text-amber-600 flex-shrink-0" />
            <p className="text-[11px] text-amber-800 font-medium">
              Annual inspection due on {reportDetails.dueDate}. Schedule inspection immediately.
            </p>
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
                <p className="text-xs font-bold text-amber-600">{reportDetails.dueDate}</p>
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

      {/* Crane Specifications */}
      <div className="px-5 mt-4">
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <h3 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
            <Gauge size={16} className="text-[#7c3aed]" />
            Crane Specifications
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: "Crane ID", value: reportDetails.craneId, icon: Building },
              { label: "Manufacturer", value: reportDetails.craneMake, icon: Building },
              { label: "Type", value: reportDetails.craneType, icon: Gauge },
              { label: "Safe Working Load", value: reportDetails.safeWorkingLoad, icon: Weight },
              { label: "Span", value: reportDetails.span, icon: Gauge },
              { label: "Lift Height", value: reportDetails.liftHeight, icon: Gauge },
              { label: "Hoist Speed", value: reportDetails.hoistSpeed, icon: Gauge },
              { label: "Cross Travel", value: reportDetails.crossTravelSpeed, icon: Gauge },
              { label: "Long Travel", value: reportDetails.longTravelSpeed, icon: Gauge },
              { label: "Power Supply", value: reportDetails.powerSupply, icon: Gauge },
              { label: "Material", value: "IS 2062 Grade E250", icon: Shield },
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
