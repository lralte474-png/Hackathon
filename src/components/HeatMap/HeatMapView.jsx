import { useEffect, useRef, useState } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import './HeatMapView.css'

// Population density data for world cities
const POPULATION_DATA = [
  // Asia - high density
  { name: 'Tokyo, Japan', lat: 35.6762, lng: 139.6503, population: 37400000, density: 'Extreme' },
  { name: 'Delhi, India', lat: 28.6139, lng: 77.2090, population: 32900000, density: 'Extreme' },
  { name: 'Shanghai, China', lat: 31.2304, lng: 121.4737, population: 28500000, density: 'Extreme' },
  { name: 'Dhaka, Bangladesh', lat: 23.8103, lng: 90.4125, population: 22400000, density: 'Extreme' },
  { name: 'Beijing, China', lat: 39.9042, lng: 116.4074, population: 21900000, density: 'Extreme' },
  { name: 'Mumbai, India', lat: 19.0760, lng: 72.8777, population: 20700000, density: 'Extreme' },
  { name: 'Osaka, Japan', lat: 34.6937, lng: 135.5023, population: 19100000, density: 'Very High' },
  { name: 'Chongqing, China', lat: 29.5630, lng: 106.5516, population: 16900000, density: 'Very High' },
  { name: 'Karachi, Pakistan', lat: 24.8608, lng: 67.0104, population: 16100000, density: 'Extreme' },
  { name: 'Kinshasa, DRC', lat: -4.4419, lng: 15.2663, population: 15700000, density: 'Extreme' },
  { name: 'Lagos, Nigeria', lat: 6.5244, lng: 3.3792, population: 15400000, density: 'Extreme' },
  { name: 'Istanbul, Turkey', lat: 41.0082, lng: 28.9784, population: 15200000, density: 'Very High' },
  { name: 'Bangkok, Thailand', lat: 13.7563, lng: 100.5018, population: 10700000, density: 'Very High' },
  { name: 'Singapore', lat: 1.3521, lng: 103.8198, population: 5900000, density: 'Very High' },
  { name: 'Seoul, South Korea', lat: 37.5665, lng: 126.9780, population: 9700000, density: 'Very High' },
  { name: 'Manila, Philippines', lat: 14.5995, lng: 120.9842, population: 14400000, density: 'Extreme' },
  { name: 'Kolkata, India', lat: 22.5726, lng: 88.3639, population: 15100000, density: 'Extreme' },
  { name: 'Bangalore, India', lat: 12.9716, lng: 77.5946, population: 12700000, density: 'Very High' },
  { name: 'Lahore, Pakistan', lat: 31.5804, lng: 74.3587, population: 13100000, density: 'Extreme' },
  { name: 'Aizawl, India', lat: 23.7256, lng: 92.7202, population: 400000, density: 'Moderate' },

  // Americas
  { name: 'São Paulo, Brazil', lat: -23.5505, lng: -46.6333, population: 22400000, density: 'Extreme' },
  { name: 'Mexico City, Mexico', lat: 19.4326, lng: -99.1332, population: 21700000, density: 'Extreme' },
  { name: 'New York, USA', lat: 40.7128, lng: -74.0060, population: 19200000, density: 'Very High' },
  { name: 'Buenos Aires, Argentina', lat: -34.6037, lng: -58.3816, population: 15100000, density: 'Very High' },
  { name: 'Rio de Janeiro, Brazil', lat: -22.9068, lng: -43.1729, population: 13700000, density: 'Very High' },
  { name: 'Los Angeles, USA', lat: 34.0522, lng: -118.2437, population: 13200000, density: 'High' },
  { name: 'Lima, Peru', lat: -12.0464, lng: -77.0428, population: 10900000, density: 'High' },
  { name: 'Chicago, USA', lat: 41.8781, lng: -87.6298, population: 9600000, density: 'High' },
  { name: 'Bogotá, Colombia', lat: 4.7110, lng: -74.0721, population: 10700000, density: 'High' },
  { name: 'Toronto, Canada', lat: 43.6532, lng: -79.3832, population: 6200000, density: 'Moderate' },

  // Europe
  { name: 'Moscow, Russia', lat: 55.7558, lng: 37.6176, population: 12600000, density: 'Very High' },
  { name: 'London, UK', lat: 51.5074, lng: -0.1278, population: 9300000, density: 'Very High' },
  { name: 'Paris, France', lat: 48.8566, lng: 2.3522, population: 11000000, density: 'Very High' },
  { name: 'Madrid, Spain', lat: 40.4168, lng: -3.7038, population: 6600000, density: 'High' },
  { name: 'Barcelona, Spain', lat: 41.3851, lng: 2.1734, population: 5600000, density: 'High' },
  { name: 'Berlin, Germany', lat: 52.5200, lng: 13.4050, population: 3700000, density: 'Moderate' },
  { name: 'Rome, Italy', lat: 41.9028, lng: 12.4964, population: 4300000, density: 'Moderate' },
  { name: 'Amsterdam, Netherlands', lat: 52.3676, lng: 4.9041, population: 1100000, density: 'Moderate' },

  // Middle East / Africa
  { name: 'Cairo, Egypt', lat: 30.0444, lng: 31.2357, population: 21300000, density: 'Extreme' },
  { name: 'Dubai, UAE', lat: 25.2048, lng: 55.2708, population: 3500000, density: 'High' },
  { name: 'Nairobi, Kenya', lat: -1.2921, lng: 36.8219, population: 4700000, density: 'High' },
  { name: 'Johannesburg, SA', lat: -26.2041, lng: 28.0473, population: 5600000, density: 'High' },

  // Australia
  { name: 'Sydney, Australia', lat: -33.8688, lng: 151.2093, population: 5300000, density: 'Moderate' },
  { name: 'Melbourne, Australia', lat: -37.8136, lng: 144.9631, population: 5000000, density: 'Moderate' },
]

