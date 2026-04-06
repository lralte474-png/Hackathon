import { useState } from 'react'
import { useAuth } from '../../hooks/useAuth'
import { useStories } from '../../hooks/useStories'
import { MyStories } from './StoryList/MyStories'
import { StoryDetail } from './StoryDetail/StoryDetail'
import './LocalModeDashboard.css'

export function TouristModeDashboard() {
  const { user } = useAuth()
  const { getPublishedStories, updateStory } = useStories()
  const [selectedStory, setSelectedStory] = useState(null)
  const [sortBy, setSortBy] = useState('recent')
  const [filterCategory, setFilterCategory] = useState('all')

  const published = getPublishedStories()

  const filteredStories = published.filter((story) =>
    filterCategory === 'all' ? true : story.metadata.category === filterCategory
  )

  const sortedStories = [...filteredStories].sort((a, b) => {
    if (sortBy === 'recent') return new Date(b.metadata.createdAt) - new Date(a.metadata.createdAt)
    if (sortBy === 'oldest') return new Date(a.metadata.createdAt) - new Date(b.metadata.createdAt)
    if (sortBy === 'views') return b.stats.views - a.stats.views
    if (sortBy === 'title') return a.title.localeCompare(b.title)
    return 0
  })

  const openStory = (story) => {
    const updatedStory = updateStory(story.id, {
      stats: {
        ...story.stats,
        views: (story.stats?.views || 0) + 1,
      },
    })
    setSelectedStory(updatedStory || story)
  }

  if (selectedStory) {
    return (
      <div className="local-mode-dashboard">
        <div className="dashboard-header">
          <button className="btn-primary" onClick={() => setSelectedStory(null)}>
            ← Back to tourist feed
          </button>
        </div>
        <StoryDetail story={selectedStory} onClose={() => setSelectedStory(null)} />
      </div>
    )
  }

  return (
    <div className="local-mode-dashboard">
      <div className="dashboard-header">
        <div className="header-content">
          <h1>Tourist Mode</h1>
          <p>Explore stories shared by local hosts around the world.</p>
        </div>
      </div>
      <div className="stories-section">
        <div className="stories-header">
          <h2>Published Stories</h2>
          <div className="filter-controls">
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="filter-select"
            >
              <option value="all">All categories</option>
              <option value="adventure">Adventure</option>
              <option value="food">Food</option>
              <option value="culture">Culture</option>
              <option value="history">History</option>
            </select>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="filter-select"
            >
              <option value="recent">Most Recent</option>
              <option value="oldest">Oldest First</option>
              <option value="views">Most Views</option>
              <option value="title">Title A-Z</option>
            </select>
          </div>
        </div>
        {sortedStories.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">🧭</div>
            <h3>No published stories available</h3>
            <p>Wait for local authors to share exciting experiences.</p>
          </div>
        ) : (
          <MyStories stories={sortedStories} sortBy={sortBy} filterStatus="published" onSelect={openStory} />
        )}
      </div>
    </div>
  )
}
