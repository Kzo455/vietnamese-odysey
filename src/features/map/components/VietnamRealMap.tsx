"use client";

import { useEffect } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
  useMap,
  useMapEvents,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

export interface MapStampItem {
  id: string;
  number: number;
  name: string;
  region: string;
  lat: number;
  lng: number;
  date: string;
  image?: string;
  note?: string;
  membersCount?: number;
}

export interface VietnamRealMapProps {
  stamps: MapStampItem[];
  activeStampId?: string | null;
  onSelectStamp?: (stamp: MapStampItem) => void;
  isAddMode?: boolean;
  onLocationPicked?: (coords: { lat: number; lng: number }) => void;
}

// Bounding box of entire Vietnam
const VIETNAM_BOUNDS: [[number, number], [number, number]] = [
  [8.4, 102.1], // South-West
  [23.4, 109.5], // North-East
];

// Controller component to initialize bounds & fly to active stamp
function MapController({
  activeStamp,
}: {
  activeStamp?: MapStampItem | null;
  stamps: MapStampItem[];
}) {
  const map = useMap();

  // Fit whole Vietnam on initial mount
  useEffect(() => {
    map.fitBounds(VIETNAM_BOUNDS, {
      padding: [25, 25],
      maxZoom: 6,
    });
  }, [map]);

  // Fly to active stamp only when explicitly selected by user
  useEffect(() => {
    if (activeStamp) {
      map.flyTo([activeStamp.lat, activeStamp.lng], 8.5, {
        duration: 1.0,
      });
    }
  }, [activeStamp, map]);

  return null;
}

// Simple Flat Button to reset view to whole Vietnam overview
function ResetViewButton() {
  const map = useMap();

  const handleReset = (e: React.MouseEvent) => {
    e.stopPropagation();
    map.flyToBounds(VIETNAM_BOUNDS, {
      padding: [25, 25],
      duration: 0.8,
    });
  };

  return (
    <div className="leaflet-top leaflet-right" style={{ pointerEvents: "auto", margin: "12px" }}>
      <button
        onClick={handleReset}
        title="Xem toàn cảnh Việt Nam"
        className="flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white/90 px-2.5 py-1.5 text-[11px] font-medium text-stone-700 shadow-sm backdrop-blur-sm transition-all hover:bg-stone-100 hover:text-stone-900"
      >
        <span>🇻🇳</span>
        <span>Toàn cảnh</span>
      </button>
    </div>
  );
}

// Component to handle map clicks when user wants to drop a new stamp
function MapClickHandler({
  isAddMode,
  onLocationPicked,
}: {
  isAddMode?: boolean;
  onLocationPicked?: (coords: { lat: number; lng: number }) => void;
}) {
  useMapEvents({
    click(e) {
      if (isAddMode && onLocationPicked) {
        onLocationPicked({ lat: e.latlng.lat, lng: e.latlng.lng });
      }
    },
  });

  return null;
}

// Flat, minimal, bright 2D stamp marker
function createStampIcon(number: number, isActive: boolean) {
  const size = isActive ? 32 : 28;
  const bgColor = isActive ? "#ea580c" : "#e67e22";
  const border = isActive ? "2.5px solid #ffffff" : "2px solid #ffffff";
  const shadow = isActive
    ? "0 2px 10px rgba(234, 88, 12, 0.4), 0 0 0 2px #ea580c"
    : "0 2px 6px rgba(0,0,0,0.2)";

  return L.divIcon({
    className: "flat-stamp-marker",
    html: `
      <div style="
        width: ${size}px;
        height: ${size}px;
        border-radius: 50%;
        background-color: ${bgColor};
        border: ${border};
        box-shadow: ${shadow};
        display: flex;
        align-items: center;
        justify-content: center;
        font-family: var(--font-sans), sans-serif;
        font-weight: 700;
        font-size: ${isActive ? "13px" : "12px"};
        color: #ffffff;
        cursor: pointer;
        transition: transform 0.15s ease;
      ">
        ${number}
      </div>
    `,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    popupAnchor: [0, -(size / 2)],
  });
}

export default function VietnamRealMap({
  stamps,
  activeStampId,
  onSelectStamp,
  isAddMode = false,
  onLocationPicked,
}: VietnamRealMapProps) {
  // Sort stamps by number for the chronological connecting route
  const sortedStamps = [...stamps].sort((a, b) => a.number - b.number);
  const routePositions: [number, number][] = sortedStamps.map((s) => [s.lat, s.lng]);

  const activeStamp = stamps.find((s) => s.id === activeStampId);

  return (
    <div className="relative h-full w-full overflow-hidden rounded-2xl border border-stone-300/80 bg-[#f4f1ea] shadow-md">
      <MapContainer
        bounds={VIETNAM_BOUNDS}
        zoom={5}
        minZoom={4}
        maxZoom={18}
        scrollWheelZoom={true}
        className="h-full w-full z-0"
        style={{ background: "#f4f1ea" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://carto.com/">CARTO</a> &copy; <a href="https://www.openstreetmap.org/">OSM</a>'
          url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}.png"
          maxZoom={18}
        />

        <MapController activeStamp={activeStamp} stamps={stamps} />
        <ResetViewButton />
        <MapClickHandler isAddMode={isAddMode} onLocationPicked={onLocationPicked} />

        {/* Clean, Thin, Flat Dashed Route Line (Single line, no 3D glow) */}
        {routePositions.length > 1 && (
          <Polyline
            positions={routePositions}
            pathOptions={{
              color: "#c86835",
              weight: 2,
              opacity: 0.85,
              dashArray: "6, 6",
              lineCap: "round",
              lineJoin: "round",
            }}
          />
        )}

        {/* Flat Travel Stamp Markers */}
        {stamps.map((stamp) => {
          const isActive = stamp.id === activeStampId;
          return (
            <Marker
              key={stamp.id}
              position={[stamp.lat, stamp.lng]}
              icon={createStampIcon(stamp.number, isActive)}
              eventHandlers={{
                click: () => onSelectStamp?.(stamp),
              }}
            >
              <Popup className="flat-travel-popup">
                <div className="p-1 min-w-[200px] text-stone-800">
                  <div className="flex items-center justify-between border-b border-stone-200 pb-1 mb-1.5">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#c86835]">
                      Điểm đến #{stamp.number}
                    </span>
                    <span className="font-mono text-[10px] text-stone-500">{stamp.date}</span>
                  </div>
                  <h4 className="font-serif text-base font-bold text-stone-900 leading-tight">
                    {stamp.name}
                  </h4>
                  <p className="text-xs text-stone-600 mt-0.5">{stamp.region}</p>
                  {stamp.note && (
                    <p className="text-xs italic text-stone-700 mt-1.5 line-clamp-2 bg-stone-50 p-1.5 rounded border border-stone-200">
                      “{stamp.note}”
                    </p>
                  )}
                  <div className="mt-2 flex items-center justify-between pt-1 text-[10px] text-stone-500">
                    <span>{stamp.membersCount ?? 5} thành viên</span>
                    <span className="font-mono font-medium text-stone-700">
                      {stamp.lat.toFixed(2)}°, {stamp.lng.toFixed(2)}°
                    </span>
                  </div>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>

      {/* Add Mode Overlay Hint */}
      {isAddMode && (
        <div className="pointer-events-none absolute top-4 left-4 z-10 flex items-center justify-center">
          <div className="rounded-lg border border-amber-400 bg-stone-900/90 px-3.5 py-1.5 text-xs font-medium text-white shadow-md">
            📍 Bấm vào bản đồ để chọn tọa độ
          </div>
        </div>
      )}
    </div>
  );
}
