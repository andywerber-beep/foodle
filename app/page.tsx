"use client";

import React, { useState, useMemo } from "react";
import { GoogleMap, useLoadScript, Marker, InfoWindow } from "@react-google-maps/api";

// --- FIX: Updated Library list to remove "localContext" per your error log ---
type Library = "places" | "drawing" | "geometry" | "visualization";
const LIBRARIES: Library[] = ["places"];

interface Venue {
  id: string;
  name: string;
  address: string;
  lat: number;
  lng: number;
  category: string;
}

const initialVenues: Venue[] = [
  { 
    id: "1", 
    name: "Big Burger", 
    address: "123 Main St, Worthing", 
    lat: 50.81, 
    lng: -0.37, 
    category: "Burgers" 
  },
  { 
    id: "2", 
    name: "Sandwich Bar", 
    address: "45 High St, Worthing", 
    lat: 50.82, 
    lng: -0.38, 
    category: "Lunch" 
  }
];

export default function EmployeeApp() {
  const { isLoaded, loadError } = useLoadScript({
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "",
    libraries: LIBRARIES,
  });

  const [selectedVenue, setSelectedVenue] = useState<Venue | null>(null);

  const mapContainerStyle = {
    width: "100%",
    height: "100vh",
  };

  const center = useMemo(() => ({ lat: 50.81, lng: -0.37 }), []);

  if (loadError) return <div className="p-10 text-center font-gochi">Error loading maps</div>;
  if (!isLoaded) return <div className="p-10 text-center font-gochi">Loading Foodle Map...</div>;

  return (
    <div className="relative w-full h-screen font-gochi text-[#2d2d2d]">
      
      <GoogleMap
        mapContainerStyle={mapContainerStyle}
        zoom={14}
        center={center}
        options={{
          disableDefaultUI: true,
          clickableIcons: false,
          styles: [
            {
              featureType: "poi",
              elementType: "labels",
              stylers: [{ visibility: "off" }],
            },
          ],
        }}
      >
        {initialVenues.map((venue) => (
          <Marker
            key={venue.id}
            position={{ lat: venue.lat, lng: venue.lng }}
            onClick={() => setSelectedVenue(venue)}
          />
        ))}

        {selectedVenue && (
          <InfoWindow
            position={{ lat: selectedVenue.lat, lng: selectedVenue.lng }}
            onCloseClick={() => setSelectedVenue(null)}
          >
            <div className="p-2 min-w-[160px] bg-white">
              <h3 className="font-bold text-lg text-[#7eb3a3] leading-tight">
                {selectedVenue.name}
              </h3>
              <p className="text-sm text-[#666666] mb-2">{selectedVenue.address}</p>
              <button 
                className="w-full py-2 bg-[#7eb3a3] text-white rounded-xl text-sm font-bold shadow-sm"
                onClick={() => alert(`Opening menu for ${selectedVenue.name}...`)}
              >
                View Menu
              </button>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>

      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-[#eeeeee] px-8 py-5 flex justify-between items-center z-50 shadow-[0_-10px_40px_rgba(0,0,0,0.05)] rounded-t-[40px]">
        <div className="flex flex-col items-center opacity-40 cursor-pointer">
          <span className="text-2xl mb-1">🔍</span>
          <span className="text-[10px] font-bold uppercase tracking-wider">Find</span>
        </div>
        <div className="flex flex-col items-center text-[#7eb3a3] cursor-pointer">
          <span className="text-2xl mb-1">📍</span>
          <span className="text-[10px] font-bold uppercase tracking-wider">Venues</span>
        </div>
        <div className="flex flex-col items-center opacity-40 cursor-pointer">
          <span className="text-2xl mb-1">🏷️</span>
          <span className="text-[10px] font-bold uppercase tracking-wider">Deals</span>
        </div>
        <div className="flex flex-col items-center opacity-40 cursor-pointer">
          <span className="text-2xl mb-1">👤</span>
          <span className="text-[10px] font-bold uppercase tracking-wider">Profile</span>
        </div>
      </nav>
    </div>
  );
}