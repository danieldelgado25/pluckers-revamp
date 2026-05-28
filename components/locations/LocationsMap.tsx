'use client'

import { useEffect } from 'react'
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import type { Location } from '@/lib/types'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'

// Fix default marker icons broken by webpack
const markerIcon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
})

const activeIcon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [31, 51],
  iconAnchor: [15, 51],
  popupAnchor: [1, -42],
  shadowSize: [51, 51],
  className: 'active-marker',
})

function FlyTo({ location }: { location: Location | null }) {
  const map = useMap()
  useEffect(() => {
    if (location) {
      map.flyTo([location.lat, location.lng], 14, { duration: 0.8 })
    }
  }, [location, map])
  return null
}

interface LocationsMapProps {
  locations: Location[]
  activeLocation: Location | null
  onSelect: (location: Location) => void
}

export default function LocationsMap({ locations, activeLocation, onSelect }: LocationsMapProps) {
  return (
    <MapContainer
      center={[30.5, -97.8]}
      zoom={6}
      className="h-full w-full rounded-xl"
      scrollWheelZoom={false}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <FlyTo location={activeLocation} />
      {locations.map((loc) => (
        <Marker
          key={loc.id}
          position={[loc.lat, loc.lng]}
          icon={activeLocation?.id === loc.id ? activeIcon : markerIcon}
          eventHandlers={{ click: () => onSelect(loc) }}
        >
          <Popup>
            <strong className="text-sm">{loc.name}</strong>
            <br />
            <span className="text-xs text-gray-600">
              {loc.address}, {loc.city}
            </span>
            {loc.phone && (
              <>
                <br />
                <a href={`tel:${loc.phone.replace(/\D/g, '')}`} className="text-xs text-blue-600">
                  {loc.phone}
                </a>
              </>
            )}
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  )
}
