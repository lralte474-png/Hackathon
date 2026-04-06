// Hook for managing stories
import { useContext } from 'react'
import { StoriesContext } from '../context/StoriesContext'

export function useStories() {
  const context = useContext(StoriesContext)
  
  if (!context) {
    throw new Error('useStories must be used within StoriesProvider')
  }
  
  return context
}
