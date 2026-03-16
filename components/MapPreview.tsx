"use client";

import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x.src,
  iconUrl: markerIcon.src,
  shadowUrl: markerShadow.src,
});

export function MapPreview() {
  return (
    <section className="container-mobile py-6 sm:py-10">
      <h2 className="text-xl font-bold text-emerald-700">Contoh Titik Laporan</h2>
      <div className="mt-4 overflow-hidden rounded-2xl border border-emerald-100 bg-white p-2 shadow-sm">
        <div className="h-56 w-full overflow-hidden rounded-xl sm:h-72">
          <MapContainer center={[-6.2, 106.816666]} zoom={12} className="h-full w-full">
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <Marker position={[-6.2, 106.816666]}>
              <Popup>Tumpukan Sampah di Pinggir Jalan</Popup>
            </Marker>
          </MapContainer>
        </div>
      </div>
    </section>
  );
}
