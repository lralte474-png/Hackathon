import { useState } from 'react'
import { useAuth } from '../../hooks/useAuth'
import { useStories } from '../../hooks/useStories'
import { MyStories } from './StoryList/MyStories'
import { StoryForm } from './StoryForm/StoryForm'
import { StoryDetail } from './StoryDetail/StoryDetail'
import './LocalModeDashboard.css'

export function LocalModeDashboard() {
  const { user } = useAuth()
  const { getUserStories, updateStory } = useStories()
  const [showForm, setShowForm] = useState(false)
  const [selectedStory, setSelectedStory] = useState(null)
  const [sortBy, setSortBy] = useState('recent')
  const [filterStatus, setFilterStatus] = useState('all')

  const userStories = getUserStories()
  const stats = {
    total: userStories.length,
    published: userStories.filter(s => s.status === 'published').length,
    draft: userStories.filter(s => s.status === 'draft').length,
    totalViews: userStories.reduce((sum, s) => sum + s.stats.views, 0),
  }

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
            ← Back to story list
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
          <h1>Welcome back, {user?.name || 'Traveler'}!</h1>
          <p>Share stories from your travels and connect with tourists around the world</p>
        </div>
        <button
          className="btn-create-story"
          onClick={() => setShowForm(true)}
          disabled={showForm}
        >
          + Create New Story
        </button>
      </div>

      {showForm ? (
        <div className="form-container">
          <StoryForm onClose={() => setShowForm(false)} />
        </div>
      ) : (
        <>
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-number">{stats.total}</div>
              <div className="stat-label">Total Stories</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{stats.published}</div>
              <div className="stat-label">Published</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{stats.draft}</div>
              <div className="stat-label">Drafts</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{stats.totalViews}</div>
              <div className="stat-label">Total Views</div>
            </div>
          </div>

          <div className="stories-section">
            <div className="stories-header">
              <h2>Your Stories</h2>
              <div className="filter-controls">
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="filter-select"
                >
                  <option value="all">All Status</option>
                  <option value="published">Published</option>
                  <option value="draft">Draft</option>
                  <option value="featured">Featured</option>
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

            {userStories.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">📖</div>
                <h3>No stories yet</h3>
                <p>Start sharing your travel experiences and connect with travelers worldwide</p>
                <button
                  className="btn-primary"
                  onClick={() => setShowForm(true)}
                >
                  Create Your First Story
                </button>
              </div>
            ) : (
              <MyStories
                stories={userStories}
                sortBy={sortBy}
                filterStatus={filterStatus}
                onSelect={openStory}
              />
            )}
          </div>
        </>
      )}
    </div>
  )
}
