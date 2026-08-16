"use client";

import dynamic from "next/dynamic";
import type { MapStampItem } from "./VietnamRealMap";

// Dynamic import with SSR disabled since Leaflet requires window/DOM
const DynamicVietnamRealMap = dynamic(() => import("./VietnamRealMap"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full min-h-[500px] w-full flex-col items-center justify-center rounded-[2rem] border border-[#d4a373]/30 bg-[#21140b] p-8 text-center shadow-2xl">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#c86835] text-white animate-spin">
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24">
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      </div>
      <p className="mt-4 font-serif text-lg font-medium text-[#fae6cf]">
        Đang tải bản đồ thực tế Việt Nam...
      </p>
      <p className="font-mono text-xs text-[#a88a72] mt-1">
        Khởi tạo vệ tinh & định vị các con dấu hành trình
      </p>
    </div>
  ),
});

export interface VietnamMapProps {
  stamps: MapStampItem[];
  activeStampId?: string | null;
  onSelectStamp?: (stamp: MapStampItem) => void;
  isAddMode?: boolean;
  onLocationPicked?: (coords: { lat: number; lng: number }) => void;
}

export default function VietnamMap(props: VietnamMapProps) {
  return <DynamicVietnamRealMap {...props} />;
}

export type { MapStampItem };
