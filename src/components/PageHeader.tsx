"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  backHref?: string;
}

export default function PageHeader({ title, subtitle, backHref = "/" }: PageHeaderProps) {
  return (
    <div className="tata-gradient px-5 pt-12 pb-8 rounded-b-[28px]">
      <div className="flex items-center gap-3 mb-3">
        <Link
          href={backHref}
          className="p-2 rounded-full bg-white/15 hover:bg-white/25 transition-colors"
        >
          <ArrowLeft size={20} className="text-white" />
        </Link>
        <div>
          <h1 className="text-xl font-bold text-white">{title}</h1>
          {subtitle && (
            <p className="text-sm text-white/70 mt-0.5">{subtitle}</p>
          )}
        </div>
      </div>
    </div>
  );
}
