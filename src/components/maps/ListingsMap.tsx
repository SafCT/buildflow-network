"use client";

import { useEffect, useRef } from "react";
import type { Listing } from "@/types";

const DEFAULT_CENTER = { lng: 18.4241, lat: -33.9249 };

export default function ListingsMap({ listings }: { listings: Listing[] }) {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<any>(null);

  useEffect(() => {
    if (!mapContainer.current || map.current) return;
    import("mapbox-gl").then((mapboxgl) => {
      mapboxgl.default.accessToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN!;
      map.current = new mapboxgl.default.Map({
        container: mapContainer.current!,
        style: "mapbox://styles/mapbox/dark-v11",
        center: [DEFAULT_CENTER.lng, DEFAULT_CENTER.lat],
        zoom: 11,
      });
      map.current.on("load", () => {
        listings.forEach((l) => {
          if (!l.lat || !l.lng) return;
          const color = l.listing_type === "supply" ? "#0D9488" : l.listing_type === "demand" ? "#F97316" : "#8B5CF6";
          const el = document.createElement("div");
          el.style.cssText = `width:32px;height:32px;border-radius:50%;background:${color};border:3px solid white;cursor:pointer`;
          new mapboxgl.default.Marker({ element: el }).setLngLat([l.lng, l.lat]).addTo(map.current);
        });
      });
    });
    return () => { if (map.current) { map.current.remove(); map.current = null; } };
  }, [listings]);

  return (
    <div className="relative w-full h-full rounded-2xl overflow-hidden">
      <div ref={mapContainer} className="w5full h-full" />
      <div className="absolute bottom-4 left-4 bg-navy/90 text-white text-xs rounded-xl p-3 space-y-1.5">
        <div className="flex items-center gap-2"><div className="w4 h-3 rounded-full bg-teal-500"/><span>Supply</span></div>
        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-orange-500"/><span>Demand</span></div>
      </div>
    </div>
  );
}
