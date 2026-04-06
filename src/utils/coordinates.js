// Coordinate and distance utilities

const EARTH_RADIUS_KM = 6371

/**
 * Calculate distance between two coordinates using Haversine formula
 * Returns distance in kilometers
 */
export function calculateDistance(lat1, lng1, lat2, lng2) {
  const toRad = (deg) => (deg * Math.PI) / 180
  
  const dLat = toRad(lat2 - lat1)
  const dLng = toRad(lng2 - lng1)
  
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2)
  
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  
  return EARTH_RADIUS_KM * c
}

/**
 * Get nearby stories within a radius
 */
export function getNearbyStories(stories, userLat, userLng, radiusKm = 50) {
  return stories
    .map(story => ({
      ...story,
      distance: calculateDistance(userLat, userLng, story.location.lat, story.location.lng),
    }))
    .filter(story => story.distance <= radiusKm)
    .sort((a, b) => a.distance - b.distance)
}

/**
 * Format coordinates for display
 */
export function formatCoordinates(lat, lng) {
  const formatCoord = (value) => {
    return value.toFixed(4)
  }
  
  return `${formatCoord(lat)}, ${formatCoord(lng)}`
}

/**
 * Parse coordinates from string
 */
export function parseCoordinates(coordString) {
  const [latStr, lngStr] = coordString.split(',').map(s => s.trim())
  const lat = parseFloat(latStr)
  const lng = parseFloat(lngStr)
  
  if (isNaN(lat) || isNaN(lng)) {
    throw new Error('Invalid coordinate format')
  }
  
  return { lat, lng }
}

/**
 * Get map bounds from a list of coordinates
 */
export function getBounds(locations) {
  if (locations.length === 0) {
    return null
  }
  
  let minLat = locations[0].lat
  let maxLat = locations[0].lat
  let minLng = locations[0].lng
  let maxLng = locations[0].lng
  
  locations.forEach(loc => {
    minLat = Math.min(minLat, loc.lat)
    maxLat = Math.max(maxLat, loc.lat)
    minLng = Math.min(minLng, loc.lng)
    maxLng = Math.max(maxLng, loc.lng)
  })
  
  return {
    minLat,
    maxLat,
    minLng,
    maxLng,
  }
}

/**
 * Get center point from bounds
 */
export function getBoundsCenter(bounds) {
  return {
    lat: (bounds.minLat + bounds.maxLat) / 2,
    lng: (bounds.minLng + bounds.maxLng) / 2,
  }
}

/**
 * Calculate zoom level based on bounds
 * Used for map fitting
 */
export function calculateZoomLevel(bounds) {
  const latRange = bounds.maxLat - bounds.minLat
  const lngRange = bounds.maxLng - bounds.minLng
  const maxRange = Math.max(latRange, lngRange)
  
  // Simple approximation of zoom level
  // This can be refined based on actual map behavior
  const zoom = Math.round(12 - Math.log2(maxRange / 180))
  return Math.max(1, Math.min(18, zoom))
}

/**
 * Double tap detection for map
 */
export function detectDoubleTap(target, callback, delay = 300) {
  let lastTap = 0
  
  const handleTap = () => {
    const now = Date.now()
    if (now - lastTap < delay) {
      callback()
    }
    lastTap = now
  }
  
  target.addEventListener('click', handleTap)
  
  return () => {
    target.removeEventListener('click', handleTap)
  }
}