const DENSITY_CONFIG = {
  'Extreme':   { intensity: 1.0, radius: 55, color: '#ff1744' },
  'Very High': { intensity: 0.78, radius: 45, color: '#ff5722' },
  'High':      { intensity: 0.55, radius: 36, color: '#ff9800' },
  'Moderate':  { intensity: 0.32, radius: 26, color: '#ffc107' },
  'Low':       { intensity: 0.15, radius: 18, color: '#4caf50' },
}

export default function HeatMapView({ onClose }) {
  const mapRef = useRef(null)
  const mapInstance = useRef(null)
  const heatLayerRef = useRef(null)
  const markersLayerRef = useRef(null)
  const [heatmapOn, setHeatmapOn] = useState(true)
  const [markersOn, setMarkersOn] = useState(false)
  const [selectedCity, setSelectedCity] = useState(null)
  const [heatmapLoaded, setHeatmapLoaded] = useState(false)

  // Initialize map
  useEffect(() => {
    if (mapInstance.current) return

    mapInstance.current = L.map(mapRef.current, {
      center: [20, 10],
      zoom: 2,
      zoomControl: true,
    })

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 18,
    }).addTo(mapInstance.current)

    // Markers layer (hidden by default)
    markersLayerRef.current = L.layerGroup().addTo(mapInstance.current)

    POPULATION_DATA.forEach(city => {
      const cfg = DENSITY_CONFIG[city.density] || DENSITY_CONFIG['Moderate']
      const marker = L.circleMarker([city.lat, city.lng], {
        radius: 5,
        fillColor: cfg.color,
        color: '#fff',
        weight: 1,
        opacity: 0.9,
        fillOpacity: 0.85,
      })
      marker.bindTooltip(`<strong>${city.name}</strong><br/>Pop: ${(city.population / 1e6).toFixed(1)}M<br/>Density: ${city.density}`, {
        sticky: true,
        className: 'heatmap-tooltip',
      })
      marker.on('click', () => setSelectedCity(city))
      marker.addTo(markersLayerRef.current)
    })

    // Load leaflet-heat plugin from CDN then build heat layer
    const script = document.createElement('script')
    script.src = 'https://unpkg.com/leaflet.heat@0.2.0/dist/leaflet-heat.js'
    script.onload = () => {
      const heatPoints = POPULATION_DATA.map(city => {
        const intensity = DENSITY_CONFIG[city.density]?.intensity ?? 0.3
        return [city.lat, city.lng, intensity]
      })

      heatLayerRef.current = L.heatLayer(heatPoints, {
        radius: 40,
        blur: 30,
        maxZoom: 6,
        max: 1.0,
        gradient: {
          0.0: '#0a0a2e',
          0.2: '#00bcd4',
          0.4: '#4caf50',
          0.6: '#ffeb3b',
          0.8: '#ff9800',
          1.0: '#f44336',
        },
      }).addTo(mapInstance.current)

      setHeatmapLoaded(true)
    }
    document.head.appendChild(script)

    return () => {
      if (mapInstance.current) {
        mapInstance.current.remove()
        mapInstance.current = null
      }
    }
  }, [])

  // Toggle heatmap layer
  useEffect(() => {
    if (!heatLayerRef.current || !mapInstance.current) return
    if (heatmapOn) {
      heatLayerRef.current.addTo(mapInstance.current)
    } else {
      mapInstance.current.removeLayer(heatLayerRef.current)
    }
  }, [heatmapOn, heatmapLoaded])

  // Toggle markers layer
  useEffect(() => {
    if (!markersLayerRef.current || !mapInstance.current) return
    if (markersOn) {
      markersLayerRef.current.addTo(mapInstance.current)
    } else {
      mapInstance.current.removeLayer(markersLayerRef.current)
    }
  }, [markersOn])

  return (
    <div className="heatmap-view">
      {/* Header */}
      <div className="heatmap-header">
        <div className="heatmap-title-group">
          <span className="heatmap-icon">🌡️</span>
          <div>
            <h2>Population Heat Map</h2>
            <p>Visualize how densely populated areas are around the world</p>
          </div>
        </div>
        <div className="heatmap-controls">
          <button
            id="btn-toggle-heatmap"
            className={`heatmap-toggle-btn ${heatmapOn ? 'active' : ''}`}
            onClick={() => setHeatmapOn(v => !v)}
            title="Toggle heatmap overlay"
          >
            {heatmapOn ? '🔥 Heatmap ON' : '🔥 Heatmap OFF'}
          </button>
          <button
            id="btn-toggle-markers"
            className={`heatmap-toggle-btn markers ${markersOn ? 'active' : ''}`}
            onClick={() => setMarkersOn(v => !v)}
            title="Toggle city markers"
          >
            {markersOn ? '📍 Markers ON' : '📍 Markers OFF'}
          </button>
          {onClose && (
            <button className="heatmap-close-btn" onClick={onClose} title="Close heat map">✕ Close</button>
          )}
        </div>
      </div>

      {/* Map */}
      <div className="heatmap-map-wrapper">
        <div ref={mapRef} className="heatmap-leaflet-map" />

        {/* Legend */}
        <div className="heatmap-legend">
          <div className="legend-title">Population Density</div>
          <div className="legend-gradient-bar" />
          <div className="legend-labels">
            <span>Low</span>
            <span>Medium</span>
            <span>Very High</span>
            <span>Extreme</span>
          </div>
          <div className="legend-items">
            {Object.entries(DENSITY_CONFIG).map(([level, cfg]) => (
              <div key={level} className="legend-item">
                <span className="legend-dot" style={{ background: cfg.color }} />
                <span>{level}</span>
              </div>
            ))}
          </div>
        </div>

        {/* City info panel */}
        {selectedCity && (
          <div className="city-info-panel">
            <button className="city-info-close" onClick={() => setSelectedCity(null)}>✕</button>
            <div className="city-info-icon">🏙️</div>
            <h3>{selectedCity.name}</h3>
            <div className="city-info-stats">
              <div className="city-stat">
                <span className="city-stat-label">Population</span>
                <span className="city-stat-value">{(selectedCity.population / 1e6).toFixed(1)}M</span>
              </div>
              <div className="city-stat">
                <span className="city-stat-label">Density</span>
                <span
                  className="city-stat-value density-badge"
                  style={{ background: DENSITY_CONFIG[selectedCity.density]?.color + '22', color: DENSITY_CONFIG[selectedCity.density]?.color }}
                >
                  {selectedCity.density}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Loading indicator */}
        {!heatmapLoaded && (
          <div className="heatmap-loading">
            <div className="heatmap-spinner" />
            <span>Loading heat map…</span>
          </div>
        )}
      </div>

      {/* Stats bar */}
      <div className="heatmap-stats-bar">
        <div className="heatmap-stat">
          <span className="hs-value">{POPULATION_DATA.length}</span>
          <span className="hs-label">Cities tracked</span>
        </div>
        <div className="heatmap-stat">
          <span className="hs-value">{POPULATION_DATA.filter(c => c.density === 'Extreme').length}</span>
          <span className="hs-label">Extreme density zones</span>
        </div>
        <div className="heatmap-stat">
          <span className="hs-value">{(POPULATION_DATA.reduce((s, c) => s + c.population, 0) / 1e9).toFixed(1)}B</span>
          <span className="hs-label">People tracked</span>
        </div>
        <div className="heatmap-stat">
          <span className="hs-value">6</span>
          <span className="hs-label">Continents</span>
        </div>
      </div>
    </div>
  )
}
