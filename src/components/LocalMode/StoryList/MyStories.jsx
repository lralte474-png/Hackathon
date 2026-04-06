import { StoryCard } from './StoryCard'
import './StoryList.css'

export function MyStories({ stories, sortBy, filterStatus, onSelect }) {
  let sorted = [...stories]

  // Filter by status
  if (filterStatus !== 'all') {
    sorted = sorted.filter(s => s.status === filterStatus)
  }

  // Sort
  if (sortBy === 'recent') {
    sorted.sort((a, b) => new Date(b.metadata.createdAt) - new Date(a.metadata.createdAt))
  } else if (sortBy === 'oldest') {
    sorted.sort((a, b) => new Date(a.metadata.createdAt) - new Date(b.metadata.createdAt))
  } else if (sortBy === 'views') {
    sorted.sort((a, b) => b.stats.views - a.stats.views)
  } else if (sortBy === 'title') {
    sorted.sort((a, b) => a.title.localeCompare(b.title))
  }

  if (sorted.length === 0) {
    return (
      <div className="no-stories">
        <p>No stories found</p>
      </div>
    )
  }

  return (
    <div className="stories-grid">
      {sorted.map(story => (
        <StoryCard key={story.id} story={story} onSelect={onSelect} />
      ))}
    </div>
  )
}
