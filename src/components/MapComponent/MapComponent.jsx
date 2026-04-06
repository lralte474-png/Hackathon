import { useEffect, useRef, useState } from 'react'
import L from 'leaflet'
import './MapComponent.css'

// Import Leaflet CSS
import 'leaflet/dist/leaflet.css'

// Fix Leaflet marker icons
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png'
})

// Travel destinations
const PLACES = [
  {
    id: 1,
    name: 'Paris, France',
    lat: 48.8566,
    lng: 2.3522,
    description: 'The City of Light - Experience iconic landmarks, world-class museums, and exquisite cuisine.',
    trafficLevel: 'Heavy',
    density: 'Very High'
  },
  {
    id: 2,
    name: 'Tokyo, Japan',
    lat: 35.6762,
    lng: 139.6503,
    description: 'Modern meets traditional - Neon-lit streets, ancient temples, and cutting-edge technology.',
    trafficLevel: 'Extreme',
    density: 'Extreme'
  },
  {
    id: 3,
    name: 'New York City, USA',
    lat: 40.7128,
    lng: -74.0060,
    description: 'The city that never sleeps - Broadway, Central Park, and iconic skyscrapers.',
    trafficLevel: 'Heavy',
    density: 'Very High'
  },
  {
    id: 4,
    name: 'Bangkok, Thailand',
    lat: 13.7563,
    lng: 100.5018,
    description: 'Vibrant street life - Ancient temples, bustling night markets, and delicious street food.',
    trafficLevel: 'Extreme',
    density: 'Very High'
  },
  {
    id: 5,
    name: 'Mumbai, India',
    lat: 19.0760,
    lng: 72.8777,
    description: 'Bollywood hub - Colonial architecture, stunning coastline, and vibrant energy.',
    trafficLevel: 'Extreme',
    density: 'Extreme'
  },
  {
    id: 6,
    name: 'London, UK',
    lat: 51.5074,
    lng: -0.1278,
    description: 'Royal heritage - Big Ben, Tower Bridge, and world-renowned museums.',
    trafficLevel: 'Heavy',
    density: 'Very High'
  },
  {
    id: 7,
    name: 'Rome, Italy',
    lat: 41.9028,
    lng: 12.4964,
    description: 'The Eternal City - Ancient history, Renaissance art, and Italian cuisine.',
    trafficLevel: 'Heavy',
    density: 'High'
  },
  {
    id: 8,
    name: 'Singapore',
    lat: 1.3521,
    lng: 103.8198,
    description: 'Garden City - Modern architecture, diverse culture, and efficient transport.',
    trafficLevel: 'Moderate',
    density: 'Very High'
  },
  {
    id: 9,
    name: 'Dubai, UAE',
    lat: 25.2048,
    lng: 55.2708,
    description: 'Desert metropolis - Ultra-modern skyscrapers and luxury shopping.',
    trafficLevel: 'Heavy',
    density: 'High'
  },
  {
    id: 10,
    name: 'Amsterdam, Netherlands',
    lat: 52.3676,
    lng: 4.9041,
    description: 'Canal city - Picturesque waterways, Dutch architecture, and cycling culture.',
    trafficLevel: 'Moderate',
    density: 'High'
  },
   {
    id: 11,
    name: 'Aizawl, India',
    lat: 23.7256,
    lng: 92.7202,
    description: 'City of Church - Scenic hills, rich culture, and vibrant Festivals',
    trafficLevel: 'Heavy',
    density: 'High'
  },
]

// Generate heatmap data based on traffic levels
const generateHeatmapData = () => {
  const heatData = []
  const densityMap = {
    'Extreme': 1.0,
    'Very High': 0.8,
    'High': 0.6,
    'Moderate': 0.4,
    'Low': 0.2
  }

  PLACES.forEach(place => {
    const intensity = densityMap[place.density] || 0.5
    // Add primary point
    heatData.push([place.lat, place.lng, intensity])
    
    // Add surrounding points for gradient effect
    const spread = 0.3
    for (let i = 0; i < 8; i++) {
      const angle = (Math.PI * 2 * i) / 8
      const distance = spread * (0.5 + Math.random() * 0.5)
      heatData.push([
        place.lat + Math.cos(angle) * distance,
        place.lng + Math.sin(angle) * distance,
        intensity * (0.7 + Math.random() * 0.3)
      ])
    }
  })

  return heatData
}

export default function MapComponent({ showHeatmap, onPlaceSelect }) {
  const mapContainer = useRef(null)
  const map = useRef(null)
  const markersGroup = useRef(null)
  const heatmapLayer = useRef(null)

  useEffect(() => {
    if (map.current) return

    // Initialize map
    map.current = L.map(mapContainer.current).setView([20, 0], 3)

    // Add tile layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
      maxZoom: 19
    }).addTo(map.current)

    // Create markers group
    markersGroup.current = L.layerGroup().addTo(map.current)

    // Add markers for places
    PLACES.forEach(place => {
      const marker = L.marker([place.lat, place.lng], {
        title: place.name,
        riseOnHover: true
      })

      const popupContent = `
        <div style="font-weight: bold; margin-bottom: 5px;">${place.name}</div>
        <div style="font-size: 12px; margin-bottom: 5px;">${place.description}</div>
        <div style="font-size: 11px; color: #666;">
          <div>🚗 Traffic: ${place.trafficLevel}</div>
          <div>👥 Density: ${place.density}</div>
        </div>
      `

      marker.bindPopup(popupContent)
      marker.on('click', () => {
        onPlaceSelect(place)
      })

      marker.addTo(markersGroup.current)
    })
  }, [onPlaceSelect])

  // Handle heatmap toggle
  useEffect(() => {
    if (!map.current) return

    if (showHeatmap) {
      // Load heatmap library if not already loaded
      if (!window.h337 && !heatmapLayer.current) {
        const script = document.createElement('script')
        script.src = 'https://cdnjs.cloudflare.com/ajax/libs/heatmap.js/2.0.5/heatmap.min.js'
        script.onload = () => {
          createHeatmapLayer()
        }
        document.head.appendChild(script)
      } else if (heatmapLayer.current) {
        heatmapLayer.current.addTo(map.current)
      } else {
        createHeatmapLayer()
      }
    } else {
      if (heatmapLayer.current) {
        map.current.removeLayer(heatmapLayer.current)
      }
    }
  }, [showHeatmap])

  const createHeatmapLayer = () => {
    if (!window.h337) return

    const heatmapData = generateHeatmapData()
    const container = L.DomUtil.create('div', 'heatmap-container')
    container.style.width = '100%'
    container.style.height = '100%'

    // Create simple heatmap visualization using circles
    if (heatmapLayer.current) {
      map.current.removeLayer(heatmapLayer.current)
    }

    const heatGroup = L.layerGroup()
    
    PLACES.forEach(place => {
      const intensity = place.density === 'Extreme' ? 0.9 : 
                       place.density === 'Very High' ? 0.7 :
                       place.density === 'High' ? 0.5 : 0.3

      // Add circle to represent heatmap
      L.circleMarker([place.lat, place.lng], {
        radius: intensity * 25 + 10,
        fillColor: intensity > 0.8 ? '#ff1744' : 
                   intensity > 0.6 ? '#ff5252' :
                   intensity > 0.4 ? '#ff9100' : '#ffc400',
        color: 'transparent',
        weight: 0,
        opacity: 0,
        fillOpacity: 0.4
      }).addTo(heatGroup)
    })

    heatmapLayer.current = heatGroup
    heatGroup.addTo(map.current)
  }

  return <div ref={mapContainer} className="map-container" />
}
