// Hook for managing user geolocation
import { useState, useEffect, useCallback } from 'react'

export function useLocation() {
  const [location, setLocation] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  const getCurrentLocation = useCallback(() => {
    setIsLoading(true)
    setError(null)
    
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser')
      setIsLoading(false)
      return Promise.reject(new Error('Geolocation not supported'))
    }
    
    return new Promise((resolve, reject) => {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude, accuracy } = position.coords
          const newLocation = {
            lat: latitude,
            lng: longitude,
            accuracy,
            timestamp: Date.now(),
          }
          setLocation(newLocation)
          setIsLoading(false)
          resolve(newLocation)
        },
        (err) => {
          let errorMessage = 'Unable to retrieve your location'
          
          if (err.code === err.PERMISSION_DENIED) {
            errorMessage = 'Location permission denied'
          } else if (err.code === err.POSITION_UNAVAILABLE) {
            errorMessage = 'Location information unavailable'
          } else if (err.code === err.TIMEOUT) {
            errorMessage = 'Location request timeout'
          }
          
          setError(errorMessage)
          setIsLoading(false)
          reject(new Error(errorMessage))
        }
      )
    })
  }, [])

  const watchLocation = useCallback(() => {
    setIsLoading(true)
    setError(null)
    
    if (!navigator.geolocation) {
      setError('Geolocation is not supported')
      setIsLoading(false)
      return null
    }
    
    const watchId = navigator.geolocation.watchPosition(
      (position) => {
        const { latitude, longitude, accuracy } = position.coords
        setLocation({
          lat: latitude,
          lng: longitude,
          accuracy,
          timestamp: Date.now(),
        })
        setIsLoading(false)
      },
      (err) => {
        setError(err.message)
        setIsLoading(false)
      }
    )
    
    return watchId
  }, [])

  const clearLocation = useCallback(() => {
    setLocation(null)
    setError(null)
  }, [])

  return {
    location,
    isLoading,
    error,
    getCurrentLocation,
    watchLocation,
    clearLocation,
  }
}
