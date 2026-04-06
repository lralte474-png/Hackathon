import { createContext, useState, useCallback, useEffect } from 'react'
import { useAuth } from '../hooks/useAuth'

export const StoriesContext = createContext(null)

export function StoriesProvider({ children, user: userProp }) {
  const { user: authUser } = useAuth()
  const user = userProp || authUser
  const [stories, setStories] = useState([])
  const [error, setError] = useState(null)

  // Load stories from localStorage on mount
  useEffect(() => {
    loadStoriesFromStorage()
  }, [])

  const loadStoriesFromStorage = useCallback(() => {
    try {
      const stored = localStorage.getItem('travel_stories')
      if (stored) {
        setStories(JSON.parse(stored))
      }
    } catch (err) {
      console.error('Failed to load stories:', err)
    }
  }, [])

  const saveStoriesToStorage = useCallback((storiesToSave) => {
    try {
      localStorage.setItem('travel_stories', JSON.stringify(storiesToSave))
    } catch (err) {
      console.error('Failed to save stories:', err)
    }
  }, [])

  const createStory = useCallback((storyData) => {
    if (!user) {
      setError('Must be logged in to create a story')
      return null
    }

    try {
      const newStory = {
        id: 'story_' + Date.now(),
        author: {
          id: user.id,
          name: user.name,
          avatar: user.avatar,
        },
        title: storyData.title,
        content: storyData.content,
        location: storyData.location,
        images: storyData.images || [],
        metadata: {
          category: storyData.category || 'general',
          tags: storyData.tags || [],
          language: storyData.language || 'en',
          readTime: calculateReadTime(storyData.content),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        status: storyData.status || 'draft',
        stats: {
          views: 0,
          likes: 0,
          shares: 0,
        },
      }

      const updatedStories = [...stories, newStory]
      setStories(updatedStories)
      saveStoriesToStorage(updatedStories)
      
      return newStory
    } catch (err) {
      setError(err.message)
      return null
    }
  }, [user, stories, saveStoriesToStorage])

  const updateStory = useCallback((storyId, updates) => {
    try {
      const updatedStories = stories.map(story =>
        story.id === storyId
          ? {
              ...story,
              ...updates,
              metadata: {
                ...story.metadata,
                updatedAt: new Date().toISOString(),
              },
            }
          : story
      )
      setStories(updatedStories)
      saveStoriesToStorage(updatedStories)
      return updatedStories.find(s => s.id === storyId)
    } catch (err) {
      setError(err.message)
      return null
    }
  }, [stories, saveStoriesToStorage])

  const deleteStory = useCallback((storyId) => {
    try {
      const updatedStories = stories.filter(story => story.id !== storyId)
      setStories(updatedStories)
      saveStoriesToStorage(updatedStories)
      return true
    } catch (err) {
      setError(err.message)
      return false
    }
  }, [stories, saveStoriesToStorage])

  const getStory = useCallback((storyId) => {
    return stories.find(s => s.id === storyId)
  }, [stories])

  const getUserStories = useCallback(() => {
    if (!user) return []
    return stories.filter(story => story.author.id === user.id)
  }, [stories, user])

  const getPublishedStories = useCallback(() => {
    return stories.filter(story => story.status === 'published')
  }, [stories])

  const searchStories = useCallback((query, filters = {}) => {
    let results = stories

    // Text search
    if (query) {
      const q = query.toLowerCase()
      results = results.filter(
        story =>
          story.title.toLowerCase().includes(q) ||
          story.content.toLowerCase().includes(q) ||
          story.metadata.tags.some(tag => tag.toLowerCase().includes(q))
      )
    }

    // Filter by category
    if (filters.category) {
      results = results.filter(story => story.metadata.category === filters.category)
    }

    // Filter by status
    if (filters.status) {
      results = results.filter(story => story.status === filters.status)
    }

    // Filter by language
    if (filters.language) {
      results = results.filter(story => story.metadata.language === filters.language)
    }

    // Filter by location bounding box (lat/lng range)
    if (filters.bounds) {
      results = results.filter(story => {
        const { location } = story
        return (
          location.lat >= filters.bounds.minLat &&
          location.lat <= filters.bounds.maxLat &&
          location.lng >= filters.bounds.minLng &&
          location.lng <= filters.bounds.maxLng
        )
      })
    }

    return results
  }, [stories])

  const value = {
    stories,
    error,
    createStory,
    updateStory,
    deleteStory,
    getStory,
    getUserStories,
    getPublishedStories,
    searchStories,
  }

  return (
    <StoriesContext.Provider value={value}>
      {children}
    </StoriesContext.Provider>
  )
}

// Helper functions
function calculateReadTime(content) {
  const wordsPerMinute = 200
  const wordCount = (content || '').split(/\s+/).length
  const minutes = Math.ceil(wordCount / wordsPerMinute)
  return `${Math.max(1, minutes)} min`
}
