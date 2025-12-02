import { useEffect, useRef, useState } from 'react';
import { FieldFirstCoord, getFieldsWithFirstCoord } from '../lib/utils';

export default function MapView() {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const layersRef = useRef({});
  const markersRef = useRef<any[]>([]);

  useEffect(() => {
    // Load Leaflet CSS
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.css';
    document.head.appendChild(link);

    // Load Leaflet JS
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.js';
    script.async = true;

    script.onload = () => {
      if (mapRef.current && !mapInstanceRef.current) {
        // Initialize map centered on Pakistan with appropriate zoom
        const map = window.L.map(mapRef.current).setView([30.3753, 69.3451], 6);

        // Satellite/Hybrid layer (Esri World Imagery)
        const satelliteLayer = window.L.tileLayer(
          'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
          {
            attribution: '&copy; Esri &copy; Earthstar Geographics',
            maxZoom: 19,
          }
        );

        // Terrain layer (OpenTopoMap)
        const terrainLayer = window.L.tileLayer(
          'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png',
          {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, &copy; <a href="https://opentopomap.org">OpenTopoMap</a>',
            maxZoom: 17,
          }
        );

        // Street layer (OpenStreetMap)
        const streetLayer = window.L.tileLayer(
          'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
          {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
            maxZoom: 19,
          }
        );

        // Labels overlay for satellite view
        const labelsLayer = window.L.tileLayer(
          'https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}',
          {
            attribution: '&copy; Esri',
            maxZoom: 19,
          }
        );

        // Store layers
        layersRef.current = {
          satellite: satelliteLayer,
          terrain: terrainLayer,
          street: streetLayer,
          labels: labelsLayer,
        };

        // Add default satellite view with labels
        satelliteLayer.addTo(map);
        labelsLayer.addTo(map);

        mapInstanceRef.current = map;
      }
    };

    document.body.appendChild(script);

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  const [fieldCoords, setFieldCoords] = useState<FieldFirstCoord[]>([]);

  useEffect(() => {
    getFieldsWithFirstCoord().then(setFieldCoords);
  }, []);

  console.log(fieldCoords);
  
    useEffect(() => {
      if (mapInstanceRef.current && fieldCoords.length > 0) {
        markersRef.current.forEach((m) => m.remove());
        markersRef.current = [];
  
        fieldCoords.forEach((field) => {
          if (field.first_coord) {
            const marker = window.L.marker([field.first_coord.latitude, field.first_coord.longitude])
              .addTo(mapInstanceRef.current)
              .bindPopup(`<b>${field.name}</b><br>User ID: ${field.user_id}<br>Area: ${field.area}`);
            markersRef.current.push(marker);
          }
        });
      }
    }, [fieldCoords]);


  return (
    <div className="flex flex-col h-screen bg-gray-100">
      
      <div ref={mapRef} className="flex-1 w-full"></div>
    </div>
  );
}