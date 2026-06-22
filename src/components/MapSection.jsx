"use client";

import dynamic from "next/dynamic";

// Leaflet touches `window` at module-load time, which breaks server-side
// prerendering. Load the actual map only in the browser (ssr: false).
const LeafletMap = dynamic(() => import("./LeafletMap"), {
  ssr: false,
  loading: () => (
    <section
      className="w-full bg-gray-100"
      style={{ height: "65vh", zIndex: 40 }}
    />
  ),
});

export default function MapSection() {
  return <LeafletMap />;
}
