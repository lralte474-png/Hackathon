import { useState, useRef, useEffect } from 'react'
import L from 'leaflet'
import { useApp } from '../../../hooks/useApp'
import './StoryForm.css'

import 'leaflet/dist/leaflet.css'

// Fix Leaflet marker icons
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png'
})

export function LocationSelector({ onLocationSelect, selected }) {
  const mapContainer = useRef(null)
  const map = useRef(null)
  const marker = useRef(null)
  const tileLayer = useRef(null)
  const [searchInput, setSearchInput] = useState('')
  const { theme } = useApp()

  useEffect(() => {
    if (mapContainer.current && !map.current) {
      // Initialize map
      map.current = L.map(mapContainer.current).setView([20, 0], 2)

      // Add click handler to map
      map.current.on('click', (e) => {
        const { lat, lng } = e.latlng
        placeMarker(lat, lng)
      })

      // If location is already selected, show it
      if (selected) {
        placeMarker(selected.lat, selected.lng, selected.address)
      }
    }

    return () => {
      // Cleanup on unmount
      if (map.current) {
        map.current.remove()
        map.current = null
      }
    }
  }, []) // Initialize only once

  useEffect(() => {
    // Update tile layer based on theme
    if (map.current) {
      if (tileLayer.current) {
        map.current.removeLayer(tileLayer.current)
      }

      const tileUrl = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
      const attribution = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'

      tileLayer.current = L.tileLayer(tileUrl, {
        attribution,
        maxZoom: 19,
      }).addTo(map.current)
    }
  }, [theme]) // Update tile layer when theme changes


  const placeMarker = (lat, lng, address = null) => {
    if (marker.current) {
      map.current.removeLayer(marker.current)
    }

    marker.current = L.marker([lat, lng]).addTo(map.current)
    map.current.setView([lat, lng], 13)

    onLocationSelect({
      lat,
      lng,
      address: address || `${lat.toFixed(4)}, ${lng.toFixed(4)}`,
    })
  }

  const handleSearch = (e) => {
    e.preventDefault()
    // For now, we'll use a simple geocoding API or just use the input as address
    // In a real app, you'd use a proper geocoding service
    if (searchInput.trim()) {
      // Default to a known location for demo
      const locations = {
        paris: [48.8566, 2.3522],
        tokyo: [35.6762, 139.6503],
        newyork: [40.7128, -74.006],
        london: [51.5074, -0.1278],
        dubai: [25.2048, 55.2708],
        aizawl: [23.7367, 92.7176],
        champhai:[23.4763, 93.3248]
      }

      const key = searchInput.toLowerCase().replace(/\s+/g, '')
      if (locations[key]) {
        const [lat, lng] = locations[key]
        placeMarker(lat, lng, searchInput)
        setSearchInput('')
      } else {
        alert('Location not found in demo. Click on the map to select a location.')
      }
    }
  }

  return (
    <div className="location-selector">
      <div className="location-search">
        <form onSubmit={handleSearch}>
          <input
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Search for a city (e.g., Aizawl, Champhai=))..."
            className="search-input"
          />
          <button type="submit" className="search-button">
            Search
          </button>
        </form>
      </div>

      <div ref={mapContainer} className="location-map"></div>

      <div className="location-info">
        {selected && (
          <div className="selected-location">
            <strong>Selected Location:</strong>
            <p>📍 {selected.address}</p>
            <p className="coords">Coordinates: {selected.lat.toFixed(4)}, {selected.lng.toFixed(4)}</p>
          </div>
        )}
        <p className="location-hint">Click on the map or search for a city to select your story location</p>
      </div>
    </div>
  )
}
