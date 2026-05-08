"use client";

import React, { useEffect, useRef, useState } from 'react';
import { Loader } from '@googlemaps/js-api-loader';

export default function Venues() {
  const mapRef = useRef<HTMLDivElement>(null);
  const [userLocation, setUserLocation] = useState<{lat: number, lng: number} | null>(null);

  useEffect(() => {
    // Get Real GPS Location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        () => {
          // Fallback to Worthing if GPS is denied
          setUserLocation({ lat: 50.81, lng: -0.37 });
        }
      );
    }
  }, []);

  useEffect(() => {
    if (mapRef.current && userLocation) {
      const loader = new Loader({
        apiKey: 'AIzaSyBzuxSdtx4-LHJ7bJE5XuMKKSto1yq5FHE',
        version: 'weekly',
        libraries: ['places']
      });

      loader.load().then(() => {
        const google = window.google;
        const map = new google.maps.Map(mapRef.current!, {
          center: userLocation,
          zoom: 16,
          disableDefaultUI: true,
          styles: [
            { featureType: "poi", elementType: "labels", stylers: [{ visibility: "off" }] }
          ]
        });

        // 1. YOUR POSITION (Blue Dot)
        new google.maps.Marker({
          position: userLocation,
          map,
          icon: {
            path: google.maps.SymbolPath.CIRCLE,
            scale: 7,
            fillColor: "#4285F4",
            fillOpacity: 1,
            strokeWeight: 2,
            strokeColor: "white",
          }
        });

        // 2. THE CORNER BISTRO (Mock Pin)
        const bistroPos = { 
          lat: userLocation.lat + 0.0015, 
          lng: userLocation.lng + 0.0015 
        };

        new google.maps.Marker({
          position: bistroPos,
          map,
          label: {
            text: "£12",
            color: "white",
            fontSize: "10px",
            fontWeight: "900"
          },
          icon: {
            path: "M 0,0 C -2,-20 -10,-22 -10,-30 A 10,10 0 1,1 10,-30 C 10,-22 2,-20 0,0 z",
            fillColor: "#7eb3a3",
            fillOpacity: 1,
            strokeWeight: 1,
            strokeColor: "#5d8a7d",
            labelOrigin: new google.maps.Point(0, -30),
          }
        });
      });
    }
  }, [userLocation]);

  return (
    <div className="h-full w-full p-4">
      <div className="h-[600px] w-full rounded-[2.5rem] overflow-hidden border-2 border-slate-200 bg-slate-100 relative shadow-inner">
        <div ref={mapRef} className="h-full w-full" />
        {!userLocation && (
          <div className="absolute inset-0 flex items-center justify-center bg-white/90 z-10">
              <p className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 animate-pulse">Locating Position...</p>
          </div>
        )}
      </div>
    </div>
  );
}